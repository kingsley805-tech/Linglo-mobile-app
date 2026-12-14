/** The microphone in browsers, recorded as plain 16 kHz sound, since each browser compresses in its own way. */
import { useEffect, useMemo } from 'react';
import { MicError, type Recorder } from './mic';

const RATE = 16_000;
const FRAME = 4096;

interface Live { ctx: AudioContext; node: ScriptProcessorNode; parts: Float32Array[]; rate: number }

/** Averages neighbouring samples down to RATE. */
function shrink(parts: Float32Array[], rate: number) {
  const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { all.set(p, at); at += p.length; }
  const ratio = rate / RATE;
  const out = new Int16Array(Math.floor(all.length / ratio));
  for (let i = 0; i < out.length; i++) {
    const from = Math.floor(i * ratio);
    const to = Math.max(from + 1, Math.floor((i + 1) * ratio));
    let sum = 0;
    for (let k = from; k < to; k++) sum += all[k];
    out[i] = Math.max(-1, Math.min(1, sum / (to - from))) * 32767;
  }
  return out;
}

function wav(samples: Int16Array) {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const v = new DataView(bytes.buffer);
  const word = (at: number, s: string) => [...s].forEach((ch, i) => v.setUint8(at + i, ch.charCodeAt(0)));
  word(0, 'RIFF'); v.setUint32(4, 36 + samples.length * 2, true); word(8, 'WAVEfmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  word(36, 'data'); v.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => v.setInt16(44 + i * 2, s, true));
  return bytes;
}

function base64(bytes: Uint8Array) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

export function useRecorder(): Recorder {
  const recorder = useMemo((): Recorder => {
    const now: { live: Live | null; stream: MediaStream | null } = { live: null, stream: null };
    const end = () => {
      const was = now.live;
      now.live = null;
      now.stream?.getTracks().forEach((t) => t.stop()); // turns the browser's microphone light off
      now.stream = null;
      if (was) { was.node.disconnect(); void was.ctx.close(); }
      return was;
    };
    const open = async () => {
      if (!navigator.mediaDevices?.getUserMedia) throw new MicError('unavailable'); // pages not served over https have none
      try {
        return await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      } catch (e) {
        throw new MicError((e as Error).name === 'NotAllowedError' ? 'denied' : 'unavailable');
      }
    };
    return {
      /** Asks, then lets go: the microphone stays off until recording really starts. */
      async ask() { (await open()).getTracks().forEach((t) => t.stop()); },
      async start(onLevel, onLost) {
        end();
        const stream = await open();
        now.stream = stream;
        stream.getAudioTracks().forEach((t) => t.addEventListener('ended', () => { if (now.stream === stream) onLost?.(); })); // unplugged, or taken away
        const ctx = new AudioContext();
        const node = ctx.createScriptProcessor(FRAME, 1, 1);
        const parts: Float32Array[] = [];
        now.live = { ctx, node, parts, rate: ctx.sampleRate };
        node.onaudioprocess = (e) => {
          const x = e.inputBuffer.getChannelData(0);
          parts.push(new Float32Array(x));
          let sum = 0;
          for (const s of x) sum += s * s;
          onLevel(Math.max(-100, 10 * Math.log10(sum / x.length || 1e-10)));
        };
        ctx.createMediaStreamSource(stream).connect(node);
        node.connect(ctx.destination); // silent, but without it some browsers never call onaudioprocess
        await ctx.resume();
      },
      async stop() {
        const was = end();
        return was?.parts.length ? { data: base64(wav(shrink(was.parts, was.rate))), mime: 'audio/wav' } : null;
      },
      cancel() { end(); },
    };
  }, []);
  useEffect(() => () => recorder.cancel(), [recorder]);
  return recorder;
}

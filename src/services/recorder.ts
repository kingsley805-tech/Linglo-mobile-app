/** The microphone on phones. Recordings are deleted as soon as they have been read. See recorder.web.ts for browsers. */
import { AudioQuality, IOSOutputFormat, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioRecorder, type RecordingOptions } from 'expo-audio';
import { File } from 'expo-file-system';
import { useMemo, useRef } from 'react';
import { Platform } from 'react-native';
import { audio } from './audio';
import { MicError, type Recorder } from './mic';

const LEVEL_MS = 100;
/** Small files, in formats the server takes: plain sound on iOS, AAC on Android. */
const OPTIONS: RecordingOptions = {
  isMeteringEnabled: true, extension: '.wav', sampleRate: 16_000, numberOfChannels: 1, bitRate: 32_000, // only Android's AAC uses it: speech needs no more, and uploads quicker
  android: { extension: '.aac', outputFormat: 'aac_adts', audioEncoder: 'aac' },
  web: {}, // see recorder.web.ts
  ios: { outputFormat: IOSOutputFormat.LINEARPCM, audioQuality: AudioQuality.HIGH, linearPCMBitDepth: 16, linearPCMIsBigEndian: false, linearPCMIsFloat: false },
};
const MIME = Platform.OS === 'android' ? 'audio/aac' : 'audio/wav';

export function useRecorder(): Recorder {
  const mic = useAudioRecorder(OPTIONS);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const on = useRef(false);
  return useMemo(() => {
    /** Returns the recording, or null if there wasn't one. */
    const end = async () => {
      clearInterval(timer.current);
      if (!on.current) return null;
      on.current = false;
      try { await mic.stop(); } catch { /* the screen has gone, and the recorder with it */ }
      await audio.configure(); // back to playing through the loudspeaker
      try { return mic.uri ? new File(mic.uri) : null; } catch { return null; }
    };
    const drop = (f: File | null) => { try { f?.delete(); } catch { /* already gone */ } };
    return {
      async ask() { if (!(await requestRecordingPermissionsAsync()).granted) throw new MicError('denied'); },
      async start(onLevel, onLost) {
        on.current = true;
        try {
          await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
          await mic.prepareToRecordAsync();
          if (!on.current) return; // cancelled meanwhile
          mic.record();
        } catch {
          on.current = false;
          await audio.configure();
          throw new MicError('unavailable');
        }
        let stopped = 0;
        timer.current = setInterval(() => {
          const s = mic.getStatus();
          // Several readings in a row, since the very first may come before recording has quite begun.
          stopped = s.isRecording ? 0 : stopped + 1;
          if (stopped === 3) { onLost?.(); return; }
          onLevel(s.metering);
        }, LEVEL_MS);
      },
      async stop() {
        const f = await end();
        try { return f ? { data: await f.base64(), mime: MIME } : null; } finally { drop(f); }
      },
      cancel() { void end().then(drop); },
    };
  }, [mic]);
}

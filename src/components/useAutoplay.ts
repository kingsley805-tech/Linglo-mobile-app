import { useCallback, useEffect, useRef, useState } from 'react';
import { audio, useAudioState, type Speakable } from '@/services/audio';

type Say = (item: Speakable, opts?: { slow?: boolean }) => Promise<boolean>;
type Rest = (ms: number) => Promise<boolean>;

/**
 * Plays a sequence of sounds the app starts by itself, such as reading out a whole chart.
 * `say` and `rest` resolve false once the run is over: stopped, unmounted, a voice failed, or something else took the speaker.
 */
export function useAutoplay() {
  const run = useRef(0);
  const live = useRef(false);
  const [running, setRunning] = useState(false);
  const end = useCallback(() => { run.current++; live.current = false; setRunning(false); }, []);
  const stop = useCallback(() => {
    if (!live.current) return; // leave alone any sound this hook didn't start
    end();
    audio.stop();
  }, [end]);
  useEffect(() => stop, [stop]);

  const start = useCallback(async (script: (say: Say, rest: Rest) => Promise<void>) => {
    stop();
    const me = ++run.current;
    live.current = true;
    setRunning(true);
    const alive = () => run.current === me;
    const say: Say = async (item, opts) => {
      if (!alive()) return false;
      await audio.play(item, { ...opts, auto: true });
      const s = useAudioState.getState();
      // Another sound took over, or the voice failed: stop rather than race through the rest in silence.
      if (alive() && (s.playing !== null || s.error)) end();
      return alive();
    };
    const rest: Rest = (ms) => new Promise((done) => setTimeout(() => done(alive()), ms));
    try { await script(say, rest); } finally { if (alive()) end(); }
  }, [stop, end]);

  return { start, stop, running };
}

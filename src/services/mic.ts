export class MicError extends Error {
  constructor(public reason: 'denied' | 'unavailable') { super(`microphone: ${reason}`); }
}

/** A short recording, as base64. */
export interface Clip { data: string; mime: string }
export interface Recorder {
  /** Asks for permission. Throws MicError. */
  ask(): Promise<void>;
  /**
   * `onLevel` hears how loud it is about ten times a second. `onLost` hears that the device took the microphone away,
   * e.g. for a phone call. Throws MicError.
   */
  start(onLevel: (db: number | undefined) => void, onLost?: () => void): Promise<void>;
  stop(): Promise<Clip | null>;
  /** Stops and throws the recording away. */
  cancel(): void;
}

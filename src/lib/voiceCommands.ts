/** Spoken commands, recognised only when they are the whole of what was said, so ordinary sentences still get translated. */
export type Command = { type: 'repeat' | 'stop' | 'record' | 'translate' | 'off' } | { type: 'language'; lang?: string };

const PHRASES: ['repeat' | 'stop' | 'record' | 'translate' | 'off', RegExp][] = [
  ['off', /^((turn |switch )?(off voice mode|voice mode off)|stop listening|turn (it )?off|apaga(r)?( el)? modo (de )?voz|desactiva(r)?( el)? modo (de )?voz|deja de escuchar)$/],
  ['repeat', /^(repeat( the| that)?( translation)?|say (it|that) again|repetir?( la)? traduccion|repitelo|otra vez)$/],
  ['stop', /^(stop( speaking| talking)?|be quiet|deja de hablar|para de hablar|silencio)$/],
  ['record', /^(start (a )?(new )?recording|record again|empieza a grabar|empezar a grabar|grabar)$/],
  ['translate', /^(translate (this|that|it)|traduce (esto|eso)|traducelo)$/],
];
const LANGUAGE = /^(?:change|switch)(?: the)? language(?: (?:to|into) (.+))?$|^cambia(?:r)?(?: el| de)? idioma(?: (?:a|al) (.+))?$/;

const clean = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim().replace(/^please | please$|^por favor | por favor$/g, '');

/** `names` lists what each language may be called, e.g. { de: ['German', 'Alemán'] }. */
export function parseCommand(said: string, names: Record<string, string[]>): Command | null {
  const text = clean(said);
  const type = PHRASES.find(([, re]) => re.test(text))?.[0];
  if (type) return { type };
  const m = LANGUAGE.exec(text);
  if (!m) return null;
  const wanted = m[1] ?? m[2];
  const lang = wanted && Object.keys(names).find((id) => names[id].some((n) => clean(n) === wanted));
  return lang ? { type: 'language', lang } : { type: 'language' };
}

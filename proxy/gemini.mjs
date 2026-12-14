/** The tutor's AI: Google's Gemini Interactions API. https://ai.google.dev/gemini-api/docs/interactions */
import { HttpError } from './auth.mjs';

const URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const REVISION = '2026-05-20';
const TIMEOUT_MS = 12_000;
/** A model that just failed goes to the back of the line for this long. */
const REST_MS = 60_000;
/** How long a quick request waits for one model before asking another as well. */
const HEDGE_MS = 1800;
/** Until a model has answered a quick request, how long it is expected to take. */
const GUESS_MS = { lite: 1500, other: 3000 };

/** `models` are tried in order: the next one answers when one is overloaded, out of quota or too slow. */
export function openGemini({ key, models, usage, fetch = globalThis.fetch, pauseMs = 1500 }) {
  const restUntil = new Map();
  /** How long each model has been taking to answer quick requests lately, so the quickest is asked first. */
  const speed = new Map();
  const expected = (m) => speed.get(m) ?? (/lite/.test(m) ? GUESS_MS.lite : GUESS_MS.other);
  const timed = (m, took) => speed.set(m, speed.has(m) ? speed.get(m) * 0.7 + took * 0.3 : took);
  async function call(model, { system, messages, schema, effort, timeoutMs, signal }) {
    // Gemini 4 thinks at least a little.
    if (effort === 'minimal' && /^gemini-4/.test(model)) effort = 'low';
    let res;
    try {
      res = await fetch(URL, {
        method: 'POST', signal: AbortSignal.any([AbortSignal.timeout(timeoutMs), ...(signal ? [signal] : [])]),
        headers: { 'x-goog-api-key': key, 'content-type': 'application/json', 'api-revision': REVISION },
        body: JSON.stringify({
          model, store: false, // Google keeps no copy of the conversation to continue from; the app sends the history
          system_instruction: system,
          input: messages.map((m) => ({ type: m.role === 'assistant' ? 'model_output' : 'user_input', content: [...(m.audio ? [{ type: 'audio', data: m.audio.data, mime_type: m.audio.mime }] : []), { type: 'text', text: m.content }] })),
          generation_config: { thinking_level: effort, max_output_tokens: 8000 },
          response_format: { type: 'text', mime_type: 'application/json', schema },
        }),
      });
    } catch (e) { return { retry: true, status: 0, note: e.name }; }
    const body = await res.json().catch(() => null);
    if (!res.ok) return { retry: res.status === 429 || res.status >= 500 || res.status === 404, status: res.status, note: String(body?.error?.message ?? '').replaceAll(key, '[key]').slice(0, 200) };
    usage.add('aiInputTokens', body?.usage?.total_input_tokens ?? 0);
    usage.add('aiOutputTokens', (body?.usage?.total_output_tokens ?? 0) + (body?.usage?.total_thought_tokens ?? 0));
    const text = (body?.steps ?? []).filter((s) => s.type === 'model_output').flatMap((s) => s.content ?? []).filter((x) => x.type === 'text').map((x) => x.text).join('');
    if (!text) return { status: 422, note: `no text, ${body?.status}` };
    try { return { value: JSON.parse(text) }; } catch { return { retry: true, status: 502, note: 'answer was not JSON' }; }
  }

  /**
   * For someone waiting on every second: the quickest models first, and if one hasn't answered after `hedgeMs`
   * the next starts alongside it. The first answer wins and the others are called off.
   */
  function race(line, request, hedgeMs) {
    return new Promise((resolve) => {
      const off = new AbortController();
      let next = 0, running = 0, last = null, over = false, timer;
      const asked = new Map(); // models still working, and when they were asked
      const end = (r) => {
        over = true;
        clearTimeout(timer);
        // One beaten by a model asked after it is at least this slow, or it would always be asked first.
        if (r && 'value' in r) for (const [m, began] of asked) timed(m, Date.now() - began);
        off.abort();
        resolve(r);
      };
      const launch = () => {
        if (over) return;
        if (next >= line.length) { if (!running) end(last); return; }
        const model = line[next++];
        running++;
        clearTimeout(timer);
        timer = setTimeout(launch, hedgeMs);
        const began = Date.now();
        asked.set(model, began);
        void call(model, { ...request, signal: off.signal }).then((r) => {
          running--;
          asked.delete(model);
          if (over) return;
          if ('value' in r) { restUntil.delete(model); timed(model, Date.now() - began); end(r); return; }
          console.error('Gemini', model, r.status, r.note);
          last = r;
          if (!r.retry) { end(r); return; }
          restUntil.set(model, Date.now() + REST_MS);
          launch();
        });
      };
      launch();
    });
  }

  function fail(last) {
    if (last?.status === 422) throw new HttpError(422, 'declined');
    if (last?.status === 429) throw new HttpError(429, 'busy');
    throw new HttpError(502, 'upstream');
  }

  return async function ask({ effort = 'low', timeoutMs = TIMEOUT_MS, fast = false, ...request }) {
    usage.reserve('aiCalls');
    let last;
    const rested = (m) => (restUntil.get(m) ?? 0) < Date.now();
    const line = [...models.filter(rested), ...models.filter((m) => !rested(m))];
    if (fast) {
      // Resting models stay last; the rest go quickest first.
      const quick = [...line.filter(rested).sort((a, b) => expected(a) - expected(b)), ...line.filter((m) => !rested(m))];
      const r = await race(quick, { effort: 'minimal', timeoutMs, ...request }, HEDGE_MS);
      if (r && 'value' in r) return r.value;
      fail(r);
    }
    // Overloads pass quickly, so after a pause everything gets a second chance, within the app's own waiting time.
    const started = Date.now();
    for (const [i, model] of [...line, ...line].entries()) {
      if (i >= line.length && Date.now() - started > timeoutMs) break;
      if (i === line.length) await new Promise((r) => setTimeout(r, pauseMs));
      last = await call(model, { effort, timeoutMs, ...request });
      if ('value' in last) { restUntil.delete(model); return last.value; }
      console.error('Gemini', model, last.status, last.note);
      if (!last.retry) break;
      restUntil.set(model, Date.now() + REST_MS);
    }
    fail(last);
  };
}

jest.mock('@/services/token', () => ({ readToken: async () => null, writeToken: async () => {} }));
process.env.EXPO_PUBLIC_AI_BASE_URL = 'https://server.test';
const load = () => { jest.resetModules(); return jest.requireActual<typeof import('@/services/api')>('@/services/api'); };
const reply = (status: number, body: unknown = {}) => ({ ok: status < 400, status, json: async () => body });
const hang = (init: RequestInit) => new Promise((_r, reject) => init.signal!.addEventListener('abort', () => reject(new Error('aborted'))));

beforeEach(() => { jest.useFakeTimers(); });
afterEach(() => { jest.useRealTimers(); });

test('signing up waits for a sleeping server, asking afresh when a request hangs', async () => {
  const asked: string[] = [];
  let knocks = 0;
  globalThis.fetch = jest.fn((url: string, init: RequestInit) => {
    asked.push(url.replace('https://server.test', ''));
    if (!url.endsWith('/privacy')) return Promise.resolve(reply(200, { token: 't' }));
    knocks++;
    return knocks === 1 ? hang(init) : Promise.resolve(reply(knocks === 2 ? 503 : 200));
  }) as never;
  const done = load().publicCall('/auth/password/register', {});
  await jest.advanceTimersByTimeAsync(30_000);
  expect(await done).toEqual({ token: 't' });
  expect(asked).toEqual(['/privacy', '/privacy', '/privacy', '/auth/password/register']);
});
test('with no connection it says so at once', async () => {
  globalThis.fetch = jest.fn(() => Promise.reject(new TypeError('Network request failed'))) as never;
  await expect(load().publicCall('/auth/password/login', {})).rejects.toMatchObject({ status: 0 });
});

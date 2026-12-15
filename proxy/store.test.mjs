import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openDbStore } from './store.mjs';
import { openUsage } from './usage.mjs';

/** Just enough of a pg Pool to keep one table in memory. `down` makes every query fail, like a lost connection. */
function fakePool() {
  const rows = new Map();
  const pool = {
    rows,
    down: false,
    async query(sql, params = []) {
      if (pool.down) throw new Error('connection refused');
      if (/^create table/.test(sql) || /^(begin|commit|rollback)$/.test(sql)) return { rows: [] };
      if (/^select key, value/.test(sql)) return { rows: [...rows].map(([key, value]) => ({ key, value: JSON.parse(value) })) };
      if (/^delete/.test(sql)) { rows.delete(params[0]); return { rows: [] }; }
      if (/^insert/.test(sql)) { rows.set(params[0], params[1]); return { rows: [] }; }
      throw new Error(`unexpected sql: ${sql}`);
    },
    async connect() { if (pool.down) throw new Error('connection refused'); return { query: pool.query, release() {} }; },
    async end() {},
  };
  return pool;
}
const id = (n) => String(n).padStart(64, '0');

test('accounts saved in the database come back after a restart, and deleted ones stay gone', async () => {
  const pool = fakePool();
  const store = await openDbStore('', { pool });
  store.put(id(1), { email: 'a@example.com', rev: 0, data: null });
  store.put(id(2), { email: 'b@example.com', rev: 0, data: null });
  store.remove(id(2));
  assert.equal(store.get(id(2)), null);
  await store.flush();

  const again = await openDbStore('', { pool });
  assert.deepEqual(again.get(id(1)), { email: 'a@example.com', rev: 0, data: null });
  assert.equal(again.get(id(2)), null);
  assert.throws(() => again.get('../../etc/passwd'), /bad account id/);
});

test('reads never share an object with the store, like reading a file', async () => {
  const store = await openDbStore('', { pool: fakePool() });
  store.put(id(1), { email: 'a@example.com', name: '' });
  const copy = store.get(id(1));
  copy.name = 'changed';
  assert.equal(store.get(id(1)).name, '');
});

test('a save that fails is retried, and the latest change wins', async () => {
  const pool = fakePool();
  const store = await openDbStore('', { pool, retryMs: 10 });
  pool.down = true;
  const errors = console.error;
  console.error = () => {};
  try {
    store.put(id(1), { email: 'a@example.com', rev: 1 });
    store.put(id(1), { email: 'a@example.com', rev: 2 });
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(pool.rows.size, 0);
    pool.down = false;
    await store.flush();
  } finally { console.error = errors; }
  assert.equal(JSON.parse(pool.rows.get(`account:${id(1)}`)).rev, 2);
});

test('the signing secret and the monthly usage totals survive a restart too', async () => {
  const pool = fakePool();
  const store = await openDbStore('', { pool });
  const secret = store.secret(() => 'first secret');
  const keep = (db) => ({ load: () => db.read('usage'), save: (all) => db.write('usage', all) });
  openUsage('unused', { aiCalls: 5 }, keep(store)).reserve('aiCalls', 3);
  await store.flush();

  const again = await openDbStore('', { pool });
  assert.equal(again.secret(() => 'second secret'), secret);
  const usage = openUsage('unused', { aiCalls: 5 }, keep(again));
  assert.equal(usage.report().used.aiCalls, 3);
  assert.throws(() => usage.reserve('aiCalls', 3), { status: 503 });
});

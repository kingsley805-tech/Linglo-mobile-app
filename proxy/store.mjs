/** One JSON file per account under proxy/data. Swap this module for a database when you outgrow a single server. */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/** Replaces a file in one step, so a crash never leaves half of it. Windows refuses while a virus scanner has it open, so try a few times. */
export function writeAtomic(file, data) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, data, { mode: 0o600 });
  for (let tries = 1; ; tries++) {
    try { fs.renameSync(tmp, file); return; } catch (e) {
      if (!['EPERM', 'EACCES', 'EBUSY'].includes(e.code) || tries === 8) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10 * tries);
    }
  }
}

export function openStore(dir) {
  fs.mkdirSync(path.join(dir, 'accounts'), { recursive: true });
  // Ids are hex digests made by auth.mjs; refusing anything else keeps them from escaping the folder.
  const file = (id) => {
    if (!/^[0-9a-f]{64}$/.test(id)) throw new Error('bad account id');
    return path.join(dir, 'accounts', `${id}.json`);
  };
  return {
    get(id) {
      try { return JSON.parse(fs.readFileSync(file(id), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return null; throw e; }
    },
    put(id, account) {
      writeAtomic(file(id), JSON.stringify(account));
    },
    remove: (id) => fs.rmSync(file(id), { force: true }),
    /** A secret that survives restarts, for when AUTH_SECRET isn't set. */
    secret(make) {
      const f = path.join(dir, 'secret');
      try { return fs.readFileSync(f, 'utf8'); } catch { const s = make(); fs.writeFileSync(f, s, { mode: 0o600 }); return s; }
    },
  };
}

/**
 * The same store, kept in Postgres, for hosts whose disk is wiped on every restart (Render's free plan, for example).
 * Every row is read into memory at start, so reads stay instant and never wait, exactly like the file store.
 * Each change is then saved in the background, in order; a failed save is retried, and `flush` waits for all of them.
 * Run a single instance. Also keeps other small records, such as the usage totals, with `read` and `write`.
 */
export async function openDbStore(url, { pool, retryMs = 5000 } = {}) {
  if (!pool) {
    const { default: pg } = await import('pg');
    pool = new pg.Pool({ connectionString: url, max: 3, idleTimeoutMillis: 30_000 });
    pool.on('error', (e) => console.error('database connection dropped', e.message)); // the next query opens a new one
  }
  await pool.query('create table if not exists linglo_kv (key text primary key, value jsonb not null, updated_at timestamptz not null default now())');
  const memory = new Map((await pool.query('select key, value from linglo_kv')).rows.map((r) => [r.key, r.value]));

  /** Changes not saved yet: key -> value, or null to delete. Only the latest change to a key matters. */
  const dirty = new Map();
  let saving = null;
  async function save() {
    while (dirty.size) {
      const batch = [...dirty];
      dirty.clear();
      const client = await pool.connect().catch((e) => e);
      try {
        if (client instanceof Error) throw client;
        await client.query('begin');
        for (const [key, value] of batch) {
          if (value === null) await client.query('delete from linglo_kv where key = $1', [key]);
          else await client.query('insert into linglo_kv (key, value) values ($1, $2::jsonb) on conflict (key) do update set value = excluded.value, updated_at = now()', [key, JSON.stringify(value)]);
        }
        await client.query('commit');
      } catch (e) {
        if (!(client instanceof Error)) await client.query('rollback').catch(() => {});
        for (const [key, value] of batch) if (!dirty.has(key)) dirty.set(key, value); // a newer change wins
        console.error(`database save failed, retrying in ${retryMs / 1000}s:`, e.message);
        await new Promise((r) => setTimeout(r, retryMs));
      } finally {
        if (!(client instanceof Error)) client.release();
      }
    }
    saving = null;
  }
  const write = (key, value) => {
    if (value === null || value === undefined) memory.delete(key); else memory.set(key, structuredClone(value));
    dirty.set(key, value ?? null);
    saving ??= save();
  };
  const read = (key) => (memory.has(key) ? structuredClone(memory.get(key)) : null);
  const accountKey = (id) => {
    if (!/^[0-9a-f]{64}$/.test(id)) throw new Error('bad account id');
    return `account:${id}`;
  };

  return {
    get: (id) => read(accountKey(id)),
    put: (id, account) => write(accountKey(id), account),
    remove: (id) => write(accountKey(id), null),
    secret(make) {
      const s = read('secret') ?? make();
      if (!memory.has('secret')) write('secret', s);
      return s;
    },
    read,
    write,
    /** Resolves once every change so far is saved. */
    async flush() { while (saving) await saving; },
    async close() { await this.flush(); await pool.end(); },
  };
}

/** Lessons the AI has written, one JSON file each, so each is written once and everyone gets the same. */
export function openLessons(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const making = new Map();
  return {
    async get(parts, make) {
      const id = createHash('sha256').update(JSON.stringify(parts)).digest('hex');
      const file = path.join(dir, `${id}.json`);
      try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* not written yet */ }
      if (!making.has(id)) making.set(id, make().then((x) => { writeAtomic(file, JSON.stringify(x)); return x; }).finally(() => making.delete(id)));
      return making.get(id);
    },
  };
}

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

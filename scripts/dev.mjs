/** Runs the Linglo server (tutor and pronunciation) and Expo together: npm start. Anything after `--` goes to Expo. */
import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const proxy = path.join(root, 'proxy');
const URL = 'http://localhost:8787/';
// The server answers 404 here; any answer at all means it is up.
const up = () => fetch(URL, { signal: AbortSignal.timeout(1000) }).then(() => true, () => false);

let server = null;
if (await up()) console.log('Linglo server: already running');
else {
  if (!fs.existsSync(path.join(proxy, 'node_modules'))) execSync('npm install', { cwd: proxy, stdio: 'inherit' });
  server = spawn(process.execPath, ['--env-file-if-exists=.env', 'server.mjs'], { cwd: proxy, stdio: 'inherit' });
  for (let i = 0; i < 30 && server.exitCode === null && !(await up()); i++) await new Promise((r) => setTimeout(r, 500));
  if (server.exitCode !== null) console.error('The Linglo server did not start, so the tutor and online audio will not work. See the error above.');
}
// A phone on a USB cable then reaches this computer's server as localhost:8787, the address Google sends people back to
// after Google sign-in in Expo Go. Without adb or a phone, nothing happens.
try {
  const phones = execSync('adb devices', { encoding: 'utf8', timeout: 10_000, stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter((l) => /\tdevice$/.test(l.trim()) || /\tdevice\r?$/.test(l)).map((l) => l.split('\t')[0]);
  for (const id of phones) execSync(`adb -s ${id} reverse tcp:8787 tcp:8787`, { timeout: 10_000, stdio: 'ignore' });
  if (phones.length) console.log(`Google sign-in in Expo Go: ready on ${phones.length} phone(s) connected by USB`);
} catch { /* no adb */ }
const stop = () => server?.kill();
process.on('exit', stop);
process.on('SIGINT', () => {}); // Expo handles Ctrl+C itself; this ends when it does
spawn(process.execPath, [path.join(root, 'node_modules/expo/bin/cli'), 'start', ...process.argv.slice(2)], { cwd: root, stdio: 'inherit' }).on('exit', (code) => process.exit(code ?? 0));

// Generates src/data/scripts/ja.json and src/data/kanji-ja.json.
// Stroke data: KanjiVG (c) Ulrich Apel, CC BY-SA 3.0. Run with: npm run build:data
import fs from 'node:fs';
import path from 'node:path';
import { kanji, kataMnemonics, rows, similar, voicedFrom, words } from './kana-source.mjs';

const CACHE = '.cache/kanjivg';
for (const d of [CACHE, 'src/data/scripts']) fs.mkdirSync(d, { recursive: true });

const toKata = (s) =>
  [...s].map((c) => (c >= 'ぁ' && c <= 'ゖ' ? String.fromCodePoint(c.codePointAt(0) + 96) : c)).join('');

const fileFor = (ch) => path.join(CACHE, ch.codePointAt(0).toString(16).padStart(5, '0') + '.svg');

async function download(ch) {
  const f = fileFor(ch);
  if (fs.existsSync(f)) return;
  for (let attempt = 0; ; attempt++) {
    try {
      const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${path.basename(f)}`;
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`${r.status} for ${ch}`);
      fs.writeFileSync(f, await r.text());
      return;
    } catch (e) {
      if (attempt >= 5) throw e;
    }
  }
}

/** Samples an SVG path (M/L/C/S, which is all KanjiVG uses) to n evenly spaced points. */
function sample(d, n = 16) {
  const tok = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)/g);
  let i = 0, cmd = '', x = 0, y = 0, px = 0, py = 0;
  const pts = [];
  const num = () => parseFloat(tok[i++]);
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++];
    const lower = cmd.toLowerCase();
    const rel = cmd === lower;
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (lower === 'm' || lower === 'l') {
      x = ox + num(); y = oy + num(); px = x; py = y;
      pts.push([x, y]);
      if (lower === 'm') cmd = rel ? 'l' : 'L';
    } else if (lower === 'c' || lower === 's') {
      let x1 = 2 * x - px, y1 = 2 * y - py;
      if (lower === 'c') { x1 = ox + num(); y1 = oy + num(); }
      const x2 = ox + num(), y2 = oy + num(), x3 = ox + num(), y3 = oy + num();
      for (let k = 1; k <= 20; k++) {
        const t = k / 20, u = 1 - t;
        pts.push([
          u ** 3 * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3,
          u ** 3 * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3,
        ]);
      }
      px = x2; py = y2; x = x3; y = y3;
    } else throw new Error('unhandled path command ' + cmd);
  }
  const cum = [0];
  for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  const len = cum.at(-1);
  const out = [];
  for (let k = 0, j = 0; k < n; k++) {
    const t = (len * k) / (n - 1);
    while (j < cum.length - 2 && cum[j + 1] < t) j++;
    const f = (t - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push([0, 1].map((a) => +(pts[j][a] + f * (pts[j + 1][a] - pts[j][a])).toFixed(1)));
  }
  return { len: Math.ceil(len), pts: out };
}

const strokes = (ch) =>
  [...fs.readFileSync(fileFor(ch), 'utf8').matchAll(/<path[^>]*? d="([^"]+)"/g)].map(([, d]) => ({ d, ...sample(d) }));

/** One entry per glyph. Yōon pairs are laid side by side inside the 109-unit box. */
const glyphs = (text) =>
  [...text].map((ch, k) => ({
    ...(text.length === 1 ? { scale: 1, dx: 0, dy: 0 } : k ? { scale: 0.55, dx: 54, dy: 32 } : { scale: 0.62, dx: 0, dy: 22 }),
    strokes: strokes(ch),
  }));

const variants = [['hiragana', 'Hiragana', (s) => s], ['katakana', 'Katakana', toKata]];
const needed = new Set(kanji.map((k) => k[0]));
for (const [, , conv] of variants) for (const [, , cells] of rows) for (const c of cells) if (c) for (const ch of conv(c[0])) needed.add(ch);
const queue = [...needed];
await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await download(queue.pop()); }));

const ja = { language: 'ja', scripts: [] };
for (const [id, name, conv] of variants) {
  const characters = [];
  for (const [row, group, cells] of rows) {
    for (const [col, cell] of cells.entries()) {
      if (!cell) continue;
      const text = conv(cell[0]);
      const romaji = cell[1];
      const plainOnly = new RegExp(text + '(?![ゃゅょャュョ])');
      const examples = words
        .filter(([w]) => plainOnly.test(w))
        .sort((a, b) => b[0].startsWith(text) - a[0].startsWith(text))
        .slice(0, 3)
        .map(([t, r, en]) => ({ text: t, romaji: r, en }));
      let mnemonic;
      if (group === 'basic') mnemonic = id === 'hiragana' ? cell[2] : kataMnemonics[romaji];
      else if (group === 'dakuten') {
        const base = conv(rows.find((r) => r[0] === voicedFrom[row])[2][col][0]);
        mnemonic = `${base} with ${row === 'pa' ? 'a small circle: a puff of air makes it "p"' : 'two ticks: your voice switches on'}.`;
      } else mnemonic = `${text[0]} glides into a small ${text[1]}: say it as one beat, "${romaji}".`;
      const file = `ja/kana/${id}_${romaji}${row === 'da' && (col === 1 || col === 2) ? '_d' : ''}`;
      characters.push({
        id: `ja-${id}-${text}`, script: id, text, romaji, group, row, col, mnemonic,
        similar: [...new Set(similar[id].filter((g) => g.includes(text)).flat())].filter((c) => c !== text),
        examples, audio_normal: `${file}.mp3`, audio_slow: `${file}_slow.mp3`, glyphs: glyphs(text),
      });
    }
  }
  ja.scripts.push({
    id, name, sample: conv('あ'),
    groups: [{ id: 'basic', label: 'Basic', columns: 5 }, { id: 'dakuten', label: 'Dakuten', columns: 5 }, { id: 'combo', label: 'Combos', columns: 3 }],
    characters,
  });
  console.log(id, characters.length, '| without examples:', characters.filter((c) => !c.examples.length).map((c) => c.text).join(' '));
}
fs.writeFileSync('src/data/scripts/ja.json', JSON.stringify(ja));

const kanjiOut = kanji.map(([c, en, on, kun, comp, es]) => ({
  id: `kanji-${c}`, text: c, meaning: { en, es }, on, kun, level: 'N5',
  compounds: comp.map(([text, reading, m]) => ({ text, reading, en: m })),
  audio_normal: `ja/kanji/${c}.mp3`, audio_slow: `ja/kanji/${c}_slow.mp3`, glyphs: glyphs(c),
}));
fs.writeFileSync('src/data/kanji-ja.json', JSON.stringify(kanjiOut));

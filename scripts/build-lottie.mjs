// Writes assets/lottie/burst.json: an original star-burst animation. Run with: npm run build:lottie
import fs from 'node:fs';

const FPS = 60, END = 90, N = 10;
const rgb = { violet: [0.424, 0.361, 0.906, 1], coral: [1, 0.42, 0.42, 1], mint: [0.18, 0.835, 0.451, 1], amber: [1, 0.69, 0.125, 1] };
const ease = { i: { x: [0.2], y: [1] }, o: { x: [0.3], y: [0] } };
const kf = (...pairs) => ({ a: 1, k: pairs.map(([t, s], i) => ({ t, s: Array.isArray(s) ? s : [s], ...(i < pairs.length - 1 ? ease : {}) })) });
const st = (k) => ({ a: 0, k });
const tr = { ty: 'tr', p: st([0, 0]), a: st([0, 0]), s: st([100, 100]), r: st(0), o: st(100) };
const layer = (ind, nm, ks, shapes) => ({ ddd: 0, ind, ty: 4, nm, sr: 1, ks: { o: st(100), r: st(0), p: st([100, 100, 0]), a: st([0, 0, 0]), s: st([100, 100, 100]), ...ks }, ao: 0, shapes, ip: 0, op: END, st: 0, bm: 0 });
const star = layer(1, 'star', { s: kf([0, [0, 0, 100]], [22, [120, 120, 100]], [36, [100, 100, 100]]), r: kf([0, -60], [36, 0]) }, [
  { ty: 'gr', nm: 'star', it: [{ ty: 'sr', sy: 1, d: 1, pt: st(5), p: st([0, 0]), r: st(0), or: st(42), ir: st(21), os: st(20), is: st(20) }, { ty: 'fl', c: st(rgb.amber), o: st(100), r: 1 }, tr] },
]);
const dots = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * 2 * Math.PI, at = (r) => [100 + Math.cos(a) * r, 100 + Math.sin(a) * r, 0];
  return layer(i + 2, `dot${i}`, { p: kf([10, at(20)], [50, at(i % 2 ? 88 : 72)]), o: kf([10, 0], [16, 100], [50, 100], [80, 0]) }, [
    { ty: 'gr', nm: 'dot', it: [{ ty: 'el', p: st([0, 0]), s: st(i % 2 ? [12, 12] : [8, 8]) }, { ty: 'fl', c: st(Object.values(rgb)[i % 4]), o: st(100), r: 1 }, tr] },
  ]);
});
fs.mkdirSync('assets/lottie', { recursive: true });
fs.writeFileSync('assets/lottie/burst.json', JSON.stringify({ v: '5.7.0', fr: FPS, ip: 0, op: END, w: 200, h: 200, nm: 'Linglo burst', ddd: 0, assets: [], layers: [star, ...dots] }));

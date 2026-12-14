/** Handwriting check. Reference strokes are 16 points in KanjiVG's 109×109 box. */
export type Pt = [number, number];
export const BOX = 109;

export function resample(pts: Pt[], n = 16): Pt[] {
  if (pts.length === 0) return [];
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = cum[cum.length - 1];
  if (len === 0) return Array.from({ length: n }, () => pts[0]);
  const out: Pt[] = [];
  for (let k = 0, j = 0; k < n; k++) {
    const t = (len * k) / (n - 1);
    while (j < cum.length - 2 && cum[j + 1] < t) j++;
    const f = (t - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push([pts[j][0] + f * (pts[j + 1][0] - pts[j][0]), pts[j][1] + f * (pts[j + 1][1] - pts[j][1])]);
  }
  return out;
}

const meanDist = (a: Pt[], b: Pt[]) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
const centered = (p: Pt[]): Pt[] => {
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length;
  const cy = p.reduce((s, q) => s + q[1], 0) / p.length;
  return p.map(([x, y]) => [x - cx, y - cy]);
};

export type StrokeVerdict = 'ok' | 'reversed' | 'off';
/** Checks one drawn stroke for position, shape and direction. `tolerance` is in box units. */
export function checkStroke(drawn: Pt[], ref: Pt[], tolerance = 18): StrokeVerdict {
  const d = resample(drawn, ref.length);
  if (d.length !== ref.length) return 'off';
  const good = (p: Pt[]) => meanDist(p, ref) < tolerance && meanDist(centered(p), centered(ref)) < tolerance * 0.7;
  if (good(d)) return 'ok';
  return good([...d].reverse()) ? 'reversed' : 'off';
}

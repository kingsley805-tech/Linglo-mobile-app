interface Rect { x: number; y: number; width: number; height: number }

/** Where a tile dropped at (x, y) goes among tiles laid out in rows, in reading order. */
export function dropIndex(rects: Rect[], x: number, y: number, rtl = false) {
  const before = (r: Rect) => y > r.y + r.height || (y >= r.y && (rtl ? x < r.x + r.width / 2 : x > r.x + r.width / 2));
  const i = rects.findIndex((r) => !before(r));
  return i < 0 ? rects.length : i;
}

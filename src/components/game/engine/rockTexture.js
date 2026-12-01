// Paints a plain cartoon rock face onto an offscreen canvas: one flat rock
// colour, a few big soft-edged lighter/darker patches, and a handful of simple
// ledge lines.
//
// The texture tiles seamlessly in the vertical direction so the game can scroll
// it forever: every shape is drawn at y - tileH, y and y + tileH.

const PAL = {
  base: '#a89e97',
  patches: ['#b2a9a2', '#9e938c'],
  ledgeLight: '#c4bab4',
  ledgeDark: '#7d6e6a',
};

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

export function makeRockTexture(width, tileH, res = 2) {
  const canvas = document.createElement('canvas');
  canvas.width = width * res;
  canvas.height = tileH * res;
  const ctx = canvas.getContext('2d');
  ctx.scale(res, res);

  const wrap = (fn) => {
    for (const dy of [-tileH, 0, tileH]) {
      ctx.save();
      ctx.translate(0, dy);
      fn();
      ctx.restore();
    }
  };
  const wrapDy = (a, b) => {
    const d = Math.abs(a - b) % tileH;
    return Math.min(d, tileH - d);
  };

  // flat rock colour
  ctx.fillStyle = PAL.base;
  ctx.fillRect(0, 0, width, tileH);

  // big soft patches: smooth rounded blobs, low contrast
  const patchCount = Math.round((8 * width) / 480);
  for (let i = 0; i < patchCount; i++) {
    const cx = rand(0, width);
    const cy = rand(0, tileH);
    const rx = rand(60, 140);
    const ry = rand(80, 200);
    const n = 7;
    const pts = Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2;
      const r = rand(0.8, 1.1);
      return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
    });
    const color = pick(PAL.patches);
    wrap(() => {
      ctx.fillStyle = color;
      // smooth closed curve through the midpoints
      ctx.beginPath();
      const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      ctx.moveTo(...mid(pts[n - 1], pts[0]));
      for (let k = 0; k < n; k++) {
        const m = mid(pts[k], pts[(k + 1) % n]);
        ctx.quadraticCurveTo(pts[k][0], pts[k][1], m[0], m[1]);
      }
      ctx.fill();
    });
  }

  // a few simple ledges: a gentle curved dark line with a light lip above
  const ledges = [];
  const ledgeTarget = Math.round((8 * width) / 480);
  for (let tries = 0; ledges.length < ledgeTarget && tries < 400; tries++) {
    const len = rand(85, 175);
    const x = rand(10, width - len - 10);
    const y = rand(0, tileH);
    const clash = ledges.some((l) => wrapDy(l.y, y) < 90 && x < l.x + l.len + 60 && x + len + 60 > l.x);
    if (!clash) ledges.push({ x, y, len, sag: rand(-4, 6) });
  }
  for (const { x, y, len, sag } of ledges) {
    // irregular edge: points at uneven spacing with a wandering (not zig-zag)
    // offset, so each ledge has its own natural roughness
    const pts = [];
    let off = 0;
    for (let d = 0; d < len; d += rand(5, 15)) {
      off = off * 0.55 + rand(-1.4, 1.4);
      pts.push([x + d, d / len, off]);
    }
    pts.push([x + len, 1, 0]);
    const yAt = ([, t, o]) => y + Math.sin(t * Math.PI) * sag + o;
    // thickness swells in the middle and thins to a point at both ends
    const thick = (t, max) => max * Math.sin(t * Math.PI) ** 0.7;

    const taperedLine = (dy, max) => {
      ctx.beginPath();
      pts.forEach((p, k) => {
        const py = yAt(p) + dy - thick(p[1], max) / 2;
        k ? ctx.lineTo(p[0], py) : ctx.moveTo(p[0], py);
      });
      for (let k = pts.length - 1; k >= 0; k--) {
        const p = pts[k];
        ctx.lineTo(p[0], yAt(p) + dy + thick(p[1], max) / 2);
      }
      ctx.closePath();
      ctx.fill();
    };
    const lipW = rand(2.2, 3.2);
    const edgeW = rand(3, 4.2);
    wrap(() => {
      ctx.fillStyle = PAL.ledgeLight;
      taperedLine(-3, lipW);
      ctx.fillStyle = PAL.ledgeDark;
      taperedLine(0, edgeW);
    });
  }

  return canvas;
}

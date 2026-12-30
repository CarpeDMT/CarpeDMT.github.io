// The playground as plain shapes, and one question to ask them: how far is this point from the nearest surface, and which way is out?
export const shapes = [];
export const box = (x, y, z, w, h, d, turn = 0, color = '#e8a27c') => shapes.push({ box: 1, x, y, z, w: w / 2, h: h / 2, d: d / 2, c: Math.cos(turn), s: Math.sin(turn), turn, color, R: Math.hypot(w, h, d) / 2 });
export const post = (x, y, z, r, h, color = '#f3dcc0', dome = 0) => shapes.push({ x, y, z, r, h: h / 2, color, dome, R: Math.hypot(r, h / 2) });
const n = [0, 1, 0]; export const out = { d: 0, n };
export function near(px, py, pz) { // the ground is y = 0
  let best = py, nx = 0, ny = 1, nz = 0;
  for (const s of shapes) {
    const X = px - s.x, Y = py - s.y, Z = pz - s.z, reach = best + s.R; if (reach > 0 && X * X + Y * Y + Z * Z > reach * reach) continue;
    if (s.box) {
      const x = X * s.c - Z * s.s, z = X * s.s + Z * s.c, ax = Math.abs(x) - s.w, ay = Math.abs(Y) - s.h, az = Math.abs(z) - s.d; let d, a = 0, b = 0, c = 0;
      if (ax > 0 || ay > 0 || az > 0) { a = Math.max(ax, 0) * Math.sign(x); b = Math.max(ay, 0) * Math.sign(Y); c = Math.max(az, 0) * Math.sign(z); d = Math.hypot(a, b, c) || 1e-9; a /= d; b /= d; c /= d; }
      else { d = Math.max(ax, ay, az); if (d === ax) a = Math.sign(x) || 1; else if (d === ay) b = Math.sign(Y) || 1; else c = Math.sign(z) || 1; }
      if (d < best) { best = d; nx = a * s.c + c * s.s; ny = b; nz = -a * s.s + c * s.c; }
    } else {
      const q = Math.hypot(X, Z) || 1e-9, ar = q - s.r, ay = Math.abs(Y) - s.h; let d, a = 0, b = 0;
      if (ar > 0 || ay > 0) { a = Math.max(ar, 0); b = Math.max(ay, 0) * Math.sign(Y); d = Math.hypot(a, b) || 1e-9; a /= d; b /= d; } else { d = Math.max(ar, ay); if (d === ar) a = 1; else b = Math.sign(Y) || 1; }
      if (d < best) { best = d; nx = a * X / q; ny = b; nz = a * Z / q; }
    }
  }
  n[0] = nx; n[1] = ny; n[2] = nz; out.d = best; return best;
}
near.n = n;

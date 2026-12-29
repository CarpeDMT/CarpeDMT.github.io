import * as THREE from 'three';
// Doors, coffin lids and the saloon's batwings. The ambush doors follow the curves from the Unity timelines: degrees and seconds
// (b2 is quicker than in Unity, because here he comes straight through it).
// Sprung ones are only ever moved by whoever walks through: an invisible capsule follows the actor and shoves the door, like the original.
const KEYS = { c2: [[114, 114], 2.33], b1: [[153], .52], b2: [[173, 173], .9], l2: [[171, 119], 1.02], v: [[144, 144], .78], j: [[165], .55] }, R = .3, deg = Math.PI / 180;
export function hinges(doors, creak, flap) {
  const live = {}, leaves = Object.entries(doors).flatMap(([key, list]) => list.map(([q, s, len], i) => { q.updateWorldMatrix(true, false); const w = v => v.transformDirection(q.matrixWorld);
    return { key, q, s, len, i, a: 0, w: 0, h: new THREE.Vector3().setFromMatrixPosition(q.matrixWorld), u: w(new THREE.Vector3(-s, 0, 0)), n: w(new THREE.Vector3(0, 0, 1)) }; })), v = new THREE.Vector3();
  const shove = (l, p, dt) => { // turn the leaf just far enough that it clears the capsule
    v.copy(p).sub(l.h); const x = v.dot(l.u), y = v.dot(l.n), r = Math.hypot(x, y); if (r > l.len + R || r < .01) return; const mid = Math.atan2(y, x), half = r > l.len ? Math.acos(Math.min(1, (r * r + l.len * l.len - R * R) / (2 * r * l.len))) : Math.asin(Math.min(1, R / r));
    if (Math.abs(l.a - mid) >= half) return; const to = Math.max(-2.6, Math.min(2.9, l.a >= mid ? mid + half : mid - half)); if (Math.abs(l.a) < .05) creak(l.key, l.h); l.w = Math.max(-7, Math.min(7, (to - l.a) / dt)); l.a = to; };
  return {
    leaves, open(k) { live[k] = 0; for (const l of leaves) if (l.key === k) l.a = l.w = 0; }, shut() { for (const k in live) delete live[k]; for (const l of leaves) l.a = l.w = 0; },
    update(dt, who, running) {
      if (running) for (const k in live) live[k] += dt;
      for (const l of leaves) {
        const on = live[l.key], K = KEYS[l.key], n = Math.max(1, Math.ceil(dt / .009)), h = dt / n;
        if (K) { if (on === undefined) { l.a = 0; } else { const f = Math.min(1, on / K[1]), to = K[0][l.i] * deg * f * f * (3 - 2 * f); l.a = Math.max(l.a, to); if (who) shove(l, who, dt); if (l.a < to) l.a = to; } }
        else for (let i = 0; i < n; i++) { const was = l.a; l.w += (-26 * l.a - 1.5 * l.w) * h; l.a += l.w * h; if (who && on !== undefined) shove(l, who, h); if (was * l.a < 0 && Math.abs(l.w) > 1.2) flap(l.h, Math.abs(l.w)); }
        l.q.rotation.y = l.s * l.a;
      }
    },
  };
}

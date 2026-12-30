/*! Arm movement after GorillaLocomotion, https://github.com/Another-Axiom/GorillaLocomotion
MIT License. Copyright (c) 2021 Another-Axiom
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
import { near, out } from './solid.js';
// You have no legs. A hand that meets something solid stays put, and whatever your arm does next moves you instead.
// The headset and the phone both end up here: each only has to say where the head and hands want to be, relative to `pos`.
const V = (x = 0, y = 0, z = 0) => ({ x, y, z }), sub = (a, b) => V(a.x - b.x, a.y - b.y, a.z - b.z), sum = (a, b, k = 1) => V(a.x + b.x * k, a.y + b.y * k, a.z + b.z * k), len = a => Math.hypot(a.x, a.y, a.z), dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z, set = (a, b) => { a.x = b.x; a.y = b.y; a.z = b.z; };
const HAND = .05, HEAD = .17, HIPS = .2, DROP = .42, G = 9.8;
export const FLOOR = DROP + HIPS; // how high the head rides when you're sat on the ground
function cast(p, r, d) { // slide a ball along d until it touches something
  const L = len(d); if (L < 1e-7) return; const u = sum(V(), d, 1 / L); let t = 0;
  for (let i = 0; i < 48; i++) { const q = sum(p, u, t), gap = near(q.x, q.y, q.z) - r; if (gap < .0015) { const n = V(...out.n); if (dot(u, n) < 0) return { at: q, n }; t += .008; } else t += gap; if (t >= L) return; }
}
function move(p, r, d, slip) { // the same, then a little slide along whatever it hit
  const hit = cast(p, r, d); if (!hit) { if (r === HAND && near(p.x, p.y, p.z) - r < .004) { const q = sum(p, d); if (near(q.x, q.y, q.z) - r < .017) return { ...p }; } return; }
  const rest = sub(sum(p, d), hit.at), along = sum(rest, hit.n, -dot(rest, hit.n)), s = sum(V(), along, slip), again = cast(hit.at, r, s); return again ? again.at : sum(hit.at, s);
}
export function player({ jump = 1.1, top = 6.5, limit = .3, grip = false } = {}) {
  const me = { pos: V(0, FLOOR, 0), vel: V(), head: V(0, FLOOR, 0), grounded: false, tune: { jump, top, limit, grip }, hands: [0, 1].map(() => ({ at: V(), touching: false, on: true, plant: 0 })) }, past = [];
  const throwSpeed = () => { let t = 0, m = V(); for (const p of past) { t += p[0]; m = sum(m, p[1]); } return t ? sum(V(), m, 1 / t) : m; };
  // turning your view turns the run-up with it
  me.turn = a => { const c = Math.cos(a), s = Math.sin(a), T = v => { const x = v.x * c + v.z * s; v.z = v.z * c - v.x * s; v.x = x; }; past.forEach(p => T(p[1])); if (!me.hands.some(h => h.touching)) T(me.vel); };
  me.reset = (head, hands) => { me.vel = V(); past.length = 0; me.head = sum(me.pos, head); me.hands.forEach((h, i) => { h.at = sum(me.pos, hands[i]); h.touching = false; }); };
  // head, hands: offsets from pos. A hand that's `on: false` passes through things.
  me.step = (dt, head, hands) => {
    const { jump, top, limit, grip } = me.tune, start = { ...me.pos }, H = me.hands, down = V(0, -2 * G * dt * dt, 0), want = i => { const d = sub(hands[i], head), l = len(d); return sum(me.pos, l > 1.5 ? sum(head, d, 1.5 / l) : hands[i]); }, push = [V(), V()], hit = [false, false];
    H.forEach((h, i) => {
      if (hands[i].on === false) h.spent = false; if (grip && !h.on) h.at = sum(me.pos, head); h.on = hands[i].on !== false && !h.spent; if (!h.on) { h.touching = false; return; } const w = want(i);
      if (grip && h.touching) { push[i] = sub(h.at, sum(me.pos, sum(h.hold, sub(hands[i].goal, h.ref)))); hit[i] = true; return; } // on a phone a planted hand holds on until you lift your thumb, and only the drag after that counts
      const f = move(h.at, HAND, sum(sub(w, h.at), down), .001); if (f && grip) { h.at = f; h.hold = sub(f, me.pos); h.ref = { ...hands[i].goal }; h.power = len(sub(w, f)); hit[i] = true; } else if (f) { push[i] = sub(h.touching ? h.at : f, w); hit[i] = true; }
    });
    const both = (hit[0] || H[0].touching) && (hit[1] || H[1].touching); let go = sum(push[0], push[1]); if (both) go = sum(V(), go, .5);
    if (hit[0] || hit[1]) me.vel = V();
    const headTo = sum(sum(me.pos, head), go), f = move(me.head, HEAD, sub(headTo, me.head), grip ? 1 : .03); if (f) go = sub(f, sum(me.pos, head)); set(me.pos, sum(me.pos, go));
    H.forEach((h, i) => {
      const was = h.touching; if (!h.on) { h.at = want(i); return; } const w = want(i);
      if (grip && hit[i]) { h.touching = len(sub(h.at, sum(me.pos, head))) < 1.9; } else { const f = move(h.at, HAND, sub(w, h.at), both ? .03 : .001); if (f) { h.at = f; hit[i] = true; } else h.at = w; h.touching = hit[i]; }
      if (h.touching && len(sub(want(i), h.at)) > 1 && !grip) { const hd = sum(me.pos, head); if (!cast(hd, HAND, sub(want(i), hd))) { h.at = want(i); h.touching = false; } }
      if (h.touching && !was) h.plant = Math.min(1, .25 + (h.power || len(push[i])) * 6);
    });
    const held = H.some(h => h.touching);
    if (!held) { me.vel.y -= G * dt; set(me.pos, sum(me.pos, me.vel, dt)); }
    // the body: two balls that can't be inside anything
    me.grounded = false; for (let k = 0; k < 4; k++) for (const [dy, r] of [[0, HEAD], [-DROP, HIPS]]) { const x = me.pos.x + head.x, y = me.pos.y + head.y + dy, z = me.pos.z + head.z, gap = near(x, y, z) - r; if (gap < 0) { const n = V(...out.n); set(me.pos, sum(me.pos, n, -gap)); const into = dot(me.vel, n); if (into < 0) me.vel = sum(me.vel, n, -into); if (n.y > .6) me.grounded = true; } }
    if (me.grounded && !held) { const k = Math.exp(-dt * 5); me.vel.x *= k; me.vel.z *= k; }
    past.push([dt, sub(me.pos, start)]); let t = 0; for (const p of past) t += p[0]; while (past.length > 2 && t - past[0][0] > .085) t -= past.shift()[0];
    if (held) { const v = throwSpeed(), s = len(v); me.vel = s > limit ? sum(V(), v, Math.min(jump, top / s)) : V();
      // a hard push carries on without your hands. A phone's grip lets go the moment the stroke runs out, and that thumb has to lift before it grabs again
      if (!grip) set(me.pos, sum(me.pos, me.vel, dt)); else if (s > 1.6 && len(past[past.length - 1][1]) / dt < s * .35) H.forEach(h => { if (h.touching) { h.touching = false; h.spent = true; } }); }
    me.head = sum(me.pos, head); me.held = held;
  };
  return me;
}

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
function glide(p, d) { // a free hand never catches: it runs along whatever it meets
  let hit, n; for (let i = 0; i < 3; i++) { hit = cast(p, HAND, d); if (!hit) return { at: sum(p, d), n }; n = hit.n; d = sub(sum(p, d), hit.at); d = sum(d, n, -dot(d, n)); p = sum(hit.at, n, .001); }
  return { at: p, n };
}
export function player({ jump = 1.1, top = 6.5, limit = .3, grip = false, slide = 5 } = {}) {
  const me = { pos: V(0, FLOOR, 0), vel: V(), head: V(0, FLOOR, 0), grounded: false, tune: { jump, top, limit, grip, slide }, hands: [0, 1].map(() => ({ at: V(), touching: false, on: true, plant: 0, held: false, v: V(), run: V() })) }, past = []; let last, lag = V(), lagV = V(), refit = false;
  const throwSpeed = () => { let t = 0, m = V(); for (const p of past) { t += p[0]; m = sum(m, p[1]); } return t ? sum(V(), m, 1 / t) : m; };
  // turning your view turns the run-up with it
  me.turn = a => { const c = Math.cos(a), s = Math.sin(a), T = v => { const x = v.x * c + v.z * s; v.z = v.z * c - v.x * s; v.x = x; }; past.forEach(p => T(p[1])); if (!me.tune.grip) { me.hands.forEach(h => { T(h.v); T(h.run); }); T(me.vel); T(lagV); last = null; refit = true; } else if (!me.hands.some(h => h.touching)) T(me.vel); };
  me.reset = (head, hands) => { me.vel = V(); past.length = 0; last = null; lag = V(); lagV = V(); me.head = sum(me.pos, head); me.hands.forEach((h, i) => { h.at = sum(me.pos, hands[i]); h.touching = h.held = false; h.v = V(); }); };
  // the body: two balls that can't be inside anything
  const solid = head => { me.grounded = false; for (let k = 0; k < 4; k++) for (const [dy, r] of [[0, HEAD], [-DROP, HIPS]]) { const x = me.pos.x + head.x, y = me.pos.y + head.y + dy, z = me.pos.z + head.z, gap = near(x, y, z) - r; if (gap < 0) { const n = V(...out.n); set(me.pos, sum(me.pos, n, -gap)); const into = dot(me.vel, n); if (into < 0) me.vel = sum(me.vel, n, -into); if (n.y > .6) me.grounded = true; } } };
  const remember = (dt, start) => { past.push([dt, sub(me.pos, start)]); let t = 0; for (const p of past) t += p[0]; while (past.length > 2 && t - past[0][0] > .085) t -= past.shift()[0]; };
  // The headset. Your speed is always yours: a free hand can only push it up, sideways or against you, and slides when it isn't pushing. A squeezed hand holds on.
  const free = (dt, head, hands) => {
    const { jump, top, limit, slide } = me.tune, H = me.hands, start = { ...me.pos }, want = i => sum(me.pos, hands[i]);
    H.forEach((h, i) => { if (last) { const v = sum(V(), sub(hands[i], last[i]), 1 / dt); h.v = sum(h.v, sub(v, h.v), 1 - Math.exp(-dt / .022)); } }); last = hands.map(h => ({ ...h }));
    const before = H.some(h => h.held); let change = refit; refit = false;
    H.forEach((h, i) => {
      const squeeze = hands[i].on !== false && hands[i].squeeze;
      if (h.held && (!squeeze || len(sub(sum(h.at, h.fix), sum(me.pos, hands[i]))) > .9)) { h.held = false; change = true; }
      else if (!h.held && squeeze) { const gap = near(h.at.x, h.at.y, h.at.z) - HAND; if (gap < .1) { h.at = sum(h.at, V(...out.n), -gap); h.held = h.touching = change = true; h.plant = Math.min(1, .5 + len(me.vel) * .1); } }
    });
    const held = H.some(h => h.held);
    if (before && !held) { const v = throwSpeed(), l = len(v); me.vel = l > limit ? sum(V(), v, Math.min(jump, top / l)) : V(); }
    if (held && change) { if (!before) lagV = { ...me.vel }; lag = V(); H.forEach((h, i) => { if (h.held) h.fix = sub(want(i), h.at); }); } // whatever changed, carry on from exactly here
    if (held) { // your arms move you one to one, and a grab at speed gives a little before it holds
      let to = V(), n = 0; H.forEach((h, i) => { if (h.held) { to = sum(to, sub(sum(h.at, h.fix), hands[i])); n++; } }); to = sum(V(), to, 1 / n);
      const w = 13, a = sum(sum(V(), lag, -w * w), lagV, -2 * w); lagV = sum(lagV, a, dt); lag = sum(lag, lagV, dt); const at = sum(me.pos, head), d = sub(sum(to, lag), me.pos), f = move(at, HEAD, d, 1); set(me.pos, f ? sub(f, head) : sum(me.pos, d)); me.vel = V();
    } else { me.vel.y -= G * dt; set(me.pos, sum(me.pos, me.vel, dt)); }
    solid(head); const down = me.grounded;
    H.forEach((h, i) => {
      h.on = hands[i].on !== false; if (h.held) return; if (!h.on) { h.at = want(i); h.touching = false; return; }
      const g = glide(h.at, sub(want(i), h.at)); h.at = g.at; if (!g.n) { if (!h.touching || near(h.at.x, h.at.y, h.at.z) - HAND > .07) { h.touching = false; return; } g.n = V(...out.n); } // a stroke keeps its bite a little way off the surface, since the push has already lifted you
      const n = g.n, e = sub(h.at, want(i)), u = sum(V(), h.v, -1), up = dot(u, n), into = dot(me.vel, n); if (!h.touching) { h.touching = true; h.run = { ...me.vel }; h.plant = Math.min(1, .1 + Math.max(0, up - into) * .16); }
      if (len(e) > .6) { const hd = sum(me.pos, head), d = sub(want(i), hd); if (!cast(hd, HAND, d)) { h.at = want(i); h.touching = false; return; } }
      if (held) return;
      const f = move(sum(me.pos, head), HEAD, e, 1); set(me.pos, f ? sub(f, head) : sum(me.pos, e));
      const lift = up > limit && len(e) > 1e-4 ? Math.min(up * jump, top) : 0; if (lift > into) me.vel = sum(me.vel, n, lift - into);
      // the stroke along the surface: floors give full traction, walls only as much as you press on them
      const along = sum(u, n, -up), l = len(along); if (l < .15) return; const way = sum(V(), along, 1 / l), now = dot(me.vel, way), aim = Math.min(top, l * jump + Math.max(0, dot(h.run, way)) * (l > 1 ? .25 : 0)); if (now >= aim) return;
      const bite = (n.y > .5 ? 1 : Math.max(0, Math.min(.8, up))) * (now < -.4 ? Math.min(1, l / 2) ** 2 : 1); me.vel = sum(me.vel, way, Math.min(aim - now, 80 * bite * dt));
    });
    solid(head); me.grounded ||= down; if (me.grounded && !held) { const v = Math.hypot(me.vel.x, me.vel.z), k = v ? Math.max(0, v * Math.exp(-dt * slide) - .5 * dt) / v : 0; me.vel.x *= k; me.vel.z *= k; }
    remember(dt, start); me.head = sum(me.pos, head); me.held = held;
  };
  let old; const mix = (a, b, k) => ({ ...b, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });
  // head, hands: offsets from pos. A hand that's `on: false` passes through things.
  me.step = (dt, head, hands) => {
    if (!me.tune.grip) { const n = Math.ceil(dt / .015), was = last && old || { head, hands }; for (let k = 1; k <= n; k++) free(dt / n, mix(was.head, head, k / n), hands.map((h, i) => mix(was.hands[i], h, k / n))); old = { head: { ...head }, hands: hands.map(h => ({ ...h })) }; return; }
    const { jump, top, limit } = me.tune, start = { ...me.pos }, H = me.hands, down = V(0, -2 * G * dt * dt, 0), want = i => { const d = sub(hands[i], head), l = len(d); return sum(me.pos, l > 1.5 ? sum(head, d, 1.5 / l) : hands[i]); }, push = [V(), V()], hit = [false, false];
    H.forEach((h, i) => {
      if (hands[i].on === false) h.spent = false; if (!h.on) h.at = sum(me.pos, head); h.on = hands[i].on !== false && !h.spent; if (!h.on) { h.touching = false; return; } const w = want(i);
      if (h.touching) { push[i] = sub(h.at, sum(me.pos, sum(h.hold, sub(hands[i].goal, h.ref)))); hit[i] = true; return; } // on a phone a planted hand holds on until you lift your thumb, and only the drag after that counts
      const f = move(h.at, HAND, sum(sub(w, h.at), down), .001); if (f) { h.at = f; h.hold = sub(f, me.pos); h.ref = { ...hands[i].goal }; h.power = len(sub(w, f)); hit[i] = true; }
    });
    const both = (hit[0] || H[0].touching) && (hit[1] || H[1].touching); let go = sum(push[0], push[1]); if (both) go = sum(V(), go, .5);
    if (hit[0] || hit[1]) me.vel = V();
    const headTo = sum(sum(me.pos, head), go), f = move(me.head, HEAD, sub(headTo, me.head), 1); if (f) go = sub(f, sum(me.pos, head)); set(me.pos, sum(me.pos, go));
    H.forEach((h, i) => {
      const was = h.touching; if (!h.on) { h.at = want(i); return; } const w = want(i);
      if (hit[i]) { h.touching = len(sub(h.at, sum(me.pos, head))) < 1.9; } else { const f = move(h.at, HAND, sub(w, h.at), both ? .03 : .001); if (f) { h.at = f; hit[i] = true; } else h.at = w; h.touching = hit[i]; }
      if (h.touching && !was) h.plant = Math.min(1, .25 + (h.power || len(push[i])) * 6);
    });
    const held = H.some(h => h.touching);
    if (!held) { me.vel.y -= G * dt; set(me.pos, sum(me.pos, me.vel, dt)); }
    solid(head); if (me.grounded && !held) { const k = Math.exp(-dt * me.tune.slide); me.vel.x *= k; me.vel.z *= k; }
    remember(dt, start);
    if (held) { const v = throwSpeed(), s = len(v); me.vel = s > limit ? sum(V(), v, Math.min(jump, top / s)) : V();
      // a phone's grip lets go the moment the stroke runs out, and that thumb has to lift before it grabs again
      if (s > 1.6 && len(past[past.length - 1][1]) / dt < s * .35) H.forEach(h => { if (h.touching) { h.touching = false; h.spent = true; } }); }
    me.head = sum(me.pos, head); me.held = held;
  };
  return me;
}

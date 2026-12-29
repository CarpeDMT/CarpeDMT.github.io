import * as THREE from 'three';
import { revolver, add, toon } from './gun.js';
// The quickdraw: a view from the hip with the gun holstered and a twitchy hand over it, and the rubber arm it ends up on.
const H = Math.PI / 2, cap = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10), mix = (a, b, k) => a + (b - a) * k;
// a tube through four points that can be bent every frame
export function rubber(color, r0, r1) {
  const N = 16, M = 10, geo = new THREE.BufferGeometry(), pos = new Float32Array((N + 1) * (M + 1) * 3), nor = new Float32Array(pos.length), idx = []; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j; idx.push(a, a + 1, a + M + 1, a + 1, a + M + 2, a + M + 1); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setIndex(idx); const out = geo.clone(), g = new THREE.Group(), a = new THREE.Mesh(geo, toon(color)), b = new THREE.Mesh(out, new THREE.MeshBasicMaterial({ color: '#1c100c', side: THREE.BackSide })); a.frustumCulled = b.frustumCulled = false; g.add(a, b);
  const pts = [0, 1, 2, 3].map(() => new THREE.Vector3()), curve = new THREE.CatmullRomCurve3(pts), p = new THREE.Vector3(), t = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), up = new THREE.Vector3(.2, 1, .3).normalize(), po = out.attributes.position.array;
  g.bend = (A, B, C, D) => { [A, B, C, D].forEach((v, i) => pts[i].copy(v)); for (let i = 0; i <= N; i++) { const k = i / N; curve.getPoint(k, p); curve.getTangent(k, t); u.crossVectors(up, t).normalize(); w.crossVectors(t, u); const r = mix(r0, r1, k); for (let j = 0; j <= M; j++) { const q = j / M * Math.PI * 2, c = Math.cos(q), s = Math.sin(q), o = (i * (M + 1) + j) * 3; for (const [n, e] of [[0, 'x'], [1, 'y'], [2, 'z']]) { const d = u[e] * c + w[e] * s; nor[o + n] = d; pos[o + n] = p[e] + d * r; po[o + n] = p[e] + d * (r + .006); } } } for (const e of [geo.attributes.position, geo.attributes.normal, out.attributes.position]) e.needsUpdate = true; };
  return g;
}
// the arm in first person: pinned at the shoulder and the wrist, with two loose joints that sag and swing after them
export function arm() {
  const g = rubber('#a83a2c', .085, .05), S = new THREE.Vector3(), W = new THREE.Vector3(), n = [0, 1].map(() => ({ p: new THREE.Vector3(.3, -.5, -.2), v: new THREE.Vector3() })), at = new THREE.Vector3();
  g.follow = (dt, gun, narrow) => { S.set(narrow ? .14 : .72, -.62, -.3); gun.updateWorldMatrix(true, true); gun.arm.getWorldPosition(W); const m = Math.ceil(dt / .012) || 1, h = dt / m; for (let i = 0; i < m; i++) n.forEach((q, k) => { at.lerpVectors(S, W, (k + 1) / 3); at.y -= .07; at.sub(q.p).multiplyScalar(150); q.v.addScaledVector(at, h).multiplyScalar(Math.exp(-9 * h)); q.p.addScaledVector(q.v, h); }); g.bend(S, n[0].p, n[1].p, W); }; return g;
}
// the western shot: from behind him, with whoever he's facing in the gap between his ribs and his bent arm
const V = (...a) => new THREE.Vector3(...a), CROOK = {
  wide: { body: V(-.56, -.14, -.95), hand: V(-.1, -.2, -.84), shoulder: V(-.36, .62, -.95), upper: V(.28, .5, -.92), elbow: V(.52, -.02, -.86), reach: 1.4 },
  tall: { body: V(-.42, -.14, -.95), hand: V(-.02, -.2, -.84), shoulder: V(-.3, .95, -.95), upper: V(.16, .72, -.92), elbow: V(.34, .06, -.86), reach: 1.15 } };
export function hipView() {
  const root = new THREE.Group(), jean = toon('#3d5a86'), vest = toon('#6b4630'), hide = toon('#7a4a28'), dark = toon('#4a2a18'), brass = toon('#f0b440'), skin = toon('#c98a5e'), cuff = toon('#a83a2c');
  // his whole right side: leg, belt, vest
  const side = new THREE.Group(); side.position.set(-.33, 0, -.78); root.add(side);
  add(side, new THREE.CylinderGeometry(.2, .15, .95, 20), jean, [0, -.5, 0], [0, 0, .04]); add(side, new THREE.CylinderGeometry(.27, .205, 1.3, 20), vest, [0, .66, 0]); add(side, new THREE.CylinderGeometry(.215, .222, .085, 24), dark, [0, -.02, 0], [0, 0, -.1]);
  for (let i = 0; i < 9; i++) { const a = -.7 + i * .3; add(side, new THREE.CylinderGeometry(.009, .009, .05, 8), brass, [Math.cos(a) * .226, -.02 - Math.cos(a) * .022, Math.sin(a) * .226], [0, 0, 0], .003); }
  const rig = new THREE.Group(); rig.position.set(.235, -.1, .05); rig.rotation.set(.1, -.12, .06); side.add(rig);
  add(rig, new THREE.CylinderGeometry(.06, .04, .3, 14), hide, [0, -.16, 0]); add(rig, new THREE.BoxGeometry(.02, .2, .1), hide, [-.045, .04, 0]); add(rig, new THREE.TorusGeometry(.061, .009, 6, 18), dark, [0, -.04, 0], [H, 0, 0], .003); add(rig, new THREE.SphereGeometry(.014, 8, 6), brass, [.055, -.1, .02], [0, 0, 0], .003);
  const gun = revolver(); gun.hand.visible = false; gun.root.rotation.set(-H, 0, 0); rig.add(gun.root);
  // an open hand. The fingers hang down and can't keep still.
  const hand = new THREE.Group(); root.add(hand); hand.scale.setScalar(.86); add(hand, cap(.04, .05), skin, [0, 0, 0], [0, 0, 0]);
  const fingers = [-.036, -.012, .012, .034].map((z, i) => { const f = new THREE.Group(); f.position.set(0, -.05, z); hand.add(f); add(f, cap(.0125, .035), skin, [0, -.025, 0], [0, 0, 0], .004); const t = new THREE.Group(); t.position.y = -.052; f.add(t); add(t, cap(.0115, .028), skin, [0, -.018, 0], [0, 0, 0], .004); f.tip = t; f.i = i; return f; }), thumb = new THREE.Group(); thumb.position.set(-.02, -.005, -.045); hand.add(thumb); add(thumb, cap(.013, .045), skin, [0, -.025, -.012], [.5, 0, 0], .004); add(hand, new THREE.CylinderGeometry(.05, .044, .08, 14), cuff, [.012, .085, .01], [0, 0, -.12]);
  const sleeve = rubber('#a83a2c', .075, .046); root.add(sleeve); const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), D = new THREE.Vector3(), grip = new THREE.Vector3(), home = new THREE.Vector3(), v = new THREE.Vector3(); let on = 0, time = 0;
  return { root, gun,
    // slide: how far the gun is out of the leather, 0 to 1. sway: which way the hand is being yanked. hot: they've said draw.
    update(dt, slide, sway, hot, ammo, crook = 0, narrow = false) {
      const F = CROOK[narrow ? 'tall' : 'wide']; time += dt; side.position.set(narrow ? -.33 : -.43, 0, -.78).lerp(F.body, crook); on = mix(on, slide > .02 ? 1 : 0, 1 - Math.exp(-dt * (slide > .02 ? 34 : 9))); gun.root.position.set(0, .06 + slide * .2, 0); gun.update(dt, ammo, false); root.updateWorldMatrix(true, true);
      grip.set(.03, -.045, .115); gun.root.localToWorld(grip); root.worldToLocal(grip); const j = hot ? 2.2 : 1; home.set(.15, .1, -.6).lerp(F.hand, crook); home.add(v.set(Math.sin(time * 1.7) * .006, Math.sin(time * 2.3) * .008 * j, Math.sin(time * 1.1) * .01)); v.lerpVectors(home, grip, on); v.x += sway * .05; hand.position.copy(v); hand.rotation.set(mix(.1, .5, on), 0, mix(.25 - crook * F.reach, -.15, on) + sway * .4);
      for (const f of fingers) { const w = Math.sin(time * (hot ? 17 : 7) - f.i * 1.1), c = mix(.12 + w * .13 * j, 1.15, on); f.rotation.set(mix((f.i - 1.5) * -.12, 0, on), 0, -c); f.tip.rotation.z = -c * .9; } thumb.rotation.z = mix(.2, -.7, on);
      A.set(.5, .62, -.25); D.set(.014, .098, .01).applyEuler(hand.rotation).add(hand.position); B.lerpVectors(A, D, .4).add(C.set(.07, .02, .05)); C.lerpVectors(A, D, .75).add(v.set(.035, .03, .02));
      if (crook) { const b = Math.sin(time * 1.4) * .006; A.lerp(F.shoulder, crook); B.lerp(v.copy(F.upper).setY(F.upper.y + b), crook); C.lerp(v.copy(F.elbow).setY(F.elbow.y + b), crook); }
      sleeve.bend(A, B, C, D);
    } };
}

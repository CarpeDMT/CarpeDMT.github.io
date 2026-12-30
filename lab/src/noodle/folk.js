import * as THREE from 'three';
import { rubber } from '../draw.js';
import { add, toon } from '../gun.js';
// Whoever lives here: a round head, a gumdrop body and noodle arms. You and Nico are the same doll.
export const SKIN = '#ffd3a8', SHIRT = '#e8543a', CREAM = '#ffe9c9', INK = '#2a1020', H = Math.PI / 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z), cap = (a, b) => new THREE.CapsuleGeometry(a, b, 3, 8), ball = (r, a = 24, b = 16) => new THREE.SphereGeometry(r, a, b);
// toon shading plus a hard-edged light around the silhouette
export const rim = (color, glow = '#fff3c4', power = .75) => { const m = toon(color), g = new THREE.Color(glow); m.onBeforeCompile = s => { s.uniforms.glow = { value: g }; s.uniforms.power = { value: power }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 glow; uniform float power;').replace('#include <opaque_fragment>', 'float edge = 1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.); outgoingLight = mix(outgoingLight, glow, smoothstep(.6, .66, edge + normal.y * .08) * power);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'rim'; return m; };
const skin = rim(SKIN), shirt = rim(SHIRT, '#ffb27a'), cream = rim(CREAM), ink = new THREE.MeshBasicMaterial({ color: INK }), white = new THREE.MeshBasicMaterial({ color: '#fff' });
export function limb(side) {
  const tube = rubber(SHIRT, .06, .042), hand = new THREE.Group(); tube.children[0].material = shirt;
  add(hand, cap(.036, .035), skin, [0, .005, -.02], [H, 0, 0], .005); for (let i = 0; i < 4; i++) add(hand, cap(.0125, .05), skin, [(i - 1.5) * .024, 0, -.085 - (i === 1 || i === 2 ? .008 : 0)], [H, 0, (i - 1.5) * -.16], .004); add(hand, cap(.013, .035), skin, [-side * .048, -.002, -.025], [H, 0, side * .8], .004); add(hand, new THREE.CylinderGeometry(.05, .046, .05, 12), cream, [0, .005, .05], [H, 0, 0], .005);
  return { side, tube, hand, mid: [0, 1].map(() => ({ p: V(), v: V() })), at: V(), n: V(0, 1, 0), q: new THREE.Quaternion() };
}
const T = V(), W = V();
export function sway(a, S, dt, yaw, fresh) { // shoulder to hand, with two loose joints that sag and swing after them
  W.set(0, .005, .07).applyQuaternion(a.hand.quaternion).add(a.hand.position);
  const m = Math.ceil(dt / .012) || 1, k = dt / m; a.mid.forEach((j, i) => { for (let s = 0; s < m; s++) { T.lerpVectors(S, W, (i + 1) / 3); T.y -= .05; T.x += a.side * .07 * Math.cos(yaw); T.z -= a.side * .07 * Math.sin(yaw); if (fresh) { j.p.copy(T); j.v.set(0, 0, 0); } T.sub(j.p).multiplyScalar(210); j.v.addScaledVector(T, k).multiplyScalar(Math.exp(-13 * k)); j.p.addScaledVector(j.v, k); } if (j.p.distanceTo(T.lerpVectors(S, W, (i + 1) / 3)) > .5) j.p.copy(T); }); a.tube.bend(S, a.mid[0].p, a.mid[1].p, W);
}
export function doll() { // everything looks down -z. The face is its own piece, so it can slide around the head
  const root = new THREE.Group(), head = new THREE.Group(), face = new THREE.Group(), body = new THREE.Group(); root.add(head, body); head.add(face);
  add(head, ball(.165, 32, 22), skin, [0, 0, 0], [0, 0, 0], .008); const curl = new THREE.Group(); curl.position.set(0, .16, 0); add(curl, new THREE.TorusGeometry(.03, .011, 8, 16, 4.6), shirt, [.012, .028, 0], [0, 0, 2.6], .004); head.add(curl);
  const eyes = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .06, .028, -.143); e.rotation.y = -s * .3; add(e, ball(.04, 18, 12).scale(.88, 1.25, .4), white, [0, 0, 0], [0, 0, 0], .005); const p = new THREE.Mesh(ball(.021, 14, 10).scale(1, 1.3, .4), ink); p.position.set(-s * .007, -.003, -.013); e.add(p); const g = new THREE.Mesh(ball(.007, 8, 6), white); g.position.set(.005, .011, -.021); e.add(g); face.add(e); const b = add(face, cap(.007, .035), ink, [s * .064, .098, -.137], [.4, 0, H - s * .12], 0); return { e, b }; });
  add(face, ball(.021, 14, 10), rim('#ff9d85'), [0, -.018, -.172], [0, 0, 0], .004); for (const s of [-1, 1]) { const c = new THREE.Mesh(ball(.024, 12, 8).scale(1, .65, .25), new THREE.MeshBasicMaterial({ color: '#ff9f8f' })); c.position.set(s * .104, -.034, -.124); c.rotation.y = -s * .7; face.add(c); }
  const mouth = new THREE.Group(); mouth.position.set(0, -.068, -.147); mouth.rotation.x = -.42; face.add(mouth); const smile = new THREE.Mesh(new THREE.TorusGeometry(.034, .006, 6, 16, Math.PI * .8), ink); smile.rotation.z = Math.PI * 1.1; smile.position.y = .02; const open = new THREE.Mesh(ball(.03, 16, 10).scale(1, 1, .3), ink); const tongue = new THREE.Mesh(ball(.019, 12, 8).scale(1, .6, .3), new THREE.MeshBasicMaterial({ color: '#ff6f7d' })); tongue.position.set(0, -.013, -.006); open.add(tongue); mouth.add(smile, open);
  const P = [[.001, -.22], [.15, -.22], [.192, -.19], [.2, -.14], [.192, -.05], [.178, .05], [.15, .12], [.1, .18], [.001, .2]].map(p => new THREE.Vector2(...p)); add(body, new THREE.LatheGeometry(new THREE.SplineCurve(P).getPoints(28), 26), shirt, [0, 0, 0], [0, 0, 0], .008); add(body, new THREE.TorusGeometry(.098, .028, 10, 24), cream, [0, .17, 0], [H, 0, 0], .006); for (let i = 0; i < 2; i++) add(body, ball(.017, 10, 8), cream, [0, .05 - i * .1, -.168 - i * .027], [0, 0, 0], .004);
  add(body, new THREE.CylinderGeometry(.05, .06, .13, 14), skin, [0, .235, 0], [0, 0, 0], .006);
  let blink = 2, talk = 0; return { root, head, face, body, curl, eyes, say: k => talk = k, worn: {},
    live(dt) { blink -= dt; if (blink < 0) blink = 1.5 + Math.random() * 3.5; const c = blink < .13 ? .12 : 1; eyes.forEach(({ e }) => e.scale.y += (c - e.scale.y) * Math.min(1, dt * 45)); talk *= Math.exp(-dt * 11); open.scale.set(.6 + talk * .5, Math.max(.001, talk), 1); open.visible = talk > .08; smile.visible = !open.visible; } };
}

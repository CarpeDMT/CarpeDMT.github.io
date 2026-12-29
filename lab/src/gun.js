import * as THREE from 'three';
const ink = new THREE.MeshBasicMaterial({ color: '#1c100c', side: THREE.BackSide });
export const toon = c => new THREE.MeshToonMaterial({ color: c });
export const add = (p, geo, m, [x, y, z], [rx, ry, rz] = [0, 0, 0], line = .006) => {
    const a = new THREE.Mesh(geo, m); a.position.set(x, y, z); a.rotation.set(rx, ry, rz); p.add(a);
    if (line) { geo.computeBoundingBox(); const s = geo.boundingBox.getSize(new THREE.Vector3()), c = geo.boundingBox.getCenter(new THREE.Vector3()), o = new THREE.Mesh(geo, ink); o.scale.set(1 + line * 2 / s.x, 1 + line * 2 / s.y, 1 + line * 2 / s.z); o.position.copy(c).multiply(new THREE.Vector3(1, 1, 1).sub(o.scale)); a.add(o); }
    return a;
  };
// A cartoon six-shooter with an ink outline. Points down -z. The cylinder turns with every shot, and the gate side tips up to reload.
export function revolver() {
  const root = new THREE.Group(), kick = new THREE.Group(); root.add(kick);
  const twirl = new THREE.Group(), body = new THREE.Group(); twirl.position.set(0, -.055, .02); body.position.set(0, .055, -.02); twirl.add(body); kick.add(twirl); // the gun turns on the trigger finger, the hand stays put
 
  const steel = toon('#8d93a3'), dark = toon('#4d5160'), brass = toon('#f0b440'), wood = toon('#8a4b2a'), skin = toon('#c98a5e'), cuff = toon('#a83a2c'), lead = toon('#6f6a6a');
  const cyl = (r, l, n = 14, r2 = r) => new THREE.CylinderGeometry(r, r2, l, n), H = Math.PI / 2;
  add(body, cyl(.021, .25), steel, [0, .035, -.225], [H, 0, 0]); add(body, cyl(.026, .03), dark, [0, .035, -.345], [H, 0, 0]); add(body, cyl(.011, .2), dark, [0, .004, -.2], [H, 0, 0]);
  add(body, new THREE.BoxGeometry(.01, .024, .014), brass, [0, .072, -.343], [0, 0, 0], .003);
  add(body, new THREE.BoxGeometry(.03, .016, .15), steel, [0, .082, -.03]); add(body, new THREE.BoxGeometry(.044, .1, .035), steel, [0, .03, .05]); add(body, new THREE.BoxGeometry(.03, .02, .15), steel, [0, -.03, -.03]);
  const drum = new THREE.Group(); drum.position.set(0, .03, -.035); body.add(drum); add(drum, cyl(.045, .1, 18), dark, [0, 0, 0], [H, 0, 0]);
  const shells = [...Array(6)].map((_, i) => { const a = i / 6 * Math.PI * 2, g = new THREE.Group(); g.position.set(Math.sin(a) * .029, Math.cos(a) * .029, 0); drum.add(g); add(g, cyl(.0105, .008, 10), brass, [0, 0, .053], [H, 0, 0], .002); add(g, new THREE.SphereGeometry(.009, 8, 6), lead, [0, 0, -.05], [0, 0, 0], 0); return g; });
  const hammer = new THREE.Group(); hammer.position.set(0, .06, .07); body.add(hammer); add(hammer, new THREE.BoxGeometry(.014, .05, .018), dark, [0, .02, 0]); add(hammer, new THREE.BoxGeometry(.018, .012, .035), dark, [0, .045, .015]);
  add(body, new THREE.TorusGeometry(.026, .005, 6, 16), brass, [0, -.055, .02], [0, H, 0], .003); add(body, new THREE.BoxGeometry(.007, .03, .008), dark, [0, -.047, .02], [.25, 0, 0], .003);
  const grip = new THREE.Shape(); grip.moveTo(-.02, .03); grip.quadraticCurveTo(-.03, -.05, -.062, -.13); grip.lineTo(-.005, -.14); grip.quadraticCurveTo(.022, -.05, .03, .03);
  const gg = new THREE.ExtrudeGeometry(grip, { depth: .034, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 2 }); gg.translate(0, 0, -.017); add(body, gg, wood, [0, -.02, .068], [0, H, 0]);
  // hand and sleeve
  const hand = new THREE.Group(); kick.add(hand); const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10);
  add(hand, cap(.036, .05), skin, [.012, -.085, .1], [.45, 0, 0]); for (const [y, z] of [[-.062, .05], [-.09, .058], [-.116, .068]]) add(hand, cap(.0135, .045), skin, [-.008, y, z], [0, 0, H], .004); add(hand, cap(.0125, .045), skin, [.024, -.038, .035], [H, 0, 0], .004); add(hand, cap(.013, .04), skin, [-.024, -.02, .075], [H - .3, 0, 0], .004);
  add(hand, cyl(.045, .1, 14, .052), cuff, [.02, -.15, .19], [1.05, 0, 0]); const wrist = new THREE.Object3D(); wrist.position.set(.02, -.17, .225); hand.add(wrist); root.arm = wrist;
  // the shell being pushed in
  const load = new THREE.Group(); load.visible = false; body.add(load); add(load, cyl(.0105, .045, 10), brass, [0, 0, 0], [H, 0, 0], .003); add(load, new THREE.SphereGeometry(.0105, 8, 6), lead, [0, 0, -.025], [0, 0, 0], .003);
  const fire = new THREE.Group(); fire.position.set(0, .035, -.37); fire.visible = false; body.add(fire); const star = (r, c, z) => { const s = new THREE.Shape(); for (let i = 0; i < 16; i++) { const q = i % 2 ? r * .45 : r * (.8 + (i % 4) * .15), a = i / 16 * Math.PI * 2; i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(q, 0); } const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.z = z; fire.add(m); }; star(.12, '#ff8a2a', 0); star(.075, '#fff2b0', .002);
  let spin = 0, spun = 0, rec = 0, cock = 1, tip = 0, push = 0;
  return { root, hand, twirl, muzzle: fire,
    fire() { rec = 1; cock = 0; spin += Math.PI / 3; fire.visible = true; fire.rotation.z = Math.random() * 6; }, dry() { cock = 0; spin += Math.PI / 3; }, insert() { push = 1; spin += Math.PI / 3; },
    // n: rounds in the cylinder; loading: whether the gun is tipped up to reload
    update(dt, n, loading) {
      rec *= Math.exp(-dt * 11); cock = Math.min(1, cock + dt / .38); tip += ((loading ? 1 : 0) - tip) * (1 - Math.exp(-dt * 13)); push = Math.max(0, push - dt / .3); spun += (spin - spun) * (1 - Math.exp(-dt * 18));
      if (rec < .72) fire.visible = false; drum.rotation.z = spun; shells.forEach((s, i) => s.visible = i < n);
      kick.position.set(-tip * .13, tip * .05, rec * .07); kick.rotation.x = rec * .5 + tip * .62; kick.rotation.z = tip * .75; kick.rotation.y = tip * .5; hammer.rotation.x = cock < .45 ? 0 : -(cock - .45) * 1.5 * -1;
      load.visible = push > 0; load.position.set(.0, .058, .065 + push * .16);
    } };
}

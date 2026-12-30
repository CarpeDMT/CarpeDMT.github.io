import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { shapes, box, post } from './solid.js';
// A place to throw yourself around: stumps to hop, a gully to bounce between, mushrooms to climb and a tower at the end.
const PINK = '#ff9fb2', TOM = '#e8543a', CREAM = '#ffe9c9', MINT = '#7fc9a4', PLUM = '#7a4a78', GOLD = '#f6b73c';
export const bells = [], MIRROR = { x: 3.2, z: .8, turn: -.82 };
const bell = (x, y, z) => bells.push(new THREE.Vector3(x, y, z)), shroom = (x, z, h, r, c = TOM) => { post(x, h / 2, z, .34 + h * .025, h, CREAM); post(x, h + .22, z, r, .44, c, r * .42); };
function layout() {
  // the mirror's frame, beside the start
  box(MIRROR.x, 1.36, MIRROR.z, 2.5, 2.72, .14, MIRROR.turn, GOLD);
  // the edge: a ring of slabs
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, h = 7 + (i * 7 % 5) * 1.3; box(Math.sin(a) * 31, h / 2, Math.cos(a) * 31, 7.8, h, 2.4, a, i % 2 ? PLUM : '#91567f'); }
  // stumps straight ahead, each a bit higher
  [[0, -5, .5], [1.5, -7.4, .9], [-.3, -9.6, 1.4], [1.7, -11.6, 2], [.2, -13.8, 2.7]].forEach(([x, z, h], i) => post(x, h / 2, z, .85, h, i % 2 ? GOLD : PINK)); bell(.2, 4.1, -13.8);
  // the gully, on the right: two walls to push off, one then the other
  box(8, 2.6, -5, .7, 5.2, 9, 0, TOM); box(10, 2.6, -5, .7, 5.2, 9, 0, PINK); box(9, 5.6, -10.4, 3.4, .5, 2.4, 0, CREAM); bell(9, 3.4, -5); bell(9, 6.7, -10.4);
  // mushrooms, on the left
  [[-5, -2, .8, 1.5], [-8.2, -4, 1.7, 1.7], [-11, -7, 2.7, 1.8, PINK], [-8, -10, 3.8, 1.8, GOLD], [-11.6, -13, 4.9, 2.1], [-14.8, -2.5, 3.4, 1.8, GOLD], [-15, 3.5, 2.4, 1.7]].forEach(a => shroom(...a)); bell(-11, 4.3, -7); bell(-11.6, 6.6, -13); bell(-15, 4, 3.5);
  // steps and slabs behind the start
  for (let i = 0; i < 6; i++) box(-5 + i * 1.7, .3 + i * .33, 11, 1.7, .6 + i * .66, 4, 0, i % 2 ? MINT : CREAM); box(7.4, 3, 11, 3, .5, 4, 0, TOM); bell(7.6, 4.3, 11);
  box(13, 1.2, 8, 3, 2.4, 3, .5, GOLD); box(17, 2.1, 5, 3, 4.2, 3, .2, PINK); box(20, 3.2, 1, 3, 6.4, 3, .7, TOM); bell(20, 7.5, 1);
  // the tower, straight ahead at the back: ledges winding up
  box(1, 6, -21, 4, 12, 4, 0, PLUM); for (let i = 0; i < 9; i++) { const a = i * Math.PI / 2, o = 2.7; box(1 + Math.sin(a) * o, 1.2 + i * 1.25, -21 + Math.cos(a) * o, i % 2 ? 1.6 : 3, .35, i % 2 ? 3 : 1.6, 0, i % 3 ? CREAM : GOLD); } box(1, 12.2, -21, 5.4, .4, 5.4, 0, TOM); bell(1, 13.6, -21); bell(3.7, 4.9, -21);
}
const tint = (g, c, shade = .1) => { const n = g.attributes.position, col = new Float32Array(n.count * 3), a = new THREE.Color(c), b = new THREE.Color(); g.computeBoundingBox(); const lo = g.boundingBox.min.y, hi = g.boundingBox.max.y; for (let i = 0; i < n.count; i++) { b.copy(a).multiplyScalar(1 - shade + shade * 2 * (n.getY(i) - lo) / (hi - lo || 1)); col.set([b.r, b.g, b.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g; };
const speckle = (w, base, marks) => { const c = document.createElement('canvas'); c.width = c.height = w; marks(c.getContext('2d'), w, base); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export function yard(scene) {
  layout(); const solid = [], line = [], O = .035;
  for (const s of shapes) for (const [list, e] of [[solid, 0], [line, O]]) { // everything is one mesh, and its ink outline is another
    let g; if (s.box) { g = new THREE.BoxGeometry(s.w * 2 + e * 2, s.h * 2 + e * 2, s.d * 2 + e * 2); const uv = g.attributes.uv, p = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < uv.count; i++) { const top = Math.abs(N.getY(i)) > .5, x = Math.abs(N.getX(i)) > .5; uv.setXY(i, (x ? p.getZ(i) : p.getX(i)) / 2, (top ? p.getZ(i) : p.getY(i)) / 2); } g.rotateY(s.turn); }
    else { g = new THREE.CylinderGeometry(s.r + e, s.r + e, s.h * 2 + e * 2, 28); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.round(s.r * 3), uv.getY(i) * s.h); }
    g.translate(s.x, s.y, s.z); list.push(tint(g, s.color));
  }
  const grain = speckle(256, 0, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = 'rgba(60,20,40,.13)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * 64 + (j % 2 ? 48 : 16), j * 64 + 32, 9, 0, 7); g.fill(); } });
  const M = new THREE.Mesh(mergeGeometries(solid), new THREE.MeshToonMaterial({ vertexColors: true, map: grain })); M.castShadow = M.receiveShadow = true; scene.add(M, new THREE.Mesh(mergeGeometries(line), new THREE.MeshBasicMaterial({ color: '#2a1020', side: THREE.BackSide })));
  const dirt = speckle(512, 0, (g, w) => { g.fillStyle = '#6fbf97'; g.fillRect(0, 0, w, w); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) { g.fillStyle = r() < .5 ? '#5fae88' : '#86d0aa'; g.beginPath(); g.arc(30 + r() * (w - 60), 30 + r() * (w - 60), 6 + r() * 20, 0, 7); g.fill(); } }); dirt.repeat.set(16, 16);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(42, 40), new THREE.MeshToonMaterial({ map: dirt })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const sky = speckle(256, 0, (g, w) => { const q = g.createLinearGradient(0, 0, 0, w); [[0, '#5d5a9c'], [.3, '#e58fa8'], [.5, '#ffd9a8'], [1, '#ffd9a8']].forEach(a => q.addColorStop(...a)); g.fillStyle = q; g.fillRect(0, 0, w, w); }); scene.add(new THREE.Mesh(new THREE.SphereGeometry(120, 24, 14), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false }))); scene.fog = new THREE.Fog('#ffc9ae', 30, 95);
  scene.add(new THREE.HemisphereLight('#fff0e6', '#a8708a', 2.3)); const sun = new THREE.DirectionalLight('#ffe0b0', 2.6); sun.position.set(14, 30, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 80 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .05; sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true; scene.add(sun);
  return { sun, mesh: M };
}

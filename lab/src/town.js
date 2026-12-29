import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
// The town around the player, laid out from the positions in the Unity scene. Every building is made here from boxes and drawn signs.
// The player stands at 0,0. The street runs along z.
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const planks = (tone, vertical) => { const t = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = tone; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,230,190'},${rnd() * .16})`; vertical ? g.fillRect(i * 32, 0, 32, h) : g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(30,12,4,.6)'; vertical ? g.fillRect(i * 32, 0, 2, h) : g.fillRect(0, i * 32, w, 2); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(40,18,6,${rnd() * .16})`; const l = 20 + rnd() * 70; vertical ? g.fillRect(rnd() * w, rnd() * h, 1, l) : g.fillRect(rnd() * w, rnd() * h, l, 1); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
export function town(scene) {
  const solids = [], doors = {}, mat = o => new THREE.MeshStandardMaterial({ roughness: 1, ...o }), box = new THREE.BoxGeometry(1, 1, 1);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: canvasTex(4, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); [[0, '#3b4a78'], [.28, '#a7667a'], [.42, '#f0905f'], [.5, '#ffd08a'], [1, '#ffd08a']].forEach(s => q.addColorStop(...s)); g.fillStyle = q; g.fillRect(0, 0, w, h); }) })));
  scene.fog = new THREE.Fog('#f3a873', 26, 105);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(7, 40), new THREE.MeshBasicMaterial({ color: '#fff0c4', fog: false })); disc.position.set(-14, 15, -120); disc.lookAt(0, 0, 0); scene.add(disc);
  scene.add(new THREE.HemisphereLight('#ffdcb8', '#8a4a2c', 2.2));
  const sun = new THREE.DirectionalLight('#ffc98a', 3.2); sun.position.set(-9, 20, -20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; scene.add(sun);
  const back = new THREE.DirectionalLight('#ffd9b8', 1.3); back.position.set(5, 7, 12); scene.add(back);
  const dirt = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#c98652'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = rnd() < .5 ? `rgba(90,45,20,${rnd() * .2})` : `rgba(255,215,165,${rnd() * .2})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, rnd() * 3, 0, 7); g.fill(); } }); dirt.wrapS = dirt.wrapT = THREE.RepeatWrapping; dirt.repeat.set(26, 26);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(130, 48), mat({ map: dirt })); ground.rotation.x = -Math.PI / 2; ground.position.set(2.3, 0, 3.1); ground.receiveShadow = true; ground.name = 'dirt'; scene.add(ground); solids.push(ground);
  const wood = mat({ map: planks('#8a5a36', true) }), trim = mat({ color: '#5b3722' }), dark = mat({ color: '#1d110c' }), glow = new THREE.MeshBasicMaterial({ color: '#ffc067' }), iron = mat({ color: '#3b3a40', roughness: .6 });
  const put = (p, m, x, y, z, w, h, d, solid) => { const b = new THREE.Mesh(box, m); b.position.set(x, y, z); b.scale.set(w, h, d); b.castShadow = b.receiveShadow = true; p.add(b); if (solid) solids.push(b); return b; };
  const sign = (p, name, x, y, z, w) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 5), mat({ map: canvasTex(640, 128, (c, W, H) => { c.fillStyle = '#f0dcae'; c.fillRect(0, 0, W, H); c.strokeStyle = '#6b2f1c'; c.lineWidth = 8; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = '#6b2f1c'; c.font = '900 78px Rockwell, "Roboto Slab", Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, W / 2, H / 2 + 5, W - 60); }) })); s.position.set(x, y, z); p.add(s); };
  const window_ = (g, x, y, z) => { put(g, trim, x, y, z, 1.15, 1.35, .05); put(g, glow, x, y, z + .03, .95, 1.15, .03).castShadow = false; put(g, trim, x, y, z + .05, .06, 1.15, .03); put(g, trim, x, y, z + .05, .95, .06, .03); };
  // built facing +z with its front at the given spot, then turned. The doorway is a real opening, so people can come through it.
  const building = ({ at: [x, z], turn, w, h, d = 7, tone, name, door = 0, key, porch = true, front = true, bat }) => {
    const g = new THREE.Group(), wall = mat({ map: planks(tone) }), DW = 1.9, DH = 2.5, l = -w / 2, r = w / 2, a = door - DW / 2, b = door + DW / 2, top = h + 1.2;
    put(g, wall, (l + a) / 2, top / 2, 0, a - l, top, .2, 1); put(g, wall, (b + r) / 2, top / 2, 0, r - b, top, .2, 1); put(g, wall, door, (DH + top) / 2, 0, DW, top - DH, .2, 1);
    for (const s of [l + .1, r - .1]) put(g, wall, s, h / 2, -d / 2, .2, h, d, 1); put(g, wall, 0, h / 2, -d, w, h, .2, 1); put(g, trim, 0, h, -d / 2, w + .1, .14, d, 1);
    const D = Math.min(3.4, d - .2); put(g, dark, 0, 1.6, -D, w - .5, 3.2, .1, 1); put(g, dark, 0, .02, -D / 2, w - .5, .04, D); put(g, dark, 0, Math.min(3.1, h - .1), -D / 2, w - .5, .05, D); for (const q of [-1, 1]) put(g, dark, Math.max(l + .24, Math.min(r - .24, door + q * 1.5)), 1.55, -.12 - D / 2, .04, 3.1, D); // the room behind the door
    put(g, trim, 0, top + .06, .05, w + .4, .16, .4);
    if (porch) { put(g, wood, 0, .03, 1.15, w, .06, 2.1); put(g, wood, 0, 3, 1.15, w + .2, .1, 2.3).rotation.x = .1; for (const s of [l + .15, r - .15]) put(g, trim, s, 1.5, 2.05, .13, 3, .13); }
    if (bat) for (const s of [-1, 1]) { const q = new THREE.Group(), L = DW / 2 - .02, m = -s * L / 2; q.position.set(door + s * DW / 2, 0, 0); for (const y of [.55, 1.12, 1.66]) put(q, trim, m, y, 0, L, .1, .06); for (const x of [.05, L - .05]) put(q, trim, -s * x, 1.12, 0, .09, 1.22, .06); for (let y = .66; y < 1.6; y += .095) put(q, wood, m, y, 0, L - .14, .06, .03).rotation.x = .5; put(q, trim, -s * .22, 1.76, 0, .38, .12, .05); g.add(q); (doors[key] ||= []).push([q, s, L]); }
    else for (const s of [-1, 1]) { const q = new THREE.Group(); q.position.set(door + s * DW / 2, 0, .12); put(q, trim, -s * DW / 4, DH / 2, 0, DW / 2 - .02, DH, .06); put(q, wood, -s * DW / 4, DH * .72, .035, DW / 2 - .25, .7, .02); put(q, wood, -s * DW / 4, DH * .3, .035, DW / 2 - .25, .9, .02); g.add(q); if (key) (doors[key] ||= []).push([q, s, DW / 2]); }
    if (front) for (const s of [(l + a) / 2, (b + r) / 2]) window_(g, s, 1.6, .13); if (h > 5) for (const s of [-w * .3, 0, w * .3]) window_(g, s, 5, .13);
    sign(g, name, 0, h > 5 ? h + .4 : Math.max(3.65, h + .25), .22, Math.min(w * .8, 5.5));
    g.position.set(x, 0, z); g.rotation.y = turn; scene.add(g); return g;
  };
  const E = Math.PI / 2, W = -E;
  // the west side of the street, facing east
  building({ at: [-7, 2.6], turn: E, w: 4.2, h: 3.7, tone: '#7f8b7a', name: 'BARBER', key: 'c2' });
  building({ at: [-7.7, -5.15], turn: E, w: 10, h: 6.6, tone: '#9c4f38', name: 'HOTEL', key: 'l2' });
  building({ at: [-7.7, 11.6], turn: E, w: 7.4, h: 4, tone: '#b58550', name: 'BANK' });
  building({ at: [-7.7, 17.84], turn: E, w: 5.2, h: 3.6, tone: '#8f7a5c', name: 'TAILOR' });
  building({ at: [-7.66, 25], turn: E, w: 8, h: 6.6, tone: '#8a5a40', name: 'BOARDING' });
  // the east side, facing west
  building({ at: [6.3, 11.87], turn: W, w: 5.2, h: 3.7, tone: '#a8693f', name: 'DRY GOODS', porch: false });
  building({ at: [4.5, 10.35], turn: Math.PI, w: 3.4, h: 3.4, d: 4.6, tone: '#7d6a52', name: 'ASSAYER', key: 'b2', porch: false, front: false });
  building({ at: [6.3, 23.5], turn: W, w: 10, h: 6.6, tone: '#8f7a5c', name: 'GENERAL STORE' });
  // the end of the street, and the far end behind the player
  building({ at: [-.5, -9.05], turn: 0, w: 7, h: 4.4, tone: '#8a5a40', name: 'SHERIFF', key: 'sheriff' });
  building({ at: [-1, 37], turn: Math.PI, w: 9, h: 4.6, tone: '#7f8b7a', name: 'DEPOT' });
  // the saloon, with its door on the corner
  { put(scene, mat({ map: planks('#a8693f') }), 13.3, 3.4, .9, 13.4, 6.8, 8.6, 1);
    const g = new THREE.Group(); g.position.set(6.6, 0, .9); g.rotation.y = W; scene.add(g); // street face
    put(g, wood, 0, .03, 1.1, 8.6, .06, 2.1); put(g, wood, 0, 3.2, 1.1, 8.8, .12, 2.3); put(g, trim, 0, 6.9, .05, 9, .2, .5); for (const x of [-2.9, .8, 4.15]) put(g, trim, x, 1.6, 2.1, .14, 3.2, .14); put(g, trim, 0, 4.15, 2.15, 8.7, .08, .08); for (let i = 0; i <= 17; i++) put(g, trim, -4.25 + i * .5, 3.7, 2.15, .05, .9, .05);
    for (const x of [-3.2, -1, 1.2, 3.4]) { window_(g, x, 1.6, .05); window_(g, x, 5, .05); } sign(g, 'SALOON', 0, 7.7, .1, 6.4); put(g, trim, 0, 7.7, 0, 6.8, 1.6, .12);
    building({ at: [7.85, -5.6], turn: W, w: 4.2, h: 6.4, d: 5, tone: '#a8693f', name: 'WHISKEY', key: 'bad', door: .25, porch: false, front: false, bat: true }); }
  // the ticket office, where the last of the boys dives out
  building({ at: [5.2, -7.35], turn: -.3, w: 2.7, h: 3, d: 2.4, tone: '#7f8b7a', name: 'TICKETS', key: 'v', porch: false, front: false });
  // coffins stood up along the porches. One of them isn't empty.
  { const pine = mat({ map: planks('#a9794a', true) }), out = [[-.24, 0], [.24, 0], [.42, 1.45], [.27, 2.02], [-.27, 2.02], [-.42, 1.45]], shape = k => { const s = new THREE.Shape(); out.forEach(([x, y], i) => i ? s.lineTo(x * k, 1 + (y - 1) * k) : s.moveTo(x * k, 1 + (y - 1) * k)); s.closePath(); return s; };
    const uv = g => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + .5, p.getY(i) / 2); return g; }, slab = (m, s, depth, z) => { const b = new THREE.Mesh(uv(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false })), m); b.position.z = z; b.castShadow = b.receiveShadow = true; return b; };
    for (const [x, z, turn, key] of [[-7.52, 9.42, E - .25, 'b1'], [-6.7, .98, E], [5.9, 9.55, W], [3.35, -8.8, 0]]) {
      const g = new THREE.Group(), side = shape(1); side.holes.push(shape(.9)); g.add(slab(dark, shape(.98), .03, 0), slab(pine, side, .42, 0)); const q = new THREE.Group(); q.position.set(.42, 0, .43); const lid = slab(pine, shape(1), .05, 0); lid.position.x = -.42; q.add(lid); put(q, trim, -.42, 1.35, .06, .09, .7, .03); put(q, trim, -.42, 1.45, .06, .38, .09, .03); g.add(q);
      g.position.set(x, .04, z); g.rotation.set(0, turn, 0); scene.add(g); if (key) (doors[key] ||= []).push([q, 1, .84]); solids.push(g.children[1]); } }
  // stagecoach, the one the poncho man jumps down from
  { const g = new THREE.Group(), red = mat({ map: planks('#8e3b2a') }); g.position.set(4.7, 0, 3.8); scene.add(g);
    put(g, red, 0, 1.55, 0, 1.5, 1.5, 2.3, 1); put(g, trim, 0, 2.36, 0, 1.75, .12, 2.7, 1); put(g, dark, -.76, 1.55, .72, .04, 1.35, .8); { const q = new THREE.Group(); q.position.set(-.8, 0, .3); q.rotation.y = 0; const h = new THREE.Group(); h.position.copy(q.position); h.rotation.y = W; h.add(q); q.position.set(0, 0, 0); put(q, red, .42, 1.55, 0, .82, 1.36, .05); put(q, dark, .42, 1.85, .03, .5, .45, .02); g.add(h); (doors.j ||= []).push([q, -1, .84]); } put(g, dark, -.76, 1.85, -.55, .04, .6, .6); put(g, wood, 0, 1.2, -1.6, 1.4, .2, .9); put(g, wood, 0, 1.6, -1.25, 1.4, .7, .1); for (const [x, y, z, s] of [[.2, 2.65, .5, .5], [-.3, 2.6, -.3, .4]]) put(g, wood, x, y, z, s, s, s * 1.4);
    for (const [z, r] of [[-1.15, .48], [1.05, .62]]) for (const x of [-.85, .85]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .06, 6, 20), trim); t.rotation.y = E; t.position.set(x, r + .04, z); t.castShadow = true; g.add(t); for (let i = 0; i < 4; i++) { const k = put(g, trim, x, r + .04, z, .05, r * 2, .05); k.rotation.x = i * Math.PI / 4; } } }
  // freight wagon with a canvas top, parked down the road
  { const g = new THREE.Group(), cloth = mat({ color: '#e8d6b0' }); g.position.set(5.5, 0, -17); g.rotation.y = -.42; scene.add(g); put(g, wood, 0, .95, 0, 2.5, .7, 1.3, 1); put(g, dark, 0, .4, 0, 2.3, .6, .9, 1);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, 2.4, 16, 1, false, 0, Math.PI), cloth); top.rotation.set(0, 0, E); top.rotation.order = 'ZYX'; top.position.y = 1.25; top.castShadow = true; g.add(top); solids.push(top); put(g, cloth, 0, 1.45, 0, 2.35, .7, 1.2, 1);
    for (const x of [-.85, .85]) for (const z of [-.75, .75]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.5, .06, 6, 20), trim); t.position.set(x, .54, z); t.castShadow = true; g.add(t); for (let i = 0; i < 4; i++) put(g, trim, x, .54, z, .05, 1, .05).rotation.z = i * Math.PI / 4; } }
  // water tower, barrels, crates, cacti, buttes, tracks
  { const t = new THREE.Group(); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(t, trim, x, 2.5, z, .2, 5, .2); const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 2.5, 18), wood), lid = new THREE.Mesh(new THREE.ConeGeometry(2, 1, 18), trim); tank.position.y = 6.2; lid.position.y = 7.9; t.add(tank, lid); t.position.set(-9.5, 0, -19); scene.add(t); }
  const barrel = (x, z) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .27, .85, 14), wood); b.position.set(x, .43, z); b.castShadow = b.receiveShadow = true; scene.add(b); solids.push(b); for (const y of [.2, .66]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.305, .3, .05, 14), iron); h.position.set(x, y, z); scene.add(h); } };
  for (const p of [[-5.4, .6], [-5.5, -.4], [-5.5, 13.7], [4.2, -2.3], [4.2, 5.6], [4.1, 9], [-3.3, -7.6], [2.2, 14.5]]) barrel(...p);
  for (const [x, z, s] of [[-5.3, 6.6, .7], [4.2, -1.3, .65], [-4.4, -8, .7], [4, 15.4, .7]]) put(scene, wood, x, s / 2, z, s, s, s, 1);
  const green = mat({ color: '#5d7a45', flatShading: true }); for (const [x, z, s] of [[8, -19, 1.2], [-12, -24, 1.5], [3, 30, 1.1], [13, 32, 1.4], [-3, 33, .9], [16, -14, 1.3]]) { const g = new THREE.Group(), limb = (x, y, h, r, tilt = 0) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, h, 3, 7), green); m.position.set(x, y, 0); m.rotation.z = tilt; m.castShadow = true; g.add(m); }; limb(0, 1.3, 2.2, .24); limb(.42, 1.3, .4, .14, E); limb(.68, 1.75, .7, .14); limb(-.4, 1.7, .35, .13, E); limb(-.62, 2.05, .5, .13); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); }
  const rock = mat({ color: '#a8543a', flatShading: true });
  for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2 + rnd() * .3, R = 74 + rnd() * 22, w = 9 + rnd() * 8, h = 9 + rnd() * 12, m = new THREE.Mesh(new THREE.CylinderGeometry(w * .72, w, h, 8), rock); m.position.set(Math.sin(a) * R, h / 2 - .3, Math.cos(a) * R); scene.add(m); }
  // things to shoot while you wait
  const glass = ['#4f7f56', '#8a5a2a', '#6d8f97'].map(c => mat({ color: c, roughness: .25 })), bottles = [];
  const prof = [[0, 0], [.045, 0], [.05, .02], [.05, .16], [.02, .21], [.018, .27], [.024, .28], [0, .28]].map(p => new THREE.Vector2(...p)), bottleGeo = new THREE.LatheGeometry(prof, 10);
  for (const [i, [x, y, z]] of [[-5.4, .855, .6], [-5.5, .855, -.35], [-5.55, .855, -.5], [-5.5, .855, 13.7], [4.2, .855, -2.3], [4.12, .855, 5.6], [4.3, .855, 5.55], [4.1, .855, 9], [-3.3, .855, -7.6], [2.2, .855, 14.5], [-5.3, .7, 6.5], [4.2, .65, -1.4]].entries()) { const b = new THREE.Mesh(bottleGeo, glass[i % 3]); b.position.set(x, y, z); b.castShadow = true; scene.add(b); const hit = new THREE.Mesh(new THREE.BoxGeometry(.2, .36, .2), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .14; hit.userData.bottle = b; b.add(hit); solids.push(hit); bottles.push(b); }
  // everything that never moves is baked into one mesh per material, so a headset has far less to draw; the originals stay for hit testing
  const moving = new Set([...Object.values(doors).flat().map(d => d[0]), ...bottles]), sets = new Map(), gone = []; scene.updateMatrixWorld(true);
  const walk = o => { if (moving.has(o)) return; if (o.isMesh && o.material.visible !== false && !o.material.fog === false) { const key = o.material.uuid + o.castShadow + o.receiveShadow; if (!sets.has(key)) sets.set(key, []); sets.get(key).push(o); } o.children.forEach(walk); }; scene.children.forEach(walk);
  for (const list of sets.values()) { if (list.length < 2) continue; const geo = mergeGeometries(list.map(o => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); g.clearGroups(); return g.applyMatrix4(o.matrixWorld); })), m = new THREE.Mesh(geo, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow; scene.add(m); gone.push(...list); }
  for (const o of gone) o.visible = false; // no baked mesh has moving parts under it
  return { solids, doors, bottles, sun };
}

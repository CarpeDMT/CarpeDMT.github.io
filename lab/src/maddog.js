import * as THREE from 'three';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { Performer } from './performer.js';
import { town } from './town.js';
import { hinges } from './doors.js';
import { title3d, TITLE_END, WALKS_ON } from './title.js';
import { revolver } from './gun.js';
import { CAST } from './cast.js';
import { BEATS, PARTS, SPOTS, LINES } from './story.js';
const $ = q => document.querySelector(q), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, .05, 300), rig = new THREE.Group(), EYE = 1.6; rig.add(cam); scene.add(rig); cam.position.y = EYE; cam.rotation.order = 'YXZ';
const r = new THREE.WebGLRenderer({ antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.xr.enabled = true; r.autoClear = false; document.body.prepend(r.domElement);
navigator.xr?.isSessionSupported('immersive-vr').then(y => { if (!y) return; const b = VRButton.createButton(r); document.body.append(b); setTimeout(() => { b.style.left = 'auto'; b.style.right = '16px'; }, 200); }).catch(() => {});
const { solids, doors, sun } = town(scene), touch = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, vr = () => r.xr.isPresenting, tell = (a, b, c) => vr() ? c : touch ? b : a, EMPTY = () => tell('Empty. Press R to reload', 'Empty. Tap reload', 'Empty. Squeeze the grip to reload');

// ---- the cast: clips are loaded a part ahead and let go once they're over
const pool = [], cast = {}, MEDIA = 'media/maddog/', OLD = { sintro: 'sheriff-intro', sdraw: 'sheriff-draw', sshot: 'sheriff-shot' };
let ac, unlocked = false; const wire = v => { if (!ac || v.wire) return; v.wire = ac.createPanner(); Object.assign(v.wire, { panningModel: 'HRTF', refDistance: 4, rolloffFactor: .6 }); ac.createMediaElementSource(v).connect(v.wire).connect(ac.destination); };
const newVideo = () => { const v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; if (ac) wire(v); return v; };
for (let i = 0; i < 9; i++) pool.push(newVideo());
const who = {}; for (const [k, b] of Object.entries(BEATS)) for (const c of [b.clip, b.then?.[1]]) if (c) who[c] = b.who;
const rad = d => d * Math.PI / 180;
function fetchClip(k) {
  if (cast[k]) return cast[k].ready; const c = CAST[k], [fx, fy, cx, cy] = c.f, [W, H] = c.src, [a, b, h] = c.floor, url = OLD[k] ? 'media/' + OLD[k] : MEDIA + k;
  const p = new Performer({ ...c, video: url + '.mp4', depth: url + '.bin', muted: !unlocked, lo: c.lo ?? 1, step: .003, cut: .5, cam: [[fx / W, 0, -cx / W, 0], [0, fy / H, cy / H - 1, 0], [0, 0, -1, 0]], shift: [0, -h, 0], floor: [-a, 1, b] }, pool.pop() || newVideo());
  const [D, deg] = SPOTS[who[k]], t = rad(deg), g = new THREE.Group(); g.position.set(Math.sin(t) * D, 0, -Math.cos(t) * D); g.rotation.y = -t; g.add(p); scene.add(g); p.home = g;
  cast[k] = p; p.video.load(); p.ready = p.load().then(() => p.ok = true).catch(e => { console.error('clip', k, e); p.failed = true; }); return p.ready;
}
const drop = k => { const p = cast[k]; if (!p) return; const v = p.dispose(); if (v) { v.muted = true; pool.push(v); } p.home.removeFromParent(); delete cast[k]; };
let run = {}, bodies = [];
const partOf = c => PARTS.findIndex(p => p.includes(c)), needs = i => (PARTS[i] || []).filter(k => i === 2 ? k.startsWith(run.first) : i === 3 ? k.startsWith(run.second) : i === 5 ? k.startsWith(run.fourth) : i === 7 ? (run.cheat ? k !== 'dcalm' && k !== 'dclean' : k !== 'dcheat') : true);
function stock(i) { // keep this part and the next, bodies stay where they fell
  for (const k of Object.keys(cast)) { const q = partOf(k); if ((q < i || q > i + 1) && !bodies.includes(k) && k !== now.clip) drop(k); }
  for (const k of needs(i)) fetchClip(k); Promise.all(needs(i).map(k => cast[k]?.ready)).then(() => { if (now.part === i) for (const k of needs(i + 1)) fetchClip(k); });
}

// ---- sound: made on the fly, apart from the voices
const noise = (len, freq, vol, fall, at) => { if (!ac) return; const b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / d.length * fall); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(at || ac.destination); s.start(); };
const tone = (from, to, len, vol, at, type = 'triangle') => { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(at || ac.destination); o.start(); o.stop(t + len); };
const place = p => { if (!ac) return; const n = ac.createPanner(); Object.assign(n, { panningModel: 'HRTF', refDistance: 4, rolloffFactor: .6 }); n.positionX.value = p.x; n.positionY.value = p.y; n.positionZ.value = p.z; n.connect(ac.destination); return n; };
const sfx = { bang() { noise(.5, 2600, .6, 9); noise(.9, 420, .7, 6); }, boom(at) { noise(1.3, 900, 1.6, 6, at); noise(1.4, 200, 1.6, 4, at); }, dry() { noise(.04, 5000, .35, 8); }, shell() { noise(.05, 3400, .4, 9); tone(1900, 1300, .07, .08); }, cock() { noise(.03, 4200, .2, 9); }, creak(at) { for (let i = 0; i < 9; i++) setTimeout(() => tone(150 + i * 26 + Math.random() * 60, 120 + i * 34, .09, .5, at, 'sawtooth'), i * 62); noise(.2, 700, .9, 7, at); }, glass(at) { for (let i = 0; i < 6; i++) setTimeout(() => tone(2400 + Math.random() * 3200, 1800, .12, .3, at, 'sine'), i * 22); noise(.18, 8000, .5, 6, at); }, coin() { tone(990, 990, .08, .18, null, 'square'); setTimeout(() => tone(1320, 1320, .35, .18, null, 'square'), 80); } };
// "When Johnny Comes Marching Home" (1863), arranged for the game: up front for the credits, low under the speeches, gone once guns are out
let tune, tuneOff = false; const loadTune = () => fetch(MEDIA + 'johnny.mp3').then(x => x.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = 38.621; tune = ac.createGain(); tune.gain.value = 0; s.connect(tune).connect(ac.destination); s.start(); }).catch(() => {});
const TALK = { intro: .55, mhello: .13, dcheat: .1, dcalm: .1, dclean: .1 }, playTune = () => { if (tune) tune.gain.setTargetAtTime(tuneOff ? 0 : state === 'title' || state === 'end' ? .5 : state === 'play' && TALK[now.beat] || 0, ac.currentTime, .35); };
const voice = {}; const loadVoices = () => { for (const k of ['overhere', 'gothim', 'nevermind', 'gonow', 'aintlookin', 'igothim']) fetch(MEDIA + k + '.mp3').then(x => x.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => voice[k] = b).catch(() => {}); };
const chest = p => { const b = p && box(p), v = new THREE.Vector3(...(b ? [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2 + .2, (b[2] + b[5]) / 2] : [0, 1.3, -3])); return (p ? p.home : scene).localToWorld(v); };
function speak(k, p) { const at = chest(p); if (k === 'creak') return sfx.creak(place(at)); if (voice[k]) { const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = 1.8; s.buffer = voice[k]; s.connect(g).connect(place(at)); s.start(); } shout = [now.t, voice[k]?.duration || 2, LINES[k]]; }

// ---- words on screen, and on a board in the headset
const bc = document.createElement('canvas'); bc.width = 1024; bc.height = 320; const bx = bc.getContext('2d'), bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace;
const board = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .5), new THREE.MeshBasicMaterial({ map: bt, transparent: true, depthTest: false, fog: false })); board.renderOrder = 9; board.visible = false; scene.add(board);
let big = '', small = '', line = '', shout = null, drawn = '';
const sign = (b, s = '') => { big = b; small = s; };
function words() {
  const key = [big, small, line].join('|'); if (key === drawn) return; drawn = key; $('#big').textContent = big; $('#small').textContent = small; $('#line').textContent = line; $('#line').hidden = !line;
  bx.clearRect(0, 0, 1024, 320); bx.textAlign = 'center'; bx.lineJoin = 'round'; bx.strokeStyle = '#3a1710'; bx.fillStyle = '#fff1cf'; const put = (t, y, f, w) => { bx.font = f; bx.lineWidth = w; bx.strokeText(t, 512, y, 990); bx.fillText(t, 512, y, 990); };
  if (big) put(big, 110, '900 104px Rockwell, Georgia, serif', 18); if (small) put(small, 180, '700 44px system-ui, sans-serif', 12); if (line) { const w = line.split(' '); let a = '', b = ''; for (const x of w) (a + x).length < 44 && !b ? a += x + ' ' : b += x + ' '; put(a, 240, '600 40px system-ui, sans-serif', 11); if (b) put(b, 292, '600 40px system-ui, sans-serif', 11); } bt.needsUpdate = true;
}
const pips = $('#ammo'); for (let i = 0; i < 6; i++) pips.append(document.createElement('i'));

// ---- the player
let yaw = 0, pitch = 0, ammo = 6, loading = false, loadT = 0, cool = 0, zoom = 0, fall = 0, quarters = 1, free = false, shake = 0; const aim = new THREE.Vector2(), keys = {};
const gun = revolver(); gun.root.position.set(.2, -.17, -.6); const hands = new THREE.Scene(), hcam = new THREE.PerspectiveCamera(50, 1, .01, 5); hands.add(hcam, gun.root, new THREE.HemisphereLight('#fff0d8', '#9a5a3c', 2.4)); { const l = new THREE.DirectionalLight('#ffe2b8', 2.2); l.position.set(-1, 2, .6); hands.add(l); }
const flash = new THREE.PointLight('#ffd08a', 0, 16); scene.add(flash);
const bits = [...Array(60)].map(() => { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(.035), new THREE.MeshBasicMaterial({ color: '#fff' })); m.visible = false; m.v = new THREE.Vector3(); scene.add(m); return m; }); let bi = 0;
const burst = (p, color, n, speed) => { for (let i = 0; i < n; i++) { const b = bits[bi++ % bits.length]; b.position.copy(p); b.material.color.set(color); b.v.set(Math.random() - .5, Math.random() * .9 + .1, Math.random() - .5).multiplyScalar(speed); b.life = .7; b.visible = true; } };

// ---- the story, run from the original timelines
const now = { beat: 'title', t: 0, part: 0 }; let state = 'title', later = [], back = null, waiting = null; window.game = now;
const cur = () => cast[now.clip], box = p => { if (!p) return; const c = CAST[Object.keys(cast).find(k => cast[k] === p)]; if (!c) return; let i = Math.min(c.box.length - 1, Math.max(0, Math.round(p.frame / 5))); return c.box[i]; };
function clip(k, from = 0, clear) {
  const old = now.clip, p = cast[k]; now.clip = k; waiting = p?.ok ? null : k; now.shift = null; if (!p) fetchClip(k); if (waiting) return cast[k].ready.then(() => { if (now.clip === k && waiting === k) clip(k, from, clear); });
  const v = p.video; v.muted = false; if (v.wire) { const c = SPOTS[who[k]], t = rad(c[1]); v.wire.positionX.value = Math.sin(t) * (c[0] + 2.4); v.wire.positionY.value = 1.5; v.wire.positionZ.value = -Math.cos(t) * (c[0] + 2.4); }
  now.from = from; now.live = false; let done = false; const swap = () => { if (done) return; done = true; if (now.clip === k) now.live = true; if (old && old !== k && cast[old]) leave(old); }; p.play(from, swap); setTimeout(() => { if (!done && now.clip === k && v.currentTime > from) swap(); }, 900);
}
// someone who went down stays down; everyone else goes
function leave(k) { const p = cast[k]; if (!p) return; const b = Object.values(BEATS).find(b => b.clip === k); if (b?.down && state === 'play' && who[k] !== who[now.clip]) { if (p.video) pool.push(p.freeze()); bodies.push(k); } else p.stop(); }
const name = b => b === 'ambush1' ? run.first : b === 'ambush4' ? run.fourth : b === 'bad' ? (run.cheat ? 'dcheat' : 'dcalm') : b;
function go(b, from = 0) {
  b = name(b); if (b === 'end') return end(); const d = BEATS[b], part = partOf(d.clip); now.beat = b; now.t = from; now.d = d; now.swapped = false; now.paused = false; later = (d.say || []).filter(s => s[0] >= from).slice(); shout = null; state = 'play';
  if (part !== now.part || !needs(part).every(k => cast[k])) { now.part = part; stock(part); }
  if (!d.down && !d.gone && !d.sign && d.who !== back?.who || d.back) back = { who: d.who, beat: d.back?.[0] || b, from: d.back?.[1] || 0, cheat: back?.who === d.who ? back.cheat : run.cheat };
  sign(d.sign || ''); now.signed = d.sign ? 2.6 : 0; clip(d.clip, from); if (d.door) hinge.open(d.door);
}
const hinge = hinges(doors, (k, at) => { if (k === 'bad' || k === 'sheriff') sfx.creak(place(at.clone().setY(1.2))); }, (at, w) => noise(.09, 900, Math.min(.5, w * .09), 7, place(at.clone().setY(1.2))));
// the capsule: it stands where the actor stands, between the measured frames
const body = new THREE.Vector3(), follow = () => { const p = cur(), c = CAST[now.clip]; if (!p?.visible || !c) return; const f = Math.max(0, p.frame / 5), a = c.box[Math.min(c.box.length - 1, f | 0)], b = c.box[Math.min(c.box.length - 1, (f | 0) + 1)] || a, k = f % 1; if (!a) return; const m = (i, j) => ((a[i] + a[j]) * (1 - k) + (b[i] + b[j]) * k) / 2; return p.home.localToWorld(body.set(m(0, 3), 0, m(2, 5))).setY(0); };
// the opening: the title lands, the tune plays, and he walks on behind the letters
const wide = innerWidth > innerHeight, letters = wide ? title3d(['MAD DOG 2021'], 7.4) : title3d(['MAD DOG', '2021'], 2.7); let titleT = -1; { const t = 1.5 * Math.PI / 180; letters.position.set(Math.sin(t) * 5.7, wide ? .97 : 1.05, -Math.cos(t) * 5.7); letters.rotation.y = -t; scene.add(letters); }
function opening() { state = 'play'; now.beat = 'intro'; now.t = 0; now.d = { who: 'mad' }; now.clip = null; now.live = false; now.part = 0; waiting = null; later = []; shout = null; titleT = 0; sign(''); for (const k of needs(0)) fetchClip(k); }
function start() { run = { first: Math.random() < .5 ? 'c1' : 'c2', fourth: Math.random() < .5 ? 'l1' : 'l2', cheat: false }; run.second = run.first === 'c1' ? 'b1' : 'b2'; const q = new URLSearchParams(location.search).get('at'); quarters = 1; ammo = 6; fall = 0; back = null; for (const k of [...bodies]) drop(k); bodies = []; hinge.shut(); titleT = -1; if (q?.startsWith('c')) { run.first = q; run.second = q === 'c1' ? 'b1' : 'b2'; } if (q?.startsWith('l')) run.fourth = q; if (q?.startsWith('b') && q !== 'bad') run.second = q; BEATS[q] || q === 'bad' ? go(q) : opening(); }
function die() { state = 'dead'; now.dead = 0; sfx.boom(place(chest(cur()))); $('#veil').classList.add('on'); loading = false; sign('YOU’RE DEAD'); }
function again() { state = 'play'; quarters++; sfx.coin(); fall = 0; $('#veil').classList.remove('on'); run.cheat = back.cheat; ammo = 6; const b = back; go(b.beat, b.from); if (b.beat === 'ddraw') now.t = 0; }
function end() { state = 'end'; now.beat = 'end'; now.t = 0; line = ''; sign(''); sfx.coin(); if (vr()) { sign('MAD DOG', 'Written, performed and built by Julian Rojas'); now.outro = `${quarters === 1 ? 'One quarter' : quarters + ' quarters'}${run.cheat ? ', and you cheated.' : ', and you never cheated.'} Mad Dog McGee will return. Pull the trigger to play again.`; } $('#credits').hidden = false; $('#score').textContent = `You cleaned up the town with ${quarters === 1 ? 'one quarter' : quarters + ' quarters'}${run.cheat ? ', and you cheated' : ' and never cheated'}.`; if (document.pointerLockElement) document.exitPointerLock(); }
function reload() { if (ammo >= 6 || loading || state !== 'play') return; loading = true; loadT = .3; }

const ray = new THREE.Raycaster(), hitBox = new THREE.Box3(), at = new THREE.Vector3(), local = new THREE.Ray();
function target() { // distance to the performer along the shot, if it lands
  const p = cur(), b = box(p); if (!p?.visible || !b) return; const m = p.home.matrixWorld.clone().invert(); local.copy(ray.ray).applyMatrix4(m); const pad = .06 + SPOTS[who[now.clip]][0] * .009; hitBox.min.set(b[0] - pad, b[1] - pad, b[2] - pad); hitBox.max.set(b[3] + pad, b[4] + pad, b[5] + pad);
  return local.intersectBox(hitBox, at) ? at.distanceTo(local.origin) : undefined;
}
function shoot() {
  if (performance.now() < cool || !window.ready) return; cool = performance.now() + 400; if (!unlocked) unlock();
  if (state === 'title') { sfx.bang(); gun.fire(); return start(); } if (state === 'end') { if (vr() && now.t > 3) { $('#credits').hidden = true; title(); } return; }
  if (state === 'dead') { if (now.dead > 1.4) again(); else cool = 0; return; }
  if (loading) { loading = false; if (!ammo) { cool = 0; return; } }
  if (!ammo) { sfx.dry(); gun.dry(); sign(big, EMPTY()); return; }
  ammo--; sfx.bang(); setTimeout(sfx.cock, 230); gun.fire(); shake = 1; flash.position.copy(ray.ray.origin).addScaledVector(ray.ray.direction, .8); flash.intensity = 30; if (!ammo) setTimeout(() => { if (!ammo && state === 'play') { small = EMPTY(); } }, 350);
  const wall = ray.intersectObjects(solids, false)[0], d = target(), hit = d !== undefined && (!wall || wall.distance > d - .5), D = now.d, t = now.t;
  if (!hit && wall) { const b = wall.object.userData.bottle; if (b?.visible) { b.visible = false; burst(wall.point, b.material.color, 14, 3); sfx.glass(place(wall.point)); setTimeout(() => b.visible = true, 25000); } else if (!b) burst(wall.point, wall.object.name === 'dirt' ? '#e7b583' : '#c99a66', 7, 1.6); }
  if (waiting || !now.live) return;
  if (D.early && t >= D.early[0] && t < D.early[1]) { if (wall?.object.userData.bottle && !hit) return; run.cheat = true; now.fast = hit; go(hit ? D.early[2] : D.early[3]); if (!big) { sign(hit ? 'CHEAT!' : 'MISSED!', hit ? 'You fired before the draw' : ''); now.signed = 2.6; } return; }
  if (hit && D.hit && t >= D.hit[0] && t < D.hit[1]) { burst(ray.ray.at(d, new THREE.Vector3()), '#fff1cf', 8, 1.8); const fair = !D.down && !D.sign; go(D.hit[2]); if (fair) { sign(['NICE SHOT', 'GOT HIM', 'YEEHAW'][Math.random() * 3 | 0], `${Math.max(.01, t - (D.hit[0] || 0)).toFixed(2)} seconds`); now.signed = 2; } }
}
function unlock() { unlocked = true; ac = new (window.AudioContext || window.webkitAudioContext)(); for (const v of [...pool, ...Object.values(cast).map(p => p.video)]) if (v) { wire(v); v.muted = false; if (v.src) v.play().then(() => { if (v !== cur()?.video) { v.pause(); v.currentTime = 0; } }).catch(() => {}); else { v.play().catch(() => {}); } } loadVoices(); loadTune(); }

// ---- controls: mouse look, drag on a phone, arrow keys, or the headset
const canvas = r.domElement, turn = (x, y) => { const s = (.0023) * (1 - zoom * .6); yaw -= x * s; pitch = Math.max(-1.2, Math.min(1.2, pitch - y * s)); }, locked = () => document.pointerLockElement === canvas;
const shootAt = (x, y) => { cam.updateMatrixWorld(); aim.set(x, y); ray.setFromCamera(aim, cam); shoot(); };
addEventListener('mousemove', e => { if (locked()) turn(e.movementX, e.movementY); else if (free) aim.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); });
let fresh = false; canvas.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch') { finger = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0, t: performance.now() }; return; }
  if (e.button === 2) { zoomTo = 1; return; } if (e.button) return;
  if (!locked() && !free && state !== 'end') { const q = canvas.requestPointerLock?.(); if (!q && !canvas.requestPointerLock) free = true; q?.catch?.(() => { free = true; }); if (state !== 'title') { fresh = true; return; } }
  free && !locked() ? shootAt(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2) : shootAt(0, 0);
});
document.addEventListener('pointerlockerror', () => { free = true; }); addEventListener('contextmenu', e => { if (e.target === canvas) e.preventDefault(); });
let finger = null, zoomTo = 0; addEventListener('pointerup', e => { if (e.button === 2) zoomTo = 0; if (finger?.id === e.pointerId) { if (finger.d < 12 && performance.now() - finger.t < 400) shootAt(finger.x / innerWidth * 2 - 1, 1 - finger.y / innerHeight * 2); finger = null; } });
addEventListener('pointermove', e => { if (finger?.id !== e.pointerId) return; const x = e.clientX - finger.x, y = e.clientY - finger.y; finger.d += Math.hypot(x, y); finger.x = e.clientX; finger.y = e.clientY; turn(-x * 2.4, -y * 2.4); }); addEventListener('pointercancel', () => finger = null);
addEventListener('keydown', e => { if (e.target?.closest?.('a,button') && e.key !== 'r' || e.ctrlKey || e.metaKey) return; keys[e.key] = true; if (e.repeat) return; if (e.key === 'r' || e.key === 'R') reload(); if (e.key === 'm' || e.key === 'M') tuneOff = !tuneOff; if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); shootAt(0, 0); } if (e.key === 'Shift') zoomTo = 1; if (e.key.startsWith('Arrow')) e.preventDefault(); }); addEventListener('keyup', e => { keys[e.key] = false; if (e.key === 'Shift') zoomTo = 0; });
$('#reload').onclick = reload; $('#zoom').onclick = () => zoomTo = zoomTo ? 0 : 1; $('#replay').onclick = () => { $('#credits').hidden = true; title(); };
// in the headset the gun is in whichever hand last pulled the trigger, and either grip reloads
rig.guns = [0, 1].map(i => {
  const c = r.xr.getController(i), g = revolver(); g.root.visible = false; g.root.position.set(0, -.035, .02); c.add(g.root); c.g = g; rig.add(c);
  c.addEventListener('connected', e => { c.src = e.data; if (!rig.guns.some(o => o !== c && o.g.root.visible) || e.data.handedness === 'right') hold(c); }); c.addEventListener('disconnected', () => { g.root.visible = false; c.src = null; });
  c.addEventListener('selectstart', () => { hold(c); c.updateWorldMatrix(true, false); ray.ray.origin.setFromMatrixPosition(c.matrixWorld); ray.ray.direction.set(0, 0, -1).transformDirection(c.matrixWorld); const n = ammo, fresh = state === 'title'; shoot(); if (ammo < n || fresh) g.fire(); c.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.8, 80); });
  c.addEventListener('squeezestart', reload); return c;
});
function hold(c) { for (const o of rig.guns) o.g.root.visible = o === c; }
const red = new THREE.Mesh(new THREE.SphereGeometry(.4, 12, 8), new THREE.MeshBasicMaterial({ color: '#a3200f', transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, fog: false })); red.renderOrder = 8; red.visible = false; cam.add(red);
r.xr.setFoveation?.(1); r.xr.addEventListener('sessionstart', () => { if (!unlocked) unlock(); if (document.pointerLockElement) document.exitPointerLock(); sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; yaw = pitch = 0; if (state === 'title' && window.ready) title(); });
r.xr.addEventListener('sessionend', () => { cam.position.set(0, EYE, 0); red.visible = false; size(); if (state === 'title' && window.ready) title(); });
scene.add(new THREE.HemisphereLight('#fff', '#a66', .001));
const size = () => { cam.aspect = hcam.aspect = innerWidth / innerHeight; r.setSize(innerWidth, innerHeight); gun.root.position.x = cam.aspect < 1 ? .09 : .21; }; addEventListener('resize', size); size();
function title() { state = 'title'; now.beat = 'title'; now.clip = null; line = ''; for (const k of Object.keys(cast)) if (partOf(k) > 0) drop(k); bodies = []; yaw = pitch = 0; fall = 0; now.part = 0; hinge.shut(); titleT = -1; stock(0); sign('', tell('Click to start', 'Tap to start', 'Pull the trigger to start')); }

const clock = new THREE.Clock(), v3 = new THREE.Vector3();
function step(dt) {
  if (now.beat === 'intro' && (now.t += dt) >= WALKS_ON) go('mhello');
  if (titleT >= 0 && titleT < TITLE_END + 1) { titleT += dt; if (!now.live) titleT = Math.min(titleT, WALKS_ON + .1); letters.set(titleT); } else letters.visible = false;
  if (state === 'play' || state === 'dead') {
    const p = cur(), D = now.d, v = p?.video;
    if (now.live && !waiting && v) {
      // the timeline follows the video so a slow connection can't cost you a life; once the clip is over or held, it runs on the clock
      const own = now.swapped ? D.then[0] : 0, vt = own + (D.hold && now.resumed ? D.hold[1] - D.hold[0] : 0) + v.currentTime;
      if (D.hold && !now.resumed && !now.paused && v.currentTime >= D.hold[0]) { v.pause(); now.paused = true; now.t = D.hold[0]; }
      now.t = now.paused || v.ended ? now.t + dt : Math.max(now.t, vt); if (now.paused && now.t >= D.hold[1]) { now.paused = false; now.resumed = true; v.play().catch(() => {}); }
      if (state === 'play') {
        if (D.then && !now.swapped && now.t >= D.then[0]) { now.swapped = true; clip(D.then[1]); }
        if (D.die && now.t >= D.die) die(); else if (D.next && now.t >= D.next[0]) go(D.next[1]);
      }
    }
    while (later.length && now.t >= later[0][0] && now.live) speak(later.shift()[1], p);
    if (now.signed && (now.signed -= dt) <= 0 && state === 'play') { now.signed = 0; sign(''); }
    if (!big && now.d.hit && !now.d.down && now.d.early && now.t >= now.d.hit[0] && state === 'play') sign('DRAW!');
    const L = LINES[now.clip], x = L && v ? L.find(l => v.currentTime >= l[0] && v.currentTime < l[1])?.[2] : ''; line = shout && now.t < shout[0] + shout[1] ? shout[2] : x || (waiting ? 'Loading…' : '');
  }
  if (state === 'end') { now.t += dt; line = vr() ? now.outro : ''; }
  if (state === 'dead') { now.dead += dt; fall = Math.min(1, fall + dt * 1.7); if (now.dead > 1.4) small = tell('Shoot to put in another quarter', 'Tap to put in another quarter', 'Pull the trigger to put in another quarter'); if (now.dead > .4) $('#veil').classList.remove('on'); }
  if (loading) { loadT -= dt; if (loadT <= 0) { ammo++; sfx.shell(); gun.insert(); rig.guns.forEach(c => c.g.insert()); loadT = .42; small = ''; if (ammo >= 6) { loading = false; sfx.cock(); } } }
}
r.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .1); step(dt); words(); playTune();
  if (now.d && cur()) { cur().home.updateMatrixWorld(); }
  hinge.update(dt, follow(), now.live && (state === 'play' || state === 'dead'));
  const f = dt * 1.6; if (keys.ArrowLeft || keys.a) yaw += f; if (keys.ArrowRight || keys.d) yaw -= f; if (keys.ArrowUp) pitch = Math.min(1.2, pitch + f); if (keys.ArrowDown) pitch = Math.max(-1.2, pitch - f);
  if (free && !locked() && !finger && state === 'play') { const e = Math.max(0, Math.abs(aim.x) - .45) / .55; yaw -= Math.sign(aim.x) * e * e * dt * 3.2; const g = Math.max(0, Math.abs(aim.y) - .6) / .4; pitch = Math.max(-1, Math.min(1, pitch + Math.sign(aim.y) * g * g * dt * 1.2)); }
  zoom += (zoomTo - zoom) * (1 - Math.exp(-dt * 14)); shake *= Math.exp(-dt * 12);
  const xr = r.xr.isPresenting, F = fall * fall * (3 - 2 * fall) * (calm ? .15 : 1);
  if (!xr) { cam.fov = (cam.aspect < 1 ? 72 : 60) * (1 - zoom * .58); cam.updateProjectionMatrix(); cam.position.set(0, EYE - F * 1.25, 0); cam.rotation.set(pitch + (calm ? 0 : shake * .02) + F * .25, yaw, F * 1.1); } else { cam.getWorldDirection(v3); v3.y = 0; v3.normalize(); board.position.copy(cam.getWorldPosition(new THREE.Vector3())).addScaledVector(v3, 2.4); board.position.y += .35; board.lookAt(cam.getWorldPosition(new THREE.Vector3())); }
  board.visible = xr && !!(big || small || line); red.material.opacity = state === 'dead' ? Math.max(0, .75 - now.dead * .5) : 0; red.visible = xr && red.material.opacity > 0;
  if (ac) { const l = ac.listener, o = cam.getWorldPosition(v3), d = cam.getWorldDirection(new THREE.Vector3()); if (l.positionX) { l.positionX.value = o.x; l.positionY.value = o.y; l.positionZ.value = o.z; l.forwardX.value = d.x; l.forwardY.value = d.y; l.forwardZ.value = d.z; } else { l.setPosition(o.x, o.y, o.z); l.setOrientation(d.x, d.y, d.z, 0, 1, 0); } }
  flash.intensity *= Math.exp(-dt * 22); for (const b of bits) if (b.visible) { b.life -= dt; b.v.y -= dt * 5; b.position.addScaledVector(b.v, dt); b.rotation.x += dt * 9; b.scale.setScalar(Math.max(.01, b.life * 1.6)); if (b.life <= 0) b.visible = false; }
  gun.update(dt, ammo, loading); rig.guns.forEach(c => c.g.update(dt, ammo, loading)); [...pips.children].forEach((p, i) => p.className = i < ammo ? 'full' : ''); document.body.dataset.state = state; document.body.classList.toggle('free', free && !locked()); $('#cross').style.transform = free && !locked() && !touch ? `translate(${aim.x * innerWidth / 2}px,${-aim.y * innerHeight / 2}px)` : '';
  if (!xr) { gun.root.rotation.set(.04 + (free ? aim.y * .25 : 0), .2 - (free ? aim.x * .3 : 0), 0); gun.root.position.y = -.17 - zoom * .03 + Math.sin(performance.now() / 900) * .002 - F * .3; gun.root.visible = state !== 'end' && state !== 'dead'; }
  r.clear(); r.render(scene, cam); if (!xr) { r.clearDepth(); r.render(hands, hcam); }
});
Object.assign(window, { cast, look: (y, p = 0) => { yaw = y; pitch = p; }, renderer: r, hinge, letters, facts: () => ({ titleT, doors: hinge.leaves.map(l => l.key + ':' + (l.a * 57.3 | 0)).join(' '), tune: tune?.gain.value, state, ammo, loading, quarters, run, waiting, free, bodies, chest: cur() && chest(cur()).toArray(), clip: now.clip, t: now.t, beat: now.beat, big, small, line }) });
title(); sign('MAD DOG 2021', 'Loading…'); cast.mhello.ready.then(() => { window.ready = true; sign('', tell('Click to start', 'Tap to start', 'Pull the trigger to start')); });

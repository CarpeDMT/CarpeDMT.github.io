import * as THREE from 'three';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { add, toon } from '../gun.js';
import { doll, limb, sway } from './folk.js';
import { mirror } from './mirror.js';
import { nico } from './nico.js';
import { wardrobe } from './wardrobe.js';
import { player, FLOOR } from './body.js';
import { near, post } from './solid.js';
import { reach } from './swipe.js';
import { yard, bells, MIRROR } from './yard.js';
const VERSION = '1.2', DATE = 'Dec 29, 2026'; // shown on the page, on the mirror and on your left wrist. Keep the list in index.html the same.
const $ = q => document.querySelector(q), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(75, 1, .04, 260), rig = new THREE.Group(); rig.add(cam); scene.add(rig); cam.rotation.order = 'YXZ';
const r = new THREE.WebGLRenderer({ antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.xr.enabled = true; document.body.prepend(r.domElement); const canvas = r.domElement;
navigator.xr?.isSessionSupported('immersive-vr').then(y => { if (!y) return; const b = VRButton.createButton(r); document.body.append(b); setTimeout(() => { b.style.left = 'auto'; b.style.right = '16px'; }, 200); }).catch(() => {});
yard(scene); const touch = matchMedia('(pointer: coarse)').matches, vr = () => r.xr.isPresenting, UP = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), ZERO = { x: 0, y: 0, z: 0 };
const PHONE = { grip: true, jump: 1.3, top: 6.5, limit: .3, slide: 5 }, HEADSET = { grip: false, jump: 1.2, top: 9, limit: .4, slide: .9 }, me = player(PHONE);

// ---- sound
let ac; const wake = () => { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); } if (ac.state === 'suspended') ac.resume(); };
const thud = k => { if (!ac) return; const t = ac.currentTime, n = ac.createBuffer(1, ac.sampleRate * .09, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / d.length * 7); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = n; f.type = 'lowpass'; f.frequency.value = 500 + k * 1500; g.gain.value = .12 + k * .4; s.connect(f).connect(g).connect(ac.destination); s.start(t); };
const ding = i => { if (!ac) return; for (const [m, v] of [[1, .22], [2.76, .09], [5.4, .04]]) { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.value = 523 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][i % 11] / 12) * m; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + 1.2 / m); o.connect(g).connect(ac.destination); o.start(); o.stop(t + 1.3); } };

// ---- noodle arms, the same pair in both
const arms = [limb(-1), limb(1)]; for (const a of arms) scene.add(a.tube, a.hand);
const S = new THREE.Vector3(), T = new THREE.Vector3(), Q = new THREE.Quaternion(), M4 = new THREE.Matrix4(), X = new THREE.Vector3(), Z = new THREE.Vector3(); let fresh = true;
function drape(a, dt, head, yaw, aim) { // shoulder to hand, with two loose joints that sag and swing after them
  S.set(a.side * .15, -.27, .03).applyAxisAngle(UP, yaw).add(head); const h = me.hands[a.side < 0 ? 0 : 1]; a.at.copy(h.at); near(h.at.x, h.at.y, h.at.z);
  if (h.touching) { const n = near.n; a.n.lerp(T.set(...n), 1 - Math.exp(-dt * 25)).normalize(); Z.set(Math.sin(yaw), 0, Math.cos(yaw)); if (Math.abs(a.n.y) < .7) Z.set(0, -1, 0); Z.addScaledVector(a.n, -Z.dot(a.n)).normalize(); X.crossVectors(a.n, Z); Q.setFromRotationMatrix(M4.makeBasis(X, a.n, Z)); a.at.addScaledVector(a.n, -.012); } else Q.copy(aim);
  a.q.slerp(Q, fresh ? 1 : 1 - Math.exp(-dt * 22)); a.hand.quaternion.copy(a.q); a.hand.position.copy(a.at); a.fist = (a.fist || 0) + ((h.held ? 1 : 0) - (a.fist || 0)) * (1 - Math.exp(-dt * 30)); a.hand.scale.set(1 + a.fist * .12, 1 + a.fist * .3, 1 - a.fist * .3);
  sway(a, S, dt, yaw, fresh);
}

// ---- company: you as others see you, Nico, the mirror and things to wear
const self = doll(), friend = nico(scene, { x: -2, z: 1.3 }, -2.5, () => ac), glass = mirror(r, 2.2, 2.42); self.root.visible = false; scene.add(self.root, glass); post(-2, .38, 1.3, .19, .76); glass.position.set(MIRROR.x, 1.36, MIRROR.z); glass.rotation.y = MIRROR.turn; glass.translateZ(.11);
const boing = up => { if (!ac) return; [0, .07].forEach((d, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + d, f = (up ? [420, 640] : [520, 330])[i]; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (up ? 1.6 : .7), t + .09); g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .18); }); };
const wear = wardrobe(scene, self, (_, on) => { boing(on); buzz(0, .7); buzz(1, .7); $('#off').hidden = !wear.any(); }); $('#off').onclick = () => { wear.off(); };
{ const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 512; c.height = 64; g.fillStyle = '#2a1020'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#ffe9c9'; g.font = '600 32px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`Noodle arms v${VERSION} · ${DATE}`, 256, 34); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; m.anisotropy = 4; const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .15), new THREE.MeshBasicMaterial({ map: m })); p.position.copy(glass.position).setY(2.5); p.rotation.y = MIRROR.turn; p.translateZ(.01); scene.add(p); } $('#ver').textContent = `v${VERSION} · ${DATE}`;
const eyeQ = new THREE.Quaternion();
function company(dt) {
  self.root.position.set(0, 0, 0); self.head.position.copy(me.head); self.head.quaternion.copy(vr() ? eyeQ : cam.quaternion); self.body.position.set(me.head.x, me.head.y - .4, me.head.z); self.body.rotation.y = yaw; self.live(dt); friend.update(dt, v3.copy(me.head), yaw); wear.update(dt, T0, me.hands, me.head);
  // the reflection is the only place you can see your own head
  rig.updateMatrixWorld(true); let eyes = [cam]; if (vr()) { r.xr.updateCamera(cam); eyes = r.xr.getCamera().cameras; if (!eyes.length) return; } self.root.visible = true; reflected = glass.reflect(scene, eyes, vr() ? 9 : 13, 1024); self.root.visible = false;
}
let reflected = false;

// ---- phone (and mouse): a thumb on each half of the screen is an arm. Up and down strokes, sideways turns.
let yaw = 0, pitch = 0, look = 0, started = false; const thumbs = [null, null], hand = [-1, 1].map(s => ({ ...reach(s, -.35, 0), on: false, goal: { ...ZERO } })), keys = {};
const place = (t, e) => { t.v = 1 - e.clientY / innerHeight * 2; t.x = e.clientX; };
canvas.addEventListener('pointerdown', e => { wake(); start(); if (vr()) return; e.preventDefault(); const i = e.pointerType === 'mouse' ? e.button === 2 ? 1 : e.button === 0 ? (e.clientX < innerWidth / 2 ? 0 : 1) : -1 : e.clientX < innerWidth / 2 ? 0 : 1; if (i < 0 || thumbs[i]) return; canvas.setPointerCapture?.(e.pointerId); const t = thumbs[i] = { id: e.pointerId, u: 0 }; place(t, e); });
addEventListener('pointermove', e => { for (const t of thumbs) if (t?.id === e.pointerId) { const was = t.x; place(t, e); const d = (t.x - was) / Math.min(innerWidth, 900); turn(d * 2.3); t.u = Math.max(-1, Math.min(1, t.u + d * 2)); break; } });
const lift = e => thumbs.forEach((t, i) => { if (t?.id === e.pointerId) thumbs[i] = null; }); addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('blur', () => thumbs.fill(null)); addEventListener('contextmenu', e => { if (e.target === canvas) e.preventDefault(); });
addEventListener('keydown', e => { keys[e.key] = true; if (e.key.startsWith('Arrow')) e.preventDefault(); if (e.key === 'r' && !e.metaKey && !e.ctrlKey) home(); }); addEventListener('keyup', e => keys[e.key] = false);
function turn(a) { yaw += a; me.turn(a); }
// tilt: turning the phone turns your head
const tilt = { on: false, y: null, q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Quaternion() }, flat = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2), rad = d => d * Math.PI / 180, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const onTilt = e => { if (!tilt.on || e.alpha === null) return; tilt.q.setFromEuler(tilt.e.set(rad(e.beta), rad(e.alpha), -rad(e.gamma), 'YXZ')).multiply(flat).multiply(tilt.s.setFromAxisAngle(Z.set(0, 0, 1), -rad(screen.orientation?.angle || 0))); v3.set(0, 0, -1).applyQuaternion(tilt.q); const y = Math.atan2(-v3.x, -v3.z), p = Math.asin(Math.max(-1, Math.min(1, v3.y))); if (tilt.y !== null) { turn(wrap(y - tilt.y)); pitch = Math.max(-1.1, Math.min(1.1, pitch + p - tilt.p)); } tilt.y = y; tilt.p = p; };
$('#tilt').hidden = !touch || !window.DeviceOrientationEvent; $('#tilt').onclick = async () => { if (!tilt.on) { try { if (DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return; } catch { return; } addEventListener('deviceorientation', onTilt); tilt.y = null; } else { removeEventListener('deviceorientation', onTilt); pitch = 0; } tilt.on = !tilt.on; $('#tilt').textContent = tilt.on ? 'Tilt: on' : 'Tilt to look'; };
$('#home').onclick = () => home();

// ---- headset: the arms are your arms. The right stick turns you.
const grips = [0, 1].map(i => { const g = r.xr.getControllerGrip(i); rig.add(g); g.addEventListener('connected', e => g.src = e.data); g.addEventListener('disconnected', () => g.src = null); return g; }); let rigYaw = 0, snapped = false; const local = { head: new THREE.Vector3(), hands: [new THREE.Vector3(), new THREE.Vector3()] }, squeezed = [false, false];
r.xr.addEventListener('sessionstart', () => { wake(); start(); Object.assign(me.tune, HEADSET); thumbs.fill(null); rigYaw = yaw; cold = true; document.body.classList.add('vr'); });
r.xr.addEventListener('sessionend', () => { Object.assign(me.tune, PHONE); yaw = rigYaw; me.pos.x = me.head.x; me.pos.y = me.head.y; me.pos.z = me.head.z; me.reset(ZERO, hand); rig.position.set(0, 0, 0); rig.rotation.set(0, 0, 0); fresh = true; document.body.classList.remove('vr'); size(); });
r.xr.setFoveation?.(1); let cold = true;
function headset(dt, frame) {
  const pose = frame?.getViewerPose(r.xr.getReferenceSpace()); if (!pose) return; const p = pose.transform.position, o = pose.transform.orientation; local.head.set(p.x, p.y, p.z);
  const stick = grips.find(g => g.src?.handedness === 'right')?.src?.gamepad?.axes?.[2] || 0; if (Math.abs(stick) > .6 && !snapped) { snapped = true; const a = -Math.sign(stick) * Math.PI / 4, h = local.head.clone().applyAxisAngle(UP, rigYaw); rigYaw += a; const n = local.head.clone().applyAxisAngle(UP, rigYaw); me.pos.x += h.x - n.x; me.pos.z += h.z - n.z; me.turn(a); me.hands.forEach(g => { if (g.held) return; v3.copy(g.at).sub(me.head).applyAxisAngle(UP, a).add(me.head); Object.assign(g.at, { x: v3.x, y: v3.y, z: v3.z }); g.touching = false; }); } if (Math.abs(stick) < .3) snapped = false;
  const rel = q => { const w = q.clone().applyAxisAngle(UP, rigYaw); return { x: w.x, y: w.y, z: w.z }; }, head = rel(local.head), hands = [null, null];
  for (const g of grips) { const i = g.src?.handedness === 'left' ? 0 : g.src?.handedness === 'right' ? 1 : -1; if (i < 0 || !g.visible) continue; g.updateMatrix(); hands[i] = { ...rel(v3.set(0, 0, -.06).applyMatrix4(g.matrix)), on: true, squeeze: (g.src.gamepad?.buttons?.[1]?.value || 0) > .45 }; aims[i].copy(g.quaternion).premultiply(Q.setFromAxisAngle(UP, rigYaw)).multiply(Q.setFromAxisAngle(X.set(1, 0, 0), -.5)); }
  hands.forEach((h, i) => { if (!h) hands[i] = { x: head.x + (i ? .25 : -.25), y: head.y - .5, z: head.z - .1, on: false }; });
  if (cold) { cold = false; fresh = true; me.pos.x = me.head.x - head.x; me.pos.z = me.head.z - head.z; me.pos.y = Math.max(me.head.y, FLOOR) - head.y; me.reset(head, hands); }
  hands.forEach((h, i) => { if (h.squeeze && !squeezed[i] && !me.hands[i].held && h.y > head.y + .06 && Math.hypot(h.x - head.x, h.y - head.y - .15, h.z - head.z) < .3) wear.off(); squeezed[i] = !!h.squeeze; }); // take things off with a squeeze above your head
  me.step(dt, head, hands); rig.position.set(me.pos.x, me.pos.y, me.pos.z); rig.rotation.y = rigYaw; eyeQ.set(o.x, o.y, o.z, o.w).premultiply(Q.setFromAxisAngle(UP, rigYaw)); v3.set(0, 0, -1).applyQuaternion(Q.set(o.x, o.y, o.z, o.w)); yaw = rigYaw + Math.atan2(-v3.x, -v3.z);
}
const aims = [new THREE.Quaternion(), new THREE.Quaternion()], goal = [new THREE.Vector3(), new THREE.Vector3()], E = new THREE.Euler(0, 0, 0, 'YXZ');
function handheld(time) {
  const steps = Math.ceil(time * 90) || 1; for (let n = 0; n < steps; n++) limbs(time / steps); // small steps, so a slow phone moves like a fast one
  const climb = me.hands.some(h => h.touching) && Math.max(0, me.vel.y) > .8 ? .12 : 0; look += (climb + (tilt.on ? 0 : -.1) - look) * (1 - Math.exp(-time * 4)); cam.fov = cam.aspect < 1 ? 84 : 72; cam.updateProjectionMatrix(); cam.position.set(me.pos.x, me.pos.y, me.pos.z); cam.rotation.set(pitch + look, yaw, 0);
}
function limbs(dt) {
  if (keys.ArrowLeft || keys.a) turn(dt * 2.2); if (keys.ArrowRight || keys.d) turn(-dt * 2.2);
  [0, 1].forEach(i => { const t = thumbs[i], g = reach(i ? 1 : -1, t ? t.v : -.35, t ? t.u : 0), h = hand[i]; goal[i].set(g.x, g.y, g.z).applyAxisAngle(UP, yaw); const k = 1 - Math.exp(-dt * (t ? 40 : 11)); h.x += (goal[i].x - h.x) * k; h.y += (goal[i].y - h.y) * k; h.z += (goal[i].z - h.z) * k; h.on = !!t; const q = 1 - Math.exp(-dt * 55); if (!t || !h.was) Object.assign(h.goal, { x: goal[i].x, y: goal[i].y, z: goal[i].z }); else for (const a of 'xyz') h.goal[a] += (goal[i][a] - h.goal[a]) * q; h.was = !!t; aims[i].setFromEuler(E.set(-.3 + (t ? t.v * .5 : -.5), yaw, 0)); });
  me.step(dt, ZERO, hand);
}

// ---- the bells: slap all of them, against the clock
const gong = new THREE.SphereGeometry(.2, 20, 14), lit = new THREE.MeshToonMaterial({ color: '#ffc23d', emissive: '#c25a00', emissiveIntensity: .5 }), hung = bells.map(p => { const g = new THREE.Group(); add(g, gong, lit, [0, 0, 0], [0, 0, 0], .025); add(g, new THREE.CylinderGeometry(.07, .07, .06, 12), toon('#7a4a78'), [0, .21, 0], [0, 0, 0], .01); g.position.copy(p); scene.add(g); g.got = 0; return g; }); let clock = 0, got = 0, best = 0;
function ring(dt, t) { hung.forEach((b, i) => { if (b.got) { b.got += dt; b.scale.setScalar(Math.max(.001, 1 - b.got * 4)); b.visible = b.got < .25; return; } b.position.y = bells[i].y + Math.sin(t * 2 + i) * .06; b.rotation.y = t; if (me.hands.some(h => v3.copy(h.at).distanceTo(b.position) < .36) || v3.copy(me.head).distanceTo(b.position) < .5) { b.got = .001; ding(got); got++; buzz(1, .7); if (got === bells.length) best = best ? Math.min(best, clock) : clock; } }); if (got && got < bells.length) clock += dt; }
const time = s => `${s / 60 | 0}:${(s % 60).toFixed(1).padStart(4, '0')}`; let shown = '';
const sc = document.createElement('canvas'); sc.width = 256; sc.height = 96; const st = new THREE.CanvasTexture(sc), wrist = new THREE.Mesh(new THREE.PlaneGeometry(.12, .045), new THREE.MeshBasicMaterial({ map: st, transparent: true, fog: false })); wrist.position.set(0, .062, .06); wrist.rotation.x = -Math.PI / 2; wrist.visible = false; arms[0].hand.add(wrist);
function score() { const s = `${got} of ${bells.length} bells` + (got ? ' · ' + time(clock) : ''); if (s === shown) return; shown = s; $('#score').textContent = got === bells.length ? `All ${got} bells in ${time(clock)}` : s; if (vr()) { const g = sc.getContext('2d'); g.clearRect(0, 0, 256, 96); g.fillStyle = '#2a1020'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#ffe9c9'; g.textAlign = 'center'; g.font = '700 40px system-ui'; g.fillText(`${got}/${bells.length}`, 128, 42); g.font = '600 30px system-ui'; g.fillText(time(clock), 100, 82); g.font = '600 22px system-ui'; g.fillStyle = '#ffb27a'; g.fillText('v' + VERSION, 212, 82); st.needsUpdate = true; } }
const buzz = (i, k) => { const a = grips.find(g => g.src?.handedness === (i ? 'right' : 'left'))?.src?.gamepad?.hapticActuators?.[0]; if (vr()) a?.pulse?.(k, 40); else if (touch) navigator.vibrate?.(k > .5 ? 14 : 7); };
function start() { if (started) return; started = true; document.body.classList.add('on'); }
function home() { const h = vr() ? { x: me.head.x - me.pos.x, y: me.head.y - me.pos.y, z: me.head.z - me.pos.z } : ZERO; Object.assign(me.pos, { x: -h.x, y: FLOOR - h.y, z: 4 - h.z }); me.reset(h, vr() ? me.hands.map(() => h) : hand); if (!vr()) { yaw = 0; pitch = 0; } cold = vr(); if (cold) me.head = { x: 0, y: FLOOR, z: 4 }; fresh = true; got = clock = 0; hung.forEach(b => { b.got = 0; b.scale.setScalar(1); b.visible = true; }); }

const size = () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight); }; addEventListener('resize', size); size(); home();
const ticks = new THREE.Clock(); let T0 = 0;
r.setAnimationLoop((_, frame) => {
  const dt = Math.min(ticks.getDelta(), .05); T0 += dt; const was = me.hands.map(h => h.touching), had = me.hands.map(h => h.held); if (vr()) headset(dt, frame); else handheld(dt);
  me.hands.forEach((h, i) => { if (h.held && !had[i]) { thud(h.plant); buzz(i, .8); } else if (h.touching && !was[i]) { thud(h.plant); buzz(i, .15 + h.plant * .3); } }); if (me.pos.y < -20) home();
  arms.forEach((a, i) => drape(a, dt, me.head, yaw, aims[i])); fresh = false; company(dt); ring(dt, T0); score(); wrist.visible = vr(); r.render(scene, cam);
});
Object.assign(window, { me, friend, wear, self, reflected: () => reflected, renderer: r, facts: () => ({ pos: { ...me.head }, vel: { ...me.vel }, touching: me.hands.map(h => h.touching), held: me.hands.map(h => h.held), got, clock, yaw, vr: vr(), calls: r.info.render.calls, tris: r.info.render.triangles }), put: (x, y, z, a = 0) => { Object.assign(me.pos, { x, y, z }); yaw = a; me.reset(ZERO, hand); fresh = true; } }); window.ready = true;

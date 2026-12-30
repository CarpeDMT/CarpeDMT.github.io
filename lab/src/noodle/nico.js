import * as THREE from 'three';
import { doll, limb, sway } from './folk.js';
import { FLOOR } from './body.js';
// Nico. He sits by the start, his face follows you around his head, and he's always pleased to see you.
const NEAR = 2.7, FACE = 6.5, AFAR = 4.2, UP = new THREE.Vector3(0, 1, 0), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), pop = q => q <= 0 ? 0 : q >= 1 ? 1 : 1 + 2.7 * (q - 1) ** 3 + 1.7 * (q - 1) ** 2;
const BITS = 'mi ba bo ni wen no pa do li mo fe wa zu bi noo dle ko pim lo ta'.split(' '), any = a => a[Math.random() * a.length | 0], word = () => { let w = ''; for (let i = 0, n = 1 + Math.random() * 2.4; i < n; i++) w += any(BITS); return w; };
const babble = () => { const w = [0, 1, 2].map(word), s = w.join(' '); return s[0].toUpperCase() + s.slice(1) + any(['!', '?', '!', '~']); };
// one squeaky syllable per letter: a buzz through two mouth-shaped filters, with a puff of noise for consonants
const MOUTH = { a: [900, 1500], e: [560, 2100], i: [340, 2700], o: [560, 950], u: [380, 800], y: [340, 2500] };
function squeak(ac, letter, gain, pan) {
  const t = ac.currentTime, l = letter.toLowerCase(), vowel = MOUTH[l], f = vowel || MOUTH['aeiou'[l.charCodeAt(0) % 5]], o = ac.createOscillator(), g = ac.createGain(), out = ac.createGain(), P = ac.createStereoPanner?.(), pitch = 330 * 2 ** ((Math.random() * 5 - 2 + (l.charCodeAt(0) % 7) * .5) / 12), long = vowel ? .085 : .055;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(pitch * 1.12, t); o.frequency.exponentialRampToValueAtTime(pitch * .94, t + long); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vowel ? 1 : .55, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + long); o.connect(g);
  f.forEach((hz, i) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = hz * 1.25; b.Q.value = 5; const k = ac.createGain(); k.gain.value = i ? .55 : 1; g.connect(b).connect(k).connect(out); });
  if (!vowel) { const n = ac.createBuffer(1, ac.sampleRate * .02 | 0, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = ac.createBufferSource(), h = ac.createBiquadFilter(); s.buffer = n; h.type = 'highpass'; h.frequency.value = 2200; const k = ac.createGain(); k.gain.value = .14; s.connect(h).connect(k).connect(out); s.start(t); }
  out.gain.value = gain; if (P) { P.pan.value = pan; out.connect(P).connect(ac.destination); } else out.connect(ac.destination); o.start(t); o.stop(t + long + .02);
}
function bubble() {
  const c = document.createElement('canvas'), W = c.width = 768, HH = c.height = 448, g = c.getContext('2d'), map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; map.generateMipmaps = true;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2 * HH / W).translate(0, .35, 0), new THREE.MeshBasicMaterial({ map, transparent: true, fog: false, depthWrite: false })); mesh.visible = false; mesh.renderOrder = 5;
  const line = (s, y, size, color, t, from, wave) => { g.font = `400 ${size}px "Alfa Slab One", Rockwell, serif`; const w = [...s].map(k => g.measureText(k).width + size * .03); let x = W / 2 - w.reduce((a, b) => a + b, 0) / 2; [...s].forEach((k, i) => { const q = pop((t - (from + i) * STEP) / .16); if (q > 0) { g.save(); g.translate(x + w[i] / 2, y - Math.sin(t * 7 - i * .7) * wave - (1 - Math.min(1, (t - (from + i) * STEP) / .2)) * 26); g.rotate(Math.sin(t * 5 + i * 1.9) * .05); g.scale(q, q); g.fillStyle = color; g.fillText(k, 0, 0); g.restore(); } x += w[i]; }); };
  mesh.draw = (big, small, t) => {
    g.clearRect(0, 0, W, HH); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const wob = i => Math.sin(t * 6 + i * 1.7) * 5, l = 34, r = W - 34, a = 74, b = 348, R = 88;
    g.beginPath(); g.moveTo(l + R, a + wob(0)); g.quadraticCurveTo(W / 2, a - 16 + wob(1), r - R, a + wob(2)); g.quadraticCurveTo(r + wob(3), a, r + wob(3), a + R); g.lineTo(r + wob(4), b - R); g.quadraticCurveTo(r, b, r - R, b + wob(5)); g.lineTo(W / 2 + 62, b + wob(6)); g.quadraticCurveTo(W / 2 + 30, b + 40, W / 2 - 14 + wob(1), HH - 14); g.quadraticCurveTo(W / 2 - 10, b + 34, W / 2 - 26, b + wob(6)); g.lineTo(l + R, b + wob(7)); g.quadraticCurveTo(l, b, l + wob(8), b - R); g.lineTo(l + wob(9), a + R); g.quadraticCurveTo(l, a, l + R, a + wob(0)); g.closePath();
    g.strokeStyle = '#2a1020'; g.lineWidth = 26; g.stroke(); g.fillStyle = '#fffaf0'; g.fill();
    g.save(); g.translate(150, 66); g.rotate(-.07 + Math.sin(t * 3) * .02); g.beginPath(); g.roundRect(-98, -36, 196, 72, 36); g.lineWidth = 16; g.stroke(); g.fillStyle = '#e8543a'; g.fill(); g.font = '400 42px "Alfa Slab One", Rockwell, serif'; g.fillStyle = '#fff'; g.fillText('Nico', 0, 3); g.restore();
    line(big, 186, 118, '#2a1020', t, 0, 6); line(small, 288, 44, '#b8406a', t, big.length + 2, 3); map.needsUpdate = true;
  }; return mesh;
}
const STEP = .062;
export function nico(scene, at, yaw, sound) {
  const me = doll(), arms = [limb(-1), limb(1)], talk = bubble(), S = new THREE.Vector3(), D = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), O = new THREE.Vector3(), local = (x, y, z) => O.set(x, y, z).applyAxisAngle(UP, yaw).add(me.root.position), wide = { x: 0, v: 0 }, squash = { x: 0, v: 0 }, tip = { x: 0, v: 0 };
  document.fonts?.load('40px "Alfa Slab One"').catch(() => {}); scene.add(me.root, talk); for (const a of arms) scene.add(a.tube, a.hand); let t = 0, said = null, line = '', count = 0, inside = false, hop = 9, fresh = true, faced = 0;
  const spring = (s, to, k, d, dt) => { const m = Math.ceil(dt / .01) || 1; for (let i = 0; i < m; i++) { s.v += ((to - s.x) * k - s.v * d) * dt / m; s.x += s.v * dt / m; } };
  const hello = () => { said = 0; count = 0; line = babble(); hop = 0; squash.v -= 5; wide.v += 3; };
  return { me, talk, hello, state: () => ({ said, line, wide: wide.x, face: me.face.rotation.y, inside }),
    update(dt, you, facing) {
      t += dt; hop += dt; const d = D.copy(you).sub(me.root.position).setY(0).length();
      if (d < NEAR && !inside) { inside = true; if (said === null) hello(); } else if (d > AFAR) inside = false;
      const jump = hop < .42 ? Math.sin(hop / .42 * Math.PI) * .26 : 0; if (hop - dt < .42 && hop >= .42) squash.v -= 4.5; spring(squash, 0, 240, 13, dt);
      const breath = Math.sin(t * 2.4) * .012, k = 1 + breath + squash.x * .5 + jump * .5; me.root.position.set(at.x, 0, at.z); me.body.position.y = .22 * k + jump; me.body.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); me.body.rotation.y = yaw; me.head.position.set(0, .2 + .42 * k + jump, 0); me.head.rotation.set(0, yaw, Math.sin(t * 1.3) * .03); me.curl.rotation.z = Math.sin(t * 5) * .08 + squash.x * 2;
      // the face: slides around his head to look straight at you
      me.head.updateWorldMatrix(true, false); D.copy(you); me.head.worldToLocal(D); const near = d < FACE, ry = near ? Math.atan2(-D.x, -D.z) : Math.sin(t * .5) * .35, rx = near ? clamp(Math.atan2(D.y, Math.hypot(D.x, D.z)), -.75, .85) : 0; Q.setFromEuler(E.set(rx, ry, 0)); faced += ((near ? 11 : 4) - faced) * Math.min(1, dt * 4); me.face.quaternion.slerp(Q, fresh ? 1 : 1 - Math.exp(-dt * faced));
      // arms: one waves while he says it, and both rest on the ground otherwise
      arms.forEach((a, i) => { const wave = i === 1 && said !== null && said < 2.1, w = wave ? local(.5 + Math.sin(said * 15) * .09, .7 + jump, -.14) : local(a.side * .3, .06 + jump * 1.5, -.12); a.hand.position.lerp(w, fresh ? 1 : 1 - Math.exp(-dt * 13)); Q.setFromEuler(E.set(wave ? Math.PI / 2 - .15 : 0, yaw, wave ? -Math.sin(said * 15) * .5 : 0)); a.hand.quaternion.slerp(Q, fresh ? 1 : 1 - Math.exp(-dt * 13)); S.copy(local(a.side * .15, .36 * k + jump, 0)); sway(a, S, dt, yaw, fresh); }); fresh = false;
      // the bubble: springs open, jolts with every letter, and shrinks away
      if (said !== null) {
        said += dt; const all = 'Hello!  ' + line, n = Math.min(all.length, Math.floor(said / STEP) + 1); while (count < n) { const c = all[count++]; if (/[a-z]/i.test(c)) { me.say(MOUTH[c.toLowerCase()] ? 1 : .55); wide.v += .9; tip.v += (count % 2 ? 1 : -1) * .7; const ac = sound(); if (ac && d < 9) { D.copy(at).sub(you).setY(0).normalize(); squeak(ac, c, .5 / (1 + d * .45), clamp(D.x * Math.cos(facing) - D.z * Math.sin(facing), -1, 1) * .7); } } }
        const over = said > all.length * STEP + 2.6 || d > AFAR + 1; spring(wide, over ? 0 : 1, 230, 13, dt); if (over && wide.x < .06) { said = null; wide.x = wide.v = 0; } else talk.draw('Hello!', line, said);
      }
      spring(tip, 0, 160, 9, dt); talk.visible = said !== null; if (talk.visible) { const s = Math.max(.001, wide.x); talk.position.copy(me.root.position); talk.position.y = me.head.position.y + .27 + Math.sin(t * 2.2) * .015; talk.scale.set(s * (1 - wide.v * .012), s * (1 + wide.v * .012), 1); talk.rotation.set(0, Math.atan2(you.x - talk.position.x, you.z - talk.position.z), tip.x * .12); }
      me.live(dt);
    } };
}

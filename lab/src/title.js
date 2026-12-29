import * as THREE from 'three';
// The title hangs in the street and he walks on behind it. The letters are a distance field, so they can swell in and thin out
// the way the TextMesh Pro title did, on the same keys: [time, value].
const FAT = [[0, -1], [.53, .72], [1.15, .39], [7.08, .51], [7.13, -1]], SOFT = [[0, 0], [.52, 0], [.55, .13], [.7, .18], [1.15, 0]];
const at = (k, t) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const f = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * f * f * (3 - 2 * f); } return k[k.length - 1][1]; };
export const TITLE_END = 7.13, WALKS_ON = 4.52;
export function title3d(lines, width) {
  const W = 1024, LH = lines.length > 1 ? 330 : 230, H = LH * lines.length + 40, R = 26, layer = draw => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `900 ${lines.length > 1 ? 330 : 190}px Rockwell, "Roboto Slab", Georgia, serif`; draw(g); return g.getImageData(0, 0, W, H).data; };
  const each = f => lines.forEach((t, i) => f(t, W / 2, 20 + LH * (i + .54), W - 70));
  const out = layer(g => { for (let w = R; w > 0; w--) { g.strokeStyle = `rgb(${255 * (1 - w / R)},0,0)`; g.lineWidth = w * 2; each((...a) => g.strokeText(...a)); } g.fillStyle = '#f00'; each((...a) => g.fillText(...a)); });
  const inn = layer(g => { g.fillStyle = '#f00'; each((...a) => g.fillText(...a)); g.globalCompositeOperation = 'source-atop'; for (let w = R; w > 0; w--) { g.strokeStyle = `rgb(${255 * w / R},0,0)`; g.lineWidth = w * 2; each((...a) => g.strokeText(...a)); } });
  const d = new Uint8Array(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, j = ((H - 1 - y) * W + x) * 4; d[j] = inn[i + 3] > 127 ? 128 + inn[i] / 2 : out[i + 3] > 40 ? out[i] / 2 : 0; d[j + 3] = 255; }
  const tex = new THREE.DataTexture(d, W, H); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const u = { map: { value: tex }, fat: { value: -1 }, soft: { value: 0 } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, width * H / W), new THREE.ShaderMaterial({ uniforms: u, transparent: true, side: THREE.DoubleSide, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform sampler2D map; uniform float fat, soft; varying vec2 v; void main() { float d = texture2D(map, v).r, e = .5 - fat * .3, s = max(fwidth(d), .004) + soft; if (fat < -.99) discard; float ink = smoothstep(e - s, e + s, d), edge = smoothstep(e - .16 - s, e - .16 + s, d); gl_FragColor = vec4(mix(vec3(.2, .06, .04), vec3(1., .96, .86), ink), edge * step(-.9, fat)); }' }));
  m.visible = false; m.set = t => { m.visible = t >= 0 && t < TITLE_END; u.fat.value = at(FAT, t); u.soft.value = at(SOFT, t); }; return m;
}

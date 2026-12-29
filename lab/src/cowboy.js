import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
const scene = new THREE.Scene(); scene.background = new THREE.Color('#f7a873'); scene.fog = new THREE.Fog('#f7a873', 8, 40);
const cam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .05, 200); cam.position.set(.6, 1.35, 2.7);
const r = new THREE.WebGLRenderer({ antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.xr.enabled = true;
document.body.prepend(r.domElement); navigator.xr?.isSessionSupported('immersive-vr').then(y => { if (!y) return; const b = VRButton.createButton(r); document.body.append(b); setTimeout(() => { b.style.left = 'auto'; b.style.right = '16px'; }, 200); }).catch(() => {});
scene.add(new THREE.HemisphereLight('#fff1dd', '#b0603a', 2.2));
const sun = new THREE.DirectionalLight('#ffd9a0', 3); sun.position.set(3, 5, 2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = sun.shadow.camera.bottom = -3; sun.shadow.camera.right = sun.shadow.camera.top = 3; scene.add(sun);
const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshStandardMaterial({ color: '#d98a55', roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const rock = new THREE.MeshStandardMaterial({ color: '#b5532f', roughness: 1, flatShading: true });
for (const [x, z, w, h] of [[-14, -20, 5, 7], [-6, -28, 7, 10], [9, -25, 6, 6], [18, -18, 4, 9]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(w * .7, w, h, 7), rock); m.position.set(x, h / 2 - .2, z); scene.add(m); }
const c = new OrbitControls(cam, r.domElement); c.target.set(0, .72, 0); c.minDistance = 1.2; c.maxDistance = 7; c.maxPolarAngle = 1.55; c.enableDamping = true; c.enablePan = false; c.minAzimuthAngle = -.9; c.maxAzimuthAngle = .9;
// The figure: a grid pushed out along the capture camera's rays by a depth map.
// cowboy.mp4 holds colour (left) and matte (right); cowboy-depth.bin holds 110 repaired depth frames,
// 12 bit, delta coded between frames, low bytes first, gzipped.
const GW = 120, GH = 225, N = 110, LO = 1.8, HI = 2.9;
const CAM = [[0.478156, 0.045896, -0.495261, -0.013816], [0.002735, 0.680535, -0.427717, 0.003151], [0.001565, 0.095214, -0.995456, 0.002955]];
const video = Object.assign(document.createElement('video'), { src: 'media/cowboy.mp4', muted: true, loop: true, playsInline: true, preload: 'auto' });
const tex = new THREE.VideoTexture(video); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
const depth = new THREE.DataTexture(new Float32Array(GW * GH).fill(2.3), GW, GH, THREE.RedFormat, THREE.FloatType); depth.needsUpdate = true;
const A = new THREE.Matrix3().set(...CAM.flatMap(r => r.slice(0, 3))).invert(), off = new THREE.Vector3(...CAM.map(r => -r[3])).applyMatrix3(A);
const pos = [], uv = [], idx = [];
for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
  const ray = new THREE.Vector3((752 + x * 4) / 2048, 1 - (480 + y * 4) / 1536, 1).applyMatrix3(A);
  pos.push(ray.x, ray.y, ray.z); uv.push(x * 4 / 960, 1 - y * 4 / 896);
  if (x < GW - 1 && y < GH - 2) { const i = y * GW + x; idx.push(i, i + GW, i + 1, i + 1, i + GW, i + GW + 1); }
}
const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
const patch = m => { m.onBeforeCompile = s => {
  Object.assign(s.uniforms, { uDepth: { value: depth }, uOff: { value: off }, uVid: { value: tex } });
  s.vertexShader = 'uniform sampler2D uDepth; uniform vec3 uOff; varying vec2 vVid; varying float vCut;\n' + s.vertexShader.replace('#include <begin_vertex>', `
    ivec2 g = ivec2(gl_VertexID % ${GW}, gl_VertexID / ${GW}); float w = texelFetch(uDepth, g, 0).r, lo = w, hi = w;
    for (int k = 0; k < 4; k++) { ivec2 q = clamp(g + ivec2(k == 0 ? 1 : k == 1 ? -1 : 0, k == 2 ? 1 : k == 3 ? -1 : 0), ivec2(0), ivec2(${GW - 1}, ${GH - 1})); float d = texelFetch(uDepth, q, 0).r; lo = min(lo, d); hi = max(hi, d); }
    vCut = hi - lo > .16 ? 1. : 0.; vVid = uv; vec3 transformed = position * w + uOff;`);
  s.fragmentShader = 'uniform sampler2D uVid; varying vec2 vVid; varying float vCut;\n' + s.fragmentShader.replace('void main() {', 'void main() {\n if (vCut > .9 || texture2D(uVid, vVid + vec2(.5, 0.)).g < .4) discard;');
  if (m.isMeshBasicMaterial) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec3 c = texture2D(uVid, vVid).rgb; diffuseColor.rgb = mix(pow(c * .9478672986 + .0521327014, vec3(2.4)), c * .0773993808, vec3(lessThanEqual(c, vec3(.04045))));');
}; return m; };
const man = new THREE.Mesh(geo, patch(new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false })));
man.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }));
man.castShadow = true; man.frustumCulled = false; man.position.set(0, 1.08, 2.4);
const g = new THREE.Group(); g.add(man); g.rotation.x = -17 * Math.PI / 180; g.position.y = .03;
let frames;
const show = f => { f = Math.min(N - 1, Math.max(0, f)); depth.image.data.set(frames.subarray(f * GW * GH, (f + 1) * GW * GH)); depth.needsUpdate = true; window.shown = f; };
const follow = (_, meta) => { show(Math.round(meta.mediaTime * 30)); video.requestVideoFrameCallback(follow); };
(async () => {
  const z = await fetch('media/cowboy-depth.bin'), b = new Uint8Array(await new Response(z.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const n = N * GW * GH, cur = new Int16Array(GW * GH); frames = new Float32Array(n);
  for (let i = 0; i < n; i++) { const c = i % cur.length; cur[c] += (b[i] | b[i + n] << 8) << 16 >> 16; frames[i] = LO + cur[c] / 4095 * (HI - LO); }
  show(0); scene.add(g);
  if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(follow); else video.ontimeupdate = () => show(Math.round(video.currentTime * 30));
  await video.play().catch(() => addEventListener('pointerdown', () => video.play(), { once: true }));
  window.ready = true;
})();
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight); });
r.setSize(innerWidth, innerHeight);
r.setAnimationLoop(() => { c.update(); r.render(scene, cam); });
window.cam = cam; window.THREE_ = THREE;

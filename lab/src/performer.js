import * as THREE from 'three';
// One volumetric clip: a grid pushed out along the capture camera's rays by a depth map.
// The video holds colour (left) and matte (right). The depth file holds steps of a few millimetres, delta coded
// between frames, low bytes first, gzipped.
export class Performer extends THREE.Group {
  constructor(m, video) {
    super(); this.m = m; this.visible = false; this.frame = -1;
    const [GW, GH] = m.grid, [X0, Y0, K] = m.win, [SW, SH] = m.src, [VW, VH] = m.vid;
    this.video = Object.assign(video || document.createElement('video'), { src: m.video, muted: m.muted !== false, loop: !!m.loop, playsInline: true, preload: 'auto' });
    const tex = this.tex = new THREE.VideoTexture(this.video); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    this.uVid = { value: tex }; const uVid = this.uVid, depth = this.depth = new THREE.DataTexture(new Float32Array(GW * GH).fill(2.4), GW, GH, THREE.RedFormat, THREE.FloatType); depth.needsUpdate = true;
    const A = new THREE.Matrix3().set(...m.cam.flatMap(r => r.slice(0, 3))).invert(), off = new THREE.Vector3(...m.cam.map(r => -r[3])).applyMatrix3(A);
    const pos = [], uv = [], idx = [], rows = Math.min(GH - 1, Math.floor(VH / K) - 1);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const ray = new THREE.Vector3((X0 + x * K) / SW, 1 - (Y0 + y * K) / SH, 1).applyMatrix3(A);
      pos.push(ray.x, ray.y, ray.z); uv.push(x * K / (2 * VW), 1 - y * K / VH);
      if (x < GW - 1 && y < rows) { const i = y * GW + x; idx.push(i, i + GW, i + 1, i + 1, i + GW, i + GW + 1); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    // floor plane in the clip's own space: normal, and the capture camera's height above it
    const n = new THREE.Vector3(...m.floor).normalize(), floor = new THREE.Vector4(n.x, n.y, n.z, n.dot(off.clone().add(new THREE.Vector3(...m.shift))));
    const patch = mat => { mat.onBeforeCompile = s => {
      Object.assign(s.uniforms, { uDepth: { value: depth }, uOff: { value: off }, uVid, uFloor: { value: floor } });
      s.vertexShader = 'uniform sampler2D uDepth; uniform vec3 uOff; uniform vec4 uFloor; varying vec2 vVid; varying float vCut;\n' + s.vertexShader.replace('#include <begin_vertex>', `
        ivec2 g = ivec2(gl_VertexID % ${GW}, gl_VertexID / ${GW}); float w = texelFetch(uDepth, g, 0).r, lo = w, hi = w;
        for (int k = 0; k < 4; k++) { ivec2 q = clamp(g + ivec2(k == 0 ? 1 : k == 1 ? -1 : 0, k == 2 ? 1 : k == 3 ? -1 : 0), ivec2(0), ivec2(${GW - 1}, ${GH - 1})); float d = texelFetch(uDepth, q, 0).r; lo = min(lo, d); hi = max(hi, d); }
        float down = dot(uFloor.xyz, position); if (down < -.001) w = min(w, (.012 - uFloor.w) / down); // nothing sinks below the ground
        vCut = hi - lo > ${(m.cut || .16).toFixed(2)} ? 1. : 0.; vVid = uv; vec3 transformed = position * w + uOff;`);
      s.fragmentShader = 'uniform sampler2D uVid; varying vec2 vVid; varying float vCut;\n' + s.fragmentShader.replace('void main() {', 'void main() {\n if (vCut > .9 || texture2D(uVid, vVid + vec2(.5, 0.)).g < .4) discard;');
      if (mat.isMeshBasicMaterial) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec3 c = texture2D(uVid, vVid).rgb; diffuseColor.rgb = mix(pow(c * .9478672986 + .0521327014, vec3(2.4)), c * .0773993808, vec3(lessThanEqual(c, vec3(.04045))));');
    }; mat.customProgramCacheKey = () => `vol${GW}x${GH}x${m.cut}`; return mat; };
    const man = new THREE.Mesh(geo, patch(new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false })));
    man.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }));
    man.castShadow = true; man.frustumCulled = false; man.position.set(...m.shift);
    const g = new THREE.Group(); g.add(man); g.quaternion.setFromUnitVectors(new THREE.Vector3(...m.floor).normalize(), new THREE.Vector3(0, 1, 0)); this.add(g);
  }
  async load() {
    const [GW, GH] = this.m.grid, z = await fetch(this.m.depth), b = new Uint8Array(await new Response(z.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const n = this.m.frames * GW * GH, s = GW * GH, f = this.frames = new Int16Array(n);
    for (let i = 0; i < n; i++) f[i] = (i >= s ? f[i - s] : 0) + ((b[i] | b[i + n] << 8) << 16 >> 16);
    this.show(0);
  }
  show(f) {
    if (!this.frames) return; f = Math.min(this.m.frames - 1, Math.max(0, f)); if (f === this.frame) return; this.frame = f;
    const { lo, step, grid: [w, h] } = this.m, d = this.depth.image.data, o = f * w * h;
    for (let i = 0; i < d.length; i++) d[i] = lo + this.frames[o + i] * step;
    this.depth.needsUpdate = true;
  }
  // iPhones only let a video start later, with sound, if a tap has already started it once
  unlock() { const v = this.video; v.muted = false; return v.play().then(() => { if (!this.visible) v.pause(); }).catch(() => {}); }
  play(from = 0, first) {
    const v = this.video; if (!first) this.visible = true; if (Math.abs(v.currentTime - from) > .02) v.currentTime = from;
    const id = this.run = (this.run || 0) + 1;
    if (v.requestVideoFrameCallback) { const f = (_, x) => { if (id !== this.run) return; if (first) { first(); first = null; this.visible = true; } this.show(Math.round(x.mediaTime * 30)); if (this.hold) { this.hold = false; v.pause(); } v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); }
    else v.ontimeupdate = () => { if (id !== this.run) return; if (first) { first(); first = null; this.visible = true; } this.show(Math.round(v.currentTime * 30)); };
    return v.play().catch(() => {});
  }
  stop() { this.run = (this.run || 0) + 1; this.video.pause(); this.visible = false; }
  // keep the last frame as a still and give the video back
  freeze() {
    const v = this.video, c = document.createElement('canvas'); this.run = (this.run || 0) + 1; v.pause();
    c.width = this.m.vid[0] * 2; c.height = this.m.vid[1]; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; this.tex.dispose(); this.tex = this.uVid.value = t; this.frames = null; this.video = null; return v;
  }
  // let go of the depth and the graphics memory; returns the video if it still had one
  dispose() {
    const v = this.video; this.run = (this.run || 0) + 1; v?.pause(); this.video = this.frames = null; this.tex.dispose(); this.depth.dispose(); this.removeFromParent();
    this.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); o.customDepthMaterial?.dispose(); }); return v;
  }
}

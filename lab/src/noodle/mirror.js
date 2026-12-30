import * as THREE from 'three';
// A flat mirror, drawn once for each eye before the main picture, so it has real depth in a headset. After three.js's Reflector.
export function mirror(r, w, h) {
  const n = new THREE.Vector3(), at = new THREE.Vector3(), eye = new THREE.Vector3(), look = new THREE.Vector3(), R = new THREE.Matrix4(), plane = new THREE.Plane(), c = new THREE.Vector4(), q = new THREE.Vector4(), ghost = new THREE.PerspectiveCamera(), sides = [];
  const side = i => sides[i] ||= { rt: new THREE.WebGLRenderTarget(1024, 1024, { samples: 4, type: THREE.HalfFloatType }), m: new THREE.Matrix4() };
  const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: null }, M: { value: new THREE.Matrix4() }, on: { value: 0 } }, vertexShader: 'uniform mat4 M; varying vec4 p; varying vec2 v; void main() { v = uv; p = M * vec4(position, 1.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D map; uniform float on; varying vec4 p; varying vec2 v; void main() { vec3 c = mix(vec3(.62, .74, .8), texture2DProj(map, p).rgb, on); float s = v.x + v.y * .55; c += .07 * (step(.42, s) * step(s, .56) + step(.6, s) * step(s, .64)); gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); let eyes = [];
  glass.onBeforeRender = (_, __, cam) => { const s = sides[Math.max(0, eyes.indexOf(cam))]; if (!s) return; mat.uniforms.map.value = s.rt.texture; mat.uniforms.M.value = s.m; mat.uniformsNeedUpdate = true; };
  glass.reflect = (scene, cams, range, size) => {
    eyes = cams; glass.updateWorldMatrix(true, false); at.setFromMatrixPosition(glass.matrixWorld); n.set(0, 0, 1).transformDirection(glass.matrixWorld); eye.setFromMatrixPosition(cams[0].matrixWorld); look.set(0, 0, -1).transformDirection(cams[0].matrixWorld); const away = eye.sub(at), d = away.length();
    const seen = away.dot(n) > .02 && d < range && (d < 2 || -away.dot(look) / d > .2); mat.uniforms.on.value = seen ? Math.min(1, (range - d) / 1.5) : 0; if (!seen) return false; glass.visible = false;
    const xr = r.xr.enabled, was = r.getRenderTarget(), shade = r.shadowMap.autoUpdate; r.xr.enabled = false; r.shadowMap.autoUpdate = false;
    cams.forEach((cam, i) => {
      const s = side(i); if (s.rt.width !== size) s.rt.setSize(size, size); eye.setFromMatrixPosition(cam.matrixWorld); R.extractRotation(cam.matrixWorld);
      ghost.position.copy(eye).sub(at).reflect(n).add(at); look.set(0, 0, -1).applyMatrix4(R).reflect(n).add(ghost.position); ghost.up.set(0, 1, 0).applyMatrix4(R).reflect(n); ghost.lookAt(look); ghost.near = cam.near; ghost.far = cam.far; ghost.updateMatrixWorld();
      const P = ghost.projectionMatrix.copy(cam.projectionMatrix), e = P.elements; e[8] *= -1; // each eye sees further to its own side, and a reflection swaps the sides
      s.m.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(P).multiply(ghost.matrixWorldInverse).multiply(glass.matrixWorld);
      plane.setFromNormalAndCoplanarPoint(n, at).applyMatrix4(ghost.matrixWorldInverse); c.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); q.set((Math.sign(c.x) + e[8]) / e[0], (Math.sign(c.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); c.multiplyScalar(2 / c.dot(q)); e[2] = c.x; e[6] = c.y; e[10] = c.z + 1 - .003; e[14] = c.w; ghost.projectionMatrixInverse.copy(P).invert();
      r.setRenderTarget(s.rt); r.clear(); r.render(scene, ghost);
    });
    r.xr.enabled = xr; r.shadowMap.autoUpdate = shade; r.setRenderTarget(was); glass.visible = true; return true;
  };
  return glass;
}

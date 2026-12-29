// Loads the pizza once, then drops `count` copies of it. Falls still when motion is reduced.
AFRAME.registerComponent('pies', {
  schema: { src: { type: 'string' }, count: { default: 22 } },
  init() {
    const T = AFRAME.THREE, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let seed = 7; const r = (a, b) => (seed = (seed * 16807) % 2147483647, a + (b - a) * (seed / 2147483647));
    this.items = [];
    new T.GLTFLoader().load(this.data.src, g => {
      const m = g.scene, b = new T.Box3().setFromObject(m), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3());
      const k = 2.1 / Math.max(s.x, s.y, s.z);
      m.traverse(o => { if (o.isMesh) { o.material.metalness = 0; o.material.roughness = .8; o.material.side = T.DoubleSide; } });
      m.scale.multiplyScalar(k); m.position.sub(c).multiplyScalar(k);
      for (let i = 0; i < this.data.count; i++) {
        const p = new T.Group(), z = r(-14, -6); p.add(m.clone());
        p.position.set(r(-1.35, 1.35) * -z, r(-5, 7), z); p.rotation.set(r(.5, 1.5), r(0, 6), 0);
        p.userData = { v: still ? 0 : r(.35, .9), s: still ? 0 : r(.15, .5), x: p.rotation.x, t: r(0, 6) };
        this.el.object3D.add(p); this.items.push(p);
      }
    });
  },
  tick(t, dt) {
    const d = Math.min(dt, 50) / 1000;
    for (const p of this.items) { const u = p.userData; p.position.y -= u.v * d; u.t += u.s * d; p.rotation.x = u.x + Math.sin(u.t) * .35; p.rotation.y += u.s * d; if (p.position.y < -8) p.position.y = 8; }
  }
});

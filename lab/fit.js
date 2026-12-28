// Scales a loaded model so its widest side equals `size`, and centres it on its parent.
AFRAME.registerComponent('fit', {
  schema: { size: { default: 1 }, ground: { default: false } },
  init() {
    this.el.addEventListener('model-loaded', () => {
      const m = this.el.getObject3D('mesh'), T = AFRAME.THREE;
      m.position.set(0, 0, 0); m.scale.set(1, 1, 1);
      const parent = m.parent; parent.remove(m); m.updateMatrixWorld(true);
      const b = new T.Box3().setFromObject(m), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
      const k = this.data.size / Math.max(s.x, s.y, s.z);
      m.scale.setScalar(k);
      m.position.set(-c.x * k, this.data.ground ? -b.min.y * k : -c.y * k, -c.z * k);
      parent.add(m);
    });
  }
});

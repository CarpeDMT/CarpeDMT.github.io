// Solid 3D lettering from a typeface.json font.
AFRAME.registerComponent('sign', {
  schema: { value: { default: '' }, font: { default: 'media/optimer-title.json' }, color: { type: 'color', default: '#fff' }, size: { default: 0.5 }, depth: { default: 0.05 } },
  async init() {
    const T = AFRAME.THREE, d = this.data, f = await (await fetch(d.font)).json(), k = d.size / f.resolution, shapes = [];
    let x = 0;
    for (const ch of d.value) {
      const g = f.glyphs[ch]; if (!g) continue;
      const p = new T.ShapePath(), o = (g.o || '').split(' '), n = () => +o[i++];
      for (var i = 0; i < o.length;) {
        const c = o[i++];
        if (c === 'm') p.moveTo(n() * k + x, n() * k);
        else if (c === 'l') p.lineTo(n() * k + x, n() * k);
        else if (c === 'q') { const a = n() * k + x, b = n() * k; p.quadraticCurveTo(n() * k + x, n() * k, a, b); }
        else if (c === 'b') { const a = n() * k + x, b = n() * k; p.bezierCurveTo(n() * k + x, n() * k, n() * k + x, n() * k, a, b); }
      }
      shapes.push(...p.toShapes()); x += g.ha * k;
    }
    this.el.setObject3D('mesh', new T.Mesh(new T.ExtrudeGeometry(shapes, { depth: d.depth, bevelEnabled: false }), new T.MeshStandardMaterial({ color: d.color })));
  }
});

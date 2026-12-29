AFRAME.registerComponent('estrellas', {
  schema: { cantidad: { type: 'int', default: 800 } },
  init() {
    const T = AFRAME.THREE, puntos = [], v = new T.Vector3();
    for (let i = 0; i < this.data.cantidad; i++) {
      v.randomDirection().multiplyScalar(60 + Math.random() * 60);
      puntos.push(v.x, v.y, v.z);
    }
    const forma = new T.BufferGeometry();
    forma.setAttribute('position', new T.Float32BufferAttribute(puntos, 3));
    this.el.setObject3D('mesh', new T.Points(forma, new T.PointsMaterial({ color: '#FFFFFF', size: 0.35 })));
  }
});

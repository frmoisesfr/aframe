AFRAME.registerComponent('teletransporte', {
  schema: { soporte: { type: 'selector' }, diana: { type: 'selector' } },
  init() {
    this.el.addEventListener('click', (e) => {
      const punto = e.detail.intersection && e.detail.intersection.point;
      if (!punto) return;
      this.data.diana.object3D.position.set(punto.x, 0.02, punto.z);
      // Se mueve el soporte, no la cámara. La altura no cambia
      this.data.soporte.object3D.position.x = punto.x;
      this.data.soporte.object3D.position.z = punto.z;
    });
  }
});

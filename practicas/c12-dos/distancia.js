window.addEventListener('DOMContentLoaded', () => {
  const m1 = document.querySelector('#m1'), m2 = document.querySelector('#m2');
  const lectura = document.querySelector('#lectura');
  const a = new AFRAME.THREE.Vector3(), b = new AFRAME.THREE.Vector3();
  const LADO = 8;   // centímetros que mide el marcador impreso

  setInterval(() => {
    if (!m1.object3D.visible || !m2.object3D.visible) {
      lectura.textContent = 'Buscando los dos marcadores...';
      return;
    }
    m1.object3D.getWorldPosition(a);
    m2.object3D.getWorldPosition(b);
    lectura.textContent = `Separación: ${(a.distanceTo(b) * LADO).toFixed(1)} cm`;
  }, 200);
});

window.addEventListener('DOMContentLoaded', async () => {
  const aviso = document.querySelector('#aviso');
  const escena = document.querySelector('a-scene');

  // Preguntar antes de prometer
  const compatible = navigator.xr && await navigator.xr.isSessionSupported('immersive-ar').catch(() => false);
  aviso.textContent = compatible
    ? 'Pulsa AR para ver la silla en tu casa'
    : 'Tu dispositivo no admite esta vista. Gira la silla en pantalla';

  escena.addEventListener('enter-vr', () => {
    if (escena.is('ar-mode')) aviso.textContent = 'Mueve el móvil despacio y toca el suelo';
  });
  escena.addEventListener('ar-hit-test-select', () => { aviso.textContent = 'Camina alrededor de la silla'; });
});

window.addEventListener('DOMContentLoaded', () => {
  const marcador = document.querySelector('#marcador');
  document.querySelectorAll('.plato').forEach((plato) => {
    plato.setAttribute('animation__aparece', 'property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: 700; easing: easeOutBack; startEvents: aparecer');
    plato.setAttribute('animation__gira', 'property: rotation; from: 0 0 0; to: 0 360 0; dur: 14000; easing: linear; loop: true');
  });
  marcador.addEventListener('markerFound', () => {
    document.querySelectorAll('.plato').forEach((plato) => plato.emit('aparecer'));
  });
});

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

const carta = [
  { id: 'hamburguesa', nombre: 'La Clásica',         datos: '11,50 €   gluten, lácteos' },
  { id: 'ensalada',    nombre: 'Huerta de Almería',  datos: '9,00 €   frutos secos' },
  { id: 'tarta',       nombre: 'Tarta de la abuela', datos: '5,50 €   gluten, huevo' }
];

window.addEventListener('DOMContentLoaded', () => {
  let actual = 0;
  const marcador = document.querySelector('#marcador');
  const ayuda = document.querySelector('#ayuda');

  document.querySelector('#otro').addEventListener('click', () => {
    actual = (actual + 1) % carta.length;
    for (const p of carta) document.getElementById(p.id).setAttribute('visible', p === carta[actual]);
    document.querySelector('#nombre').setAttribute('value', carta[actual].nombre);
    document.querySelector('#datos').setAttribute('value', carta[actual].datos);
    document.getElementById(carta[actual].id).emit('aparecer');
  });

  marcador.addEventListener('markerFound', () => { ayuda.hidden = true; });
  marcador.addEventListener('markerLost', () => { ayuda.hidden = false; });
});

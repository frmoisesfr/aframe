window.addEventListener('DOMContentLoaded', () => {
  const cartel = document.querySelector('#cartel');
  const obras = document.querySelectorAll('.obra');

  obras.forEach((obra, i) => {
    obra.setAttribute('animation__sale', `property: object3D.position.z; from: 0; to: 0.32; dur: 900; delay: ${i * 180}; easing: easeOutBack; startEvents: salir`);
    obra.setAttribute('animation__gira', 'property: rotation; from: 0 0 0; to: 0 0 360; dur: 9000; easing: linear; loop: true');
  });

  cartel.addEventListener('targetFound', () => obras.forEach((obra) => obra.emit('salir')));
});

window.addEventListener('DOMContentLoaded', () => {
  const cartel = document.querySelector('#cartel');
  const escena = document.querySelector('#escena');
  const ayuda = document.querySelector('#ayuda');
  const entradas = document.querySelector('#entradas');

  cartel.addEventListener('targetFound', () => {
    ayuda.hidden = true;
    entradas.hidden = false;      // se queda aunque se pierda el cartel
  });
  cartel.addEventListener('targetLost', () => { ayuda.hidden = false; });

  // Sin cámara o sin permiso, el mensaje no puede ser el mismo
  escena.addEventListener('arError', () => {
    ayuda.textContent = 'No podemos usar la cámara, pero sí venderte la entrada';
    entradas.hidden = false;
  });
});

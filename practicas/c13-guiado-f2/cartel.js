window.addEventListener('DOMContentLoaded', () => {
  const cartel = document.querySelector('#cartel');
  const obras = document.querySelectorAll('.obra');

  obras.forEach((obra, i) => {
    obra.setAttribute('animation__sale', `property: object3D.position.z; from: 0; to: 0.32; dur: 900; delay: ${i * 180}; easing: easeOutBack; startEvents: salir`);
    obra.setAttribute('animation__gira', 'property: rotation; from: 0 0 0; to: 0 0 360; dur: 9000; easing: linear; loop: true');
  });

  cartel.addEventListener('targetFound', () => obras.forEach((obra) => obra.emit('salir')));
});

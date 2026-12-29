window.addEventListener('DOMContentLoaded', () => {
  const marcador = document.querySelector('#marcador');
  const video = document.querySelector('#anuncio');

  marcador.addEventListener('markerFound', () => video.play());
  marcador.addEventListener('markerLost', () => video.pause());
});

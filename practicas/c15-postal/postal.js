window.addEventListener('DOMContentLoaded', () => {
  const postal = document.querySelector('#postal');
  const ayuda = document.querySelector('#ayuda');
  const visitar = document.querySelector('#visitar');
  postal.addEventListener('targetFound', () => { ayuda.hidden = true; visitar.hidden = false; });
  postal.addEventListener('targetLost', () => { ayuda.hidden = false; });
});

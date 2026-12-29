window.addEventListener('DOMContentLoaded', () => {
  let explotados = 0;
  document.querySelectorAll('.globo').forEach((globo) => {
    globo.setAttribute('animation', 'property: scale; to: 0 0 0; dur: 200; easing: easeInBack; startEvents: click');
    globo.addEventListener('click', () => {
      globo.classList.remove('clicable');
      document.querySelector('#cuenta').setAttribute('value', `${++explotados} de 3`);
    });
  });
});

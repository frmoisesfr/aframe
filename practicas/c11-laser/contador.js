window.addEventListener('DOMContentLoaded', () => {
  let total = 0;
  document.querySelector('#sumar').addEventListener('click', () => {
    document.querySelector('#cuenta').setAttribute('value', String(++total));
  });
});

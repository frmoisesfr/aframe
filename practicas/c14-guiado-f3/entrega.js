window.addEventListener('DOMContentLoaded', () => {
  const casas = document.querySelector('#casas');
  [[-2, -5], [0, -6], [2, -5], [-1.2, -8.5], [1.4, -8.5]].forEach(([x, z], i) => {
    const c = document.createElement('a-entity');
    c.setAttribute('position', { x, y: 0, z });
    c.innerHTML = `
      <a-box position="0 0.5 0" width="1.3" height="1" depth="1.1" color="#FFFFFF"></a-box>
      <a-cone position="0 1.35 0" rotation="0 45 0" radius-bottom="1.05" height="0.7" segments-radial="4" color="${i % 2 ? '#EF2D5E' : '#2F9E64'}"></a-cone>`;
    casas.appendChild(c);
  });

  const portada = document.querySelector('#portada');
  const entrar = document.querySelector('#entrar');
  const escena = document.querySelector('a-scene');

  const lista = () => { entrar.disabled = false; entrar.textContent = 'Entrar'; };
  const modelos = [...document.querySelectorAll('[gltf-model]')];
  let llegados = 0;
  modelos.forEach((m) => ['model-loaded', 'model-error'].forEach((suceso) => m.addEventListener(suceso, () => {
    llegados++;
    if (entrar.disabled) entrar.textContent = `Cargando ${Math.round(llegados / modelos.length * 100)} %`;
  })));

  // Plan B: sin WebGL no hay escena, pero sí información
  const prueba = document.createElement('canvas');
  if (!prueba.getContext('webgl2')) {
    portada.querySelector('p').textContent = 'Quedan 3 viviendas libres, desde 194.000 €. Llámanos al 600 000 000.';
    entrar.remove();
    return;
  }
  if (escena.hasLoaded) lista(); else escena.addEventListener('loaded', lista);
  entrar.addEventListener('click', () => portada.classList.add('fuera'));
});

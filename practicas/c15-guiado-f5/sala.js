const q = (selector) => document.querySelector(selector);

function abrirFicha(id) {
  const p = PRODUCTOS[id];
  // En pantalla
  q('#f-nombre').textContent = p.nombre;
  q('#f-texto').textContent = p.texto;
  q('#f-precio').textContent = p.precio + ' €';
  q('#f-alto').textContent = 'Alto: ' + p.alto;
  q('#f-pedir').href = 'mailto:hola@example.com?subject=' + encodeURIComponent('Información: ' + p.nombre);
  q('#ficha').hidden = false;
  // En el visor
  q('#panel-nombre').setAttribute('value', p.nombre);
  q('#panel-texto').setAttribute('value', p.texto);
  q('#panel-precio').setAttribute('value', p.precio + ' €');
  q('#panel').setAttribute('visible', true);
}

window.addEventListener('DOMContentLoaded', () => {
  q('a-scene').addEventListener('elegido', (e) => abrirFicha(e.detail.id));
  q('#cerrar').addEventListener('click', () => { q('#ficha').hidden = true; q('#panel').setAttribute('visible', false); });
  q('a-scene').addEventListener('paisaje', (e) => {
    q('#ficha').hidden = true;
    if (!e.detail.dentro) q('#panel').setAttribute('visible', false);
  });
});

window.addEventListener('DOMContentLoaded', () => {
  const escena = q('a-scene'), entrar = q('#entrar');
  const lista = () => { entrar.disabled = false; entrar.textContent = 'Entrar en la sala'; };
  if (escena.hasLoaded) lista(); else escena.addEventListener('loaded', lista);

  entrar.addEventListener('click', () => {
    q('#portada').classList.add('fuera');
    const aviso = q('#aviso');
    aviso.volume = 0.4;
    aviso.play().catch(() => {});
  });
});

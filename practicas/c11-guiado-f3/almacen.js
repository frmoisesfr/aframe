AFRAME.registerComponent('estante', {
  init() {
    const pieza = (x, y, z, an, al, fo, color) => {
      const e = document.createElement('a-box');
      e.setAttribute('position', { x, y, z });
      e.setAttribute('width', an); e.setAttribute('height', al); e.setAttribute('depth', fo);
      e.setAttribute('color', color);
      this.el.appendChild(e);
    };
    for (const x of [-1.2, 1.2]) for (const z of [-0.35, 0.35]) pieza(x, 1.2, z, 0.06, 2.4, 0.06, '#1F6F9E');
    [0.15, 1.05, 1.95].forEach((y, piso) => {
      pieza(0, y, 0, 2.5, 0.05, 0.8, '#F5893B');
      for (let i = 0; i < 3; i++) pieza(-0.8 + i * 0.8, y + 0.26, 0, 0.55, 0.46, 0.55, (i + piso) % 2 ? '#C98B4D' : '#D9A066');
    });
  }
});

AFRAME.registerComponent('riesgo', {
  schema: {
    texto: { type: 'string' },
    alto: { type: 'number', default: 0.35 }
  },
  init() {
    // Zona de clic: una caja transparente, generosa
    const zona = document.createElement('a-box');
    zona.setAttribute('class', 'clicable');
    zona.setAttribute('width', 1.1); zona.setAttribute('depth', 1.1); zona.setAttribute('height', this.data.alto);
    zona.setAttribute('position', { x: 0, y: this.data.alto / 2, z: 0 });
    zona.setAttribute('material', 'opacity: 0; transparent: true; depthWrite: false');
    this.el.appendChild(zona);

    zona.addEventListener('click', () => {
      if (this.visto) return;
      this.visto = true;
      zona.setAttribute('material', { opacity: 0.35, color: '#2F9E64' });
      this.el.emit('riesgo-visto', { texto: this.data.texto });
    });
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const panel = document.querySelector('#panel');
  const escena = document.querySelector('a-scene');
  const total = document.querySelectorAll('[riesgo]').length;
  const TIEMPO = 60;
  const intento = { inicio: null, aciertos: [], segundos: null };
  let quedan = TIEMPO, reloj = null, mensaje = 'Señala un riesgo para empezar';

  const pintar = () => panel.setAttribute('value', `${mensaje}\n${intento.aciertos.length} de ${total}   ${quedan} s`);

  function terminar() {
    clearInterval(reloj);
    intento.segundos = TIEMPO - quedan;
    const apto = intento.aciertos.length === total;
    panel.setAttribute('value', apto
      ? `Apto: ${total} riesgos en ${intento.segundos} segundos`
      : `No apto: ${intento.aciertos.length} de ${total}. Repite el recorrido`);
    panel.setAttribute('color', apto ? '#7BC8A4' : '#FFC65D');
    console.log('Registro para la empresa:', JSON.stringify(intento));
  }

  escena.addEventListener('riesgo-visto', (e) => {
    if (intento.segundos !== null) return;                 // ya ha terminado
    if (!reloj) {
      intento.inicio = new Date().toISOString();
      reloj = setInterval(() => { quedan--; pintar(); if (quedan === 0) terminar(); }, 1000);
    }
    intento.aciertos.push({ texto: e.detail.texto, segundo: TIEMPO - quedan });
    mensaje = e.detail.texto;
    pintar();
    if (intento.aciertos.length === total) terminar();
  });
  pintar();
});

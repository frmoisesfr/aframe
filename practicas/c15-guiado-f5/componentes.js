AFRAME.registerComponent('expositor', {
  schema: { producto: { type: 'string' }, peana: { type: 'number', default: 0.12 } },

  init() {
    const p = PRODUCTOS[this.data.producto];
    if (!p) { console.error('No existe el producto ' + this.data.producto); return; }

    this.el.innerHTML = `
      <a-cylinder position="0 ${this.data.peana / 2} 0" radius="0.55" height="${this.data.peana}" color="#FFFFFF" shadow></a-cylinder>
      <a-entity class="pieza" position="0 ${this.data.peana} 0" shadow="cast: true"></a-entity>
      <a-box class="clicable zona" position="0 ${this.data.peana + 0.8} 0" width="0.9" height="1.6" depth="0.9"
        material="opacity: 0; transparent: true; depthWrite: false"></a-box>
      <a-text value="${p.nombre}" font="../../recursos/fuentes/lexend-msdf.json" negate="false" align="center" width="2.6"
        color="#6B4226" position="0 0.03 0.75" rotation="-90 0 0"></a-text>`;

    const pieza = this.el.querySelector('.pieza');
    if (p.piezas) pieza.innerHTML = p.piezas;
    if (p.modelo) {
      pieza.setAttribute('gltf-model', p.modelo);
      pieza.setAttribute('scale', { x: p.escala, y: p.escala, z: p.escala });
      if (p.clip) pieza.setAttribute('animation-mixer', { clip: p.clip });
    }
    pieza.setAttribute('animation__gira', 'property: rotation; from: 0 0 0; to: 0 360 0; dur: 24000; easing: linear; loop: true');

    this.el.querySelector('.zona').addEventListener('click', () => {
      this.el.emit('elegido', { id: this.data.producto });
    });
  }
});

AFRAME.registerComponent('teletransporte', {
  schema: { soporte: { type: 'selector' } },
  init() {
    this.el.addEventListener('click', (e) => {
      const p = e.detail.intersection && e.detail.intersection.point;
      if (!p) return;
      const s = this.data.soporte, camara = s.querySelector('[camera]').object3D.position;
      // Se descuenta lo que la persona ya se ha movido dentro del soporte
      s.object3D.position.set(p.x - camara.x, 0, p.z - camara.z);
    });
  }
});

AFRAME.registerComponent('ventana-360', {
  schema: { foto: { type: 'string' }, ocultar: { type: 'selectorAll' } },
  init() {
    const escena = this.el.sceneEl;
    this.dentro = false;
    this.el.setAttribute('geometry', 'primitive: sphere; radius: 0.32; segmentsWidth: 48; segmentsHeight: 32');
    this.el.setAttribute('material', { src: this.data.foto, shader: 'flat' });
    this.el.setAttribute('animation', 'property: rotation; to: 0 360 0; dur: 30000; easing: linear; loop: true');
    this.el.classList.add('clicable');

    this.cielo = document.createElement('a-sky');
    this.cielo.setAttribute('src', this.data.foto);
    this.cielo.setAttribute('rotation', '0 -90 0');
    this.cielo.setAttribute('visible', false);
    escena.appendChild(this.cielo);

    this.el.addEventListener('click', () => {
      this.dentro = !this.dentro;
      this.cielo.setAttribute('visible', this.dentro);
      this.data.ocultar.forEach((e) => e.setAttribute('visible', !this.dentro));
      this.el.emit('paisaje', { dentro: this.dentro });
    });
  }
});

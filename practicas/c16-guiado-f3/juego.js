AFRAME.registerComponent('estrellas', {
  schema: { cantidad: { type: 'int', default: 800 } },
  init() {
    const T = AFRAME.THREE, puntos = [], v = new T.Vector3();
    for (let i = 0; i < this.data.cantidad; i++) {
      v.randomDirection().multiplyScalar(60 + Math.random() * 60);
      puntos.push(v.x, v.y, v.z);
    }
    const forma = new T.BufferGeometry();
    forma.setAttribute('position', new T.Float32BufferAttribute(puntos, 3));
    this.el.setObject3D('mesh', new T.Points(forma, new T.PointsMaterial({ color: '#FFFFFF', size: 0.35 })));
  }
});

AFRAME.registerComponent('juego', {
  init() {
    this.rocas = [];
    this.espera = 0;
    this.meta = new AFRAME.THREE.Vector3(0, -0.6, -2.6);
    this.reiniciar();
    this.estado = 'portada';

    // Un solo oyente para todas las rocas: el clic sube hasta la escena
    this.el.addEventListener('click', (e) => { if (e.target.classList.contains('roca')) this.destruir(e.target); });
    // En el visor, el gatillo también empieza la partida
    this.el.addEventListener('triggerdown', () => { if (this.estado !== 'partida') this.empezar(); });
  },

  reiniciar() {
    this.puntos = 0;
    this.vidas = 3;
    this.segundos = 0;
  },

  lanzar() {
    const roca = this.el.components.pool__roca.requestEntity();
    if (!roca) return;
    const angulo = (Math.random() - 0.5) * 1.5;             // unos 85 grados, siempre de frente
    roca.object3D.position.set(Math.sin(angulo) * 24, 2 + Math.random() * 8, -Math.cos(angulo) * 24);
    roca.object3D.scale.setScalar(0.8 + Math.random() * 0.8);
    roca.object3D.visible = true;
    roca.classList.add('roca');
    roca.velocidad = 3.2 + this.segundos * 0.06;            // metros por segundo
    roca.play();
    this.rocas.push(roca);
  },

  quitar(roca) {
    this.rocas = this.rocas.filter((r) => r !== roca);
    roca.classList.remove('roca');
    this.el.components.pool__roca.returnEntity(roca);
  },

  tick(t, dt) {
    if (this.estado !== 'partida') return;
    dt = Math.min(dt, 100);                                 // si la pestaña estuvo oculta
    this.segundos += dt / 1000;
    this.espera -= dt;
    if (this.espera <= 0) {
      this.espera = Math.max(450, 1500 - this.segundos * 20);
      this.lanzar();
    }
    for (const roca of [...this.rocas]) {
      const p = roca.object3D.position;
      const falta = p.distanceTo(this.meta);
      p.lerp(this.meta, Math.min(1, roca.velocidad * dt / 1000 / falta));
      roca.object3D.rotation.x += dt * 0.0012;
      roca.object3D.rotation.y += dt * 0.0009;
      if (falta < 1.7) this.impacto(roca);
    }
  },

  impacto(roca) {
    this.quitar(roca);
    this.vidas--;
    this.pintar();
    if (this.vidas === 0) this.terminar();
  },

  destruir(roca) {
    if (this.estado !== 'partida' || !this.rocas.includes(roca)) return;
    this.quitar(roca);
    this.puntos += 10;
    this.pintar();
  },

  pintar() {
    const texto = `${this.puntos} puntos   ${'♥'.repeat(this.vidas)}`;
    document.querySelector('#marcador').textContent = texto;
    document.querySelector('#marcador-3d').setAttribute('value', `${this.puntos} puntos   Vidas: ${this.vidas}`);
  },

  empezar() {
    this.rocas.slice().forEach((roca) => this.quitar(roca));
    this.reiniciar();
    this.pintar();
    this.estado = 'partida';
    document.querySelector('#pantalla').hidden = true;
  },

  terminar() {
    this.estado = 'final';
    this.rocas.slice().forEach((roca) => this.quitar(roca));
    const record = Math.max(this.puntos, Number(leer('record') || 0));
    guardar('record', record);
    document.querySelector('#titulo').textContent = this.puntos + ' puntos';
    document.querySelector('#texto').textContent = 'Tu récord: ' + record;
    document.querySelector('#jugar').textContent = 'Otra vez';
    document.querySelector('#pantalla').hidden = false;
    document.querySelector('#marcador-3d').setAttribute('value', `${this.puntos} puntos. Pulsa el gatillo para repetir`);
  }
});

// El almacenamiento puede estar bloqueado: que no rompa el juego
function leer(clave) { try { return localStorage.getItem(clave); } catch { return null; } }
function guardar(clave, valor) { try { localStorage.setItem(clave, valor); } catch { /* sin récord */ } }

window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('#jugar').addEventListener('click', () => {
    document.querySelector('a-scene').components.juego.empezar();
  });
});

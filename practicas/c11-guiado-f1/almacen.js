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

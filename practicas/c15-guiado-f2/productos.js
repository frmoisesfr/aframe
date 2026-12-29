// LO ÚNICO QUE CAMBIA EL CLIENTE
const PRODUCTOS = {
  nora: {
    nombre: 'Silla Nora', precio: 129, alto: '84 cm',
    texto: 'Haya maciza y tapizado lavable. Se entrega montada.',
    piezas: `
      <a-box position="0 0.46 0" width="0.5" height="0.08" depth="0.48" color="#EF2D5E"></a-box>
      <a-box position="0 0.82 -0.22" rotation="-8 0 0" width="0.48" height="0.46" depth="0.06" color="#EF2D5E"></a-box>
      <a-cylinder position="-0.2 0.21 0.19" radius="0.018" height="0.42" color="#C98B4D"></a-cylinder>
      <a-cylinder position="0.2 0.21 0.19" radius="0.018" height="0.42" color="#C98B4D"></a-cylinder>
      <a-cylinder position="-0.2 0.21 -0.19" radius="0.018" height="0.42" color="#C98B4D"></a-cylinder>
      <a-cylinder position="0.2 0.21 -0.19" radius="0.018" height="0.42" color="#C98B4D"></a-cylinder>`
  },
  faro: {
    nombre: 'Lámpara Faro', precio: 86, alto: '1,60 m',
    texto: 'Pantalla de lino y pie de nogal. Bombilla incluida.',
    piezas: `
      <a-cylinder position="0 0.015 0" radius="0.17" height="0.03" color="#6B4226"></a-cylinder>
      <a-cylinder position="0 0.75 0" radius="0.016" height="1.46" color="#6B4226"></a-cylinder>
      <a-cone position="0 1.48 0" radius-bottom="0.24" radius-top="0.14" height="0.28" material="color: #FFE3AC; emissive: #FFC65D; emissiveIntensity: 0.6"></a-cone>`
  },
  tito: {
    nombre: 'Robot Tito', precio: 48, alto: '1,20 m',
    texto: 'Muñeco articulado, pintado a mano con pintura al agua.',
    modelo: '../../recursos/modelos/robot.glb', escala: 0.5, clip: 'Reposo'
  },
  lumo: {
    nombre: 'Cohete Lumo', precio: 39, alto: '96 cm',
    texto: 'Apilable, en siete piezas. A partir de tres años.',
    modelo: '../../recursos/modelos/cohete.glb', escala: 0.4
  }
};

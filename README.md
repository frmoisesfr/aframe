<img src="logotipo.svg" alt="" width="70">

# Manual de A-Frame: realidad virtual y aumentada con HTML

**Profesor: Moisés Fernández Ruiz**

[Abrir el manual](https://frmoisesfr.github.io/aframe/)

Manual interactivo de A-Frame en español para alumnado que conoce HTML, CSS y JavaScript. Quince capítulos orientados a encargos reales de empresa: un stand de feria, una promoción inmobiliaria, una visita virtual, un configurador de producto, un simulador de riesgos laborales, una carta de restaurante aumentada y la sala de exposición de una marca. Incluye además un capítulo extra, en el que se construye un videojuego para visor, y un anexo con chuleta, glosario, solución de problemas y una tabla para actualizar código antiguo.

Cada capítulo tiene teoría, ejemplos cuyo código se edita en la propia página, un ejercicio guiado por fases, errores típicos, ejercicios propuestos (30 se comprueban solos), un reto y una autoevaluación.

## Realidad aumentada sin cámara

Los ejemplos de los capítulos 12 y 13 usan una mesa simulada, así que se pueden seguir en cualquier ordenador. Cada uno se puede probar después con la cámara real o en el móvil, con su código QR.

## Sin conexión

Descarga `manual-aframe.html` y ábrelo con doble clic. Es el manual completo en un solo archivo.

## Qué contiene

- `index.html`: la versión web. Carga primero el texto y pide cada modelo o textura cuando hace falta.
- `manual-aframe.html`: la versión de un solo archivo.
- `practicas/`: los ejemplos de realidad virtual y aumentada, sueltos, para abrirlos en el móvil o en el visor.
- `recursos/`: imágenes, panorámicas, modelos GLB, sonidos, tipografía 3D y marcadores para los proyectos.
- `lib/`, `posters/` y `fuentes/`: las piezas que usa la versión web.
- `.github/workflows/pages.yml`: publica la web con cada subida a `main`. **No lo borres**: sin él, los cambios no llegan a la web.

Los archivos HTML están generados y son grandes. No los edites ni los renombres desde la web de GitHub, porque puede dejarlos vacíos.

## Versiones

A-Frame 1.8.0, aframe-extras 7.7.0, AR.js 3.4.8 y MindAR 1.2.5.

## Licencias

- Imágenes, panorámicas, modelos y sonidos de `recursos/`: CC0 1.0. El marcador Hiro y los datos de cámara proceden de AR.js (MIT).
- El manual incluye A-Frame, aframe-extras, AR.js y MindAR (MIT), highlight.js (BSD) y las tipografías Unbounded, Lexend y JetBrains Mono (SIL Open Font License). La tipografía Roboto procede de A-Frame (Apache 2.0).

Autor: Moisés Fernández Ruiz ([@frMoisesfr](https://github.com/frMoisesfr)).

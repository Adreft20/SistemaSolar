import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const VELOCIDAD_ZOOM_TECLADO = 1.5;
const teclasZoom = {PageUp: false, PageDown: false};

// Controles orbitales: rotar con clic izquierdo, zoom con la rueda
// (o con PgUp y PgDown y desplazamiento con clic derecho).
export function crearControles(camara, elemento) {
  const controles = new OrbitControls(camara, elemento);
  controles.enableDamping = true; // movimiento suavizado
  controles.minDistance = 8; // distancia mínima al Sol
  controles.maxDistance = 400; // distancia máxima al Sol

  addEventListener('keydown', (e) => {
    if (e.code in teclasZoom) {
      teclasZoom[e.code] = true;
      e.preventDefault(); // evita que la página se desplace
    }
  });
  addEventListener('keyup', (e) => {
    if (e.code in teclasZoom) {
      teclasZoom[e.code] = false;
    }
  });
  //Si la ventana pierde el foco, se reinicia el estado de las teclas.
  addEventListener('blur', () => {
    teclasZoom.PageUp = false;
    teclasZoom.PageDown = false;
  });

  return controles;
}

export function actualizarZoomTeclado(controles, dt) {
  let direccion = 0;
  if (teclasZoom.PageUp) direccion -= 1; //acercar
  if (teclasZoom.PageDown) direccion += 1; // alejar
  if (direccion === 0) return; 

  const desplazamiento = controles.object.position.clone().sub(controles.target);
  const factor = Math.exp(direccion * VELOCIDAD_ZOOM_TECLADO * dt);
  const distancia = THREE.MathUtils.clamp(
    desplazamiento.length() * factor, controles.minDistance, controles.maxDistance
  );
  desplazamiento.setLength(distancia);
  controles.object.position.copy(controles.target).add(desplazamiento);
}

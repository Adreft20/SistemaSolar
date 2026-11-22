import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Controles orbitales: rotar con clic izquierdo, zoom con la rueda
// y desplazamiento con clic derecho.
export function crearControles(camara, elemento) {
  const controles = new OrbitControls(camara, elemento);
  controles.enableDamping = true; // movimiento suavizado
  return controles;
}

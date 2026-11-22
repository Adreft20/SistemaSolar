import * as THREE from 'three';
import { cargarTextura } from './texturas.js';

const VELOCIDAD_ROTACION_SOL = 0.1;

// El Sol usa MeshBasicMaterial (sin sombreado) para que se vea brillante
// sin depender de ninguna luz.
export function crearSol(escena) {
  const sol = new THREE.Mesh(
    new THREE.SphereGeometry(6, 48, 48),
    new THREE.MeshBasicMaterial({ map: cargarTextura('texturas/2k_sun.jpg') })
  );
  escena.add(sol);
  return sol;
}

export function actualizarSol(sol, dt) {
  sol.rotation.y += VELOCIDAD_ROTACION_SOL * dt;
}

import * as THREE from 'three';

const CANTIDAD_ESTRELLAS = 1500;
const RADIO_MINIMO = 300;
const GROSOR_CAPA = 600;

// Fondo estelar como sistema de partículas: puntos en direcciones aleatorias
// dentro de una capa esférica que rodea toda la escena.
export function crearEstrellas(escena) {
  const posiciones = new Float32Array(CANTIDAD_ESTRELLAS * 3);
  for (let i = 0; i < CANTIDAD_ESTRELLAS; i++) {
    const v = new THREE.Vector3()
      .randomDirection()
      .multiplyScalar(RADIO_MINIMO + Math.random() * GROSOR_CAPA);
    posiciones.set([v.x, v.y, v.z], i * 3);
  }

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));

  // sizeAttenuation en false: todas las estrellas miden lo mismo sin importar la distancia
  const material = new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: false });

  escena.add(new THREE.Points(geometria, material));
}

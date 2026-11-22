import * as THREE from 'three';

// El Sol se representa como una luz puntual en el origen.
// La luz ambiental es tenue para que el lado nocturno de los planetas no quede negro por completo.
export function agregarIluminacion(escena) {
  escena.add(new THREE.AmbientLight(0xffffff, 0.08));
  escena.add(new THREE.PointLight(0xffffff, 3, 0, 0)); // distancia 0 y decaimiento 0: alcance infinito
}

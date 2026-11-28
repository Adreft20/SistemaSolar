import * as THREE from 'three';

// Crea la escena, la cámara en perspectiva y el renderer WebGL.
export function crearEscena(contenedor) {
  const escena = new THREE.Scene();

  const camara = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 2000);
  camara.position.set(0, 70, 130);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  contenedor.appendChild(renderer.domElement);

  // Al cambiar el tamaño de la ventana se ajusta la proporción de la cámara
  // y se recalcula la matriz de proyección.
  addEventListener('resize', () => {
    camara.aspect = innerWidth / innerHeight;
    camara.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  return { escena, camara, renderer };
}

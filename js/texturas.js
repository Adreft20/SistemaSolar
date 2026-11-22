import * as THREE from 'three';

const cargador = new THREE.TextureLoader();

// Carga una imagen como textura e indica que está en espacio de color sRGB
// para que los colores no se vean deslavados.
export function cargarTextura(ruta) {
  const textura = cargador.load(ruta);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

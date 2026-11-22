import * as THREE from 'three';
import { cargarTextura } from './texturas.js';

const SEGMENTOS_ORBITA = 128;
const COLOR_ORBITA = 0x3a4157;
const FACTOR_TRASLACION = 0.3;

// Cada planeta tiene un pivote en el origen que gira para la traslación,
// y una malla desplazada del pivote que gira sobre su propio eje.
// Es una composición de transformaciones: la rotación del pivote arrastra
// la posición del planeta, mientras la rotación de la malla solo lo hace girar.
function crearPlaneta(escena, { nombre, radio, textura, distancia, velOrbita, velRotacion }) {
  const pivote = new THREE.Object3D();
  const malla = new THREE.Mesh(
    new THREE.SphereGeometry(radio, 32, 32),
    new THREE.MeshStandardMaterial({ map: cargarTextura(textura), roughness: 0.9 })
  );
  malla.name = nombre;
  malla.position.x = distancia;
  pivote.add(malla);
  escena.add(pivote);

  escena.add(crearLineaOrbita(distancia));

  return { nombre, pivote, malla, velOrbita, velRotacion };
}

// Círculo en el plano XZ que sirve como guía visual de la órbita.
function crearLineaOrbita(distancia) {
  const puntos = [];
  for (let i = 0; i <= SEGMENTOS_ORBITA; i++) {
    const angulo = (i / SEGMENTOS_ORBITA) * Math.PI * 2;
    puntos.push(new THREE.Vector3(Math.cos(angulo) * distancia, 0, Math.sin(angulo) * distancia));
  }
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(puntos),
    new THREE.LineBasicMaterial({ color: COLOR_ORBITA })
  );
}

export function crearPlanetas(escena, datos) {
  return datos.map((d) => crearPlaneta(escena, d));
}

export function actualizarPlanetas(planetas, dt) {
  for (const p of planetas) {
    p.pivote.rotation.y += p.velOrbita * dt * FACTOR_TRASLACION; // traslación alrededor del Sol
    p.malla.rotation.y += p.velRotacion * dt;                    // rotación sobre su eje
  }
}

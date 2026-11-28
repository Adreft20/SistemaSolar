import * as THREE from 'three';
import { cargarTextura } from './texturas.js';

const SEGMENTOS_ORBITA = 128;
const SEGMENTOS_ANILLO = 128;
const COLOR_ORBITA = 0x3a4157;
const FACTOR_TRASLACION = 0.3;

// Jerarquía de cada planeta (grafo de escena):
// pivote        en el Sol; gira para la traslación
//  └ centro     en la posición del planeta; compensa el giro del pivote
//     │         para que el eje apunte siempre hacia el mismo lado del espacio
//     ├ eje     inclinado según la oblicuidad del planeta
//     │  ├ malla     gira sobre su propio eje
//     │  └ anillos   (opcional) en el plano ecuatorial
//     └ pivote de cada luna; gira para la traslación de la luna
//        └ malla de la luna
function crearPlaneta(escena, datos) {
  const { nombre, radio, textura, distancia, velOrbita, velRotacion, inclinacion = 0, anillos, lunas = [] } = datos;
 
  const pivote = new THREE.Object3D();
  const centro = new THREE.Object3D();
  centro.position.x = distancia;
  pivote.add(centro);
  
  const eje = new THREE.Object3D();
  eje.rotation.z = THREE.MathUtils.degToRad(inclinacion);
  centro.add(eje);

  const malla = crearEsfera(nombre, radio, textura);
  eje.add(malla);

  if (anillos) {
    eje.add(crearAnillos(anillos));
  }

  const lunasCreadas = lunas.map((datosLuna) => crearLuna(centro, datosLuna));
  
  escena.add(pivote);
  escena.add(crearLineaOrbita(distancia));

  return { nombre, radio, info: datos.info,pivote, centro, malla, velOrbita, velRotacion, lunas: lunasCreadas };
}

function crearEsfera(nombre, radio, textura) {
  const malla = new THREE.Mesh(
    new THREE.SphereGeometry(radio, 32, 32),
    new THREE.MeshStandardMaterial({ map: cargarTextura(textura), roughness: 0.9 })
  );
  malla.name = nombre;
  return malla;
}

// La malla de la luna es hija de su pivote y no gira por su cuenta, así que siempre
// muestra la misma cara al planeta, igual que la Luna real (rotación síncrona).
function crearLuna(centroPlaneta, {nombre, radio, textura, distancia, velOrbita, info}) {
  const pivote = new THREE.Object3D();
  const malla = crearEsfera(nombre, radio, textura);
  malla.position.x = distancia;
  pivote.add(malla);
  centroPlaneta.add(pivote);
  return { nombre, radio, info, pivote, malla, velOrbita };
}

// RingGeometry asigna coordenadas UV planas, pero la imagen de los anillos es una franja
// que va del borde interior al exterior. Por eso se recalcula u según la distancia de
// cada vértice al centro: 0 en el borde interior y 1 en el exterior.
function crearAnillos({radioInterior, radioExterior, textura}) {
  const geometria = new THREE.RingGeometry(radioInterior, radioExterior, SEGMENTOS_ANILLO);
  const posiciones = geometria.attributes.position;
  const uv = geometria.attributes.uv;
  const vertice = new THREE.Vector3();
  for (let i = 0; i < posiciones.count; i++) {
    vertice.fromBufferAttribute(posiciones, i);
    uv.setXY(i, (vertice.length() - radioInterior) / (radioExterior - radioInterior), 0.5);
  }

  const material = new THREE.MeshStandardMaterial({
    map: cargarTextura(textura),
    transparent: true,
    side: THREE.DoubleSide
  });

  const malla = new THREE.Mesh(geometria, material);
  malla.rotation.x = Math.PI / 2; // plano XY → plano XZ
  return malla;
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
    p.centro.rotation.y = -p.pivote.rotation.y;                  // compensa la rotación del pivote
    p.malla.rotation.y += p.velRotacion * dt;                    // rotación sobre su eje
    for (const luna of p.lunas) {
      luna.pivote.rotation.y += luna.velOrbita * dt * FACTOR_TRASLACION; // traslación de la luna
    }
  }
}

import * as THREE from 'three';
import { crearEscena } from './escena.js';
import { crearControles, actualizarZoomTeclado } from './controles.js';
import { agregarIluminacion } from './iluminacion.js';
import { crearSol, actualizarSol } from './sol.js';
import { crearPlanetas, actualizarPlanetas } from './planetas.js';
import { crearEstrellas } from './estrellas.js';
import { DATOS_PLANETAS } from './datos/planetas.js';
import { crearSeleccion } from './seleccion.js';
import { crearCinturon, actualizarCinturon } from './cinturon.js';
import { crearControlTiempo } from './tiempo.js';

// Punto de entrada: arma la escena y arranca el ciclo de animación.
const { escena, camara, renderer } = crearEscena(document.body);
const controles = crearControles(camara, renderer.domElement);

agregarIluminacion(escena);
const sol = crearSol(escena);
const planetas = crearPlanetas(escena, DATOS_PLANETAS);
const seleccion = crearSeleccion({ camara, controles, elemento: renderer.domElement, planetas });
crearEstrellas(escena);
const cinturon = crearCinturon(escena);
const tiempo = crearControlTiempo();

// dt (segundos entre cuadros) hace que la velocidad no dependa de los FPS.
const reloj = new THREE.Clock();

function animar() {
  const dt = Math.min(reloj.getDelta(), 0.1);
  const dtSimulacion = dt * tiempo.escala();

  actualizarSol(sol, dtSimulacion);
  actualizarPlanetas(planetas, dtSimulacion);
  actualizarCinturon(cinturon, dtSimulacion);

  actualizarZoomTeclado(controles, dt);
  seleccion.actualizar(dt);
  controles.update();
  renderer.render(escena, camara);
  requestAnimationFrame(animar);
}

animar();

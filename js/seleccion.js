import * as THREE from 'three';

const UMBRAL_CLIC = 5;                  // píxeles que puede moverse el puntero para contar como clic y no como arrastre
const VELOCIDAD_SEGUIMIENTO = 5;        // qué tan rápido la cámara alcanza al planeta
const FACTOR_DISTANCIA = 6;             // al seleccionar, la cámara se coloca a radio × factor del planeta
const DISTANCIA_MINIMA_GENERAL = 8;     // la misma que en controles.js

// Selección de planetas con el mouse mediante raycasting, panel de información
// y seguimiento de la cámara al planeta seleccionado
export function crearSeleccion({ camara, controles, elemento, planetas }) {
    const raycaster = new THREE.Raycaster();
    const puntero = new THREE.Vector2();
    
    // Planetas y sus lunas: todo lo que se puede seleccionar con el mouse
    const seleccionables = planetas.flatMap((p) => [p, ...p.lunas]);
    const mallas = seleccionables.map((s) => s.malla);
    
    const panel = document.getElementById('panel');

    const posicionPlaneta = new THREE.Vector3();
    const objetivoAnterior = new THREE.Vector3();
    const desplazamiento = new THREE.Vector3();

    let seleccionado = null;
    let acercando = false;
    let inicioClic = null;

    // Convierte la posición del mouse a coordenadas normalizadas (−1 a 1),
    // lanza un rayo desde la cámara y devuelve el planeta más cercano que toca.
    function planetaBajoPunto(evento) {
        const rect = elemento.getBoundingClientRect();
        puntero.x = ((evento.clientX - rect.left) / rect.width) * 2 - 1;
        puntero.y = -((evento.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(puntero, camara);
        const [impacto] = raycaster.intersectObjects(mallas, false);
        return impacto ? seleccionables.find((s) => s.malla === impacto.object) : null;
    }

    function seleccionarPlaneta(planeta) {
        seleccionado = planeta;
        acercando = true;
        controles.minDistance = planeta.radio * 2; // permite acercarse a planetas pequeños
        mostrarPanel(panel, planeta);
    }

    function deseleccionarPlaneta() {
        seleccionado = null;
        acercando = false;
        panel.hidden = true;
    }

    elemento.addEventListener('pointerdown', (e) => {
        inicioClic = { x: e.clientX, y: e.clientY };
    });
    elemento.addEventListener('pointerup', (e) => {
        if (!inicioClic || e.button !== 0) return; // solo botón izquierdo
        const movimiento = Math.hypot(e.clientX - inicioClic.x, e.clientY - inicioClic.y);
        inicioClic = null;
        if (movimiento > UMBRAL_CLIC) return; // fue un arrastre, no un clic
        const planeta = planetaBajoPunto(e);
        if (planeta) seleccionarPlaneta(planeta);
        else deseleccionarPlaneta();
    });
    // Cambia el cursor a una mano cuando pasa sobre un planeta
    elemento.addEventListener('pointermove', (e) => {
        elemento.style.cursor = planetaBajoPunto(e) ? 'pointer' : 'default';
    });
    // Si el usuario hace zoom durante el acercamiento automático, se respeta su zoom
    elemento.addEventListener('wheel', () => { acercando = false; });
    addEventListener('keydown', (e) => { 
        if (e.code === 'Escape') deseleccionarPlaneta();
        if (e.code === 'PageUp' || e.code === 'PageDown') acercando = false;
    });
    document.getElementById('panel-cerrar').addEventListener('click', deseleccionarPlaneta);

    function actualizar(dt) {
        if (!seleccionado) {
            // Al soltar un planeta, el límite general se restaura cuando la cámara ya está lo bastante lejos,
            // para que no de un salto brusco
            if (controles.minDistance < DISTANCIA_MINIMA_GENERAL &&
                camara.position.distanceTo(controles.target) > DISTANCIA_MINIMA_GENERAL) {
                controles.minDistance = DISTANCIA_MINIMA_GENERAL;
            }
            return;
        }

        // Suavizado exponencial: no depende de los FPS
        const suavizado = 1 - Math.exp(-VELOCIDAD_SEGUIMIENTO * dt);

        // El punto que mira la cámara se acerca al planeta, y la cámara se desplaza
        // lo mismo para conservar el ángulo de vista que eligió el usuario.
        seleccionado.malla.getWorldPosition(posicionPlaneta);
        objetivoAnterior.copy(controles.target);
        controles.target.lerp(posicionPlaneta, suavizado);
        camara.position.add(desplazamiento.subVectors(controles.target, objetivoAnterior));

        // Acercamiento automático solo justo después de seleccionar
        if (acercando) {
            desplazamiento.subVectors(camara.position, controles.target);
            const distanciaDeseada = seleccionado.radio * FACTOR_DISTANCIA;
            const nuevaDistancia = THREE.MathUtils.lerp(desplazamiento.length(), distanciaDeseada, suavizado);
            desplazamiento.setLength(nuevaDistancia);
            camara.position.copy(controles.target).add(desplazamiento);
            if (Math.abs(nuevaDistancia - distanciaDeseada) < 0.05) acercando = false;
        }
    }

    return { actualizar };

    function mostrarPanel(panel, planeta) {
        const { info } = planeta;
        panel.querySelector('#panel-nombre').textContent = planeta.nombre;
        panel.querySelector('#panel-tipo').textContent = info.tipo;
        panel.querySelector('#panel-descripcion').textContent = info.descripcion;

        const filaDistancia = info.distanciaSol
            ? ['Distancia al Sol', info.distanciaSol]
            : ['Distancia a la Tierra', info.distanciaTierra];

        const filas = [
            ['Diámetro', info.diametro],
            filaDistancia,
            ['Año de traslación', info.periodoOrbital],
            ['Día de rotación', info.duracionDia],
        ];
        panel.querySelector('#panel-datos').replaceChildren(...filas.flatMap(([etiqueta, valor]) => {
            const dt = document.createElement('dt');
            const dd = document.createElement('dd');
            dt.textContent = etiqueta;
            dd.textContent = valor;
            return [dt, dd];
        }));
        panel.hidden = false;
    }
}
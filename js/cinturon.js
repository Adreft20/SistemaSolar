import * as THREE from 'three';

const CANTIDAD = 3000;
const RADIO_INTERIOR = 32;      //entre la órbita de Marte (28) y la de Júpiter (42)
const RADIO_EXTERIOR = 37;
const GROSOR = 1.2;             // dispersión vertical total
const TAMANO_PARTICULA = 0.35;
const VELOCIDAD_ORBITA = 0.15;     //intermedia entre Marte y Júpiter

// Cinturon de asteroides como sistema de partículas: cada asteroide es un punto
// con posición y color generados aleatoriamente dentro de un anillo.
export function crearCinturon(escena){
    const posiciones = new Float32Array(CANTIDAD * 3);
    const colores = new Float32Array(CANTIDAD * 3);
    const color = new THREE.Color();

    for (let i = 0; i < CANTIDAD; i++){
        // Se elige el radio al cuadrado al azar y luego se saca la raíz. Si se eligiera el radio
        // directamente, los puntos se amontonarían en el borde interior, que tiene menos área.
        const radio = Math.sqrt(THREE.MathUtils.lerp(RADIO_INTERIOR ** 2, RADIO_EXTERIOR ** 2, Math.random()));
        const angulo = Math.random() * Math.PI * 2;
        const altura = (Math.random() - 0.5) * GROSOR;
        posiciones.set([Math.cos(angulo) * radio, altura, Math.sin(angulo) * radio], i * 3);

        // Tonos grises y cafés con brillo variable
        color.setHSL(0.08, 0.15 + Math.random() * 0.15, 0.35 + Math.random() * 0.3);
        colores.set([color.r, color.g, color.b], i * 3);
    }

    const geometria = new THREE.BufferGeometry();
    geometria.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));
    geometria.setAttribute('color', new THREE.BufferAttribute(colores, 3));

    // sizeAttenuatrion en true: a diferencia de las estrellas, los asterioides se ven
    // más pequeños conforme la cámara se aleja

    const material = new THREE.PointsMaterial({
        size: TAMANO_PARTICULA,
        vertexColors: true,
        sizeAttenuation: true
    });

    const cinturon = new THREE.Points(geometria, material);
    escena.add(cinturon);
    return cinturon;
}

export function actualizarCinturon(cinturon, dt){
    cinturon.rotation.y += VELOCIDAD_ORBITA * dt;
}
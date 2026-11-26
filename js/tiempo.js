// Control de la velocidad de la simulación: pausa y factores de aceleración
// Solo afecta al movimiento de los astros; la cámara sigue usando el tiempo real.
const VELOCIDADES = [0.25, 0.5, 1, 2, 5, 10];
const INDICE_INICIAL = 2; // velocidad inicial: 1x

export function crearControlTiempo() {
    let indiceVelocidad = INDICE_INICIAL;
    let pausado = false;

    const etiqueta = document.getElementById('tiempo-valor');
    const botonPausa = document.getElementById('tiempo-pausa');

    function actualizarInterfaz() {
        etiqueta.textContent = pausado ? 'Pausado' : `${VELOCIDADES[indiceVelocidad]}x`;
        botonPausa.textContent = pausado ? '▶' : '❚❚';
    }

    function cambiarVelocidad(paso) {
        indiceVelocidad = Math.min(Math.max(indiceVelocidad + paso, 0), VELOCIDADES.length - 1);
        pausado = false;
        actualizarInterfaz();
    }

    function togglePausa() {
        pausado = !pausado;
        actualizarInterfaz();
    }

    document.getElementById('tiempo-menos').addEventListener('click', () => cambiarVelocidad(-1));
    document.getElementById('tiempo-mas').addEventListener('click', () => cambiarVelocidad(1));
    botonPausa.addEventListener('click', togglePausa);

    addEventListener('keydown', (e) => {
        // Si el foco está en un botón, la barra espaciadora ya lo activa, así se evita pausar dos veces.
        if (e.target.tagName === 'BUTTON') return;
        if (e.code === 'Space') {
            e.preventDefault();
            togglePausa();
        }
        // Se usa e.key en lugar de e.code para que funcione con teclados en otros idiomas.
        if (e.key === '+') cambiarVelocidad(1);
        if (e.key === '-') cambiarVelocidad(-1);
    });

    actualizarInterfaz();

    return { escala: () => (pausado ? 0 : VELOCIDADES[indiceVelocidad]) };
    
}
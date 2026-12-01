# Sistema Solar 3D

Visualizador interactivo del Sistema Solar que corre en el navegador, desarrollado con Three.js sobre WebGL como proyecto final de Computación Gráfica (Escuela Superior de Cómputo, IPN, semestre agosto-diciembre 2026).

![Vista general del visualizador](docs/capturas/vista_general.jpg)

El visualizador representa al Sol, los ocho planetas, la Luna, los anillos de Saturno y el cinturón de asteroides. Cada planeta gira sobre su eje, con su inclinación real, y se traslada alrededor del Sol a su propia velocidad. El usuario puede recorrer la escena con el mouse o el teclado, seleccionar cualquier planeta o la Luna para ver su información mientras la cámara lo sigue, y pausar o acelerar la simulación.

## Funcionalidades

- Sol, ocho planetas y Luna con texturas, en una escala ilustrativa que conserva el orden de tamaños y distancias.
- Rotación, traslación e inclinación de los ejes mediante un grafo de escena con transformaciones jerárquicas.
- Anillos de Saturno con transparencia y coordenadas de textura radiales.
- Iluminación con una luz puntual en el Sol: cada planeta tiene un lado de día y uno de noche.
- Cámara orbital con mouse y zoom con teclado (PgUp y PgDn).
- Selección de planetas y de la Luna mediante raycasting, con un panel de datos reales y seguimiento de la cámara.
- Control de la simulación: pausa y velocidades de ×0.25 a ×10.
- Fondo estelar y cinturón de asteroides como sistemas de partículas.

## Tecnologías

- JavaScript (módulos ES)
- Three.js r160 (cargado desde el CDN jsDelivr)
- WebGL
- HTML5 y CSS3

## Integrante

- Adrián Osvaldo Guerrero Serrano

Profesora: Rosaura Palma Orozco

## Estructura del proyecto

```
SistemaSolar/
├── index.html            Página principal: lienzo, panel de información, control de tiempo y ayuda
├── css/estilos.css       Estilos de la interfaz
├── js/
│   ├── main.js           Punto de entrada y ciclo de animación
│   ├── escena.js         Escena, cámara y renderer
│   ├── controles.js      Controles orbitales y zoom con teclado
│   ├── iluminacion.js    Luz puntual del Sol y luz ambiental
│   ├── texturas.js       Carga de texturas en espacio de color sRGB
│   ├── sol.js            Modelo del Sol
│   ├── planetas.js       Jerarquía de cada planeta, anillos, lunas, órbitas y su animación
│   ├── estrellas.js      Fondo estelar con partículas
│   ├── cinturon.js       Cinturón de asteroides con partículas
│   ├── seleccion.js      Selección por raycasting, panel de información y seguimiento de cámara
│   ├── tiempo.js         Pausa y velocidad de la simulación
│   └── datos/planetas.js Parámetros de la escena e información de cada planeta y luna
├── texturas/             Mapas de textura de los astros
└── docs/capturas/        Capturas de pantalla
```

## Instalación

1. Clonar el repositorio:
   ```
   git clone https://github.com/Adreft20/SistemaSolar
   cd SistemaSolar
   ```
2. No requiere instalar dependencias. Three.js se descarga desde el CDN, por lo que se necesita conexión a internet.

## Ejecución

El proyecto debe abrirse desde un servidor local, porque el navegador bloquea la carga de módulos y texturas cuando el archivo se abre con doble clic.

Con Python:
```
python -m http.server 8000
```
y abrir `http://localhost:8000` en el navegador.

También se puede usar la extensión Live Server de Visual Studio Code (clic derecho sobre `index.html` → *Open with Live Server*).

Probado en Brave y Microsoft Edge sobre Windows 11.

## Controles

| Acción | Mouse | Teclado |
|---|---|---|
| Rotar la cámara | Arrastrar con clic izquierdo | |
| Acercar o alejar | Rueda | PgUp / PgDn |
| Desplazar la vista | Arrastrar con clic derecho | |
| Seleccionar un planeta o la Luna | Clic sobre el cuerpo | |
| Cancelar la selección | Clic en el espacio vacío o botón × | Esc |
| Pausar o reanudar | Botón ❚❚ | Barra espaciadora |
| Cambiar la velocidad | Botones + y − | Teclas + y − |

## Capturas

| | |
|---|---|
| ![La Tierra y la Luna](docs/capturas/tierra_luna.jpg) | ![Saturno con sus anillos](docs/capturas/saturno.jpg) |
| La Tierra y la Luna, con el lado de día y el de noche | Saturno con sus anillos inclinados |
| ![Planeta seleccionado](docs/capturas/venus_panel.jpg) | ![La Luna seleccionada](docs/capturas/luna_panel.jpg) |
| Venus seleccionado con su panel de información | La Luna seleccionada |
| ![Simulación en pausa](docs/capturas/pausa.jpg) | ![Cinturón de asteroides](docs/capturas/cinturon.jpg) |
| Simulación en pausa | Cinturón de asteroides |


## Créditos

- Texturas: Solar System Scope (https://www.solarsystemscope.com/textures/), licencia CC BY 4.0.
- Biblioteca: Three.js (https://threejs.org), licencia MIT.
- Datos de los planetas del panel: NASA Planetary Fact Sheet (https://nssdc.gsfc.nasa.gov/planetary/factsheet/).

## Uso de herramientas de IA

Durante el desarrollo se utilizó Claude (Anthropic) como apoyo para la planeación, la propuesta de código, la depuración y la documentación. Todo el código fue integrado, probado y revisado por el autor. El detalle se encuentra en la sección 7.5 del documento técnico.

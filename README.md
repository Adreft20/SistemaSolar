# Sistema Solar 3D

Visualizador interactivo del Sistema Solar que corre en el navegador, desarrollado con Three.js sobre WebGL como proyecto final de Computer Graphics (semestre agosto-diciembre 2026).

El usuario puede recorrer la escena con el mouse y observar la traslación de los planetas alrededor del Sol y su rotación sobre su propio eje. El proyecto aplica modelado 3D, transformaciones geométricas jerárquicas, iluminación, mapeo de texturas, cámara en perspectiva, animación en tiempo real y un sistema de partículas para el fondo estelar.

## Tecnologías

- JavaScript (módulos ES)
- Three.js r160 (cargado desde el CDN jsDelivr)
- WebGL
- HTML5 y CSS3

## Integrantes

- Adrián Osvaldo Guerrero Serrano

## Estructura del proyecto

```
sistema-solar/
├── index.html            Página principal
├── css/estilos.css       Estilos de la interfaz
├── js/
│   ├── main.js           Punto de entrada y ciclo de animación
│   ├── escena.js         Escena, cámara y renderer
│   ├── controles.js      Controles orbitales de la cámara
│   ├── iluminacion.js    Luz puntual del Sol y luz ambiental
│   ├── texturas.js       Carga de texturas
│   ├── sol.js            Modelo del Sol
│   ├── planetas.js       Creación y animación de planetas y órbitas
│   ├── estrellas.js      Fondo estelar con partículas
│   └── datos/planetas.js Parámetros de cada planeta
└── texturas/             Mapas de textura de los astros
```

## Instalación

1. Clonar el repositorio:
   ```
   git clone https://github.com/Adreft20/SistemaSolar
   cd sistema-solar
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

## Controles

- Clic izquierdo y arrastrar: rotar la cámara
- Rueda del mouse: acercar o alejar
- Clic derecho y arrastrar: desplazar la vista

## Evidencias

_(Agregar capturas en una carpeta `docs/capturas/` y enlazarlas aquí.)_

## Créditos

- Texturas: Solar System Scope (https://www.solarsystemscope.com/textures/), licencia CC BY 4.0.
- Biblioteca: Three.js (https://threejs.org), licencia MIT.

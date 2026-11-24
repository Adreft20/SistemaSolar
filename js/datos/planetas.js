// Datos de cada planeta. Las escalas no son reales: están ajustadas
// para que la escena sea navegable.
// radio: tamaño de la esfera | distancia: radio de la órbita
// velOrbita: velocidad de traslación | velRotacion: velocidad de giro sobre su eje
// inclinacion: inclinación del eje de rotación (en grados) | anillos: datos de los anillos (si los tiene)
// info: datos reales que se muestran en el panel (fuente: NASA Planetary Fact Sheet)
export const DATOS_PLANETAS = [
  { nombre: 'Mercurio', radio: 0.8, textura: 'texturas/2k_mercury.jpg',      distancia: 12, velOrbita: 1.6, velRotacion: 0.5, inclinacion: 0, 
    info: {
      tipo: 'Planeta rocoso', diametro: '4,879 km', distanciaSol: '57.9 millones de km', periodoOrbital: '88 días', duracionDia: '58.6 días',
      descripcion: 'Es el planeta más pequeño y el más cercano al Sol. Casi no tiene atmósfera, por lo que su temperatura va de unos -170°C a 430°C.'
    }
  },
  { nombre: 'Venus',   radio: 1.5, textura: 'texturas/2k_venus_surface.jpg', distancia: 17, velOrbita: 1.2, velRotacion: 0.3, inclinacion: 177.4,
    info: {
      tipo: 'Planeta rocoso', diametro: '12,104 km', distanciaSol: '108.2 millones de km', periodoOrbital: '225 días', duracionDia: '243 días (retrógrada)',
      descripcion: 'Su densa atmósfera de dióxido de carbono provoca un efecto invernadero tan fuerte que es el planeta más caliente del sistema. Gira en sentido contrario a la mayoría de los planetas.'
    }
  },
  { 
    nombre: 'Tierra',   radio: 1.6, textura: 'texturas/2k_earth_daymap.jpg', distancia: 22, velOrbita: 0.8, velRotacion: 2.0, inclinacion: 23.4, 
    lunas: [
      { nombre: 'Luna', radio: 0.45, textura: 'texturas/2k_moon.jpg', distancia: 3, velOrbita: 3.0,
        info: {
          tipo: 'Satélite natural', diametro: '3,474 km', distanciaTierra: '384,400 km', periodoOrbital: '27.3 días', duracionDia: '27.3 días',
          descripcion: 'Es el único satélite natural de la Tierra y el quinto más grande del Sistema Solar. Su gravedad provoca las mareas y estabiliza la inclinación del eje terrestre.'
        }
       }
    ],
    info: {
      tipo: 'Planeta rocoso', diametro: '12,756 km', distanciaSol: '149.6 millones de km', periodoOrbital: '365.25 días', duracionDia: '23.9 horas',
      descripcion: 'Es el único planeta conocido con vida y con agua líquida en su superficie. La inclinación de su eje, de unos 23.4°, da origen a las estaciones.'
    }
  },
  { nombre: 'Marte',   radio: 1.1, textura: 'texturas/2k_mars.jpg',          distancia: 28, velOrbita: 0.65, velRotacion: 1.9, inclinacion: 25.2,
    info: {
      tipo: 'Planeta rocoso', diametro: '6,792 km', distanciaSol: '228 millones de km', periodoOrbital: '687 días', duracionDia: '24.6 horas',
      descripcion: 'Se le conoce como el planeta rojo por el óxido de hierro de su superficie. Ahí se encuentra el Monte Olimpo, el volcán más grande conocido del Sistema Solar.'
    }
  },
  { nombre: 'Júpiter', radio: 4.0, textura: 'texturas/2k_jupiter.jpg',       distancia: 42, velOrbita: 0.35, velRotacion: 4.5, inclinacion: 3.1,
    info: {
      tipo: 'Gigante gaseoso', diametro: '142,984 km', distanciaSol: '778.5 millones de km', periodoOrbital: '11.9 años', duracionDia: '9.9 horas',
      descripcion: 'Es el planeta más grande del Sistema Solar. Su Gran Mancha Roja es una tormenta más grande que la Tierra.'
    }
   },
  { 
    nombre: 'Saturno', radio: 3.4, textura: 'texturas/2k_saturn.jpg',        distancia: 58, velOrbita: 0.26, velRotacion: 4.0, inclinacion: 26.7,
    anillos: {radioInterior: 4.2, radioExterior: 7.5, textura: 'texturas/2k_saturn_ring_alpha.png'},
    info: {
      tipo: 'Gigante gaseoso', diametro: '120,536 km', distanciaSol: '1,432 millones de km', periodoOrbital: '29.4 años', duracionDia: '10.7 horas',
      descripcion: 'Es famoso por su sistema de anillos, formado principalmente por fragmentos de hielo y roca. Su densidad es menor que la del agua.'
    }
  },
  { nombre: 'Urano',   radio: 2.4, textura: 'texturas/2k_uranus.jpg',        distancia: 72, velOrbita: 0.18, velRotacion: 2.5, inclinacion: 97.7,
    info: {
      tipo: 'Gigante helado', diametro: '51,118 km', distanciaSol: '2,867 millones de km', periodoOrbital: '83.7 años', duracionDia: '17.2 horas (retrógrada)',
      descripcion: 'Su eje está inclinado casi 98°, así que gira prácticamente acostado. Su color azul verdoso se debe al metano de su atmósfera.'
    }
   },
  { nombre: 'Neptuno', radio: 2.3, textura: 'texturas/2k_neptune.jpg',       distancia: 84, velOrbita: 0.14, velRotacion: 2.6, inclinacion: 28.3,
    info: {
      tipo: 'Gigante helado', diametro: '49,528 km', distanciaSol: '4,515 millones de km', periodoOrbital: '163.7 años', duracionDia: '16.1 horas',
      descripcion: 'Es el planeta más lejano del Sol y tiene los vientos más rápidos registrados en el Sistema Solar.'
    }
   }
];

// Datos de cada planeta. Las escalas no son reales: están ajustadas
// para que la escena sea navegable.
// radio: tamaño de la esfera | distancia: radio de la órbita
// velOrbita: velocidad de traslación | velRotacion: velocidad de giro sobre su eje
export const DATOS_PLANETAS = [
  { nombre: 'Mercurio', radio: 0.8, textura: 'texturas/2k_mercury.jpg',      distancia: 12, velOrbita: 1.6, velRotacion: 0.5 },
  { nombre: 'Venus',   radio: 1.5, textura: 'texturas/2k_venus_surface.jpg', distancia: 17, velOrbita: 1.2, velRotacion: -0.3 },
  { nombre: 'Tierra',   radio: 1.6, textura: 'texturas/2k_earth_daymap.jpg', distancia: 22, velOrbita: 0.8, velRotacion: 2.0 },
  { nombre: 'Marte',   radio: 1.1, textura: 'texturas/2k_mars.jpg',          distancia: 28, velOrbita: 0.65, velRotacion: 1.9 },
  { nombre: 'Júpiter', radio: 4.0, textura: 'texturas/2k_jupiter.jpg',       distancia: 42, velOrbita: 0.35, velRotacion: 4.5 },
  { nombre: 'Saturno', radio: 3.4, textura: 'texturas/2k_saturn.jpg',        distancia: 58, velOrbita: 0.26, velRotacion: 4.0 },
  { nombre: 'Urano',   radio: 2.4, textura: 'texturas/2k_uranus.jpg',        distancia: 72, velOrbita: 0.18, velRotacion: -2.5 },
  { nombre: 'Neptuno', radio: 2.3, textura: 'texturas/2k_neptune.jpg',       distancia: 84, velOrbita: 0.14, velRotacion: 2.6 }
];

import dormitorio from '../assets/fotos/dormitorio.jpg';
import cocina from '../assets/fotos/cocina.jpg';
import detalle from '../assets/fotos/cocina-detalle.jpg';
import barra from '../assets/fotos/cocina-barra-limpia.jpg';
import mesa from '../assets/fotos/cocina-mesa-limpia.jpg';
import atardecer from '../assets/fotos/cocina-atardecer.jpg';
import horno from '../assets/fotos/cocina-horno-limpia.jpg';
import lavaplatos from '../assets/fotos/cocina-lavaplatos-limpia.jpg';
import quincho from '../assets/fotos/quincho-comedor.jpg';
import terraza from '../assets/fotos/terraza-sillones.jpg';
import vista from '../assets/fotos/terraza-vista.jpg';
import lobby from '../assets/fotos/lobby.jpg';
import gimnasio from '../assets/fotos/gimnasio.jpg';

export const departamento = { dormitorio, cocina, detalle };

// Galería de cocinas, por filas. Las fotos de una fila comparten la misma altura.
export const cocinas = [
  [
    { foto: barra, alt: 'Cocina abierta con barra y muebles en tono madera' },
    { foto: mesa, alt: 'Cocina en L con mesón para desayunar' },
  ],
  [
    { foto: atardecer, alt: 'Cocina con ventana a la ciudad, iluminada por el atardecer' },
    { foto: horno, alt: 'Encimera, campana y horno entre muebles de madera' },
    { foto: lavaplatos, alt: 'Lavaplatos con grifería extensible' },
  ],
];

export const edificio = [
  { id: 'quincho', nombre: 'Quincho', texto: 'Cerrado, con comedor para compartir todo el año.', foto: quincho, alt: 'Quincho con mesa de madera y ventanal hacia la ciudad' },
  { id: 'terraza', nombre: 'Terraza', texto: 'Sillones al aire libre, junto al quincho.', foto: terraza, alt: 'Terraza con sillones de mimbre' },
  { id: 'vista', nombre: 'Vista', texto: 'La ciudad y los cerros desde lo alto.', foto: vista, alt: 'Vista de la ciudad y los cerros desde una terraza' },
  { id: 'lobby', nombre: 'Lobby', texto: 'Con conserjería las 24 horas.', foto: lobby, alt: 'Lobby con sillón gris y lámparas de cobre' },
  { id: 'gimnasio', nombre: 'Gimnasio', texto: 'Para entrenar sin salir del edificio.', foto: gimnasio, alt: 'Detalle de una máquina del gimnasio' },
];

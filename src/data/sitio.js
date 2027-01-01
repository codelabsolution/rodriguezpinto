// Todos los datos editables de la web están aquí.
export const sitio = {
  nombre: 'Edificio Rodríguez Pinto',
  direccion: 'Aníbal Pinto 1430',
  ciudad: 'Concepción',
  // Punto exacto del edificio. Se usa en vez de la dirección porque Google la ubica en otro sector.
  coordenadas: { lat: -36.81688, lng: -73.05609 },
  instagram: 'https://www.instagram.com/edifrodriguezpinto/',
  videoId: 'myWW7BPM7tQ',
  // Solo números, con código de país. Este recibe los mensajes de la web.
  whatsapp: '56993095522',
  telefonos: [
    { texto: '+56 9 9309 5522', numero: '+56993095522' },
  ],
};

export const menu = [
  { texto: 'Departamento', href: '#departamento' },
  { texto: 'Edificio', href: '#edificio' },
  { texto: 'Ubicación', href: '#ubicacion' },
];

export const universidades = [
  'Universidad Católica de la Santísima Concepción',
  'Universidad San Sebastián',
  'Universidad Santo Tomás',
  'Universidad Técnica Federico Santa María',
];

export const enlaceWhatsapp = (mensaje) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const mensajeVisita =
  'Hola, vi la web del Edificio Rodríguez Pinto y me gustaría agendar una visita.';

// El punto cae cuando el mapa aparece en pantalla. El mapa se puede mover después de tocar el botón.
const mapa = document.querySelector('.mapa');
const marco = mapa.querySelector('.marco');

// El iframe se crea aquí y no en el HTML: al recargar, Firefox restaura la dirección
// anterior de los iframes del HTML y mostraría un mapa viejo debajo del punto.
function cargar(direccion) {
  const iframe = document.createElement('iframe');
  iframe.title = marco.dataset.titulo;
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  iframe.src = direccion;
  marco.replaceChildren(iframe);
  return iframe;
}

new IntersectionObserver(([e], observador) => {
  if (!e.isIntersecting) return;
  observador.disconnect();
  cargar(marco.dataset.inicio);
}, { rootMargin: '800px' }).observe(mapa);

mapa.classList.add('espera');
new IntersectionObserver(([e], observador) => {
  if (!e.isIntersecting) return;
  observador.disconnect();
  mapa.classList.remove('espera');
}, { threshold: 0.4 }).observe(mapa);

mapa.querySelector('button').addEventListener('click', () => {
  const iframe = cargar(marco.dataset.libre);
  mapa.classList.add('libre');
  iframe.focus();
});

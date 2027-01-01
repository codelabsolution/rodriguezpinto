// El punto cae cuando el mapa aparece en pantalla. El mapa se puede mover después de tocar el botón.
const mapa = document.querySelector('.mapa');
const marco = mapa.querySelector('iframe');

mapa.classList.add('espera');
new IntersectionObserver(([e], observador) => {
  if (!e.isIntersecting) return;
  mapa.classList.remove('espera');
  observador.disconnect();
}, { threshold: 0.4 }).observe(mapa);

mapa.querySelector('button').addEventListener('click', () => {
  marco.src = marco.dataset.libre;
  mapa.classList.add('libre');
  marco.focus();
});

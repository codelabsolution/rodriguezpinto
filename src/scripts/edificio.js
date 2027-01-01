// Al bajar por la sección, cada tramo muestra un espacio del edificio. También se puede tocar un nombre.
const seccion = document.querySelector('#edificio');
const fijo = seccion.querySelector('.rejilla');
const botones = [...seccion.querySelectorAll('[data-foto]')];
let actual = 0;

function mostrar(i) {
  if (i === actual) return;
  actual = i;
  botones.forEach((b, n) => {
    b.setAttribute('aria-pressed', String(n === i));
    document.getElementById(b.dataset.foto).classList.toggle('activa', n === i);
  });
}

const quedaFijo = () => getComputedStyle(fijo).position === 'sticky';
const recorrido = () => seccion.offsetHeight - fijo.offsetHeight;

let pendiente = false;
function seguir() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    if (!quedaFijo()) return;
    const avance = -seccion.getBoundingClientRect().top / recorrido();
    mostrar(Math.min(botones.length - 1, Math.max(0, Math.floor(avance * botones.length))));
  });
}
addEventListener('scroll', seguir, { passive: true });
addEventListener('resize', seguir);
seguir();

botones.forEach((boton, i) =>
  boton.addEventListener('click', () => {
    if (!quedaFijo()) return mostrar(i);
    const inicio = seccion.getBoundingClientRect().top + scrollY;
    scrollTo({ top: inicio + ((i + 0.5) / botones.length) * recorrido() });
  }),
);

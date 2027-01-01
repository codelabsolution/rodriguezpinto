// El cielo parte según la hora de Concepción y avanza solo: día, atardecer, noche.
// Si la persona elige uno, lo muestra y después sigue avanzando desde ahí.
const SEGUNDOS = 4; // cuánto dura cada momento

const portada = document.querySelector('.portada');
const botones = portada.querySelectorAll('[data-ver]');

function mostrar(cielo) {
  portada.dataset.cielo = cielo;
  botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === cielo)));
}

const hora = Number(
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'America/Santiago' }).format(new Date()),
);
mostrar(hora >= 7 && hora < 18 ? 'dia' : hora >= 18 && hora < 21 ? 'tarde' : 'noche');

const orden = [...botones].map((b) => b.dataset.ver);
let reloj;
let visible = false;
const automatico = !matchMedia('(prefers-reduced-motion: reduce)').matches;

// Solo avanza mientras la portada está a la vista.
function programar() {
  clearInterval(reloj);
  if (!automatico || !visible || document.hidden) return;
  reloj = setInterval(() => mostrar(orden[(orden.indexOf(portada.dataset.cielo) + 1) % orden.length]), SEGUNDOS * 1000);
}

new IntersectionObserver(([e]) => { visible = e.isIntersecting; programar(); }, { threshold: 0.25 }).observe(portada);
document.addEventListener('visibilitychange', programar);

botones.forEach((b) => b.addEventListener('click', () => {
  mostrar(b.dataset.ver);
  programar();
}));

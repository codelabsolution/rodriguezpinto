// El cielo parte según la hora de Concepción y se puede cambiar a mano.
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
botones.forEach((b) => b.addEventListener('click', () => mostrar(b.dataset.ver)));

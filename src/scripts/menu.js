const boton = document.querySelector('.abrir');
const nav = document.querySelector('#menu');

function mostrar(abierto) {
  nav.classList.toggle('abierto', abierto);
  boton.setAttribute('aria-expanded', String(abierto));
  boton.textContent = abierto ? 'Cerrar' : 'Menú';
}

boton.addEventListener('click', () => mostrar(!nav.classList.contains('abierto')));
nav.addEventListener('click', (e) => e.target.closest('a') && mostrar(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('abierto')) {
    mostrar(false);
    boton.focus();
  }
});

// El botón flotante se oculta donde ya hay otro botón de contacto a la vista.
const flotante = document.querySelector('.flotante');
const visibles = new Set();

const observador = new IntersectionObserver((entradas) => {
  for (const e of entradas) visibles[e.isIntersecting ? 'add' : 'delete'](e.target);
  flotante.classList.toggle('visible', visibles.size === 0);
});
document.querySelectorAll('.portada, #contacto, footer').forEach((s) => observador.observe(s));

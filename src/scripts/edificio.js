// Cada nombre de la lista muestra su foto.
const botones = document.querySelectorAll('[data-foto]');

botones.forEach((boton) =>
  boton.addEventListener('click', () => {
    botones.forEach((b) => {
      const activo = b === boton;
      b.setAttribute('aria-pressed', String(activo));
      document.getElementById(b.dataset.foto).classList.toggle('activa', activo);
    });
  }),
);

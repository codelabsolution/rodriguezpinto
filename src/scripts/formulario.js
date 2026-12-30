// Arma el mensaje y abre WhatsApp. La web no guarda ningún dato.
const form = document.querySelector('form[data-whatsapp]');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const mensaje = `Hola, soy ${d.get('nombre').trim()} y quiero visitar el Edificio Rodríguez Pinto ${d.get('cuando')}.`;
  window.open(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener');
});

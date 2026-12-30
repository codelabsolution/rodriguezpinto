// El reproductor de YouTube se carga solo cuando la persona lo pide.
for (const caja of document.querySelectorAll('[data-video]')) {
  caja.querySelector('button').addEventListener('click', () => {
    const marco = document.createElement('iframe');
    marco.src = `https://www.youtube-nocookie.com/embed/${caja.dataset.video}?autoplay=1&rel=0`;
    marco.title = 'Video del Edificio Rodríguez Pinto';
    marco.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    marco.referrerPolicy = 'strict-origin-when-cross-origin';
    marco.allowFullscreen = true;
    caja.replaceChildren(marco);
    marco.focus();
  });
}

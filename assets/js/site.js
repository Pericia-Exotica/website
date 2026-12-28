// Menu em ecrãs pequenos
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', menu.classList.toggle('is-open'));
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.classList.contains('is-open')) return;
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', false);
  toggle.focus();
});

const labels = document.documentElement.lang.startsWith('en')
  ? { stop: 'Stop slideshow', resume: 'Resume slideshow' }
  : { stop: 'Parar apresentação', resume: 'Retomar apresentação' };

// Sliders: avançam sozinhos até o visitante os parar ou usar as setas
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
for (const slider of document.querySelectorAll('[data-slider]')) {
  const slides = [...slider.querySelectorAll('.slide')];
  let current = 0;
  const go = (step) => {
    slides[current].classList.remove('is-active');
    current = (current + step + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  };
  const pause = slider.querySelector('.pause');
  let timer = 0;
  const play = (on) => {
    clearInterval(timer);
    timer = on ? setInterval(() => go(1), Number(slider.dataset.autoplay)) : 0;
    pause.setAttribute('aria-label', on ? labels.stop : labels.resume);
    const icon = pause.querySelector('use');
    icon.setAttribute('href', icon.getAttribute('href').replace(/#.*/, on ? '#pause' : '#play'));
  };
  pause.hidden = reducedMotion;
  play(!reducedMotion);
  pause.addEventListener('click', () => play(!timer));
  const manual = (step) => () => { play(false); go(step); };
  slider.querySelector('.prev').addEventListener('click', manual(-1));
  slider.querySelector('.next').addEventListener('click', manual(1));
}

// Galeria: abre as fotografias em ecrã inteiro, cada uma com o seu endereço (#foto-1, #foto-2, ...)
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const links = [...document.querySelectorAll('.gallery a')];
  const photo = lightbox.querySelector('img');
  let current = 0;
  const show = (index) => {
    current = (index + links.length) % links.length;
    photo.src = links[current].href;
    photo.alt = links[current].querySelector('img').alt;
    history.replaceState(null, '', `#foto-${current + 1}`);
  };
  links.forEach((link, index) => link.addEventListener('click', (event) => {
    event.preventDefault();
    show(index);
    lightbox.showModal();
  }));
  lightbox.querySelector('.prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.next').addEventListener('click', () => show(current + 1));
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => history.replaceState(null, '', location.pathname));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  const shared = Number(location.hash.match(/^#foto-(\d+)$/)?.[1]);
  if (shared >= 1 && shared <= links.length) {
    show(shared - 1);
    lightbox.showModal();
  }
}

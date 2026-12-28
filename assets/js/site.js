// Menu em ecrãs pequenos
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', menu.classList.toggle('is-open'));
});

// Sliders: avançam sozinhos até o visitante os usar
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
for (const slider of document.querySelectorAll('[data-slider]')) {
  const slides = [...slider.querySelectorAll('.slide')];
  let current = 0;
  const go = (step) => {
    slides[current].classList.remove('is-active');
    current = (current + step + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  };
  const timer = reducedMotion ? 0 : setInterval(() => {
    if (!slider.matches(':hover, :focus-within')) go(1);
  }, Number(slider.dataset.autoplay));
  const manual = (step) => () => { clearInterval(timer); go(step); };
  slider.querySelector('.prev').addEventListener('click', manual(-1));
  slider.querySelector('.next').addEventListener('click', manual(1));
}

// Galeria: abre as fotografias em ecrã inteiro
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const links = [...document.querySelectorAll('.gallery a')];
  const photo = lightbox.querySelector('img');
  let current = 0;
  const show = (index) => {
    current = (index + links.length) % links.length;
    photo.src = links[current].href;
    photo.alt = links[current].querySelector('img').alt;
  };
  links.forEach((link, index) => link.addEventListener('click', (event) => {
    event.preventDefault();
    show(index);
    lightbox.showModal();
  }));
  lightbox.querySelector('.prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.next').addEventListener('click', () => show(current + 1));
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}

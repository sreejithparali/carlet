// ---------------------------------------------------------------------------
// Info dialog
// ---------------------------------------------------------------------------
const dialog = document.querySelector('#car-dialog');
const demoInfo = document.querySelector('#demo-info');
if (dialog) {
  document.querySelector('.close-dialog')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
}
if (demoInfo && dialog) {
  demoInfo.addEventListener('click', () => {
    document.querySelector('#dialog-content').innerHTML =
      '<p class="eyebrow">ABOUT THIS WEBSITE</p><h2>Your Carlet preview</h2>' +
      '<p>This is a working front-end concept. Vehicle names and specifications are sample content and some photography is placeholder. It does not process reservations or payments.</p>' +
      '<p>Replace the sample vehicles and photos with your real fleet before launch.</p>';
    dialog.showModal();
  });
}

// ---------------------------------------------------------------------------
// Mobile navigation
// ---------------------------------------------------------------------------
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.textContent = open ? '×' : '☰';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ---------------------------------------------------------------------------
// Hero slideshow
// ---------------------------------------------------------------------------
const slides = document.querySelectorAll('.slide');
const slideCount = document.querySelector('#slide-count');
let slideIndex = 0;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === slideIndex));
  if (slideCount) slideCount.innerHTML = `0${slideIndex + 1} <i>/ 0${slides.length}</i>`;
}
if (slides.length) {
  document.querySelector('#prev')?.addEventListener('click', () => showSlide(slideIndex - 1));
  document.querySelector('#next')?.addEventListener('click', () => showSlide(slideIndex + 1));
  if (!reduceMotion) setInterval(() => { if (!document.hidden) showSlide(slideIndex + 1); }, 6500);
}

document.querySelector('#year').textContent = new Date().getFullYear();

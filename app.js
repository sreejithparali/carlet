// ---------------------------------------------------------------------------
// Vehicles
// Photos are loaded from images/vehicles/<image>.jpg. Put your own photo there
// with the same file name; until it exists a placeholder is shown.
// `fuel` is the figure shown on the Hertz UAE reference page (L/100 km); null = electric.
// ---------------------------------------------------------------------------
const vehicles = [
  { name: 'BYD Qin Plus',          image: 'byd-qin-plus',          kind: 'Compact Sedan – Hybrid',        seats: 5,  fuel: 5,    gear: 'Automatic', cats: ['sedan', 'hybrid'] },
  { name: 'BYD Sealion 7',         image: 'byd-sealion-7',         kind: 'Premium Sedan – Electric',      seats: 5,  fuel: null, gear: 'Electric',  cats: ['sedan', 'electric'] },
  { name: 'BYD Song',              image: 'byd-song',              kind: 'Electric SUV',                  seats: 5,  fuel: null, gear: 'Hybrid',    cats: ['suv', 'electric', 'hybrid'] },
  { name: 'BYD TI 7',              image: 'byd-ti-7',              kind: 'Electric SUV',                  seats: 5,  fuel: null, gear: 'Electric',  cats: ['suv', 'electric'] },
  { name: 'Honda ZR-V',            image: 'honda-zrv',             kind: 'Mid-size SUV',                  seats: 5,  fuel: 6.8,  gear: 'Automatic', cats: ['suv'] },
  { name: 'Jeep Grand Cherokee',   image: 'jeep-grand-cherokee',   kind: 'Large SUV',                     seats: 7,  fuel: 11,   gear: 'Automatic', cats: ['suv', '7seater'] },
  { name: 'Kia Picanto',           image: 'kia-picanto',           kind: 'Mini',                          seats: 5,  fuel: 5,    gear: 'Automatic', cats: [] },
  { name: 'Volvo XC60',            image: 'volvo-xc60',            kind: 'Premium Mid-size SUV',          seats: 5,  fuel: 10,   gear: 'Automatic', cats: ['suv'] },
  { name: 'Toyota Camry',          image: 'toyota-camry',          kind: 'Standard Sedan',                seats: 5,  fuel: 8,    gear: 'Automatic', cats: ['sedan'] },
  { name: 'Toyota Corolla Cross Hybrid', image: 'toyota-corolla-cross-hybrid', kind: 'Compact SUV – Hybrid', seats: 5, fuel: 6,   gear: 'Hybrid',    cats: ['suv', 'hybrid'] },
  { name: 'Toyota Corolla Cross',  image: 'toyota-corolla-cross-petrol', kind: 'Compact SUV',             seats: 5,  fuel: 8,    gear: 'Automatic', cats: ['suv'] },
  { name: 'Toyota Corolla',        image: 'toyota-corolla',        kind: 'Compact Sedan',                 seats: 5,  fuel: 6,    gear: 'Automatic', cats: ['sedan'] },
  { name: 'Toyota Fortuner',       image: 'toyota-fortuner',       kind: '7-Seater SUV',                  seats: 7,  fuel: 10,   gear: 'Automatic', cats: ['suv', '7seater'] },
  { name: 'Toyota Hiace Panel Van', image: 'toyota-hiace-panel-van', kind: 'Light Commercial Vehicle',    seats: 12, fuel: 11,   gear: 'Manual',    cats: ['commercial'] },
  { name: 'Toyota Hilux',          image: 'toyota-hilux',          kind: 'Light Commercial Vehicle',      seats: 5,  fuel: 8,    gear: 'Manual',    cats: ['commercial'] },
  { name: 'Toyota Land Cruiser',   image: 'toyota-land-cruiser',   kind: 'Luxury Full-size SUV',          seats: 7,  fuel: 12,   gear: 'Automatic', cats: ['suv', '7seater'] },
  { name: 'Toyota Prado',          image: 'toyota-prado',          kind: 'Luxury Full-size SUV',          seats: 7,  fuel: 11,   gear: 'Automatic', cats: ['suv', '7seater'] },
  { name: 'Toyota Raize',          image: 'toyota-raize',          kind: 'Mid-size SUV',                  seats: 5,  fuel: 5,    gear: 'Automatic', cats: ['suv'] },
  { name: 'Toyota RAV4',           image: 'toyota-rav4',           kind: 'Mid-size SUV',                  seats: 5,  fuel: 8,    gear: 'Automatic', cats: ['suv'] },
  { name: 'Toyota Yaris',          image: 'toyota-yaris',          kind: 'Economy Sedan',                 seats: 5,  fuel: 5,    gear: 'Automatic', cats: ['sedan'] },
  { name: 'Urban Cruiser',         image: 'urban-cruiser',         kind: 'Small SUV',                     seats: 5,  fuel: 8,    gear: 'Automatic', cats: ['suv'] },
  { name: 'Volvo XC90',            image: 'volvo-xc90',            kind: 'Luxury Full-size SUV',          seats: 7,  fuel: 9,    gear: 'Automatic', cats: ['suv', '7seater'] }
];

const PLACEHOLDER = 'images/vehicles/placeholder.svg';
const INITIAL_COUNT = 9;
const grid = document.querySelector('#vehicle-grid');
const showMore = document.querySelector('#show-more');
let selectedFilter = 'all';
let expanded = false;

function vehicleCard(v) {
  const fuel = v.fuel === null ? '⚡ EV' : `⛽ ${v.fuel} L/100 km`;
  const enquiry = 'contact.html?vehicle=' + encodeURIComponent(v.name);
  return `<article class="car-card">
    <div class="car-photo"><img src="images/vehicles/${v.image}.jpg" alt="${v.name}" loading="lazy"></div>
    <span class="car-category">${v.kind}</span>
    <h3>${v.name}</h3>
    <div class="car-specs"><span>♙ ${v.seats} seats</span><span>⚙ ${v.gear}</span><span>${fuel}</span></div>
    <div class="car-price"><span>Ask for today’s rate</span><a href="${enquiry}" aria-label="Enquire about the ${v.name}">↗</a></div>
  </article>`;
}

function renderVehicles() {
  if (!grid) return;
  const list = vehicles.filter(v => selectedFilter === 'all' || v.cats.includes(selectedFilter));
  const visible = expanded ? list : list.slice(0, INITIAL_COUNT);
  grid.innerHTML = visible.map(vehicleCard).join('');
  showMore.hidden = list.length <= INITIAL_COUNT;
  showMore.textContent = expanded ? 'Show fewer vehicles' : `View all ${list.length} vehicles`;
}

if (grid) {
  // Use the placeholder when a photo has not been added yet (error events don't bubble, so capture).
  grid.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName === 'IMG' && !img.src.endsWith('placeholder.svg')) {
      img.src = PLACEHOLDER;
      img.classList.add('is-placeholder');
    }
  }, true);

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      selectedFilter = button.dataset.filter;
      expanded = false;
      document.querySelectorAll('[data-filter]').forEach(b => {
        b.classList.toggle('selected', b === button);
        b.setAttribute('aria-pressed', String(b === button));
      });
      renderVehicles();
    });
  });

  showMore.addEventListener('click', () => { expanded = !expanded; renderVehicles(); });
  renderVehicles();
}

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

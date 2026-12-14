// ---------------------------------------------------------------------------
// Vehicles
// Photos are loaded from images/vehicles/<image>.jpg. Put your own photo there
// with the same file name; until it exists a placeholder is shown.
// Rates are in AED, excluding 5% VAT: day, week, month.
// ---------------------------------------------------------------------------
const vehicles = [
  { name: 'Mitsubishi Attrage', year: 2021, image: 'mitsubishi-attrage', kind: 'Sedan', seats: 5, day: 75, week: 500, month: 1400, cats: ['sedan'] },
  { name: 'Kia Picanto', year: 2022, image: 'kia-picanto', kind: 'Hatchback', seats: 5, day: 80, week: 600, month: 1500, cats: ['sedan'] },
  { name: 'Kia Pegas', year: 2026, image: 'kia-pegas', kind: 'Sedan', seats: 5, day: 100, week: 600, month: 1900, cats: ['sedan'] },
  { name: 'Nissan Sunny', year: 2023, image: 'nissan-sunny', kind: 'Sedan', seats: 5, day: 80, week: 550, month: 1500, cats: ['sedan'] },
  { name: 'Nissan Sunny', year: 2026, image: 'nissan-sunny-2026', kind: 'Sedan', seats: 5, day: 110, week: 600, month: 1850, cats: ['sedan'] },
  { name: 'Hyundai Accent', year: 2022, image: 'hyundai-accent', kind: 'Sedan', seats: 5, day: 100, week: 600, month: 1650, cats: ['sedan'] },
  { name: 'Toyota Yaris', year: 2022, image: 'toyota-yaris', kind: 'Sedan', seats: 5, day: 100, week: 600, month: 1650, cats: ['sedan'] },
  { name: 'JAC S3', year: 2024, image: 'jac-s3', kind: 'SUV', seats: 5, day: 140, week: 850, month: 1850, cats: ['suv'] },
  { name: 'Kaiyi X3 Pro', year: 2025, image: 'kaiyi-x3-pro', kind: 'SUV', seats: 5, day: 140, week: 850, month: 2000, cats: ['suv'] },
  { name: 'Toyota Corolla', year: 2024, image: 'toyota-corolla', kind: 'Sedan', seats: 5, day: 150, week: 900, month: 2100, cats: ['sedan'] },
  { name: 'Mazda 6', year: 2025, image: 'mazda-6', kind: 'Sedan', seats: 5, day: 170, week: 1100, month: 3150, cats: ['sedan'] },
  { name: 'Toyota Camry', year: 2024, image: 'toyota-camry', kind: 'Sedan', seats: 5, day: 180, week: 1000, month: 2800, cats: ['sedan'] },
  { name: 'Renault Duster', year: 2026, image: 'renault-duster', kind: 'SUV', seats: 5, day: 150, week: 1000, month: 2500, cats: ['suv'] },
  { name: 'MG ZS', year: 2025, image: 'mg-zs', kind: 'SUV', seats: 5, day: 150, week: 1000, month: 2300, cats: ['suv'] },
  { name: 'Toyota Raize', year: 2026, image: 'toyota-raize', kind: 'SUV', seats: 5, day: 180, week: 1100, month: 2900, cats: ['suv'] },
  { name: 'Kia Seltos', year: 2023, image: 'kia-seltos', kind: 'SUV', seats: 5, day: 170, week: 1200, month: 2800, cats: ['suv'] },
  { name: 'Mitsubishi Xpander', year: 2024, image: 'mitsubishi-xpander', kind: '7-Seater', seats: 7, day: 200, week: 1100, month: 2500, cats: ['7seater'] },
  { name: 'MG RX8', year: 2023, image: 'mg-rx8', kind: '7-Seater SUV', seats: 7, day: 350, week: 2000, month: 3800, cats: ['suv', '7seater'] },
  { name: 'Toyota Fortuner', year: 2026, image: 'toyota-fortuner', kind: '7-Seater SUV', seats: 7, day: 350, week: 2000, month: 4500, cats: ['suv', '7seater'] },
  { name: 'GAC GS8', year: 2024, image: 'gac-gs8', kind: '7-Seater SUV', seats: 7, day: 400, week: 2100, month: 4600, cats: ['suv', '7seater'] },
  { name: 'Audi A3', year: 2024, image: 'audi-a3', kind: 'Luxury Sedan', seats: 5, day: 300, week: 1700, month: 4500, cats: ['sedan', 'luxury'] },
  { name: 'Toyota Land Cruiser', year: 2023, image: 'toyota-land-cruiser', kind: 'Luxury SUV', seats: 7, day: 700, week: 4000, month: 10500, cats: ['suv', '7seater', 'luxury'] },
  { name: 'Nissan Patrol', year: 2026, image: 'nissan-patrol', kind: 'Luxury SUV', seats: 7, day: 700, week: 4500, month: 11900, cats: ['suv', '7seater', 'luxury'] },
  { name: 'BMW X1', year: 2023, image: 'bmw-x1', kind: 'Luxury SUV', seats: 5, day: 300, week: 1750, month: 6500, cats: ['suv', 'luxury'] },
  { name: 'Mercedes-Benz E 200', year: 2023, image: 'mercedes-e200', kind: 'Luxury Sedan', seats: 5, day: 500, week: 3000, month: 8000, cats: ['sedan', 'luxury'] },
  { name: 'Mercedes-Benz S-Class', year: 2026, image: 'mercedes-s-class', kind: 'Luxury Sedan', seats: 5, day: 1800, week: 10500, month: 29000, cats: ['sedan', 'luxury'] },
  { name: 'Range Rover', year: 2025, image: 'range-rover', kind: 'Luxury SUV', seats: 5, day: 1700, week: 10500, month: 29000, cats: ['suv', 'luxury'] }
];

const PLACEHOLDER = 'images/vehicles/placeholder.svg';
const INITIAL_COUNT = 9;
const grid = document.querySelector('#vehicle-grid');
const showMore = document.querySelector('#show-more');
let selectedFilter = 'all';
let expanded = false;

function vehicleCard(v) {
  const label = `${v.name} ${v.year}`;
  const enquiry = 'contact.html?vehicle=' + encodeURIComponent(label);
  const rate = (title, value) => `<div><small>${title}</small><strong>${value.toLocaleString('en-US')}</strong></div>`;
  return `<article class="car-card">
    <div class="car-photo"><img src="images/vehicles/${v.image}.jpg" alt="${label}" loading="lazy"></div>
    <span class="car-category">${v.kind}</span>
    <h3>${v.name}</h3>
    <div class="car-specs"><span>${v.year} model</span><span>♙ ${v.seats} seats</span></div>
    <div class="car-rates">${rate('Day', v.day)}${rate('Week', v.week)}${rate('Month', v.month)}</div>
    <div class="car-price"><span>AED · 5% VAT extra</span><a href="${enquiry}" aria-label="Enquire about the ${label}">↗</a></div>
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
// Mobile navigation + footer year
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
document.querySelector('#year').textContent = new Date().getFullYear();

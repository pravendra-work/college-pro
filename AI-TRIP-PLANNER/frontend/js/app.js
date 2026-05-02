// ── DATA ──
const HOTELS = [
  { id:1, name:"The Grand Celestial", city:"Paris, France", price:320, stars:5, badge:"Luxury", emoji:"🗼" },
  { id:2, name:"Santorini Blue Suites", city:"Santorini, Greece", price:210, stars:4, badge:"Boutique", emoji:"🏛️" },
  { id:3, name:"Maldives Overwater Villa", city:"Maldives", price:550, stars:5, badge:"Resort", emoji:"🌊" },
  { id:4, name:"Tokyo Skyline Hotel", city:"Tokyo, Japan", price:180, stars:4, badge:"City", emoji:"🗾" },
  { id:5, name:"Colosseum View Inn", city:"Rome, Italy", price:145, stars:3, badge:"Budget", emoji:"🏟️" },
  { id:6, name:"Desert Dunes Lodge", city:"Dubai, UAE", price:390, stars:5, badge:"Luxury", emoji:"🏜️" },
];

const PACKAGES = [
  { icon:"🏔️", name:"Himalayan Escape", desc:"8-day trek through Nepal — guided hikes, mountain lodges, cultural tours included.", price:1299, nights:8 },
  { icon:"🏝️", name:"Maldives Bliss", desc:"5 nights overwater villa, all-inclusive dining, sunset dolphin cruise.", price:2499, nights:5 },
  { icon:"🏰", name:"European Classic", desc:"12-day Paris → Rome → Barcelona rail journey with curated hotel stays.", price:1899, nights:12 },
  { icon:"🌸", name:"Japan Cherry Blossom", desc:"10-day Tokyo to Kyoto — tea ceremonies, bullet train, Mt. Fuji sunrise.", price:2199, nights:10 },
  { icon:"🦁", name:"African Safari", desc:"7-day Kenya safari — Big Five game drives, luxury tented camps.", price:3299, nights:7 },
  { icon:"🌮", name:"Mexico Adventure", desc:"6-day Cancún & Tulum — cenotes, Mayan ruins, beachfront resort.", price:999, nights:6 },
];

// ── RENDER HOTELS ──
function renderHotels(data = HOTELS) {
  const grid = document.getElementById('hotelsGrid');
  if (!grid) return;
  grid.innerHTML = data.map(h => `
    <a href="booking.html?hotel=${h.id}" class="hotel-card animate-in">
      <div class="hotel-img">
        <span>${h.emoji}</span>
        <span class="badge">${h.badge}</span>
      </div>
      <div class="hotel-body">
        <h3>${h.name}</h3>
        <p class="hotel-loc">📍 ${h.city}</p>
        <div class="hotel-meta">
          <span class="stars">${'★'.repeat(h.stars)}${'☆'.repeat(5-h.stars)}</span>
          <span class="price">$${h.price}<span>/night</span></span>
        </div>
      </div>
    </a>
  `).join('');
  observeAnimations();
}

// ── RENDER PACKAGES ──
function renderPackages() {
  const grid = document.getElementById('pkgsGrid');
  if (!grid) return;
  grid.innerHTML = PACKAGES.map(p => `
    <div class="pkg-card animate-in">
      <div class="pkg-icon">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="pkg-footer">
        <div class="pkg-price">$${p.price.toLocaleString()} <span>/person</span></div>
        <span class="pkg-duration">🌙 ${p.nights} nights</span>
      </div>
      <a href="booking.html?pkg=${encodeURIComponent(p.name)}" class="btn-gold" style="display:block;text-align:center;margin-top:1rem;">Book Package</a>
    </div>
  `).join('');
  observeAnimations();
}

// ── SEARCH ──
function searchHotels() {
  const dest = document.getElementById('dest')?.value?.trim();
  if (!dest) { showToast('Please enter a destination ✈'); return; }
  window.location.href = `hotels.html?q=${encodeURIComponent(dest)}`;
}

// ── SCROLL ANIMATIONS ──
function observeAnimations() {
  const els = document.querySelectorAll('.animate-in');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderHotels();
  renderPackages();
  observeAnimations();

  // Set default dates
  const today = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today); nextWeek.setDate(today.getDate() + 7);
  const fmt = d => d.toISOString().split('T')[0];
  const ci = document.getElementById('checkin');
  const co = document.getElementById('checkout');
  if (ci) ci.value = fmt(tomorrow);
  if (co) co.value = fmt(nextWeek);

  // Enter key on search
  document.getElementById('dest')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') searchHotels();
  });
});

// Expose globally
window.HOTELS = HOTELS;
window.PACKAGES = PACKAGES;
window.showToast = showToast;
window.observeAnimations = observeAnimations;

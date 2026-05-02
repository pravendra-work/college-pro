document.addEventListener('DOMContentLoaded', () => {
  const params  = new URLSearchParams(location.search);
  const hotelId = parseInt(params.get('hotel')) || 1;
  const hotel   = window.HOTELS.find(h => h.id === hotelId) || window.HOTELS[0];

  // Fill hotel detail
  document.getElementById('hotelEmoji').textContent = hotel.emoji;
  document.getElementById('hotelName').textContent  = hotel.name;
  document.getElementById('hotelCity').textContent  = '📍 ' + hotel.city;
  document.getElementById('hotelBadge').textContent = hotel.badge;
  document.getElementById('hotelStars').textContent = '★'.repeat(hotel.stars) + '☆'.repeat(5 - hotel.stars);
  document.getElementById('priceDisplay').textContent = '$' + hotel.price;
  document.getElementById('starsDisplay').textContent = '★'.repeat(hotel.stars);

  // Set default dates
  const today    = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate()+1);
  const nextWeek = new Date(today); nextWeek.setDate(today.getDate()+7);
  const fmt = d => d.toISOString().split('T')[0];
  document.getElementById('checkin').value  = fmt(tomorrow);
  document.getElementById('checkout').value = fmt(nextWeek);

  updateSummary();

  document.getElementById('checkin').addEventListener('change',  updateSummary);
  document.getElementById('checkout').addEventListener('change', updateSummary);

  function updateSummary() {
    const ci = new Date(document.getElementById('checkin').value);
    const co = new Date(document.getElementById('checkout').value);
    const nights = Math.max(1, Math.round((co - ci) / 86400000));
    const subtotal = hotel.price * nights;
    const taxes    = Math.round(subtotal * 0.12);
    const total    = subtotal + taxes;

    document.getElementById('priceSummary').innerHTML = `
      <div style="display:flex;justify-content:space-between;"><span>$${hotel.price} × ${nights} nights</span><span>$${subtotal}</span></div>
      <div style="display:flex;justify-content:space-between;"><span>Taxes & fees (12%)</span><span>$${taxes}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:1rem;color:var(--text);font-weight:500;border-top:1px solid var(--dark-border);padding-top:0.5rem;margin-top:0.3rem;">
        <span>Total</span><span style="color:var(--gold);">$${total}</span>
      </div>
    `;
  }
});

async function handleBooking() {
  const token = localStorage.getItem('token');
  if (!token) {
    showToast('Please log in to book a hotel.');
    setTimeout(() => window.location.href = 'login.html', 1500);
    return;
  }

  const checkin  = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const guests   = document.getElementById('guests').value;
  const roomType = document.getElementById('roomType').value;
  const errEl    = document.getElementById('error-msg');
  const params   = new URLSearchParams(location.search);
  const hotelId  = params.get('hotel') || 1;

  errEl.style.display = 'none';

  if (!checkin || !checkout || new Date(checkin) >= new Date(checkout)) {
    errEl.textContent = 'Please select valid check-in and check-out dates.';
    errEl.style.display = 'block'; return;
  }

  try {
    const res = await fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ hotelId, checkin, checkout, guests, roomType })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Booking failed');

    showToast('🎉 Booking confirmed! Check your dashboard.');
    setTimeout(() => window.location.href = 'dashboard.html', 1800);
  } catch (err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

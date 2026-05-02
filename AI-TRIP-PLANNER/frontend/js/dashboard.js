function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// Load user info
function loadUser() {
  const raw = localStorage.getItem('user');
  const user = raw ? JSON.parse(raw) : { name: 'Traveller', email: 'demo@voyara.com' };

  const first = user.name?.split(' ')[0] || 'Traveller';
  document.getElementById('firstName').textContent = first;
  document.getElementById('userName').textContent  = user.name || 'Traveller';
  document.getElementById('userEmail').textContent = user.email || '';
  document.getElementById('userAvatar').textContent = first[0].toUpperCase();
  document.getElementById('navGreet').textContent   = 'Hi, ' + first;
  document.getElementById('profileName').value  = user.name || '';
  document.getElementById('profileEmail').value = user.email || '';
}

// Fetch bookings
async function loadBookings() {
  const token = localStorage.getItem('token');
  if (!token) return;
  try {
    const res = await fetch('http://localhost:5000/api/bookings/my', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) return;
    const data = await res.json();
    document.getElementById('statBookings').textContent = data.length;
    const spent = data.reduce((s, b) => s + (b.totalPrice || 0), 0);
    document.getElementById('statSpent').textContent = '$' + spent.toLocaleString();

    if (data.length > 0) {
      document.getElementById('bookingsList').innerHTML = data.map(b => `
        <div style="background:var(--dark-card);border:1px solid var(--dark-border);border-radius:var(--radius);padding:1.2rem;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong>${b.hotelName || 'Hotel'}</strong>
            <div style="font-size:0.85rem;color:var(--text-muted);margin-top:0.3rem;">
              ${b.checkin} → ${b.checkout} · ${b.guests}
            </div>
          </div>
          <div style="text-align:right;">
            <div style="color:var(--gold);font-size:1.1rem;">$${b.totalPrice || 0}</div>
            <div style="font-size:0.75rem;color:var(--success);margin-top:0.2rem;">✓ Confirmed</div>
          </div>
        </div>
      `).join('');
    }
  } catch (e) { /* Silently fail, show empty state */ }
}

function saveProfile() {
  showToast('Profile updated! ✓');
}

// Tab switching
document.querySelectorAll('.dash-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.dash-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    document.querySelectorAll('.dash-tab').forEach(t => t.style.display = 'none');
    document.getElementById('tab-' + link.dataset.tab).style.display = 'block';
  });
});

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadUser();
  loadBookings();
});

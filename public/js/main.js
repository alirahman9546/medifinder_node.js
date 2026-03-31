let allMedicines = [];
let currentCat = 'all';

async function loadMedicines(search = '', category = '') {
  const grid = document.getElementById('medicineGrid');
  if (!grid) return;
  grid.innerHTML = '<div class="loading"><div class="spinner"></div>Loading medicines...</div>';

  let url = '/api/medicines?';
  if (search) url += `search=${encodeURIComponent(search)}&`;
  if (category && category !== 'all') url += `category=${encodeURIComponent(category)}`;

  const res = await fetch(url);
  const meds = await res.json();
  allMedicines = meds;
  renderMedicines(meds);
}

function renderMedicines(meds) {
  const grid = document.getElementById('medicineGrid');
  if (!grid) return;
  if (meds.length === 0) {
    grid.innerHTML = '<div class="empty"><div class="empty-icon">💊</div><p>No medicines found.</p></div>';
    return;
  }
  grid.innerHTML = meds.map(m => `
    <div class="med-card">
      ${m.requiresPrescription ? '<span class="rx-badge">Rx</span>' : ''}
      <div class="med-icon">${m.image || '💊'}</div>
      <h3>${m.name}</h3>
      <span class="cat-tag">${m.category}</span>
      <p>${m.description || ''}</p>
      <div class="med-price">₹${m.price}</div>
      <button class="btn-primary" onclick="addToCart('${m._id}','${m.name}','${m.category}',${m.price},'${m.description || ''}','${m.image || '💊'}')">
        + Add to Cart
      </button>
    </div>
  `).join('');
}

async function loadCategories() {
  const container = document.getElementById('categories');
  if (!container) return;
  const res = await fetch('/api/medicines/categories');
  const cats = await res.json();
  cats.forEach(cat => {
    const pill = document.createElement('div');
    pill.className = 'cat-pill';
    pill.textContent = cat;
    pill.onclick = () => filterCat(cat, pill);
    container.appendChild(pill);
  });
}

function filterCat(cat, el) {
  currentCat = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  loadMedicines('', cat === 'all' ? '' : cat);
}

function heroSearch() {
  const q = document.getElementById('heroSearch').value;
  const type = document.getElementById('heroType').value;
  if (type === 'store') {
    document.getElementById('cityInput') && (document.getElementById('cityInput').value = q);
    showTab('stores', document.querySelectorAll('.tab')[1]);
    searchStores();
  } else {
    showTab('medicines', document.querySelectorAll('.tab')[0]);
    loadMedicines(q, '');
  }
}

function showTab(tab, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('medicinesTab').style.display = tab === 'medicines' ? 'block' : 'none';
  document.getElementById('storesTab').style.display = tab === 'stores' ? 'block' : 'none';
}

async function searchStores() {
  const city = document.getElementById('cityInput')?.value || '';
  const grid = document.getElementById('storeGrid');
  if (!grid) return;
  grid.innerHTML = '<div class="loading"><div class="spinner"></div>Finding stores...</div>';
  const res = await fetch(`/api/stores?city=${encodeURIComponent(city)}`);
  const stores = await res.json();
  if (stores.length === 0) {
    grid.innerHTML = '<div class="empty"><div class="empty-icon">🏪</div><p>No stores found in this city.</p></div>';
    return;
  }
  grid.innerHTML = stores.map(s => `
    <div class="store-card">
      <div class="store-header">
        <div class="store-name">🏥 ${s.name}</div>
        <div class="store-rating">⭐ ${s.rating}</div>
      </div>
      <div class="store-info">📍 ${s.address}, ${s.city}</div>
      <div class="store-info">📞 ${s.phone || 'N/A'}</div>
      <div class="store-info">📦 ${s.medicines?.length || 0} medicines available</div>
      <div class="store-info">📏 ${s.distance || 'Nearby'}</div>
      ${s.isOpen24Hours
        ? '<span class="open-badge">🟢 Open 24 Hours</span>'
        : `<span class="open-badge">🟢 ${s.openTime} – ${s.closeTime}</span>`}
    </div>
  `).join('');
}

function addToCart(id, name, category, price, description, image) {
  const user = localStorage.getItem('mf_token');
  if (!user) {
    showToast('Please login to add items to cart');
    setTimeout(() => window.location.href = '/login', 1500);
    return;
  }
  const cart = JSON.parse(localStorage.getItem('mf_cart') || '[]');
  cart.push({ id, name, category, price, description, image });
  localStorage.setItem('mf_cart', JSON.stringify(cart));
  showToast(`✅ ${name} added to cart!`);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// Init
loadCategories();
loadMedicines();
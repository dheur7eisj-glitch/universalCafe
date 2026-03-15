/**
 * ============================================================
 * Universal Café — Admin Panel (admin.js)
 * Allows owner to update menu.json visually.
 * In production: protect this page with a password/server auth.
 * ============================================================
 */

'use strict';

let adminMenu = null;

async function adminInit() {
  try {
    const res = await fetch('../data/menu.json');
    adminMenu  = await res.json();
    renderAdminMenu();
    populateCategorySelect();
  } catch(e) {
    document.getElementById('admin-menu-editor').innerHTML =
      '<p style="color:red">Could not load menu.json. Ensure file exists.</p>';
  }
}

function populateCategorySelect() {
  const sel = document.getElementById('new-item-cat');
  if (!sel || !adminMenu) return;
  sel.innerHTML = adminMenu.categories.map(c =>
    `<option value="${c.id}">${c.name}</option>`
  ).join('');
}

function renderAdminMenu() {
  const container = document.getElementById('admin-menu-editor');
  if (!container || !adminMenu) return;

  container.innerHTML = adminMenu.categories.map(cat => `
    <section class="admin-cat-section">
      <h3>${cat.icon} ${cat.name}</h3>
      <div class="admin-items-grid">
        ${cat.items.map(item => renderAdminItem(item, cat.id)).join('')}
      </div>
    </section>
  `).join('');
}

function renderAdminItem(item, catId) {
  const priceColor = item.price > 0 ? '#2E7D32' : '#E65100';
  return `
  <div class="admin-item-card" data-id="${item.id}" data-cat="${catId}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.5rem;margin-bottom:.5rem">
      <strong style="font-size:.95rem">${item.name}</strong>
      <span class="${item.veg ? 'veg-badge veg' : 'veg-badge nonveg'}" style="font-size:.7rem">
        ${item.veg ? 'Veg' : 'Non-veg'}
      </span>
    </div>
    <div class="admin-price-row">
      <label style="font-size:.8rem;font-weight:700;color:#555">Price (₹)</label>
      <input type="number" min="0" step="5"
             value="${item.price}"
             data-field="price"
             placeholder="Enter price"
             style="border:2px solid ${priceColor};padding:.35rem .6rem;border-radius:6px;width:110px;font-weight:700;color:${priceColor}"
             onchange="updateItemField('${catId}','${item.id}','price',this.value)">
    </div>
    <div class="admin-price-row" style="margin-top:.4rem">
      <label style="font-size:.8rem;font-weight:700;color:#555">Name</label>
      <input type="text" value="${item.name}" data-field="name"
             style="border:2px solid #e0e0e0;padding:.35rem .6rem;border-radius:6px;flex:1"
             onchange="updateItemField('${catId}','${item.id}','name',this.value)">
    </div>
    <div class="admin-price-row" style="margin-top:.4rem">
      <label style="font-size:.8rem;font-weight:700;color:#555">Description</label>
      <textarea style="border:2px solid #e0e0e0;padding:.35rem .6rem;border-radius:6px;flex:1;min-height:60px;font-size:.82rem"
                onchange="updateItemField('${catId}','${item.id}','desc',this.value)">${item.desc}</textarea>
    </div>
    <div style="margin-top:.5rem;display:flex;gap:.5rem;align-items:center">
      <label style="font-size:.78rem">Available</label>
      <input type="checkbox" ${item.available !== false ? 'checked' : ''}
             onchange="updateItemField('${catId}','${item.id}','available',this.checked)">
      ${item.price === 0 ? '<span style="color:#E65100;font-size:.72rem;font-weight:700">⚠ PRICE NOT SET</span>' : ''}
    </div>
  </div>`;
}

function updateItemField(catId, itemId, field, value) {
  if (!adminMenu) return;
  const cat  = adminMenu.categories.find(c => c.id === catId);
  const item = cat?.items.find(i => i.id === itemId);
  if (!item) return;
  if (field === 'price') item[field] = parseFloat(value) || 0;
  else if (field === 'available') item[field] = value;
  else item[field] = value;
  markUnsaved();
}

function markUnsaved() {
  const btn = document.getElementById('save-btn');
  if (btn) { btn.textContent = '💾 Save Changes (Unsaved)'; btn.style.background = '#E65100'; }
}

function addNewItem() {
  const catId   = document.getElementById('new-item-cat')?.value;
  const name    = document.getElementById('new-item-name')?.value?.trim();
  const price   = parseFloat(document.getElementById('new-item-price')?.value) || 0;
  const veg     = document.getElementById('new-item-veg')?.value === 'true';
  const desc    = document.getElementById('new-item-desc')?.value?.trim() || '';

  if (!catId || !name) { alert('Category and name are required.'); return; }

  const cat = adminMenu.categories.find(c => c.id === catId);
  if (!cat) return;

  const newItem = {
    id:    `${catId}-${Date.now()}`,
    name, price, veg, desc,
    spicy: 1,
    tags:  [],
    available: true
  };
  cat.items.push(newItem);
  renderAdminMenu();
  markUnsaved();

  // Clear form
  ['new-item-name','new-item-price','new-item-desc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  alert(`✓ "${name}" added to ${cat.name}. Click Save to persist.`);
}

function saveMenu() {
  if (!adminMenu) return;
  // In a browser-only setup, we generate a downloadable JSON file
  const json = JSON.stringify(adminMenu, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'menu.json';
  a.click();
  URL.revokeObjectURL(url);

  const btn = document.getElementById('save-btn');
  if (btn) { btn.textContent = '✓ Saved — Replace data/menu.json with download'; btn.style.background = '#2E7D32'; }

  alert(
    '✓ menu.json downloaded!\n\n' +
    'Instructions:\n' +
    '1. Find the downloaded file in your Downloads folder\n' +
    '2. Copy it to the /data/ folder of your website, replacing the old menu.json\n' +
    '3. Upload to GitHub Pages to publish changes'
  );
}

function exportMenuPDF() {
  alert('For PDF generation, integrate jsPDF (see README). Using print for now.');
  window.print();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', adminInit);
} else {
  adminInit();
}

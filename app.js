// ===================================================================
// STATE
// ===================================================================
let currentPage = 'beranda';
let prevPage = 'beranda';
const mainNavPages = ['beranda', 'gudang', 'pemasok', 'menu'];
let notifUnread = true;

// ===================================================================
// DATA
// ===================================================================
const DEFAULT_INVENTORY_DATA = [
  { id: 1, nama: 'Susu Segar', kategori: 'Dairy & Produk Susu', jumlah: 42, satuan: 'Liter', status: 'Tersedia',
    img: './assets/susu-segar.jpg' },
  { id: 2, nama: 'Daging Sapi', kategori: 'Protein Hewani', jumlah: 8.5, satuan: 'Kg', status: 'Hampir Habis',
    img: './assets/daging-sapi.jpg' },
  { id: 3, nama: 'Alpukat', kategori: 'Sayur & Buah', jumlah: 15, satuan: 'Kg', status: 'Tersedia',
    img: './assets/alpukat.jpg' },
  { id: 4, nama: 'Biji Kopi Arabika', kategori: 'Minuman & Bar', jumlah: 2.1, satuan: 'Kg', status: 'Stok Kritis',
    img: './assets/biji-kopi-arabika.jpg' },
];

const DEFAULT_SUPPLIERS_DATA = [
  {
    id: 1, nama: 'PT. Segar Alam', deskripsi: 'Pemasok Sayuran & Produk Organik',
    kategori: 'Bahan Basah', rating: 4.9, status: 'Tiba Tepat Waktu', statusColor: 'text-secondary',
    dotColor: 'bg-secondary', barWidth: '98%', barColor: 'bg-secondary',
    leadTime: '12 Jam', icon: 'eco', iconBg: 'bg-primary/5',
    ratingColor: 'text-secondary', ratingBg: 'bg-secondary/10',
    kontak: '+62 812-3456-7890', email: 'order@segaralam.co.id',
    alamat: 'Jl. Raya Kebun No. 12, Malang, Jawa Timur',
    transaksi: [
      { tgl: '20 Apr 2026', item: 'Bayam Organik 10 kg', total: 'Rp 180.000' },
      { tgl: '17 Apr 2026', item: 'Tomat Merah 15 kg', total: 'Rp 210.000' },
      { tgl: '14 Apr 2026', item: 'Wortel 20 kg', total: 'Rp 160.000' },
    ]
  },
  {
    id: 2, nama: 'Sumber Daging', deskripsi: 'Pusat Protein Hewani & Frozen Food',
    kategori: 'Protein Hewani', rating: 4.7, status: 'Dalam Pengiriman', statusColor: 'text-primary-container',
    dotColor: 'bg-primary-container', barWidth: '65%', barColor: 'bg-primary-container',
    leadTime: '24 Jam', icon: 'restaurant', iconBg: 'bg-primary/5',
    ratingColor: 'text-secondary', ratingBg: 'bg-secondary/10',
    kontak: '+62 811-5678-9012', email: 'supply@sumberdaging.com',
    alamat: 'Jl. Pasar Daging No. 8, Surabaya, Jawa Timur',
    transaksi: [
      { tgl: '21 Apr 2026', item: 'Daging Sapi 25 kg', total: 'Rp 3.750.000' },
      { tgl: '18 Apr 2026', item: 'Ayam Potong 30 kg', total: 'Rp 1.200.000' },
      { tgl: '15 Apr 2026', item: 'Ikan Salmon 10 kg', total: 'Rp 2.200.000' },
    ]
  },
  {
    id: 3, nama: 'Kopi Nusantara', deskripsi: 'Biji Kopi Sangrai & Perlengkapan Bar',
    kategori: 'Dry Goods', rating: 4.2, status: 'Penundaan (2 Jam)', statusColor: 'text-tertiary',
    dotColor: 'bg-tertiary', barWidth: '85%', barColor: 'bg-tertiary',
    leadTime: '3 Hari', icon: 'local_cafe', iconBg: 'bg-primary/5',
    ratingColor: 'text-tertiary', ratingBg: 'bg-tertiary/10',
    kontak: '+62 822-9876-5432', email: 'info@kopinusantara.id',
    alamat: 'Jl. Kopi No. 22, Bandung, Jawa Barat',
    transaksi: [
      { tgl: '19 Apr 2026', item: 'Arabika Gayo 5 kg', total: 'Rp 750.000' },
      { tgl: '16 Apr 2026', item: 'Robusta Toraja 3 kg', total: 'Rp 360.000' },
      { tgl: '12 Apr 2026', item: 'Filter Paper 200 pcs', total: 'Rp 85.000' },
    ]
  },
];

const INGREDIENTS = [
  { id: 'daging', name: 'Daging Sapi', icon: 'restaurant', stock: 12.5, unit: 'kg' },
  { id: 'beras', name: 'Beras Putih', icon: 'grain', stock: 45.0, unit: 'kg' },
  { id: 'telur', name: 'Telur Ayam', icon: 'egg', stock: 120, unit: 'butir' },
  { id: 'minyak', name: 'Minyak Goreng', icon: 'oil_barrel', stock: 18.0, unit: 'L' },
  { id: 'cabai', name: 'Cabai Rawit', icon: 'nutrition', stock: 3.2, unit: 'kg' },
  { id: 'bawang', name: 'Bawang Merah', icon: 'eco', stock: 5.5, unit: 'kg' },
];

const DEFAULT_NOTIFICATIONS = [
  { id: 1, icon: 'event_busy', iconColor: 'text-error', iconBg: 'bg-error-container/40', title: 'Daging Wagyu A5 Hampir Kadaluarsa', desc: 'Stok 3.5 kg akan kadaluarsa dalam 2 hari', time: '30 menit lalu', read: false },
  { id: 2, icon: 'warning', iconColor: 'text-tertiary', iconBg: 'bg-tertiary-fixed/40', title: 'Stok Biji Kopi Arabika Kritis', desc: 'Sisa stok hanya 2.1 kg, segera restock', time: '1 jam lalu', read: false },
  { id: 3, icon: 'local_shipping', iconColor: 'text-secondary', iconBg: 'bg-secondary-container/40', title: 'Pengiriman Sumber Daging Tiba', desc: 'Pesanan 25 kg daging sapi dijadwalkan jam 14:00', time: '2 jam lalu', read: false },
  { id: 4, icon: 'inventory_2', iconColor: 'text-primary', iconBg: 'bg-primary-fixed/60', title: 'Stok Minyak Goreng Menipis', desc: 'Sisa 2 jerigen, di bawah batas minimum', time: '4 jam lalu', read: true },
  { id: 5, icon: 'task_alt', iconColor: 'text-secondary', iconBg: 'bg-secondary-container/40', title: 'Input Stok Telur Ayam Berhasil', desc: '50 tray berhasil ditambahkan ke gudang', time: '5 jam lalu', read: true },
];

const DEFAULT_RECENT_STOCK_INPUTS = [
  { nama: 'Telur Ayam', jumlah: 50, satuan: 'Tray', waktu: '10 Menit Lalu', muted: false },
  { nama: 'Gula Pasir', jumlah: 100, satuan: 'KG', waktu: '2 Jam Lalu', muted: true },
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

let INVENTORY_DATA = clone(DEFAULT_INVENTORY_DATA);
let SUPPLIERS_DATA = clone(DEFAULT_SUPPLIERS_DATA);
let NOTIFICATIONS = clone(DEFAULT_NOTIFICATIONS);
let recentStockInputs = clone(DEFAULT_RECENT_STOCK_INPUTS);
let STOCK_HISTORY = [];

// ===================================================================
// PERSISTENCE (localStorage)
// ===================================================================
const STORAGE_KEY = 'pulse-manager:v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return;
    if (Array.isArray(data.INVENTORY_DATA) && data.INVENTORY_DATA.length) {
      INVENTORY_DATA = data.INVENTORY_DATA;
    }
    if (Array.isArray(data.SUPPLIERS_DATA) && data.SUPPLIERS_DATA.length) {
      SUPPLIERS_DATA = data.SUPPLIERS_DATA;
    }
    if (Array.isArray(data.recentStockInputs)) {
      recentStockInputs = data.recentStockInputs.slice(0, 5);
    }
    if (Array.isArray(data.NOTIFICATIONS) && data.NOTIFICATIONS.length) {
      NOTIFICATIONS.length = 0;
      data.NOTIFICATIONS.forEach(n => NOTIFICATIONS.push(n));
    }
    if (Array.isArray(data.STOCK_HISTORY)) {
      STOCK_HISTORY = data.STOCK_HISTORY.slice(0, 100);
    }
  } catch (err) {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }
}

let _saveStateScheduled = false;
function saveState() {
  if (_saveStateScheduled) return;
  _saveStateScheduled = true;
  setTimeout(() => {
    _saveStateScheduled = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        INVENTORY_DATA,
        SUPPLIERS_DATA,
        recentStockInputs,
        NOTIFICATIONS,
        STOCK_HISTORY,
      }));
    } catch (_) { /* storage full / unavailable */ }
  }, 50);
}

// Hydrate from storage before any rendering happens
loadState();

function sanitizeText(value) {
  return String(value ?? '').replace(/[&<>"']/g, function(char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
  });
}

function normalizeInventoryName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferInventoryMeta(label) {
  const normalized = normalizeInventoryName(label);
  const exact = INVENTORY_DATA.find(item => normalizeInventoryName(item.nama) === normalized);
  if (exact) return exact;

  const aliases = [
    { key: 'wagyu', target: 'Daging Sapi', kategori: 'Protein Hewani', satuan: 'Kg', status: 'Tersedia', img: './assets/daging-sapi.jpg' },
    { key: 'daging sapi', target: 'Daging Sapi', kategori: 'Protein Hewani', satuan: 'Kg', status: 'Tersedia', img: './assets/daging-sapi.jpg' },
    { key: 'minyak goreng', target: 'Minyak Goreng Sawit 2L', kategori: 'Minuman & Bar', satuan: 'KG', status: 'Tersedia', img: './assets/minyak-goreng.jpg' },
    { key: 'beras', target: 'Beras Premium Cianjur', kategori: 'Dry Goods', satuan: 'KG', status: 'Tersedia', img: './assets/beras-premium.jpg' },
    { key: 'telur', target: 'Telur Ayam Negeri', kategori: 'Protein Hewani', satuan: 'Tray', status: 'Tersedia', img: './assets/telur-ayam.jpg' },
    { key: 'susu', target: 'Susu Segar', kategori: 'Dairy & Produk Susu', satuan: 'Liter', status: 'Tersedia', img: './assets/susu-segar.jpg' },
    { key: 'alpukat', target: 'Alpukat', kategori: 'Sayur & Buah', satuan: 'Kg', status: 'Tersedia', img: './assets/alpukat.jpg' },
    { key: 'kopi', target: 'Biji Kopi Arabika', kategori: 'Minuman & Bar', satuan: 'Kg', status: 'Stok Kritis', img: './assets/biji-kopi-arabika.jpg' },
  ];

  const alias = aliases.find(entry => normalized.includes(entry.key));
  if (!alias) {
    return { nama: label, kategori: 'Lainnya', satuan: 'KG', status: 'Tersedia', jumlah: 0 };
  }

  return INVENTORY_DATA.find(item => normalizeInventoryName(item.nama) === normalizeInventoryName(alias.target)) || {
    nama: alias.target,
    kategori: alias.kategori,
    satuan: alias.satuan,
    status: alias.status,
    img: alias.img || '',
    jumlah: 0,
  };
}

// ===================================================================
// STOCK MOVEMENT HISTORY
// ===================================================================
function logMovement(type, product, qty, unit, resultingStock) {
  STOCK_HISTORY.unshift({
    id: Date.now() + Math.random(),
    type, // 'Ditambahkan' | 'Digunakan' | 'Waste'
    product,
    qty,
    unit,
    resultingStock,
    time: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
  });
  if (STOCK_HISTORY.length > 100) STOCK_HISTORY.length = 100;
  renderStockHistory();
}

function renderStockHistory() {
  const list = document.getElementById('history-list');
  if (!list) return;
  const empty = document.getElementById('history-empty');
  if (!STOCK_HISTORY.length) {
    list.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');
  const typeStyle = {
    'Ditambahkan': { icon: 'add_circle', color: 'text-secondary', bg: 'bg-secondary-container/40', sign: '+' },
    'Digunakan': { icon: 'remove_circle', color: 'text-primary', bg: 'bg-primary-fixed/40', sign: '-' },
    'Waste': { icon: 'delete_sweep', color: 'text-error', bg: 'bg-error-container/40', sign: '-' },
  };
  list.innerHTML = STOCK_HISTORY.slice(0, 20).map(h => {
    const s = typeStyle[h.type] || typeStyle['Ditambahkan'];
    return `
    <div class="flex items-center gap-4 p-4 bg-surface-container-lowest border border-outline-variant/10">
      <div class="w-10 h-10 ${s.bg} flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined ${s.color} text-lg">${s.icon}</span>
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-headline font-bold text-sm text-on-surface truncate">${sanitizeText(h.product)}</p>
        <p class="font-label text-xs text-on-surface-variant">${sanitizeText(h.type)} • ${sanitizeText(h.time)}</p>
      </div>
      <div class="text-right shrink-0">
        <p class="font-headline font-bold text-sm ${s.color}">${s.sign}${sanitizeText(h.qty)} ${sanitizeText(h.unit)}</p>
        <p class="font-label text-[10px] text-on-surface-variant">Sisa: ${sanitizeText(h.resultingStock)} ${sanitizeText(h.unit)}</p>
      </div>
    </div>`;
  }).join('');
}

// ===================================================================
// GENERIC CONFIRMATION MODAL
// ===================================================================
let _pendingConfirmAction = null;
function confirmAction(title, message, onConfirm) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  _pendingConfirmAction = onConfirm;
  document.getElementById('modal-confirm').classList.add('active');
}
function closeConfirmModal(e) {
  if (!e || e.target === document.getElementById('modal-confirm') || !e.target) {
    document.getElementById('modal-confirm').classList.remove('active');
    _pendingConfirmAction = null;
  }
}
function runConfirmedAction() {
  const action = _pendingConfirmAction;
  document.getElementById('modal-confirm').classList.remove('active');
  _pendingConfirmAction = null;
  if (typeof action === 'function') action();
}

function resolveStatusByQty(qty) {
  if (qty <= 3) return 'Stok Kritis';
  if (qty <= 10) return 'Hampir Habis';
  return 'Tersedia';
}

function formatCurrencyInput(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits ? parseInt(digits, 10).toLocaleString('id-ID') : '';
}

function renderRecentInputs() {
  const list = document.getElementById('input-terakhir-list');
  if (!list) return;
  list.innerHTML = recentStockInputs.map(entry => `
    <div class="flex items-center justify-between p-3 bg-surface-container-lowest rounded-DEFAULT ${entry.muted ? 'opacity-60' : ''}">
      <div class="flex items-center gap-3">
        <div class="w-2 h-2 rounded-full bg-secondary shrink-0"></div>
        <div>
          <p class="text-sm font-bold">${sanitizeText(entry.nama)}</p>
          <p class="text-[10px] text-on-surface-variant uppercase font-label">${sanitizeText(entry.waktu)}</p>
        </div>
      </div>
      <p class="font-headline font-bold text-primary">${sanitizeText(entry.jumlah)} ${sanitizeText(entry.satuan)}</p>
    </div>
  `).join('');
}

function prependRecentInput(entry) {
  recentStockInputs.unshift(entry);
  recentStockInputs = recentStockInputs.slice(0, 5);
  renderRecentInputs();
  saveState();
}

function syncNotifBadge() {
  const unreadExists = NOTIFICATIONS.some(item => !item.read);
  const badge = document.getElementById('notif-badge');
  if (!badge) return;
  badge.classList.toggle('hidden-badge', !unreadExists);
  notifUnread = unreadExists;
}


// ===================================================================
// NAVIGATION
// ===================================================================
function navigateTo(page) {
  const prev = document.getElementById('page-' + currentPage);
  const next = document.getElementById('page-' + page);
  if (!next) return;
  if (currentPage !== page) prevPage = currentPage;
  prev.classList.remove('active');
  next.classList.add('active');
  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateNav();
  // Page-specific init
  if (page === 'gudang') renderGudang();
  if (page === 'pemasok') renderPemasok();
  if (page === 'catat-penggunaan') renderIngredients();
  if (page === 'catat-waste') renderWasteIngredients();
  if (page === 'notifikasi') { renderNotifikasi(); markNotifVisited(); }
}

function goBack() {
  const back = mainNavPages.includes(prevPage) ? prevPage : 'beranda';
  navigateTo(back);
}

function updateNav() {
  const navItems = ['beranda', 'gudang', 'pemasok', 'menu'];
  navItems.forEach(item => {
    const el = document.getElementById('nav-' + item);
    const icon = document.getElementById('nav-icon-' + item);
    if (currentPage === item) {
      el.className = 'flex flex-col items-center justify-center nav-active transition-all duration-200';
      icon.style.fontVariationSettings = "'FILL' 1";
    } else {
      el.className = 'flex flex-col items-center justify-center nav-inactive transition-all duration-200';
      icon.style.fontVariationSettings = "'FILL' 0";
    }
  });
  const fab = document.getElementById('fab-btn');
  fab.style.display = ['beranda', 'gudang'].includes(currentPage) ? 'flex' : 'none';
}

// ===================================================================
// TOAST
// ===================================================================
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===================================================================
// FITUR 8: QR SCANNER MODAL
// ===================================================================
function openQRScanner() {
  document.getElementById('modal-qr').classList.add('active');
}
function closeQRScanner(e) {
  if (!e || e.target === document.getElementById('modal-qr') || !e.target) {
    document.getElementById('modal-qr').classList.remove('active');
  }
}

// ===================================================================
// FITUR 4: GUDANG - SEARCH & FILTER
// ===================================================================
let currentFilter = 'Semua';
let filterDropdownOpen = false;

let gudangSort = { field: 'nama', dir: 'asc' };

function sortGudang(field) {
  if (gudangSort.field === field) {
    gudangSort.dir = gudangSort.dir === 'asc' ? 'desc' : 'asc';
  } else {
    gudangSort = { field, dir: 'asc' };
  }
  renderGudang(document.getElementById('gudang-search')?.value || '', currentFilter);
}

function applyGudangSort(list) {
  const { field, dir } = gudangSort;
  const mult = dir === 'asc' ? 1 : -1;
  const statusRank = { 'Stok Kritis': 0, 'Hampir Habis': 1, 'Tersedia': 2 };
  return list.slice().sort((a, b) => {
    if (field === 'nama') return mult * a.nama.localeCompare(b.nama, 'id-ID');
    if (field === 'jumlah') return mult * (a.jumlah - b.jumlah);
    if (field === 'status') return mult * ((statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9));
    return 0;
  });
}

function renderGudang(searchTerm = '', filter = currentFilter) {
  const tbody = document.getElementById('gudang-tbody');
  const empty = document.getElementById('gudang-empty');
  const statusMap = {
    'Tersedia': 'bg-secondary-container text-on-secondary-container',
    'Hampir Habis': 'bg-tertiary-container text-on-tertiary-container',
    'Stok Kritis': 'bg-error-container text-on-error-container'
  };
  const keyword = searchTerm.trim().toLowerCase();
  let filtered = INVENTORY_DATA.filter(item => {
    const matchSearch = !keyword || item.nama.toLowerCase().includes(keyword) ||
                        item.kategori.toLowerCase().includes(keyword);
    const matchFilter = filter === 'Semua' || item.kategori === filter;
    return matchSearch && matchFilter;
  });

  filtered = applyGudangSort(filtered);
  ['nama', 'jumlah', 'status'].forEach(f => {
    const icon = document.getElementById('sort-icon-' + f);
    if (!icon) return;
    icon.textContent = gudangSort.field === f ? (gudangSort.dir === 'asc' ? 'arrow_upward' : 'arrow_downward') : 'unfold_more';
    icon.classList.toggle('text-primary', gudangSort.field === f);
  });
  if (filtered.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    empty.style.display = 'flex';
    return;
  }
  empty.classList.add('hidden');
  empty.style.display = 'none';
  tbody.innerHTML = filtered.map((item, i) => `
    <tr class="group hover:bg-surface-container-low/40 transition-colors">
      <td class="px-6 py-5">
        <div class="flex items-center gap-4">
          <div class="w-11 h-11 rounded-2xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest shrink-0">
            ${item.img ? `<img alt="${item.nama}" class="w-full h-full object-cover" src="${item.img}"/>` : ''}
          </div>
          <span class="font-headline font-bold text-on-surface">${item.nama}</span>
        </div>
      </td>
      <td class="px-6 py-5 font-label text-on-surface-variant text-sm">${item.kategori}</td>
      <td class="px-6 py-5 text-center">
        <span class="font-headline font-bold text-lg ${item.status === 'Stok Kritis' ? 'text-error' : item.status === 'Hampir Habis' ? 'text-primary' : 'text-on-surface'}">${item.jumlah} <span class="text-xs font-label text-on-surface-variant">${item.satuan}</span></span>
      </td>
      <td class="px-6 py-5">
        <div class="flex items-center gap-2">
          <span class="${statusMap[item.status] || 'bg-surface-container text-on-surface'} px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">${item.status}</span>
          ${item.status === 'Stok Kritis' ? '<div class="w-2 h-2 rounded-full bg-error animate-pulse"></div>' : ''}
        </div>
      </td>
      <td class="px-6 py-5 text-right">
        <div class="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onclick="openEditGudang(${item.id})" class="p-2 hover:bg-surface-container-low" aria-label="Edit ${item.nama}">
            <span class="material-symbols-outlined text-primary text-lg">edit</span>
          </button>
          <button onclick="hapusGudang(${item.id})" class="p-2 hover:bg-error-container/40" aria-label="Hapus ${item.nama}">
            <span class="material-symbols-outlined text-error text-lg">delete</span>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function hapusGudang(id) {
  const item = INVENTORY_DATA.find(i => i.id === id);
  if (!item) return;
  confirmAction(
    'Hapus Barang?',
    `"${item.nama}" akan dihapus permanen dari inventaris. Tindakan ini tidak dapat dibatalkan.`,
    () => {
      INVENTORY_DATA = INVENTORY_DATA.filter(i => i.id !== id);
      renderGudang(document.getElementById('gudang-search')?.value || '', currentFilter);
      saveState();
      showToast('🗑️ ' + item.nama + ' telah dihapus');
    }
  );
}

function filterGudang() {
  const search = document.getElementById('gudang-search').value;
  renderGudang(search, currentFilter);
}

function toggleFilterDropdown() {
  const dd = document.getElementById('filter-dropdown');
  filterDropdownOpen = !filterDropdownOpen;
  dd.classList.toggle('hidden', !filterDropdownOpen);
}

function setFilter(val) {
  currentFilter = val;
  document.getElementById('filter-label').textContent = val;
  document.getElementById('filter-dropdown').classList.add('hidden');
  filterDropdownOpen = false;
  filterGudang();
  showToast('Filter: ' + val);
}

// Close filter dropdown on outside click
document.addEventListener('click', function(e) {
  const dd = document.getElementById('filter-dropdown');
  if (dd && !dd.classList.contains('hidden') && !dd.contains(e.target) && !e.target.closest('button[onclick="toggleFilterDropdown()"]')) {
    dd.classList.add('hidden');
    filterDropdownOpen = false;
  }
});

// ===================================================================
// FITUR 6: EDIT ITEM GUDANG
// ===================================================================
function openEditGudang(id) {
  const item = INVENTORY_DATA.find(i => i.id === id);
  if (!item) return;
  document.getElementById('edit-nama').value = item.nama;
  document.getElementById('edit-jumlah').value = item.jumlah;
  document.getElementById('edit-satuan').value = item.satuan;
  document.getElementById('edit-status').value = item.status;
  document.getElementById('edit-idx').value = id;
  document.getElementById('modal-edit-gudang').classList.add('active');
}
function closeEditGudang(e) {
  if (!e || e.target === document.getElementById('modal-edit-gudang') || !e.target) {
    document.getElementById('modal-edit-gudang').classList.remove('active');
  }
}
function simpanEditGudang() {
  const id = parseInt(document.getElementById('edit-idx').value);
  const item = INVENTORY_DATA.find(i => i.id === id);
  if (!item) return;

  const nama = document.getElementById('edit-nama').value.trim();
  const jumlah = parseFloat(document.getElementById('edit-jumlah').value);
  const satuan = document.getElementById('edit-satuan').value;
  const status = document.getElementById('edit-status').value;

  if (!nama) { showToast('⚠️ Nama barang wajib diisi'); return; }
  if (!Number.isFinite(jumlah) || jumlah < 0) { showToast('⚠️ Jumlah stok tidak valid'); return; }

  item.nama = nama;
  item.jumlah = parseFloat(jumlah.toFixed(1));
  item.satuan = satuan;
  item.status = status;
  document.getElementById('modal-edit-gudang').classList.remove('active');
  renderGudang(document.getElementById('gudang-search').value, currentFilter);
  saveState();
  showToast('✅ ' + item.nama + ' berhasil diperbarui');
}

// ===================================================================
// FITUR 5: FILTER PEMASOK
// ===================================================================
let currentPemasokFilter = 'Semua';

function renderPemasok(filter = currentPemasokFilter) {
  const grid = document.getElementById('pemasok-grid');
  const filtered = filter === 'Semua' ? SUPPLIERS_DATA : SUPPLIERS_DATA.filter(s => s.kategori === filter);

  // Update tab active state
  ['semua', 'basah', 'dry'].forEach(t => {
    const el = document.getElementById('tab-' + t);
    el.className = 'px-5 py-2 text-on-surface-variant font-semibold text-sm hover:bg-surface-container rounded-full transition-colors';
  });
  if (filter === 'Semua') document.getElementById('tab-semua').className = 'px-5 py-2 bg-surface-container-lowest rounded-full font-bold text-sm shadow-sm text-on-surface';
  if (filter === 'Bahan Basah') document.getElementById('tab-basah').className = 'px-5 py-2 bg-surface-container-lowest rounded-full font-bold text-sm shadow-sm text-on-surface';
  if (filter === 'Dry Goods') document.getElementById('tab-dry').className = 'px-5 py-2 bg-surface-container-lowest rounded-full font-bold text-sm shadow-sm text-on-surface';

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-3 py-16 flex flex-col items-center text-center"><span class="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-3">business_center</span><p class="font-headline font-bold text-on-surface-variant">Tidak ada pemasok</p><p class="font-label text-sm text-on-surface-variant/60">untuk kategori ini</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(s => `
    <div class="bg-surface-container-lowest p-6 rounded-lg hover:bg-surface-container-low transition-all duration-300 shadow-sm">
      <div class="flex justify-between items-start mb-5">
        <div class="w-14 h-14 rounded-2xl ${s.iconBg} flex items-center justify-center text-primary">
          <span class="material-symbols-outlined text-2xl">${s.icon}</span>
        </div>
        <div class="flex items-center gap-1 ${s.ratingBg} ${s.ratingColor} px-3 py-1 rounded-full text-xs font-bold">
          <span class="material-symbols-outlined text-xs" style="font-variation-settings:'FILL' 1">star</span> ${s.rating}
        </div>
      </div>
      <h4 class="font-headline font-bold text-xl mb-1">${s.nama}</h4>
      <p class="font-label text-sm text-on-surface-variant mb-5">${s.deskripsi}</p>
      <div class="space-y-3">
        <div class="flex justify-between items-center text-sm">
          <span class="text-on-surface-variant font-label">Status Terkini</span>
          <span class="${s.statusColor} font-bold flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full ${s.dotColor}"></span> ${s.status}
          </span>
        </div>
        <div class="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
          <div class="${s.barColor} h-full rounded-full" style="width:${s.barWidth}"></div>
        </div>
      </div>
      <div class="mt-6 pt-5 border-t border-outline-variant/10 flex justify-between items-center">
        <span class="text-xs font-bold text-on-surface-variant uppercase font-label">Lead Time: ${s.leadTime}</span>
        <button onclick="openDetailPemasok(${s.id})" class="text-primary font-bold text-sm flex items-center gap-0.5 hover:gap-2 transition-all">
          Detail <span class="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </div>
    </div>
  `).join('');
}

function filterPemasok(filter) {
  currentPemasokFilter = filter;
  renderPemasok(filter);
}

// ===================================================================
// FITUR 2: DETAIL PEMASOK
// ===================================================================
function openDetailPemasok(id) {
  const s = SUPPLIERS_DATA.find(x => x.id === id);
  if (!s) return;
  const content = document.getElementById('detail-pemasok-content');
  content.innerHTML = `
    <div class="space-y-6">
      <!-- Header -->
      <div class="bg-surface-container-lowest rounded-lg p-8 shadow-sm flex flex-col md:flex-row items-start gap-6">
        <div class="w-20 h-20 rounded-2xl ${s.iconBg} flex items-center justify-center text-primary shrink-0">
          <span class="material-symbols-outlined text-4xl">${s.icon}</span>
        </div>
        <div class="flex-1">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="font-headline font-extrabold text-3xl text-on-surface">${s.nama}</h3>
              <p class="font-label text-on-surface-variant">${s.deskripsi}</p>
              <span class="inline-block mt-2 bg-surface-container px-3 py-1 rounded-full text-xs font-label font-bold text-on-surface-variant uppercase">${s.kategori}</span>
            </div>
            <div class="flex items-center gap-1 ${s.ratingBg} ${s.ratingColor} px-4 py-2 rounded-full text-sm font-bold shrink-0">
              <span class="material-symbols-outlined text-sm" style="font-variation-settings:'FILL' 1">star</span> ${s.rating}
            </div>
          </div>
          <div class="mt-4 flex flex-wrap gap-4">
            <div class="flex items-center gap-2 text-sm">
              <span class="w-2.5 h-2.5 rounded-full ${s.dotColor}"></span>
              <span class="${s.statusColor} font-bold">${s.status}</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-on-surface-variant">
              <span class="material-symbols-outlined text-sm">schedule</span>
              <span class="font-label">Lead Time: <strong>${s.leadTime}</strong></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Kontak -->
      <div class="bg-surface-container-lowest rounded-lg p-6 shadow-sm">
        <h4 class="font-headline font-bold text-lg mb-4">Informasi Kontak</h4>
        <div class="space-y-3">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-primary text-lg">phone</span>
            </div>
            <div>
              <p class="font-label text-xs text-on-surface-variant">Telepon</p>
              <p class="font-headline font-bold">${s.kontak}</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-primary text-lg">mail</span>
            </div>
            <div>
              <p class="font-label text-xs text-on-surface-variant">Email</p>
              <p class="font-headline font-bold">${s.email}</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-primary text-lg">location_on</span>
            </div>
            <div>
              <p class="font-label text-xs text-on-surface-variant">Alamat</p>
              <p class="font-headline font-bold">${s.alamat}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Riwayat Transaksi -->
      <div class="bg-surface-container-lowest rounded-lg p-6 shadow-sm">
        <h4 class="font-headline font-bold text-lg mb-4">Riwayat Transaksi Terakhir</h4>
        <div class="space-y-3">
          ${s.transaksi.map((t, i) => `
            <div class="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs font-label">${i+1}</div>
                <div>
                  <p class="font-headline font-bold text-sm">${t.item}</p>
                  <p class="font-label text-xs text-on-surface-variant">${t.tgl}</p>
                </div>
              </div>
              <span class="font-headline font-bold text-primary text-sm">${t.total}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-3 pb-4">
        <button onclick="showToast('📞 Menghubungi ${s.nama}...')" class="flex-1 py-4 rounded-xl bg-surface-container-high font-headline font-bold text-on-surface hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2">
          <span class="material-symbols-outlined">phone</span> Hubungi
        </button>
        <button onclick="navigateTo('input-stok')" class="flex-1 py-4 rounded-xl bg-primary text-white font-headline font-bold shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
          <span class="material-symbols-outlined">add_shopping_cart</span> Buat PO Baru
        </button>
        <button onclick="hapusPemasok(${s.id})" class="py-4 px-5 bg-error-container text-on-error-container font-headline font-bold hover:opacity-90 active:scale-95 transition-all flex items-center justify-center" aria-label="Hapus pemasok">
          <span class="material-symbols-outlined">delete</span>
        </button>
      </div>
    </div>
  `;
  navigateTo('detail-pemasok');
}

function hapusPemasok(id) {
  const s = SUPPLIERS_DATA.find(x => x.id === id);
  if (!s) return;
  confirmAction(
    'Hapus Pemasok?',
    `"${s.nama}" akan dihapus permanen dari daftar pemasok. Tindakan ini tidak dapat dibatalkan.`,
    () => {
      SUPPLIERS_DATA = SUPPLIERS_DATA.filter(x => x.id !== id);
      renderPemasok(currentPemasokFilter);
      saveState();
      showToast('🗑️ ' + s.nama + ' telah dihapus');
      navigateTo('pemasok');
    }
  );
}

// ===================================================================
// FITUR 7: EKSPOR DATA PEMASOK
// ===================================================================
function eksporPemasok() {
  const headers = ['Nama', 'Deskripsi', 'Kategori', 'Rating', 'Status', 'Lead Time', 'Kontak', 'Email', 'Alamat'];
  const rows = SUPPLIERS_DATA.map(s => [
    `"${s.nama}"`, `"${s.deskripsi}"`, `"${s.kategori}"`, s.rating, `"${s.status}"`,
    `"${s.leadTime}"`, `"${s.kontak}"`, `"${s.email}"`, `"${s.alamat}"`
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pemasok-pulse-manager.csv';
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('✅ Data pemasok berhasil diekspor!');
}

// ===================================================================
// FITUR 10: TAMBAH PEMASOK
// ===================================================================
function openTambahPemasok() {
  ['tp-nama','tp-kontak','tp-email','tp-alamat','tp-leadtime'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('tp-kategori').value = '';
  document.getElementById('tp-error').classList.add('hidden');
  document.getElementById('modal-tambah-pemasok').classList.add('active');
}
function closeTambahPemasok(e) {
  if (!e || e.target === document.getElementById('modal-tambah-pemasok') || !e.target) {
    document.getElementById('modal-tambah-pemasok').classList.remove('active');
  }
}
function simpanPemasokBaru() {
  const nama = document.getElementById('tp-nama').value.trim();
  const kategori = document.getElementById('tp-kategori').value;
  const kontak = document.getElementById('tp-kontak').value.trim();
  const email = document.getElementById('tp-email').value.trim();
  const alamat = document.getElementById('tp-alamat').value.trim();
  const leadtime = document.getElementById('tp-leadtime').value.trim();
  const errorEl = document.getElementById('tp-error');
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const duplicate = SUPPLIERS_DATA.some(item => item.nama.toLowerCase() === nama.toLowerCase());

  if (!nama || !kategori || !kontak || !email || !alamat || !leadtime) {
    errorEl.querySelector('span:last-child').textContent = 'Semua field wajib diisi!';
    errorEl.classList.remove('hidden');
    return;
  }
  if (!emailValid) {
    errorEl.querySelector('span:last-child').textContent = 'Format email belum valid.';
    errorEl.classList.remove('hidden');
    return;
  }
  if (duplicate) {
    errorEl.querySelector('span:last-child').textContent = 'Nama pemasok sudah terdaftar.';
    errorEl.classList.remove('hidden');
    return;
  }

  errorEl.classList.add('hidden');
  const newSupplier = {
    id: Date.now(), nama, deskripsi: kategori + ' Supplier',
    kategori, rating: 5.0, status: 'Baru Terdaftar', statusColor: 'text-secondary',
    dotColor: 'bg-secondary', barWidth: '100%', barColor: 'bg-secondary',
    leadTime: leadtime, icon: 'business', iconBg: 'bg-primary/5',
    ratingColor: 'text-secondary', ratingBg: 'bg-secondary/10',
    kontak, email, alamat, transaksi: []
  };
  SUPPLIERS_DATA.unshift(newSupplier);
  document.getElementById('modal-tambah-pemasok').classList.remove('active');
  renderPemasok(currentPemasokFilter);
  saveState();
  showToast('✅ ' + nama + ' berhasil ditambahkan!');
}

// ===================================================================
// FITUR 9: KONFIRMASI INPUT STOK
// ===================================================================
function openKonfirmasiStok() {
  const barang = document.getElementById('stok-barang').value;
  const pemasok = document.getElementById('stok-pemasok').value;
  const jumlah = document.getElementById('stok-jumlah').value;
  const harga = document.getElementById('stok-harga').value;

  if (!barang || barang.startsWith('Pilih')) { showToast('⚠️ Pilih nama barang terlebih dahulu'); return; }
  if (!pemasok || pemasok.startsWith('Pilih')) { showToast('⚠️ Pilih pemasok terlebih dahulu'); return; }
  if (!jumlah || jumlah <= 0) { showToast('⚠️ Masukkan jumlah stok'); return; }

  document.getElementById('konfirm-barang').textContent = barang;
  document.getElementById('konfirm-jumlah').textContent = jumlah + ' KG';
  document.getElementById('konfirm-harga').textContent = harga ? 'Rp ' + parseInt(harga).toLocaleString('id-ID') : 'Tidak diisi';
  document.getElementById('konfirm-pemasok').textContent = pemasok;
  document.getElementById('modal-konfirmasi').classList.add('active');
}
function closeKonfirmasi(e) {
  if (!e || e.target === document.getElementById('modal-konfirmasi') || !e.target) {
    document.getElementById('modal-konfirmasi').classList.remove('active');
  }
}
function simpanStokKonfirmasi() {
  const barang = document.getElementById('stok-barang').value;
  const pemasok = document.getElementById('stok-pemasok').value;
  const jumlah = parseFloat(document.getElementById('stok-jumlah').value);
  const hargaRaw = document.getElementById('stok-harga').value;
  const exp = document.getElementById('stok-exp').value;

  if (!barang || barang.startsWith('Pilih')) { showToast('⚠️ Pilih nama barang terlebih dahulu'); return; }
  if (!pemasok || pemasok.startsWith('Pilih')) { showToast('⚠️ Pilih pemasok terlebih dahulu'); return; }
  if (!Number.isFinite(jumlah) || jumlah <= 0) { showToast('⚠️ Masukkan jumlah stok yang valid'); return; }

  const meta = inferInventoryMeta(barang);
  const existing = INVENTORY_DATA.find(item => normalizeInventoryName(item.nama) === normalizeInventoryName(meta.nama || barang));
  const unit = existing?.satuan || meta.satuan || 'KG';
  const nextQty = parseFloat(((existing?.jumlah || 0) + jumlah).toFixed(1));

  if (existing) {
    existing.jumlah = nextQty;
    existing.status = resolveStatusByQty(nextQty);
  } else {
    INVENTORY_DATA.push({
      id: Date.now(),
      nama: meta.nama || barang,
      kategori: meta.kategori || 'Lainnya',
      jumlah: parseFloat(jumlah.toFixed(1)),
      satuan: unit,
      status: resolveStatusByQty(jumlah),
      img: '',
    });
  }

  prependRecentInput({
    nama: meta.nama || barang,
    jumlah: parseFloat(jumlah.toFixed(1)),
    satuan: unit,
    waktu: 'Baru saja',
    muted: false,
  });

  logMovement('Ditambahkan', meta.nama || barang, jumlah.toFixed(1), unit, nextQty.toFixed(1));

  NOTIFICATIONS.unshift({
    id: Date.now(),
    icon: 'task_alt',
    iconColor: 'text-secondary',
    iconBg: 'bg-secondary-container/40',
    title: 'Input Stok ' + (meta.nama || barang) + ' Berhasil',
    desc: (parseFloat(jumlah.toFixed(1))) + ' ' + unit + ' dari ' + pemasok + (exp ? ' • Exp ' + exp : ''),
    time: 'Baru saja',
    read: false,
  });

  document.getElementById('modal-konfirmasi').classList.remove('active');
  document.getElementById('stok-barang').selectedIndex = 0;
  document.getElementById('stok-pemasok').selectedIndex = 0;
  document.getElementById('stok-jumlah').value = '';
  document.getElementById('stok-harga').value = '';
  document.getElementById('stok-exp').value = '';

  renderGudang(document.getElementById('gudang-search')?.value || '', currentFilter);
  syncNotifBadge();
  saveState();
  showToast('✅ Stok baru berhasil disimpan!');
}

// ===================================================================
// CATAT PENGGUNAAN
// ===================================================================
let selectedIngredient = INGREDIENTS[0];
let currentQty = 2.5;
let numpadStr = '2.5';

function renderIngredients(searchTerm = '') {
  const grid = document.getElementById('ingredient-grid');
  const filtered = searchTerm
    ? INGREDIENTS.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : INGREDIENTS;
  grid.innerHTML = filtered.map(item => `
    <button onclick="selectIngredient('${item.id}')" id="ing-${item.id}"
      class="group p-4 rounded-lg border-2 flex flex-col items-center text-center transition-all ${item.id === selectedIngredient.id ? 'bg-surface-container-lowest border-primary-container' : 'bg-surface-container-low border-transparent hover:border-outline-variant'}">
      <div class="w-14 h-14 rounded-full mb-2.5 flex items-center justify-center ${item.id === selectedIngredient.id ? 'bg-primary-fixed text-on-primary-fixed-variant' : 'bg-surface-container-highest text-on-surface-variant group-hover:bg-primary-fixed transition-colors'}">
        <span class="material-symbols-outlined text-2xl">${item.icon}</span>
      </div>
      <span class="font-headline font-bold text-on-surface text-sm leading-tight">${item.name}</span>
      <span class="font-label text-xs text-outline mt-0.5">Stok: ${item.stock} ${item.unit}</span>
    </button>
  `).join('');
}

function filterIngredients(val) { renderIngredients(val); }

function selectIngredient(id) {
  selectedIngredient = INGREDIENTS.find(i => i.id === id);
  document.getElementById('selected-item-name').textContent = selectedIngredient.name;
  numpadStr = '2.5'; currentQty = 2.5;
  updateQtyDisplay();
  renderIngredients();
}

function changeQty(delta) {
  currentQty = Math.max(0, parseFloat((currentQty + delta).toFixed(1)));
  numpadStr = String(currentQty);
  updateQtyDisplay();
}

function numpadInput(char) {
  if (char === '.' && numpadStr.includes('.')) return;
  if (numpadStr === '0' && char !== '.') numpadStr = char;
  else numpadStr += char;
  currentQty = parseFloat(numpadStr) || 0;
  updateQtyDisplay();
}

function numpadBackspace() {
  numpadStr = numpadStr.slice(0, -1) || '0';
  currentQty = parseFloat(numpadStr) || 0;
  updateQtyDisplay();
}

function updateQtyDisplay() {
  document.getElementById('qty-display').textContent = currentQty.toFixed(1);
  document.getElementById('stock-usage').textContent = '- ' + currentQty.toFixed(1) + ' ' + (selectedIngredient ? selectedIngredient.unit : 'kg');
  const remaining = Math.max(0, (selectedIngredient ? selectedIngredient.stock : 12.5) - currentQty);
  document.getElementById('stock-current').textContent = (selectedIngredient ? selectedIngredient.stock : 12.5) + ' ' + (selectedIngredient ? selectedIngredient.unit : 'kg');
  document.getElementById('stock-remaining').textContent = remaining.toFixed(1) + ' ' + (selectedIngredient ? selectedIngredient.unit : 'kg');
  const statusEl = document.getElementById('stock-status');
  const pct = remaining / (selectedIngredient ? selectedIngredient.stock : 12.5);
  if (pct > 0.3) { statusEl.textContent = 'Aman'; statusEl.className = 'font-label text-[10px] text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded-full'; }
  else if (pct > 0.1) { statusEl.textContent = 'Hampir Habis'; statusEl.className = 'font-label text-[10px] text-on-tertiary-container bg-tertiary-fixed px-2 py-0.5 rounded-full'; }
  else { statusEl.textContent = 'Kritis!'; statusEl.className = 'font-label text-[10px] text-on-error-container bg-error-container px-2 py-0.5 rounded-full'; }
}

function simpanPenggunaan() {
  if (!selectedIngredient) { showToast('⚠️ Pilih bahan terlebih dahulu'); return; }
  if (!(currentQty > 0)) { showToast('⚠️ Masukkan jumlah penggunaan yang valid'); return; }
  if (currentQty > selectedIngredient.stock) { showToast('⚠️ Jumlah melebihi stok tersedia'); return; }

  selectedIngredient.stock = parseFloat((selectedIngredient.stock - currentQty).toFixed(2));

  const invItem = inferInventoryMeta(selectedIngredient.name);
  const invMatch = INVENTORY_DATA.find(i => normalizeInventoryName(i.nama) === normalizeInventoryName(invItem.nama || selectedIngredient.name));
  if (invMatch) {
    invMatch.jumlah = parseFloat(Math.max(0, invMatch.jumlah - currentQty).toFixed(2));
    invMatch.status = resolveStatusByQty(invMatch.jumlah);
  }

  logMovement('Digunakan', selectedIngredient.name, currentQty.toFixed(1), selectedIngredient.unit, selectedIngredient.stock.toFixed(1));

  NOTIFICATIONS.unshift({
    id: Date.now(), icon: 'remove_circle', iconColor: 'text-primary', iconBg: 'bg-primary-fixed/40',
    title: 'Penggunaan ' + selectedIngredient.name + ' Dicatat',
    desc: currentQty.toFixed(1) + ' ' + selectedIngredient.unit + ' digunakan • sisa ' + selectedIngredient.stock.toFixed(1) + ' ' + selectedIngredient.unit,
    time: 'Baru saja', read: false,
  });

  showToast('✅ Laporan penggunaan disimpan!');

  currentQty = 0;
  numpadStr = '0';
  updateQtyDisplay();
  renderIngredients();
  renderGudang(document.getElementById('gudang-search')?.value || '', currentFilter);
  syncNotifBadge();
  saveState();
}

function toggleUsageTab(tab) {
  const btnP = document.getElementById('btn-penggunaan');
  const btnW = document.getElementById('btn-waste');
  if (tab === 'penggunaan') {
    btnP.className = 'flex-1 md:flex-none px-7 py-3 rounded-full bg-primary-container text-white font-headline font-bold shadow-lg transition-all text-sm active:scale-95';
    btnW.className = 'flex-1 md:flex-none px-7 py-3 rounded-full text-on-surface-variant font-headline font-bold hover:bg-surface-container-high transition-all text-sm';
  }
}

// ===================================================================
// FITUR 1: CATAT WASTE
// ===================================================================
let selectedWasteIngredient = INGREDIENTS[0];
let wasteQty = 0.5;
let wasteNumpadStr = '0.5';
let selectedWasteReason = null;

function renderWasteIngredients() {
  const grid = document.getElementById('waste-ingredient-grid');
  grid.innerHTML = INGREDIENTS.map(item => `
    <button onclick="selectWasteIngredient('${item.id}')"
      class="group p-4 rounded-lg border-2 flex flex-col items-center text-center transition-all ${item.id === selectedWasteIngredient.id ? 'bg-surface-container-lowest border-error' : 'bg-surface-container-low border-transparent hover:border-error/40'}">
      <div class="w-12 h-12 rounded-full mb-2 flex items-center justify-center ${item.id === selectedWasteIngredient.id ? 'bg-error-container text-on-error-container' : 'bg-surface-container-highest text-on-surface-variant'}">
        <span class="material-symbols-outlined text-xl">${item.icon}</span>
      </div>
      <span class="font-headline font-bold text-on-surface text-xs leading-tight">${item.name}</span>
      <span class="font-label text-[10px] text-outline mt-0.5">${item.stock} ${item.unit}</span>
    </button>
  `).join('');
}

function selectWasteIngredient(id) {
  selectedWasteIngredient = INGREDIENTS.find(i => i.id === id);
  document.getElementById('waste-item-name').textContent = selectedWasteIngredient.name;
  document.getElementById('waste-summary-item').textContent = selectedWasteIngredient.name;
  updateWasteDisplay();
  renderWasteIngredients();
}

function selectWasteReason(reason) {
  selectedWasteReason = reason;
  document.querySelectorAll('.waste-reason-btn').forEach(btn => {
    btn.className = 'waste-reason-btn p-4 rounded-lg border-2 border-transparent bg-surface-container-low flex items-center gap-3 hover:border-error/40 transition-all';
  });
  const btn = document.getElementById('wr-' + reason);
  if (btn) btn.className = 'waste-reason-btn p-4 rounded-lg border-2 border-error bg-error-container/10 flex items-center gap-3 transition-all';
  document.getElementById('waste-summary-reason').textContent = reason;
}

function changeWasteQty(delta) {
  wasteQty = Math.max(0, parseFloat((wasteQty + delta).toFixed(1)));
  wasteNumpadStr = String(wasteQty);
  updateWasteDisplay();
}
function wasteNumpad(char) {
  if (char === '.' && wasteNumpadStr.includes('.')) return;
  if (wasteNumpadStr === '0' && char !== '.') wasteNumpadStr = char;
  else wasteNumpadStr += char;
  wasteQty = parseFloat(wasteNumpadStr) || 0;
  updateWasteDisplay();
}
function wasteBackspace() {
  wasteNumpadStr = wasteNumpadStr.slice(0, -1) || '0';
  wasteQty = parseFloat(wasteNumpadStr) || 0;
  updateWasteDisplay();
}
function updateWasteDisplay() {
  document.getElementById('waste-qty-display').textContent = wasteQty.toFixed(1);
  document.getElementById('waste-summary-qty').textContent = wasteQty.toFixed(1) + ' ' + selectedWasteIngredient.unit;
  const loss = Math.round(wasteQty * 90000);
  document.getElementById('waste-summary-loss').textContent = '~Rp ' + loss.toLocaleString('id-ID');
}
function simpanWaste() {
  if (!selectedWasteReason) { showToast('⚠️ Pilih alasan waste terlebih dahulu'); return; }
  if (!(wasteQty > 0)) { showToast('⚠️ Masukkan jumlah waste yang valid'); return; }
  if (wasteQty > selectedWasteIngredient.stock) { showToast('⚠️ Jumlah waste melebihi stok tersedia'); return; }

  selectedWasteIngredient.stock = parseFloat((selectedWasteIngredient.stock - wasteQty).toFixed(2));

  const invItem = inferInventoryMeta(selectedWasteIngredient.name);
  const invMatch = INVENTORY_DATA.find(i => normalizeInventoryName(i.nama) === normalizeInventoryName(invItem.nama || selectedWasteIngredient.name));
  if (invMatch) {
    invMatch.jumlah = parseFloat(Math.max(0, invMatch.jumlah - wasteQty).toFixed(2));
    invMatch.status = resolveStatusByQty(invMatch.jumlah);
  }

  logMovement('Waste', selectedWasteIngredient.name, wasteQty.toFixed(1), selectedWasteIngredient.unit, selectedWasteIngredient.stock.toFixed(1));

  NOTIFICATIONS.unshift({
    id: Date.now(), icon: 'delete_sweep', iconColor: 'text-error', iconBg: 'bg-error-container/40',
    title: 'Waste ' + selectedWasteIngredient.name + ' Dicatat',
    desc: wasteQty.toFixed(1) + ' ' + selectedWasteIngredient.unit + ' — Alasan: ' + selectedWasteReason,
    time: 'Baru saja', read: false,
  });

  showToast('✅ Waste ' + selectedWasteIngredient.name + ' (' + wasteQty.toFixed(1) + ' ' + selectedWasteIngredient.unit + ') berhasil dicatat!');

  wasteQty = 0.5;
  selectedWasteReason = null;
  document.querySelectorAll('.waste-reason-btn').forEach(btn => {
    btn.className = 'waste-reason-btn p-4 rounded-lg border-2 border-transparent bg-surface-container-low flex items-center gap-3 hover:border-error/40 transition-all';
  });
  document.getElementById('waste-summary-reason').textContent = 'Belum dipilih';
  updateWasteDisplay();
  renderWasteIngredients();
  renderGudang(document.getElementById('gudang-search')?.value || '', currentFilter);
  syncNotifBadge();
  saveState();
}

// ===================================================================
// FITUR 3: NOTIFIKASI
// ===================================================================
function renderNotifikasi() {
  const list = document.getElementById('notif-list');
  if (!NOTIFICATIONS.length) {
    list.innerHTML = `<div class="py-16 flex flex-col items-center text-center">
      <span class="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-3">notifications_off</span>
      <p class="font-headline font-bold text-on-surface-variant">Tidak ada notifikasi</p>
      <p class="font-label text-sm text-on-surface-variant/60">Anda akan melihat pembaruan penting di sini</p>
    </div>`;
    return;
  }
  list.innerHTML = NOTIFICATIONS.map(n => `
    <div id="notif-item-${n.id}" onclick="markSingleNotif(${n.id})" class="flex items-start gap-4 p-5 rounded-lg cursor-pointer transition-all ${n.read ? 'bg-surface-container-lowest opacity-70' : 'bg-surface-container-low border border-primary/10'} hover:bg-surface-container">
      <div class="w-12 h-12 rounded-full ${n.iconBg} flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined ${n.iconColor}" style="font-variation-settings:'FILL' 1">${n.icon}</span>
      </div>
      <div class="flex-1">
        <div class="flex items-start justify-between gap-2">
          <p class="font-headline font-bold text-on-surface ${n.read ? '' : 'text-base'}">${n.title}</p>
          ${!n.read ? '<span class="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1.5"></span>' : ''}
        </div>
        <p class="font-label text-sm text-on-surface-variant mt-1">${n.desc}</p>
        <p class="font-label text-xs text-outline mt-1">${n.time}</p>
      </div>
    </div>
  `).join('');
}

function markSingleNotif(id) {
  const n = NOTIFICATIONS.find(x => x.id === id);
  if (n) {
    n.read = true;
    renderNotifikasi();
    syncNotifBadge();
    saveState();
  }
}

function tandaiSemua() {
  NOTIFICATIONS.forEach(n => n.read = true);
  renderNotifikasi();
  syncNotifBadge();
  saveState();
  showToast('✅ Semua notifikasi telah dibaca');
}

function markNotifVisited() {
  syncNotifBadge();
}

// ===================================================================
// AUTH (frontend demo only — not secure)
// ===================================================================
const AUTH_KEY = 'pulse-manager:auth';

function isAuthed() {
  try { return sessionStorage.getItem(AUTH_KEY) === '1'; } catch (_) { return false; }
}

function showApp() {
  document.getElementById('page-login').classList.remove('active');
  document.getElementById('app-shell').classList.add('authed');
}

function showLogin() {
  document.getElementById('app-shell').classList.remove('authed');
  document.getElementById('page-login').classList.add('active');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();
  const errorEl = document.getElementById('login-error');
  if (!email || !password) {
    errorEl.classList.remove('hidden');
    return false;
  }
  errorEl.classList.add('hidden');
  try { sessionStorage.setItem(AUTH_KEY, '1'); } catch (_) {}
  showApp();
  navigateTo('beranda');
  return false;
}

function toggleLoginPassword() {
  const input = document.getElementById('login-password');
  const icon = document.getElementById('login-eye-icon');
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  icon.textContent = isHidden ? 'visibility_off' : 'visibility';
}

function resetDemoData() {
  confirmAction(
    'Reset Data Demo?',
    'Semua data inventaris, pemasok, notifikasi, dan riwayat akan dikembalikan ke kondisi awal. Tindakan ini tidak dapat dibatalkan.',
    () => {
      INVENTORY_DATA = clone(DEFAULT_INVENTORY_DATA);
      SUPPLIERS_DATA = clone(DEFAULT_SUPPLIERS_DATA);
      NOTIFICATIONS.length = 0;
      clone(DEFAULT_NOTIFICATIONS).forEach(n => NOTIFICATIONS.push(n));
      recentStockInputs = clone(DEFAULT_RECENT_STOCK_INPUTS);
      STOCK_HISTORY = [];
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      renderGudang('', 'Semua');
      renderPemasok('Semua');
      renderRecentInputs();
      renderStockHistory();
      syncNotifBadge();
      if (currentPage === 'notifikasi') renderNotifikasi();
      showToast('✅ Data demo telah direset');
    }
  );
}

function logout() {
  try { sessionStorage.removeItem(AUTH_KEY); } catch (_) {}
  showToast('Anda telah keluar');
  setTimeout(showLogin, 150);
}

// ===================================================================
// INIT
// ===================================================================
if (isAuthed()) { showApp(); } else { showLogin(); }
renderGudang();
renderPemasok();
renderIngredients();
renderWasteIngredients();
renderRecentInputs();
renderStockHistory();
updateQtyDisplay();
updateWasteDisplay();
updateNav();
syncNotifBadge();

const hargaInput = document.getElementById('stok-harga');
if (hargaInput) {
  hargaInput.addEventListener('input', function(e) {
    e.target.value = formatCurrencyInput(e.target.value);
  });
}

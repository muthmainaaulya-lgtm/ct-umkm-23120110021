/*
 * app.js — Dapur Rahman: Kalkulator Bahan Baku Katering Rumahan
 *
 * Alur:  STATE (data dari db)  ->  RENDER (tampilan)  ->  EVENTS (aksi pengguna)
 * Setiap aksi mengubah data lewat db, lalu memanggil render().
 *
 * Koleksi (sama dengan data/sample.json):
 *   - 'menu'     : daftar menu + komposisi bahan + takaran per porsi + satuan
 *   - 'pesanan'  : daftar pesanan dari pelanggan
 *
 * Fitur:
 *   FW1   : Form pesanan (tab 1)
 *   FW2   : Kalkulator bahan baku dari jumlah porsi & menu (tab 2)
 *   Bonus : Daftar belanja gabungan otomatis dari beberapa pesanan (tab 3)
 */
// ===== 1. PENGATURAN =====

const db = CTStorage.open('katering-23120110021');
const SAMPLE_URL = 'data/sample.json';
const COLL_MENU = 'menu';
const COLL_PESANAN = 'pesanan';
// ===== 2. STATE =====

const state = {
  menus: [],
  pesanan: [],
  editingPesananId: null,
  activeTab: 'pesanan',
  belanjaChecked: new Set(), // kumpulan id pesanan yang dicentang untuk belanja gabungan
};

// Elemen yang dipakai berulang kali
const el = {
  // tabs
  tabs: document.querySelectorAll('.tab'),
  panels: document.querySelectorAll('.panel-tab'),

  // FW1 - pesanan
  pesananForm: document.getElementById('pesanan-form'),
  pesananId: document.getElementById('pesanan-id'),
  nama: document.getElementById('pesanan-nama'),
  namaError: document.getElementById('nama-error'),
  pesananMenu: document.getElementById('pesanan-menu'),
  menuError: document.getElementById('menu-error'),
  tanggal: document.getElementById('pesanan-tanggal'),
  tanggalError: document.getElementById('tanggal-error'),
  jumlah: document.getElementById('pesanan-jumlah'),
  jumlahError: document.getElementById('jumlah-error'),
  cadangan: document.getElementById('pesanan-cadangan'),
  cadanganError: document.getElementById('cadangan-error'),
  pesananSubmit: document.getElementById('pesanan-submit'),
  pesananCancel: document.getElementById('pesanan-cancel'),
  pesananList: document.getElementById('pesanan-list'),
  pesananCount: document.getElementById('pesanan-count'),
  pesananEmpty: document.getElementById('pesanan-empty'),

  // FW2 - kalkulator
  kalkForm: document.getElementById('kalkulator-form'),
  kalkMenu: document.getElementById('kalk-menu'),
  kalkMenuError: document.getElementById('kalk-menu-error'),
  kalkJumlah: document.getElementById('kalk-jumlah'),
  kalkJumlahError: document.getElementById('kalk-jumlah-error'),
  kalkCadangan: document.getElementById('kalk-cadangan'),
  kalkCadanganError: document.getElementById('kalk-cadangan-error'),
  kalkSubmit: document.getElementById('kalk-submit'),
  kalkUsePesanan: document.getElementById('kalk-use-pesanan'),
  kalkResult: document.getElementById('kalk-result'),

  // Bonus - belanja
  belanjaToggleAll: document.getElementById('belanja-toggle-all'),
  belanjaHitung: document.getElementById('belanja-hitung'),
  belanjaPick: document.getElementById('belanja-pesanan-list'),
  belanjaEmpty: document.getElementById('belanja-empty'),
  belanjaResult: document.getElementById('belanja-result'),

  // data
  exportBtn: document.getElementById('export-btn'),
  importBtn: document.getElementById('import-btn'),
  fileInput: document.getElementById('import-file'),
  resetBtn: document.getElementById('reset-btn'),
  statMenu: document.getElementById('stat-menu'),
  statPesanan: document.getElementById('stat-pesanan'),

  status: document.getElementById('status'),
};
// ===== 3. HELPERS DATA =====

// Data dari impor bisa tidak lengkap/salah tipe. Fungsi ini menormalkan.
function toMenu(item) {
  return {
    id: typeof item.id === 'string' ? item.id : '',
    namaMenu: typeof item.namaMenu === 'string' ? item.namaMenu : '(tanpa nama)',
    komposisiBahan: Array.isArray(item.komposisiBahan) ? item.komposisiBahan.filter(String) : [],
    takaranPerPorsi: Array.isArray(item.takaranPerPorsi) ? item.takaranPerPorsi : [],
    satuanBahan: Array.isArray(item.satuanBahan) ? item.satuanBahan : [],
  };
}

function toPesanan(item) {
  return {
    id: typeof item.id === 'string' ? item.id : '',
    namaPelanggan: typeof item.namaPelanggan === 'string' ? item.namaPelanggan.trim() : '',
    idMenu: typeof item.idMenu === 'string' ? item.idMenu : '',
    tanggalAntar: typeof item.tanggalAntar === 'string' ? item.tanggalAntar : '',
    jumlahPorsi: Number.isFinite(item.jumlahPorsi) ? Math.trunc(item.jumlahPorsi) : 0,
    porsiCadangan: Number.isFinite(item.porsiCadangan) ? Math.trunc(item.porsiCadangan) : 0,
  };
}

function loadAll() {
  state.menus = db.list(COLL_MENU).map(toMenu);
  state.pesanan = db.list(COLL_PESANAN).map(toPesanan);
}

function menuById(id) {
  return state.menus.find(m => m.id === id) || null;
}

function namaMenuById(id) {
  const m = menuById(id);
  return m ? m.namaMenu : '(menu tidak dikenal)';
}
// ===== 4. RENDER UMUM =====
function render() {
  renderMenuOptions();
  renderPesananList();
  renderDataStats();
}

function renderMenuOptions() {
  // FW1 select
  const prev1 = el.pesananMenu.value;
  el.pesananMenu.innerHTML = '<option value="">— Pilih menu —</option>' +
    state.menus.map(m => `<option value="${m.id}">${escapeHtml(m.namaMenu)}</option>`).join('');
  if (state.menus.some(m => m.id === prev1)) el.pesananMenu.value = prev1;

  // FW2 select (elemen sudah ada di DOM, tapi FW2 belum aktif)
  const prev2 = el.kalkMenu.value;
  el.kalkMenu.innerHTML = '<option value="">— Pilih menu —</option>' +
    state.menus.map(m => `<option value="${m.id}">${escapeHtml(m.namaMenu)}</option>`).join('');
  if (state.menus.some(m => m.id === prev2)) el.kalkMenu.value = prev2;
}

function renderDataStats() {
  el.statMenu.textContent = state.menus.length;
  el.statPesanan.textContent = state.pesanan.length;
}

// escape HTML supaya teks dari pengguna tidak dijalankan sebagai HTML
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}
// ===== 5. RENDER FW1: DAFTAR PESANAN =====

function renderPesananList() {
  const list = state.pesanan.slice().reverse(); // terbaru di atas
  el.pesananList.replaceChildren(...list.map(renderPesananCard));
  el.pesananEmpty.hidden = list.length > 0;
  el.pesananCount.textContent = list.length + ' pesanan';
}

function renderPesananCard(p) {
  const li = document.createElement('li');
  li.className = 'card' + (p.id === state.editingPesananId ? ' is-editing' : '');

  const head = document.createElement('div');
  head.className = 'card-row';
  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = p.namaPelanggan || '(tanpa nama)';
  head.append(title);

  const sub = document.createElement('div');
  sub.className = 'card-sub';
  sub.textContent = formatTanggal(p.tanggalAntar) + ' · ' + namaMenuById(p.idMenu);

  const meta = document.createElement('div');
  meta.className = 'card-meta';
  meta.append(
    chip(p.jumlahPorsi + ' porsi', 'accent'),
    chip('+ ' + p.porsiCadangan + ' cadangan'),
    chip('Total ' + (p.jumlahPorsi + p.porsiCadangan) + ' porsi')
  );

  const actions = document.createElement('div');
  actions.className = 'card-actions';
  actions.append(
    makeButton('Ubah', 'btn btn-quiet', 'Ubah pesanan ' + (p.namaPelanggan || 'tanpa nama'), () => startEditPesanan(p.id)),
    makeButton('Hitung bahan', 'btn btn-quiet', 'Hitung bahan untuk ' + (p.namaPelanggan || 'pesanan'), () => hitungDariPesanan(p.id)),
    makeButton('Hapus', 'btn btn-quiet btn-danger', 'Hapus pesanan ' + (p.namaPelanggan || 'tanpa nama'), () => deletePesanan(p.id)),
  );

  li.append(head, sub, meta, actions);
  return li;
}

function chip(text, modifier) {
  const c = document.createElement('span');
  c.className = 'chip' + (modifier ? ' ' + modifier : '');
  c.textContent = text;
  return c;
}

function makeButton(label, className, ariaLabel, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = className;
  b.textContent = label;
  b.setAttribute('aria-label', ariaLabel);
  b.addEventListener('click', onClick);
  return b;
}

function formatTanggal(iso) {
  if (!iso) return 'tanpa tanggal';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
// ===== 6. FW1: VALIDASI & SIMPAN PESANAN =====

// Pisahkan validasi dari DOM supaya mudah diuji dan dijelaskan saat tanya jawab.
function validasiPesanan(data) {
  const errors = {};
  if (!data.namaPelanggan) errors.nama = 'Nama pelanggan wajib diisi.';
  if (!data.idMenu || !menuById(data.idMenu)) errors.menu = 'Menu tidak tersedia.';
  const jp = Number(data.jumlahPorsi);
  if (!Number.isInteger(jp) || jp < 5) errors.jumlah = 'Jumlah pesanan minimal 5 porsi.';
  const pc = Number(data.porsiCadangan);
  if (!Number.isInteger(pc) || pc < 0) errors.cadangan = 'Porsi cadangan harus berupa bilangan bulat minimal 0.';
  if (!data.tanggalAntar) {
    errors.tanggal = 'Tanggal antar wajib diisi.';
  } else {
    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);
    const besok = new Date(hariIni);
    besok.setDate(besok.getDate() + 1);
    const tgl = new Date(data.tanggalAntar + 'T00:00:00');
    if (isNaN(tgl) || tgl < besok) errors.tanggal = 'Tanggal antar minimal besok (H-1).';
  }
  return errors;
}

function readPesananForm() {
  return {
    namaPelanggan: el.nama.value.trim(),
    idMenu: el.pesananMenu.value,
    tanggalAntar: el.tanggal.value,
    jumlahPorsi: el.jumlah.value === '' ? NaN : Number(el.jumlah.value),
    porsiCadangan: el.cadangan.value === '' ? 0 : Number(el.cadangan.value),
  };
}

function showPesananErrors(errors) {
  el.namaError.hidden = !errors.nama;
  el.nama.setAttribute('aria-invalid', String(!!errors.nama));
  el.menuError.hidden = !errors.menu;
  el.pesananMenu.setAttribute('aria-invalid', String(!!errors.menu));
  el.jumlahError.hidden = !errors.jumlah;
  el.jumlah.setAttribute('aria-invalid', String(!!errors.jumlah));
  el.cadanganError.hidden = !errors.cadangan;
  el.cadangan.setAttribute('aria-invalid', String(!!errors.cadangan));
  el.tanggalError.hidden = !errors.tanggal;
  el.tanggal.setAttribute('aria-invalid', String(!!errors.tanggal));
}

function savePesanan() {
  const data = readPesananForm();
  const errors = validasiPesanan(data);
  showPesananErrors(errors);
  if (Object.keys(errors).length > 0) {
    // fokus ke field pertama yang salah
    const first = ['nama', 'menu', 'jumlah', 'cadangan', 'tanggal'].find(k => errors[k]);
    if (first === 'menu') el.pesananMenu.focus();
    else el[first]?.focus();
    showStatus('Periksa kembali isian pesanan.', 'error');
    return;
  }
  const clean = {
    namaPelanggan: data.namaPelanggan,
    idMenu: data.idMenu,
    tanggalAntar: data.tanggalAntar,
    jumlahPorsi: data.jumlahPorsi,
    porsiCadangan: data.porsiCadangan,
  };
  if (state.editingPesananId === null) {
    db.create(COLL_PESANAN, clean);
    showStatus('Pesanan tersimpan.', 'success');
  } else {
    db.update(COLL_PESANAN, state.editingPesananId, clean);
    showStatus('Perubahan pesanan tersimpan.', 'success');
  }
  resetPesananForm();
  loadAll();
  render();
}

function startEditPesanan(id) {
  const found = db.get(COLL_PESANAN, id);
  if (!found) return;
  const p = toPesanan(found);
  state.editingPesananId = id;
  el.nama.value = p.namaPelanggan;
  el.pesananMenu.value = p.idMenu;
  el.tanggal.value = p.tanggalAntar;
  el.jumlah.value = p.jumlahPorsi;
  el.cadangan.value = p.porsiCadangan;
  showPesananErrors({});
  el.pesananSubmit.textContent = 'Simpan perubahan';
  el.pesananCancel.hidden = false;
  // pindah ke tab pesanan kalau sedang di tab lain
  switchTab('pesanan');
  el.nama.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetPesananForm() {
  state.editingPesananId = null;
  el.pesananForm.reset();
  el.cadangan.value = 0;
  showPesananErrors({});
  el.pesananSubmit.textContent = 'Simpan pesanan';
  el.pesananCancel.hidden = true;
}

function deletePesanan(id) {
  const found = db.get(COLL_PESANAN, id);
  if (!found) return;
  const p = toPesanan(found);
  if (!confirm('Hapus pesanan "' + (p.namaPelanggan || 'tanpa nama') + '"?')) return;
  db.remove(COLL_PESANAN, id);
  state.belanjaChecked.delete(id);
  if (state.editingPesananId === id) resetPesananForm();
  loadAll();
  render();
  showStatus('Pesanan dihapus.', 'success');
}
// ===== 9. TABS =====

function switchTab(name) {
  state.activeTab = name;
  el.tabs.forEach(t => {
    const active = t.dataset.tab === name;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  el.panels.forEach(p => {
    p.hidden = p.id !== 'panel-' + name;
  });
}
// ===== 10. STATUS & ERROR =====

let statusTimer;
function showStatus(message, type) {
  clearTimeout(statusTimer);
  el.status.textContent = message;
  el.status.className = 'status' + (type ? ' is-' + type : '');
  const ms = type === 'error' ? 8000 : 3500;
  statusTimer = setTimeout(() => { el.status.textContent = ''; }, ms);
}

function showError(context, err) {
  console.error(context, err);
  showStatus(context + ' ' + (err && err.message ? err.message : ''), 'error');
}
// ===== 11. DATA: EKSPOR / IMPOR / RESET =====

function readImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      db.importJSON(reader.result);
    } catch (err) {
      showError('Impor dibatalkan.', err);
      return;
    }
    state.belanjaChecked.clear();
    state.editingPesananId = null;
    resetPesananForm();
    loadAll();
    render();
    showStatus('Impor berhasil: ' + state.menus.length + ' menu, ' + state.pesanan.length + ' pesanan.', 'success');
  };
  reader.onerror = () => showError('Impor dibatalkan.', new Error('File tidak bisa dibaca.'));
  reader.readAsText(file);
}

async function fetchSampleText() {
  if (location.protocol === 'file:') return null;
  try {
    const response = await fetch(SAMPLE_URL);
    if (response.ok) return await response.text();
    console.warn(SAMPLE_URL + ' tidak bisa diambil (status ' + response.status + ').');
  } catch (err) {
    console.warn(SAMPLE_URL + ' tidak bisa diambil.', err);
  }
  return null;
}

async function resetSample() {
  if (!confirm('Semua data (menu + pesanan) akan diganti dengan data contoh. Lanjutkan?')) return;
  const text = await fetchSampleText();
  if (text === null) {
    showStatus('Data contoh hanya bisa dimuat lewat server lokal atau situs online, bukan file://.', 'error');
    return;
  }
  try {
    db.importJSON(text);
  } catch (err) {
    showError('Data contoh tidak dimuat.', err);
    return;
  }
  state.belanjaChecked.clear();
  state.editingPesananId = null;
  resetPesananForm();
  loadAll();
  render();
  showStatus('Data contoh dimuat ulang.', 'success');
}

function safely(action) {
  return (...args) => {
    try {
      return action(...args);
    } catch (err) {
      showError('Gagal.', err);
    }
  };
}
// ===== 12. EVENTS =====
// tabs
el.tabs.forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));

// FW1 form
el.pesananForm.addEventListener('submit', (e) => {
  e.preventDefault();
  safely(savePesanan)();
});
el.nama.addEventListener('input', () => { if (el.nama.value.trim()) { el.namaError.hidden = true; el.nama.removeAttribute('aria-invalid'); } });
el.pesananMenu.addEventListener('change', () => { el.menuError.hidden = true; el.pesananMenu.removeAttribute('aria-invalid'); });
el.jumlah.addEventListener('input', () => { el.jumlahError.hidden = true; el.jumlah.removeAttribute('aria-invalid'); });
el.cadangan.addEventListener('input', () => { el.cadanganError.hidden = true; el.cadangan.removeAttribute('aria-invalid'); });
el.tanggal.addEventListener('input', () => { el.tanggalError.hidden = true; el.tanggal.removeAttribute('aria-invalid'); });
el.pesananCancel.addEventListener('click', () => { resetPesananForm(); render(); });

// data
el.exportBtn.addEventListener('click', safely(() => {
  db.downloadJSON(db.prefix + '-data.json');
  showStatus('File ' + db.prefix + '-data.json diunduh.', 'success');
}));
el.importBtn.addEventListener('click', () => el.fileInput.click());
el.fileInput.addEventListener('change', () => {
  const file = el.fileInput.files[0];
  el.fileInput.value = '';
  if (file && confirm('Impor akan mengganti SEMUA data (menu + pesanan) dengan isi file. Lanjutkan?')) {
    readImportFile(file);
  }
});
el.resetBtn.addEventListener('click', resetSample);
// ===== 13. MULAI =====

async function start() {
  loadAll();
  render();
  // set min tanggal = besok
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  hariIni.setDate(hariIni.getDate() + 1);
  el.tanggal.min = hariIni.toISOString().slice(0, 10);

  const text = await fetchSampleText();
  if (text === null) return;
  try {
    if (db.seedOnce(CTStorage.parseJSON(text))) {
      loadAll();
      render();
    }
  } catch (err) {
    showError('Data contoh tidak dimuat.', err);
  }
}
start();
// Dompet Rumah — data.js
// Satu-satunya tempat data anggaran tinggal: data awal (seed) enam bulan,
// lalu simpan/baca dari localStorage. Semua angka dihitung dari data ini,
// tidak ada angka yang ditulis tangan di tampilan.

export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja Harian', kind: 'out', color: '#d96c3f' },
  { id: 'makanan', label: 'Makanan & Minuman', kind: 'out', color: '#e8a13d' },
  { id: 'transport', label: 'Transportasi', kind: 'out', color: '#4a7fa5' },
  { id: 'listrik', label: 'Listrik & Air', kind: 'out', color: '#7a9e7e' },
  { id: 'internet', label: 'Internet & HP', kind: 'out', color: '#8a6fb8' },
  { id: 'kesehatan', label: 'Kesehatan', kind: 'out', color: '#c25b7a' },
  { id: 'pendidikan', label: 'Pendidikan', kind: 'out', color: '#3f8f7b' },
  { id: 'hiburan', label: 'Hiburan', kind: 'out', color: '#b0893c' },
  { id: 'cicilan', label: 'Cicilan', kind: 'out', color: '#6b7a8d' },
  { id: 'lainnya', label: 'Lainnya', kind: 'out', color: '#9a8f7a' },
  { id: 'gaji', label: 'Gaji', kind: 'in', color: '#1e5c46' },
  { id: 'jualan', label: 'Jualan', kind: 'in', color: '#2e7d5b' },
  { id: 'pemasukan-lain', label: 'Pemasukan Lain', kind: 'in', color: '#5a8a6e' },
];

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[9];
export const outCategories = () => CATEGORIES.filter((c) => c.kind === 'out');
export const inCategories = () => CATEGORIES.filter((c) => c.kind === 'in');

// Anggaran bulanan per kategori (November 2026). Diubah lewat halaman Anggaran.
export const DEFAULT_BUDGETS = {
  belanja: 1500000,
  makanan: 900000,
  transport: 600000,
  listrik: 450000,
  internet: 350000,
  kesehatan: 300000,
  pendidikan: 500000,
  hiburan: 250000,
  cicilan: 1200000,
  lainnya: 200000,
};

export const DEFAULT_GOALS = [
  { id: 'g-darurat', name: 'Dana Darurat', target: 10000000, saved: 6250000, note: 'Untuk keadaan tak terduga, target 6x pengeluaran bulanan.' },
  { id: 'g-liburan', name: 'Liburan Keluarga', target: 4000000, saved: 1800000, note: 'Liburan ke pantai akhir tahun bersama keluarga.' },
  { id: 'g-motor', name: 'DP Motor Baru', target: 8000000, saved: 3400000, note: 'Ganti motor lama yang sudah sering mogok.' },
];

// Transaksi awal. Bulan berjalan: November 2026 (2026-11).
// Lima bulan sebelumnya hanya ringkasannya yang dipakai untuk tren,
// tapi transaksi bulan itu tetap ada agar halaman Transaksi lengkap.
const SEED_TX = [
  // November 2026
  { id: 't-1101', date: '2026-11-01', desc: 'Gaji bulanan', cat: 'gaji', kind: 'in', amount: 5200000 },
  { id: 't-1102', date: '2026-11-02', desc: 'Belanja pasar mingguan', cat: 'belanja', kind: 'out', amount: 385000 },
  { id: 't-1103', date: '2026-11-03', desc: 'Token listrik', cat: 'listrik', kind: 'out', amount: 200000 },
  { id: 't-1104', date: '2026-11-04', desc: 'Bensin motor', cat: 'transport', kind: 'out', amount: 100000 },
  { id: 't-1105', date: '2026-11-05', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 420000 },
  { id: 't-1106', date: '2026-11-06', desc: 'Makan siang keluarga', cat: 'makanan', kind: 'out', amount: 125000 },
  { id: 't-1107', date: '2026-11-07', desc: 'Paket internet rumah', cat: 'internet', kind: 'out', amount: 275000 },
  { id: 't-1108', date: '2026-11-08', desc: 'Cicilan motor', cat: 'cicilan', kind: 'out', amount: 1200000 },
  { id: 't-1109', date: '2026-11-09', desc: 'Belanja pasar mingguan', cat: 'belanja', kind: 'out', amount: 410000 },
  { id: 't-1110', date: '2026-11-10', desc: 'Obat dan vitamin', cat: 'kesehatan', kind: 'out', amount: 185000 },
  { id: 't-1111', date: '2026-11-11', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 380000 },
  { id: 't-1112', date: '2026-11-12', desc: 'Buku dan alat tulis anak', cat: 'pendidikan', kind: 'out', amount: 240000 },
  { id: 't-1113', date: '2026-11-13', desc: 'Nonton bioskop', cat: 'hiburan', kind: 'out', amount: 150000 },
  { id: 't-1114', date: '2026-11-14', desc: 'Air galon dan gas', cat: 'listrik', kind: 'out', amount: 145000 },
  { id: 't-1115', date: '2026-11-15', desc: 'Belanja pasar mingguan', cat: 'belanja', kind: 'out', amount: 395000 },
  { id: 't-1116', date: '2026-11-16', desc: 'Ongkos ojek online', cat: 'transport', kind: 'out', amount: 86000 },
  { id: 't-1117', date: '2026-11-17', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 450000 },
  { id: 't-1118', date: '2026-11-18', desc: 'Makan malam di luar', cat: 'makanan', kind: 'out', amount: 210000 },
  { id: 't-1119', date: '2026-11-19', desc: 'Pulsa HP', cat: 'internet', kind: 'out', amount: 50000 },
  { id: 't-1120', date: '2026-11-20', desc: 'Periksa gigi anak', cat: 'kesehatan', kind: 'out', amount: 120000 },
  { id: 't-1121', date: '2026-11-21', desc: 'Belanja pasar mingguan', cat: 'belanja', kind: 'out', amount: 365000 },
  { id: 't-1122', date: '2026-11-22', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 200000 },
  { id: 't-1123', date: '2026-11-23', desc: 'Bensin motor', cat: 'transport', kind: 'out', amount: 100000 },
  { id: 't-1124', date: '2026-11-24', desc: 'Les tambahan anak', cat: 'pendidikan', kind: 'out', amount: 200000 },
  { id: 't-1125', date: '2026-11-25', desc: 'Camilan dan kopi', cat: 'makanan', kind: 'out', amount: 95000 },
  { id: 't-1126', date: '2026-11-26', desc: 'Servis motor ringan', cat: 'transport', kind: 'out', amount: 175000 },
  { id: 't-1127', date: '2026-11-27', desc: 'Hadiah ulang tahun ibu', cat: 'lainnya', kind: 'out', amount: 150000 },
  // Oktober 2026 (ringkas, untuk tren 6 bulan)
  { id: 't-1001', date: '2026-10-01', desc: 'Gaji bulanan', cat: 'gaji', kind: 'in', amount: 5200000 },
  { id: 't-1002', date: '2026-10-05', desc: 'Belanja pasar', cat: 'belanja', kind: 'out', amount: 1450000 },
  { id: 't-1003', date: '2026-10-08', desc: 'Cicilan motor', cat: 'cicilan', kind: 'out', amount: 1200000 },
  { id: 't-1004', date: '2026-10-12', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 1180000 },
  { id: 't-1005', date: '2026-10-15', desc: 'Listrik, air, internet', cat: 'listrik', kind: 'out', amount: 640000 },
  { id: 't-1006', date: '2026-10-20', desc: 'Makan dan transport', cat: 'makanan', kind: 'out', amount: 980000 },
  { id: 't-1007', date: '2026-10-25', desc: 'Sekolah dan kesehatan', cat: 'pendidikan', kind: 'out', amount: 720000 },
  // September 2026
  { id: 't-0901', date: '2026-09-01', desc: 'Gaji bulanan', cat: 'gaji', kind: 'in', amount: 5200000 },
  { id: 't-0902', date: '2026-09-10', desc: 'Belanja dan makan', cat: 'belanja', kind: 'out', amount: 1980000 },
  { id: 't-0903', date: '2026-09-08', desc: 'Cicilan motor', cat: 'cicilan', kind: 'out', amount: 1200000 },
  { id: 't-0904', date: '2026-09-15', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 1050000 },
  { id: 't-0905', date: '2026-09-20', desc: 'Listrik, air, internet, transport', cat: 'listrik', kind: 'out', amount: 1120000 },
  { id: 't-0906', date: '2026-09-26', desc: 'Sekolah, kesehatan, hiburan', cat: 'pendidikan', kind: 'out', amount: 890000 },
  // Agustus 2026
  { id: 't-0801', date: '2026-08-01', desc: 'Gaji bulanan', cat: 'gaji', kind: 'in', amount: 5200000 },
  { id: 't-0802', date: '2026-08-10', desc: 'Belanja dan makan', cat: 'belanja', kind: 'out', amount: 2050000 },
  { id: 't-0803', date: '2026-08-08', desc: 'Cicilan motor', cat: 'cicilan', kind: 'out', amount: 1200000 },
  { id: 't-0804', date: '2026-08-18', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 980000 },
  { id: 't-0805', date: '2026-08-22', desc: 'Listrik, air, internet, transport', cat: 'listrik', kind: 'out', amount: 1050000 },
  { id: 't-0806', date: '2026-08-28', desc: 'Sekolah, kesehatan, lain-lain', cat: 'pendidikan', kind: 'out', amount: 760000 },
  // Juli 2026
  { id: 't-0701', date: '2026-07-01', desc: 'Gaji bulanan', cat: 'gaji', kind: 'in', amount: 5000000 },
  { id: 't-0702', date: '2026-07-10', desc: 'Belanja dan makan', cat: 'belanja', kind: 'out', amount: 1900000 },
  { id: 't-0703', date: '2026-07-08', desc: 'Cicilan motor', cat: 'cicilan', kind: 'out', amount: 1200000 },
  { id: 't-0704', date: '2026-07-15', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 1100000 },
  { id: 't-0705', date: '2026-07-20', desc: 'Listrik, air, internet, transport', cat: 'listrik', kind: 'out', amount: 1080000 },
  { id: 't-0706', date: '2026-07-27', desc: 'Sekolah, kesehatan, hiburan', cat: 'pendidikan', kind: 'out', amount: 940000 },
  // Juni 2026
  { id: 't-0601', date: '2026-06-01', desc: 'Gaji bulanan', cat: 'gaji', kind: 'in', amount: 5000000 },
  { id: 't-0602', date: '2026-06-10', desc: 'Belanja dan makan', cat: 'belanja', kind: 'out', amount: 1750000 },
  { id: 't-0603', date: '2026-06-08', desc: 'Cicilan motor', cat: 'cicilan', kind: 'out', amount: 1200000 },
  { id: 't-0604', date: '2026-06-15', desc: 'Jualan gorengan', cat: 'jualan', kind: 'in', amount: 900000 },
  { id: 't-0605', date: '2026-06-20', desc: 'Listrik, air, internet, transport', cat: 'listrik', kind: 'out', amount: 990000 },
  { id: 't-0606', date: '2026-06-26', desc: 'Sekolah, kesehatan, lain-lain', cat: 'pendidikan', kind: 'out', amount: 810000 },
];

const KEY = 'dompet-rumah-v1';

function seed() {
  return {
    tx: SEED_TX.map((t) => ({ ...t })),
    budgets: { ...DEFAULT_BUDGETS },
    goals: DEFAULT_GOALS.map((g) => ({ ...g })),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const data = JSON.parse(raw);
    if (!Array.isArray(data.tx) || !data.budgets || !Array.isArray(data.goals)) return seed();
    return data;
  } catch {
    return seed();
  }
}

let state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau dimatikan: data tetap hidup di memori sesi ini.
  }
}

export function resetAll() {
  state = seed();
  save();
}

export const getTx = () => state.tx;
export const getBudgets = () => state.budgets;
export const getGoals = () => state.goals;

export function addTx(tx) {
  const id = 't-u' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  state.tx.push({ id, ...tx });
  save();
  return id;
}

export function updateTx(id, patch) {
  const tx = state.tx.find((t) => t.id === id);
  if (!tx) return false;
  Object.assign(tx, patch);
  save();
  return true;
}

export function deleteTx(id) {
  const i = state.tx.findIndex((t) => t.id === id);
  if (i < 0) return false;
  state.tx.splice(i, 1);
  save();
  return true;
}

export function setBudget(catId, amount) {
  state.budgets[catId] = Math.max(0, Math.round(amount) || 0);
  save();
}

export function addToGoal(id, amount) {
  const g = state.goals.find((x) => x.id === id);
  if (!g) return false;
  g.saved = Math.max(0, g.saved + amount);
  save();
  return true;
}

export function addGoal(name, target) {
  const id = 'g-u' + Date.now().toString(36);
  state.goals.push({ id, name, target: Math.max(1, Math.round(target) || 1), saved: 0, note: 'Tujuan baru keluarga.' });
  save();
  return id;
}

// ---- Hitungan ----

export const monthKey = (dateStr) => dateStr.slice(0, 7);
export const txOfMonth = (key) => state.tx.filter((t) => monthKey(t.date) === key);

export function monthTotals(key) {
  let income = 0;
  let spent = 0;
  for (const t of txOfMonth(key)) {
    if (t.kind === 'in') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, left: income - spent };
}

export function spentByCategory(key) {
  const out = new Map();
  for (const t of txOfMonth(key)) {
    if (t.kind !== 'out') continue;
    out.set(t.cat, (out.get(t.cat) || 0) + t.amount);
  }
  return outCategories()
    .map((c) => ({ ...c, spent: out.get(c.id) || 0, budget: state.budgets[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent);
}

export function lastMonths(n, endKey) {
  const [y, m] = endKey.split('-').map(Number);
  const keys = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(y, m - 1 - i, 1);
    keys.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  return keys;
}

export const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function monthLabel(key) {
  const [y, m] = key.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

export function shiftMonth(key, delta) {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function formatRp(n) {
  return 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${MONTH_NAMES[m - 1]} ${y}`;
}

export const CURRENT_MONTH = '2026-11';

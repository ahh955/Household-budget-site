// Dompet Rumah — app.js
// Router hash + semua interaksi: ganti bulan, filter, tambah/ubah/hapus
// transaksi, ubah anggaran, tambah tabungan dan tujuan baru.

import {
  CURRENT_MONTH, addGoal, addToGoal, addTx, deleteTx, setBudget,
  shiftMonth, updateTx,
} from './data.js';
import { renderBudgets, renderDashboard, renderGoals, renderTransactions, filteredTx, txResultsHtml } from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('[data-route]');

let month = CURRENT_MONTH;
let note = '';
let filter = { q: '', cat: '', kind: '' };
let editing = null;

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transaksi')) return 'transaksi';
  if (hash.startsWith('#/anggaran')) return 'anggaran';
  if (hash.startsWith('#/tujuan')) return 'tujuan';
  return 'dashboard';
}

function render() {
  const r = route();
  navLinks.forEach((a) => {
    const on = (r === 'dashboard' && a.dataset.route === 'dashboard')
      || (r === 'transaksi' && a.dataset.route === 'transaksi')
      || (r === 'anggaran' && a.dataset.route === 'anggaran')
      || (r === 'tujuan' && a.dataset.route === 'tujuan');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (r === 'transaksi') app.innerHTML = renderTransactions(month, note, filter, editing);
  else if (r === 'anggaran') app.innerHTML = renderBudgets(month, note);
  else if (r === 'tujuan') app.innerHTML = renderGoals(note);
  else app.innerHTML = renderDashboard(month, note);
  note = '';
  window.scrollTo(0, 0);
}

function rerender(msg) {
  note = msg || '';
  render();
}

// ---- Kejadian di seluruh aplikasi (delegasi) ----

document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'prev-month') {
    month = shiftMonth(month, -1);
    editing = null;
    render();
  } else if (action === 'next-month') {
    if (month < CURRENT_MONTH) {
      month = shiftMonth(month, 1);
      editing = null;
      render();
    }
  } else if (action === 'cancel-edit') {
    editing = null;
    render();
  } else if (action === 'edit-tx') {
    editing = btn.dataset.id;
    render();
    const form = document.getElementById('tx-form');
    if (form) form.scrollIntoView({ block: 'start' });
  } else if (action === 'delete-tx') {
    const id = btn.dataset.id;
    if (deleteTx(id)) {
      if (editing === id) editing = null;
      rerender('Transaksi dihapus.');
    }
  }
});

document.addEventListener('submit', (ev) => {
  const form = ev.target;
  ev.preventDefault();
  if (form.id === 'tx-form') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')));
    const date = String(data.get('date'));
    const desc = String(data.get('desc')).trim();
    if (!desc || !date || !(amount > 0)) {
      rerender('Lengkapi tanggal, keterangan, dan jumlah yang benar.');
      return;
    }
    const tx = {
      date,
      desc,
      cat: String(data.get('cat')),
      kind: String(data.get('kind')),
      amount,
    };
    if (editing) {
      updateTx(editing, tx);
      editing = null;
      rerender('Transaksi diubah.');
    } else {
      addTx(tx);
      rerender('Transaksi ditambahkan.');
    }
  } else if (form.classList.contains('budget-form')) {
    const amount = Math.round(Number(new FormData(form).get('amount')));
    setBudget(form.dataset.cat, amount);
    rerender('Anggaran disimpan.');
  } else if (form.classList.contains('goal-form')) {
    const amount = Math.round(Number(new FormData(form).get('amount')));
    if (amount > 0) {
      addToGoal(form.dataset.goal, amount);
      rerender('Tabungan ditambahkan.');
    } else {
      rerender('Masukkan jumlah tabungan yang benar.');
    }
  } else if (form.id === 'goal-new-form') {
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const target = Math.round(Number(data.get('target')));
    if (!name || !(target > 0)) {
      rerender('Lengkapi nama dan target tujuan.');
      return;
    }
    addGoal(name, target);
    rerender(`Tujuan "${name}" dibuat.`);
  }
});

// Filter transaksi: ketik langsung menyaring, tanpa tombol.
document.addEventListener('input', (ev) => {
  const el = ev.target;
  if (el.id === 'filter-q') {
    filter.q = el.value;
    refreshTxTable();
  }
});

document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.id === 'filter-cat') {
    filter.cat = el.value;
    refreshTxTable();
  } else if (el.id === 'filter-kind') {
    filter.kind = el.value;
    refreshTxTable();
  }
});

function refreshTxTable() {
  // Hanya bagian hasil yang digambar ulang: kolom filter tetap fokus,
  // halaman tidak melompat ke atas.
  if (route() !== 'transaksi') return;
  const box = document.getElementById('tx-results');
  if (!box) return;
  const { rows, totals, total } = filteredTx(month, filter);
  box.innerHTML = txResultsHtml(rows, totals);
  const heading = box.closest('section').querySelector('h2');
  if (heading) heading.textContent = `Daftar Transaksi — ${rows.length} dari ${total}`;
}

window.addEventListener('hashchange', () => {
  editing = null;
  render();
});

render();

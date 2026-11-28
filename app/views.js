// Dompet Rumah — views.js
// Setiap halaman adalah satu fungsi render yang mengembalikan HTML.
// Semua angka dihitung dari data.js; tidak ada angka yang ditulis tangan.

import {
  CURRENT_MONTH, MONTH_NAMES, categoryById, formatDate, formatRp, getBudgets,
  getGoals, getTx, lastMonths, monthLabel, monthTotals, shiftMonth, spentByCategory,
  txOfMonth,
} from './data.js';
import { categoryBars, splitDonut, trendColumns } from './charts.js';

function monthNav(month) {
  return `<div class="month-nav" role="group" aria-label="Pilih bulan">
    <button type="button" data-action="prev-month" aria-label="Bulan sebelumnya">&larr;</button>
    <strong>${monthLabel(month)}</strong>
    <button type="button" data-action="next-month" aria-label="Bulan berikutnya" ${month >= CURRENT_MONTH ? 'disabled' : ''}>&rarr;</button>
  </div>`;
}

function toast(msg) {
  return msg ? `<p class="toast" role="status">${msg}</p>` : '';
}

// ---- Dashboard ----

export function renderDashboard(month, note) {
  const { income, spent, left } = monthTotals(month);
  const cats = spentByCategory(month);
  const top = cats.filter((c) => c.spent > 0);
  const over = cats.filter((c) => c.budget > 0 && c.spent > c.budget);
  const budgets = getBudgets();
  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0);
  const budgetPct = totalBudget > 0 ? Math.min(100, Math.round((spent / totalBudget) * 100)) : 0;
  const savedThisMonth = Math.max(0, left);
  const goals = getGoals();
  const goalSaved = goals.reduce((a, g) => a + g.saved, 0);
  const goalTarget = goals.reduce((a, g) => a + g.target, 0);
  const goalPct = goalTarget > 0 ? Math.round((goalSaved / goalTarget) * 100) : 0;

  const keys = lastMonths(6, month);
  const trend = keys.map((k) => {
    const t = monthTotals(k);
    const [, m] = k.split('-').map(Number);
    return { ...t, short: MONTH_NAMES[m - 1].slice(0, 3) };
  });
  const recent = txOfMonth(month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);

  return `
  <section class="page-head">
    <div>
      <h1>Ringkasan Anggaran</h1>
      <p class="lede">Uang masuk, uang keluar, dan sisa bulan ini — semuanya di satu layar.</p>
    </div>
    ${monthNav(month)}
  </section>
  ${toast(note)}
  <section class="stat-grid" aria-label="Ringkasan bulan ini">
    <article class="stat in"><span>Pemasukan</span><strong>${formatRp(income)}</strong><small>${txOfMonth(month).filter((t) => t.kind === 'in').length} pemasukan bulan ini</small></article>
    <article class="stat out"><span>Pengeluaran</span><strong>${formatRp(spent)}</strong><small>${budgetPct}% dari total anggaran ${formatRp(totalBudget)}</small></article>
    <article class="stat left"><span>Sisa Uang</span><strong>${formatRp(left)}</strong><small>${left >= 0 ? 'Masih dalam anggaran' : 'Pengeluaran melebihi pemasukan!'}</small></article>
    <article class="stat goal"><span>Tabungan Tujuan</span><strong>${formatRp(goalSaved)}</strong><small>${goalPct}% dari target ${formatRp(goalTarget)}</small></article>
  </section>
  ${over.length ? `<p class="warn" role="alert">Melebihi anggaran: ${over.map((c) => `${c.label} (${formatRp(c.spent)} dari ${formatRp(c.budget)})`).join(', ')}. Lihat halaman <a href="#/anggaran">Anggaran</a>.</p>` : ''}
  <div class="two-col">
    <section class="card">
      <h2>Pengeluaran per Kategori</h2>
      <p class="hint">Bulan ${monthLabel(month)} — ${top.length} kategori terpakai.</p>
      ${top.length ? categoryBars(top) : '<p class="empty">Belum ada pengeluaran bulan ini.</p>'}
    </section>
    <section class="card">
      <h2>Pemasukan vs Pengeluaran</h2>
      <div class="donut-wrap">
        ${splitDonut(income, spent)}
        <ul class="legend">
          <li><i class="dot in"></i>Pemasukan <strong>${formatRp(income)}</strong></li>
          <li><i class="dot out"></i>Pengeluaran <strong>${formatRp(spent)}</strong></li>
          <li><i class="dot left"></i>Sisa <strong>${formatRp(savedThisMonth)}</strong></li>
        </ul>
      </div>
      <h2 class="trend-title">Tren 6 Bulan Terakhir</h2>
      ${trendColumns(trend)}
      <p class="legend-line"><i class="dot in"></i> Pemasukan &nbsp; <i class="dot out"></i> Pengeluaran</p>
    </section>
  </div>
  <section class="card">
    <h2>Transaksi Terakhir</h2>
    ${recent.length ? `<ul class="tx-list">${recent.map((t) => {
      const c = categoryById(t.cat);
      return `<li><span class="tx-date">${formatDate(t.date)}</span><span class="tx-desc">${t.desc}</span><span class="tx-cat">${c.label}</span><span class="tx-amount ${t.kind}">${t.kind === 'in' ? '+' : '−'} ${formatRp(t.amount)}</span></li>`;
    }).join('')}</ul>` : '<p class="empty">Belum ada transaksi bulan ini.</p>'}
    <p><a class="btn" href="#/transaksi">Lihat semua transaksi &rarr;</a></p>
  </section>`;
}

// ---- Transaksi ----

export function renderTransactions(month, note, filter, editing) {
  const { rows, totals, total } = filteredTx(month, filter);
  const edit = editing ? getTx().find((t) => t.id === editing) : null;

  const catOptions = ['belanja', 'makanan', 'transport', 'listrik', 'internet', 'kesehatan', 'pendidikan', 'hiburan', 'cicilan', 'lainnya', 'gaji', 'jualan', 'pemasukan-lain']
    .map((id) => `<option value="${id}" ${edit && edit.cat === id ? 'selected' : ''}>${categoryById(id).label}</option>`)
    .join('');

  return `
  <section class="page-head">
    <div>
      <h1>Transaksi</h1>
      <p class="lede">Catat setiap uang masuk dan keluar. Semua yang ada di sini dihitung ke ringkasan.</p>
    </div>
    ${monthNav(month)}
  </section>
  ${toast(note)}
  <section class="card">
    <h2>${edit ? 'Ubah Transaksi' : 'Tambah Transaksi'}</h2>
    <form id="tx-form" data-editing="${edit ? edit.id : ''}">
      <div class="form-grid">
        <label>Tanggal<input type="date" name="date" required value="${edit ? edit.date : month + '-28'}"></label>
        <label>Keterangan<input type="text" name="desc" required maxlength="80" placeholder="cth. Belanja pasar mingguan" value="${edit ? edit.desc : ''}"></label>
        <label>Jenis
          <select name="kind">
            <option value="out" ${!edit || edit.kind === 'out' ? 'selected' : ''}>Pengeluaran</option>
            <option value="in" ${edit && edit.kind === 'in' ? 'selected' : ''}>Pemasukan</option>
          </select>
        </label>
        <label>Kategori<select name="cat">${catOptions}</select></label>
        <label>Jumlah (Rp)<input type="number" name="amount" required min="1000" step="1000" placeholder="50000" value="${edit ? edit.amount : ''}"></label>
      </div>
      <div class="form-actions">
        <button class="btn primary" type="submit">${edit ? 'Simpan Perubahan' : 'Tambah Transaksi'}</button>
        ${edit ? '<button class="btn" type="button" data-action="cancel-edit">Batal</button>' : ''}
      </div>
    </form>
  </section>
  <section class="card">
    <h2>Daftar Transaksi — ${rows.length} dari ${total}</h2>
    <div class="filter-row">
      <label>Cari <input type="search" id="filter-q" placeholder="Cari keterangan..." value="${filter.q || ''}"></label>
      <label>Kategori
        <select id="filter-cat">
          <option value="">Semua kategori</option>
          ${['belanja', 'makanan', 'transport', 'listrik', 'internet', 'kesehatan', 'pendidikan', 'hiburan', 'cicilan', 'lainnya', 'gaji', 'jualan', 'pemasukan-lain'].map((id) => `<option value="${id}" ${filter.cat === id ? 'selected' : ''}>${categoryById(id).label}</option>`).join('')}
        </select>
      </label>
      <label>Jenis
        <select id="filter-kind">
          <option value="">Semua</option>
          <option value="in" ${filter.kind === 'in' ? 'selected' : ''}>Pemasukan</option>
          <option value="out" ${filter.kind === 'out' ? 'selected' : ''}>Pengeluaran</option>
        </select>
      </label>
    </div>
    <div id="tx-results">${txResultsHtml(rows, totals)}</div>
  </section>`;
}

export function filteredTx(month, filter) {
  const all = txOfMonth(month).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const q = (filter.q || '').trim().toLowerCase();
  const rows = all.filter((t) => {
    if (filter.cat && t.cat !== filter.cat) return false;
    if (filter.kind && t.kind !== filter.kind) return false;
    if (q && !t.desc.toLowerCase().includes(q)) return false;
    return true;
  });
  const totals = rows.reduce((acc, t) => {
    if (t.kind === 'in') acc.in += t.amount; else acc.out += t.amount;
    return acc;
  }, { in: 0, out: 0 });
  return { rows, totals, total: all.length };
}

export function txResultsHtml(rows, totals) {
  return `<p class="totals-line">Masuk: <strong class="in">${formatRp(totals.in)}</strong> &nbsp;·&nbsp; Keluar: <strong class="out">${formatRp(totals.out)}</strong> &nbsp;·&nbsp; Selisih: <strong>${formatRp(totals.in - totals.out)}</strong></p>
  ${txTableHtml(rows)}`;
}

export function txTableHtml(rows) {
  if (!rows.length) return '<p class="empty">Tidak ada transaksi yang cocok dengan filter.</p>';
  return `<table class="tx-table">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead>
      <tbody>${rows.map((t) => {
        const c = categoryById(t.cat);
        return `<tr>
          <td>${formatDate(t.date)}</td>
          <td>${t.desc}</td>
          <td><span class="pill" style="--pill:${c.color}">${c.label}</span></td>
          <td class="num ${t.kind}">${t.kind === 'in' ? '+' : '−'} ${formatRp(t.amount)}</td>
          <td class="row-actions">
            <button type="button" data-action="edit-tx" data-id="${t.id}">Ubah</button>
            <button type="button" data-action="delete-tx" data-id="${t.id}">Hapus</button>
          </td>
        </tr>`;
      }).join('')}</tbody>
    </table>`;
}

// ---- Anggaran ----

export function renderBudgets(month, note) {
  const cats = spentByCategory(month);
  const totalBudget = cats.reduce((a, c) => a + c.budget, 0);
  const totalSpent = cats.reduce((a, c) => a + c.spent, 0);
  const totalPct = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  return `
  <section class="page-head">
    <div>
      <h1>Anggaran Bulanan</h1>
      <p class="lede">Tetapkan batas belanja tiap kategori. Bar akan penuh saat pengeluaran mendekati batas.</p>
    </div>
    ${monthNav(month)}
  </section>
  ${toast(note)}
  <section class="card">
    <h2>Total Anggaran ${monthLabel(month)}</h2>
    <p class="big-total">Terpakai <strong>${formatRp(totalSpent)}</strong> dari <strong>${formatRp(totalBudget)}</strong> (${totalPct}%)</p>
    <div class="progress big"><span style="width:${Math.min(100, totalPct)}%"></span></div>
    <p class="hint">Sisa anggaran bulan ini: <strong>${formatRp(Math.max(0, totalBudget - totalSpent))}</strong>. Ubah angka anggaran di bawah, lalu tekan Simpan.</p>
  </section>
  <div class="budget-grid">
    ${cats.map((c) => {
      const pct = c.budget > 0 ? Math.round((c.spent / c.budget) * 100) : 0;
      const over = c.budget > 0 && c.spent > c.budget;
      return `<article class="card budget-card ${over ? 'over' : ''}">
        <h3><span class="swatch" style="background:${c.color}"></span>${c.label}</h3>
        <p class="budget-figures"><strong>${formatRp(c.spent)}</strong> dari ${formatRp(c.budget)}</p>
        <div class="progress"><span style="width:${Math.min(100, pct)}%"></span></div>
        <p class="budget-state">${over ? `Melebihi ${formatRp(c.spent - c.budget)}` : `${pct}% terpakai · sisa ${formatRp(Math.max(0, c.budget - c.spent))}`}</p>
        <form class="budget-form" data-cat="${c.id}">
          <label>Anggaran baru (Rp)<input type="number" name="amount" min="0" step="5000" value="${c.budget}" required></label>
          <button class="btn primary" type="submit">Simpan</button>
        </form>
      </article>`;
    }).join('')}
  </div>`;
}

// ---- Tujuan ----

export function renderGoals(note) {
  const goals = getGoals();
  const totalSaved = goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = goals.reduce((a, g) => a + g.target, 0);
  const pct = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  return `
  <section class="page-head">
    <div>
      <h1>Tujuan Menabung</h1>
      <p class="lede">Sisihkan sedikit demi sedikit. Setiap tujuan punya target dan jejak kemajuannya.</p>
    </div>
  </section>
  ${toast(note)}
  <section class="card">
    <h2>Semua Tujuan</h2>
    <p class="big-total">Terkumpul <strong>${formatRp(totalSaved)}</strong> dari <strong>${formatRp(totalTarget)}</strong> (${pct}%)</p>
    <div class="progress big"><span style="width:${Math.min(100, pct)}%"></span></div>
  </section>
  <div class="goal-grid">
    ${goals.map((g) => {
      const p = g.target > 0 ? Math.round((g.saved / g.target) * 100) : 0;
      const left = Math.max(0, g.target - g.saved);
      return `<article class="card goal-card">
        <h3>${g.name}</h3>
        <p class="goal-note">${g.note}</p>
        <p class="budget-figures"><strong>${formatRp(g.saved)}</strong> dari ${formatRp(g.target)}</p>
        <div class="progress"><span style="width:${Math.min(100, p)}%"></span></div>
        <p class="budget-state">${p}% tercapai · ${left > 0 ? `kurang ${formatRp(left)}` : 'Target tercapai!'}</p>
        <form class="goal-form" data-goal="${g.id}">
          <label>Tambah tabungan (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="100000" required></label>
          <button class="btn primary" type="submit">Tambah</button>
        </form>
      </article>`;
    }).join('')}
  </div>
  <section class="card">
    <h2>Buat Tujuan Baru</h2>
    <form id="goal-new-form">
      <div class="form-grid">
        <label>Nama tujuan<input type="text" name="name" required maxlength="60" placeholder="cth. Biaya sekolah anak"></label>
        <label>Target (Rp)<input type="number" name="target" required min="10000" step="10000" placeholder="5000000"></label>
      </div>
      <div class="form-actions"><button class="btn primary" type="submit">Buat Tujuan</button></div>
    </form>
  </section>`;
}

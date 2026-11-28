// Dompet Rumah — charts.js
// Semua grafik digambar sebagai SVG inline dari data, tanpa pustaka luar.
// Setiap fungsi mengembalikan string SVG yang siap dimasukkan ke halaman.

import { formatRp } from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Batang horizontal: pengeluaran per kategori, diurutkan dari yang terbesar.
export function categoryBars(rows, maxLabel = 0) {
  const max = Math.max(...rows.map((r) => r.spent), 1);
  const width = 640;
  const barH = 26;
  const gap = 12;
  const height = rows.length * (barH + gap) + 8;
  const labelW = 150;
  const valueW = 96;
  const trackX = labelW + 10;
  const trackW = width - trackX - valueW - 8;
  let parts = [`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Pengeluaran per kategori">`];
  rows.forEach((r, i) => {
    const y = 8 + i * (barH + gap);
    const w = Math.max(2, Math.round((r.spent / max) * trackW));
    const over = r.budget > 0 && r.spent > r.budget;
    parts.push(
      `<text x="0" y="${y + 17}" class="chart-label">${esc(r.label)}</text>`,
      `<rect x="${trackX}" y="${y}" width="${trackW}" height="${barH}" rx="6" class="chart-track"/>`,
      `<rect x="${trackX}" y="${y}" width="${w}" height="${barH}" rx="6" fill="${r.color}" class="${over ? 'chart-bar-over' : ''}"/>`,
      `<text x="${trackX + trackW + 8}" y="${y + 17}" class="chart-value">${formatRp(r.spent)}</text>`,
    );
  });
  parts.push('</svg>');
  return parts.join('');
}

// Donat: pemasukan vs pengeluaran bulan berjalan.
export function splitDonut(income, spent) {
  const total = income + spent || 1;
  const spentShare = spent / total;
  const r = 62;
  const c = 2 * Math.PI * r;
  const spentLen = spentShare * c;
  const pct = Math.round(spentShare * 100);
  return `<svg viewBox="0 0 180 180" role="img" aria-label="Pemasukan lawan pengeluaran" class="donut">
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#1e5c46" stroke-width="26"/>
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#d96c3f" stroke-width="26"
      stroke-dasharray="${spentLen.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 90 90)"/>
    <text x="90" y="86" text-anchor="middle" class="donut-pct">${pct}%</text>
    <text x="90" y="106" text-anchor="middle" class="donut-sub">terpakai</text>
  </svg>`;
}

// Kolom tren: pemasukan dan pengeluaran 6 bulan terakhir.
export function trendColumns(months) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent]), 1);
  const width = 640;
  const height = 210;
  const base = 178;
  const top = 14;
  const groupW = width / months.length;
  const colW = Math.min(30, (groupW - 24) / 2);
  let parts = [`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Tren enam bulan terakhir">`];
  months.forEach((m, i) => {
    const cx = i * groupW + groupW / 2;
    const inH = Math.max(2, Math.round(((base - top) * m.income) / max));
    const outH = Math.max(2, Math.round(((base - top) * m.spent) / max));
    const xIn = cx - colW - 3;
    const xOut = cx + 3;
    parts.push(
      `<rect x="${xIn}" y="${base - inH}" width="${colW}" height="${inH}" rx="4" fill="#1e5c46"/>`,
      `<rect x="${xOut}" y="${base - outH}" width="${colW}" height="${outH}" rx="4" fill="#d96c3f"/>`,
      `<text x="${cx}" y="${base + 18}" text-anchor="middle" class="chart-label">${esc(m.short)}</text>`,
      `<text x="${cx}" y="${base - Math.max(inH, outH) - 6}" text-anchor="middle" class="chart-value">${formatRp(m.spent)}</text>`,
    );
  });
  parts.push(`<line x1="0" y1="${base}" x2="${width}" y2="${base}" class="chart-axis"/>`);
  parts.push('</svg>');
  return parts.join('');
}

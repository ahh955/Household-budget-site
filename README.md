# Dompet Rumah — Anggaran Keluarga

[![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ahh955/Household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ahh955/Household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga berbahasa Indonesia, angka rupiah asli — dashboard, transaksi, anggaran, dan tujuan tabungan. Semua berjalan tanpa jaringan: file statis di `app/`, grafik SVG inline, data tersimpan di localStorage.

Entry untuk bounty make.fun [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## Isi

- `app/` — situs statis (index.html, app.js, views.js, charts.js, data.js, style.css, favicon.svg)
- `screenshots/` — 4 tangkapan layar hasil render (dashboard, transaksi, anggaran, tampilan telepon)
- `main.ts` — entrypoint: menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json`
- `vendor/makefun-frontend.ts` — pustaka make.fun (jangan diubah)

## Menjalankan lokal

Buka `app/index.html` di browser, atau jalankan `node main.ts` (dengan `MAKEFUN_OUTPUT_DIR=out` di luar grader) untuk menghasilkan output + dossier.

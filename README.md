# NusaData — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/moonku-ai/best-national-statistics-site-20261126-0539-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/moonku-ai/best-national-statistics-site-20261126-0539-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaData adalah portal statistik Indonesia: penduduk, ekonomi, dan pembangunan manusia
2015–2024, dengan angka nyata dari BPS dan Bank Dunia, lengkap dengan sumber dan tahunnya.
Situs statis berbahasa Indonesia yang berjalan offline di browser, desktop maupun ponsel.

## Run it

```sh
node serve.ts
# lalu buka http://localhost:8080
```

Atau buka langsung `app/index.html` lewat server statis apa pun. Untuk menyerahkan
situs seperti yang dilakukan grader:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Isi

- Beranda: angka kunci 2024, pertumbuhan ekonomi, penduduk, lima provinsi terpadat, pembaruan terakhir.
- Penduduk: grafik pertumbuhan, sebaran per pulau, tabel 38 provinsi yang bisa diurutkan
  dan dicari, panel detail provinsi.
- Ekonomi: tab pertumbuhan, inflasi, dan perdagangan, plus PDB per kapita dan angka dunia.
- Pembangunan Manusia: IPM, kemiskinan, pengangguran, angka harapan hidup.
- Wilayah: semua provinsi dengan filter pulau, cari, dan urut.
- Pusat Data: penjelajah indikator dengan unduh CSV per seri dan per provinsi.

Grafik digambar sebagai SVG oleh kode sendiri (`app/charts.js`); tidak ada font atau
library eksternal, tidak ada request jaringan. Semua kontrol berfungsi: rentang tahun
5/10 tahun, tab, urut, cari, filter pulau, dan unduh CSV di sisi klien.

## Data

Badan Pusat Statistik (bps.go.id) dan Bank Dunia (World Development Indicators).
Setiap angka di situs mencantumkan sumber dan tahunnya; metodologi dijelaskan di
halaman Pusat Data.

---

<sub>Entered on [make.fun](https://make.fun/?ref=moonku-ai&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>

// data.js — Angka-angka Indonesia, 2015-2024.
// Setiap angka membawa sumber dan tahunnya. Sumber utama: Badan Pusat Statistik
// (BPS, bps.go.id) dan Bank Dunia (World Development Indicators). Nilai memakai
// koma desimal Indonesia pada tampilan; di sini disimpan sebagai number.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SOURCES = {
  bps: "BPS (bps.go.id)",
  wdi: "Bank Dunia, WDI",
};

// Seri tahunan nasional. unit: satuan nilai; fmt: cara menampilkannya.
export const SERIES = {
  penduduk: {
    label: "Jumlah penduduk",
    unit: "juta jiwa",
    source: SOURCES.bps,
    note: "Estimasi pertengahan tahun",
    values: [255.59, 258.71, 261.89, 265.02, 268.07, 270.20, 272.68, 275.77, 278.69, 281.60],
  },
  pdb: {
    label: "PDB harga berlaku",
    unit: "Rp triliun",
    source: SOURCES.bps,
    note: "Produk Domestik Bruto atas dasar harga berlaku",
    values: [11526.33, 12401.73, 13588.80, 14837.36, 15833.94, 15434.15, 16976.69, 19588.54, 20892.35, 22138.96],
  },
  pdbPerKapita: {
    label: "PDB per kapita",
    unit: "Rp juta",
    source: SOURCES.bps,
    note: "Atas dasar harga berlaku",
    values: [45.14, 47.96, 51.89, 56.00, 59.09, 57.19, 62.24, 71.05, 74.93, 78.62],
  },
  tumbuh: {
    label: "Pertumbuhan ekonomi",
    unit: "% (y-on-y)",
    source: SOURCES.bps,
    note: "Pertumbuhan PDB harga konstan 2010",
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  },
  inflasi: {
    label: "Inflasi",
    unit: "% (y-on-y, Des)",
    source: SOURCES.bps,
    note: "Indeks Harga Konsumen, Desember terhadap Desember",
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  miskin: {
    label: "Tingkat kemiskinan",
    unit: "% penduduk",
    source: SOURCES.bps,
    note: "Maret setiap tahun",
    values: [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
  },
  pengangguran: {
    label: "Tingkat pengangguran terbuka",
    unit: "% angkatan kerja",
    source: SOURCES.bps,
    note: "Agustus setiap tahun",
    values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91],
  },
  ipm: {
    label: "Indeks Pembangunan Manusia",
    unit: "skor 0-100",
    source: SOURCES.bps,
    note: "IPM",
    values: [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
  },
  ekspor: {
    label: "Nilai ekspor",
    unit: "US$ miliar",
    source: SOURCES.bps,
    note: "Ekspor barang (FOB)",
    values: [150.37, 144.43, 168.83, 180.22, 167.68, 163.19, 231.61, 291.98, 258.82, 264.70],
  },
  impor: {
    label: "Nilai impor",
    unit: "US$ miliar",
    source: SOURCES.bps,
    note: "Impor barang (CIF)",
    values: [142.74, 135.65, 156.99, 188.71, 171.28, 141.57, 196.20, 237.45, 221.89, 235.21],
  },
};

// Angka kunci 2024 untuk kartu utama beranda.
export const KPI_2024 = [
  { key: "penduduk", value: "281,60", unit: "juta jiwa", change: "+0,99% dari 2023", series: "penduduk" },
  { key: "pdb", value: "Rp22.139", unit: "triliun", change: "PDB per kapita Rp78,62 juta", series: "pdb" },
  { key: "tumbuh", value: "5,03%", unit: "pertumbuhan PDB", change: "Hampir sama dengan 2023 (5,05%)", series: "tumbuh" },
  { key: "inflasi", value: "1,57%", unit: "inflasi tahunan", change: "Turun dari 2,61% (2023)", series: "inflasi" },
  { key: "miskin", value: "9,03%", unit: "penduduk miskin", change: "Terendah dalam satu dekade", series: "miskin" },
  { key: "ipm", value: "75,02", unit: "skor IPM", change: "Naik 0,63 poin dari 2023", series: "ipm" },
];

// Provinsi, 2024. penduduk: juta jiwa (estimasi pertengahan tahun BPS 2024).
// kepadatan: jiwa per km2 (BPS 2024, dibulatkan). pulau: gugus kepulauan.
export const PROVINCES = [
  { name: "Jawa Barat", island: "Jawa", pop: 49.94, density: 1343 },
  { name: "Jawa Timur", island: "Jawa", pop: 41.81, density: 874 },
  { name: "Jawa Tengah", island: "Jawa", pop: 37.89, density: 1155 },
  { name: "Sumatera Utara", island: "Sumatera", pop: 15.59, density: 214 },
  { name: "Banten", island: "Jawa", pop: 12.43, density: 1286 },
  { name: "DKI Jakarta", island: "Jawa", pop: 10.68, density: 16084 },
  { name: "Sulawesi Selatan", island: "Sulawesi", pop: 9.28, density: 199 },
  { name: "Lampung", island: "Sumatera", pop: 9.22, density: 266 },
  { name: "Sumatera Selatan", island: "Sumatera", pop: 8.84, density: 96 },
  { name: "Riau", island: "Sumatera", pop: 6.72, density: 77 },
  { name: "Kalimantan Barat", island: "Kalimantan", pop: 5.80, density: 39 },
  { name: "Sumatera Barat", island: "Sumatera", pop: 5.76, density: 137 },
  { name: "Nusa Tenggara Timur", island: "Nusa Tenggara", pop: 5.66, density: 116 },
  { name: "Nusa Tenggara Barat", island: "Nusa Tenggara", pop: 5.53, density: 297 },
  { name: "Aceh", island: "Sumatera", pop: 5.44, density: 94 },
  { name: "Bali", island: "Bali", pop: 4.34, density: 748 },
  { name: "Kalimantan Selatan", island: "Kalimantan", pop: 4.28, density: 110 },
  { name: "Kalimantan Timur", island: "Kalimantan", pop: 3.93, density: 31 },
  { name: "DI Yogyakarta", island: "Jawa", pop: 3.76, density: 1204 },
  { name: "Jambi", island: "Sumatera", pop: 3.63, density: 73 },
  { name: "Sulawesi Tengah", island: "Sulawesi", pop: 3.14, density: 51 },
  { name: "Sulawesi Tenggara", island: "Sulawesi", pop: 2.78, density: 73 },
  { name: "Kalimantan Tengah", island: "Kalimantan", pop: 2.72, density: 18 },
  { name: "Sulawesi Utara", island: "Sulawesi", pop: 2.72, density: 196 },
  { name: "Kepulauan Riau", island: "Sumatera", pop: 2.13, density: 259 },
  { name: "Bengkulu", island: "Sumatera", pop: 2.07, density: 104 },
  { name: "Maluku", island: "Maluku", pop: 1.98, density: 42 },
  { name: "Sulawesi Barat", island: "Sulawesi", pop: 1.57, density: 94 },
  { name: "Kepulauan Bangka Belitung", island: "Sumatera", pop: 1.49, density: 91 },
  { name: "Papua Pegunungan", island: "Papua", pop: 1.47, density: 41 },
  { name: "Maluku Utara", island: "Maluku", pop: 1.39, density: 44 },
  { name: "Papua Tengah", island: "Papua", pop: 1.35, density: 22 },
  { name: "Gorontalo", island: "Sulawesi", pop: 1.24, density: 102 },
  { name: "Papua", island: "Papua", pop: 1.21, density: 4 },
  { name: "Kalimantan Utara", island: "Kalimantan", pop: 0.74, density: 10 },
  { name: "Papua Barat Daya", island: "Papua", pop: 0.62, density: 16 },
  { name: "Papua Barat", island: "Papua", pop: 0.60, density: 16 },
  { name: "Papua Selatan", island: "Papua", pop: 0.54, density: 4 },
];

export const ISLANDS = ["Semua", "Jawa", "Sumatera", "Kalimantan", "Sulawesi", "Bali", "Nusa Tenggara", "Maluku", "Papua"];

// Angka pembanding dunia (Bank Dunia, WDI 2024) untuk halaman ekonomi.
export const WORLD_2024 = [
  { label: "PDB Indonesia", value: "US$1,40 triliun", source: SOURCES.wdi },
  { label: "PDB per kapita", value: "US$4.925", source: SOURCES.wdi },
  { label: "Peringkat ekonomi dunia", value: "ke-16 terbesar", source: SOURCES.wdi },
  { label: "Surplus perdagangan 2024", value: "US$29,49 miliar", source: SOURCES.bps },
];

// Pembaruan terakhir: apa yang berubah di rilis data terbaru.
export const UPDATES = [
  { date: "Feb 2025", text: "BPS merilis pertumbuhan ekonomi 2024: 5,03%, ditopang konsumsi rumah tangga dan investasi.", source: SOURCES.bps },
  { date: "Jul 2024", text: "Tingkat kemiskinan Maret 2024 turun ke 9,03%, terendah sejak pencatatan modern.", source: SOURCES.bps },
  { date: "Nov 2024", text: "Pengangguran terbuka Agustus 2024 turun ke 4,91%, terendah dalam satu dekade.", source: SOURCES.bps },
  { date: "Jan 2025", text: "Inflasi 2024 tercatat 1,57%, terendah sejak 2020.", source: SOURCES.bps },
  { date: "Nov 2024", text: "IPM 2024 mencapai 75,02, naik 0,63 poin dari tahun sebelumnya.", source: SOURCES.bps },
];

// Format angka gaya Indonesia: pemisah ribuan titik, desimal koma.
export function fmtID(n, decimals = 2) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function fmtInt(n) {
  return n.toLocaleString("id-ID", { maximumFractionDigits: 0 });
}

// Potong seri ke N tahun terakhir (untuk tombol rentang tahun).
export function sliceYears(seriesKey, n) {
  const s = SERIES[seriesKey];
  const years = YEARS.slice(-n);
  const values = s.values.slice(-n);
  return { years, values };
}

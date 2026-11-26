// views.js — Router hash dan halaman-halaman NusaData.
// Setiap halaman dirender dari data.js; kontrol (rentang tahun, tab, urut, cari,
// filter pulau, unduh CSV) benar-benar mengubah tampilan, bukan pajangan.
import { YEARS, SERIES, KPI_2024, PROVINCES, ISLANDS, WORLD_2024, UPDATES, fmtID, fmtInt, sliceYears } from "./data.js";
import { lineChart, barChart, hbarChart, sparkline } from "./charts.js";

const TOTAL_POP_2024 = 281.60;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// State kecil yang hidup selama sesi: rentang tahun, tab ekonomi, urutan tabel.
const state = {
  years: 10,
  econTab: "tumbuh",
  provQuery: "",
  provSort: "pop",
  provDir: -1,
  island: "Semua",
  wilQuery: "",
  wilSort: "pop",
  wilDir: -1,
  selectedProv: null,
  dataQuery: "",
};

function rangeButtons() {
  return `<div class="range" role="group" aria-label="Rentang tahun">
    <button data-years="5" class="${state.years === 5 ? "on" : ""}">5 tahun</button>
    <button data-years="10" class="${state.years === 10 ? "on" : ""}">10 tahun</button>
  </div>`;
}

function sourceLine(source, yearText) {
  return `<p class="source">Sumber: ${esc(source)}${yearText ? `, ${esc(yearText)}` : ""}</p>`;
}

function kpiCards() {
  return `<section class="kpis" aria-label="Angka kunci 2024">` + KPI_2024.map((k) => {
    const s = SERIES[k.series];
    return `<article class="kpi">
      <h3>${esc(s.label)}</h3>
      <p class="kpi-value">${esc(k.value)} <span>${esc(k.unit)}</span></p>
      <p class="kpi-change">${esc(k.change)}</p>
      <div class="kpi-spark">${sparkline(s.values, { color: k.series === "tumbuh" || k.series === "inflasi" ? "#1E40AF" : "#16A34A" })}</div>
      ${sourceLine(s.source, "2024")}
    </article>`;
  }).join("") + `</section>`;
}

function homeView() {
  const n = state.years;
  const tumbuh = sliceYears("tumbuh", n);
  const penduduk = sliceYears("penduduk", n);
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <div>
      <h1>Indonesia dalam angka, <span>terbuka untuk semua.</span></h1>
      <p class="lede">NusaData menghimpun angka resmi tentang penduduk, ekonomi, dan pembangunan
      manusia Indonesia, lengkap dengan sumber dan tahunnya, agar siapa pun bisa
      memeriksa, membandingkan, dan mengunduhnya.</p>
      <p class="hero-meta">281,60 juta penduduk &middot; 38 provinsi &middot; Data 2015&ndash;2024 &middot; Sumber: BPS dan Bank Dunia</p>
      <p class="hero-links"><a class="btn" href="#/penduduk">Lihat penduduk</a>
      <a class="btn ghost" href="#/data">Jelajahi semua indikator</a></p>
    </div>
    <div class="hero-fact">
      <p class="fact-label">Fakta hari ini</p>
      <p class="fact-big">9,03%</p>
      <p class="fact-text">penduduk Indonesia hidup di bawah garis kemiskinan pada Maret 2024,
      angka terendah dalam satu dekade. Sepuluh tahun lalu angkanya 11,22%.</p>
      ${sourceLine(SERIES.miskin.source, "Maret 2024")}
    </div>
  </section>
  ${kpiCards()}
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><h2>Pertumbuhan ekonomi</h2>${rangeButtons()}</div>
      <p class="card-sub">PDB tumbuh 5,03% pada 2024. Kontraksi 2020 adalah dampak pandemi Covid-19.</p>
      ${lineChart(tumbuh.years, tumbuh.values, { label: "Pertumbuhan ekonomi", color: "#1E40AF", unit: "%", decimals: 2 })}
      ${sourceLine(SERIES.tumbuh.source, "2015-2024")}
    </article>
    <article class="card">
      <div class="card-head"><h2>Jumlah penduduk</h2></div>
      <p class="card-sub">Penduduk bertambah sekitar 2,6 juta jiwa setiap tahun dalam satu dekade terakhir.</p>
      ${barChart(penduduk.years, penduduk.values, { label: "Jumlah penduduk", color: "#16A34A", unit: "juta jiwa", decimals: 2 })}
      ${sourceLine(SERIES.penduduk.source, "2015-2024")}
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Lima provinsi terpadat</h2>
      <p class="card-sub">Lebih dari separuh penduduk tinggal di Pulau Jawa.</p>
      ${hbarChart(top5.map((p) => ({ label: p.name, value: p.pop })), { labelWidth: 140, unit: "juta jiwa" })}
      <p class="card-link"><a href="#/wilayah">Lihat semua 38 provinsi</a></p>
      ${sourceLine(SERIES.penduduk.source, "2024")}
    </article>
    <article class="card">
      <h2>Pembaruan terakhir</h2>
      <ul class="updates">${UPDATES.map((u) => `<li><span class="upd-date">${esc(u.date)}</span><span>${esc(u.text)}</span><span class="upd-src">${esc(u.source)}</span></li>`).join("")}</ul>
    </article>
  </section>`;
}

function provinceRows(list) {
  return list.map((p) => {
    const share = (p.pop / TOTAL_POP_2024) * 100;
    const sel = state.selectedProv === p.name ? ' class="selected"' : "";
    return `<tr data-prov="${esc(p.name)}"${sel}>
      <td>${esc(p.name)}</td><td>${esc(p.island)}</td>
      <td class="num">${fmtID(p.pop)}</td>
      <td class="num">${fmtID(share, 1)}%</td>
      <td class="num">${fmtInt(p.density)}</td></tr>`;
  }).join("");
}

function provinceTable(list, tableId, query, sortKey) {
  const sortBtn = (key, label) => `<button class="sort" data-sort="${key}" data-table="${tableId}">${label}${sortKey === key ? (state[tableId === "prov" ? "provDir" : "wilDir"] === -1 ? " ▼" : " ▲") : ""}</button>`;
  return `<div class="table-wrap"><table>
    <thead><tr>
      <th>${sortBtn("name", "Provinsi")}</th><th>${sortBtn("island", "Pulau")}</th>
      <th class="num">${sortBtn("pop", "Penduduk (juta)")}</th>
      <th class="num">${sortBtn("share", "Pangsa")}</th>
      <th class="num">${sortBtn("density", "Kepadatan (jiwa/km²)")}</th>
    </tr></thead>
    <tbody>${provinceRows(list)}</tbody></table></div>`;
}

function filterProvinces(query, island, sortKey, dir) {
  let list = PROVINCES.filter((p) =>
    (island === "Semua" || p.island === island) &&
    p.name.toLowerCase().includes(query.toLowerCase()));
  const key = (p) => sortKey === "share" ? p.pop / TOTAL_POP_2024 : sortKey === "name" || sortKey === "island" ? p[sortKey] : p[sortKey];
  list.sort((a, b) => {
    const ka = key(a), kb = key(b);
    const cmp = typeof ka === "string" ? ka.localeCompare(kb, "id") : ka - kb;
    return cmp * dir;
  });
  return list;
}

function pendudukView() {
  const n = state.years;
  const s = sliceYears("penduduk", n);
  const list = filterProvinces(state.provQuery, "Semua", state.provSort, state.provDir);
  const sel = PROVINCES.find((p) => p.name === state.selectedProv);
  return `
  <section class="page-head">
    <h1>Penduduk</h1>
    <p class="lede">Indonesia berpenduduk 281,60 juta jiwa pada 2024, negara keempat terpadat di dunia.
    Pertumbuhannya melambat: 1,25% per tahun pada 2010&ndash;2020 menjadi 0,99% pada 2023&ndash;2024.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><h2>Pertumbuhan penduduk</h2>${rangeButtons()}</div>
      ${lineChart(s.years, s.values, { label: "Jumlah penduduk", color: "#1E40AF", unit: "juta jiwa", decimals: 2 })}
      ${sourceLine(SERIES.penduduk.source, "2015-2024")}
    </article>
    <article class="card">
      <h2>Di mana penduduk tinggal</h2>
      <p class="card-sub">Jawa menampung 56,1% penduduk di 6,6% luas daratan. Jakarta adalah provinsi
      terpadat: 16.084 jiwa per km², lebih dari 400 kali lipat Kalimantan Tengah.</p>
      ${hbarChart(
        ["Jawa", "Sumatera", "Sulawesi", "Kalimantan", "Nusa Tenggara", "Maluku", "Papua", "Bali"].map((isl) => ({
          label: isl,
          value: PROVINCES.filter((p) => p.island === isl).reduce((a, p) => a + p.pop, 0),
        })), { labelWidth: 120, unit: "juta jiwa" })}
      ${sourceLine(SERIES.penduduk.source, "2024")}
    </article>
  </section>
  <section class="card">
    <div class="card-head"><h2>Provinsi, 2024</h2>
      <label class="search">Cari provinsi <input id="prov-search" type="search" value="${esc(state.provQuery)}" placeholder="mis. Jawa Barat" aria-label="Cari provinsi"></label>
    </div>
    <p class="card-sub">Klik baris untuk melihat detail provinsi. Klik judul kolom untuk mengurutkan.</p>
    ${provinceTable(list, "prov", state.provQuery, state.provSort)}
    <p class="table-count">${list.length} dari 38 provinsi ditampilkan.</p>
    ${sel ? `<aside class="detail" aria-live="polite">
      <h3>${esc(sel.name)}</h3>
      <dl>
        <div><dt>Penduduk 2024</dt><dd>${fmtID(sel.pop)} juta jiwa</dd></div>
        <div><dt>Pangsa nasional</dt><dd>${fmtID((sel.pop / TOTAL_POP_2024) * 100, 1)}%</dd></div>
        <div><dt>Kepadatan</dt><dd>${fmtInt(sel.density)} jiwa per km²</dd></div>
        <div><dt>Pulau</dt><dd>${esc(sel.island)}</dd></div>
      </dl>
      <button class="btn ghost" data-close-detail>Tutup detail</button>
    </aside>` : ""}
    ${sourceLine(SERIES.penduduk.source, "Estimasi pertengahan tahun 2024")}
  </section>`;
}

function ekonomiView() {
  const n = state.years;
  const tab = state.econTab;
  const tabs = [
    ["tumbuh", "Pertumbuhan"],
    ["inflasi", "Inflasi"],
    ["ekspor", "Perdagangan"],
  ];
  let chartHtml = "";
  if (tab === "tumbuh") {
    const s = sliceYears("tumbuh", n);
    chartHtml = `<h2>Pertumbuhan ekonomi, ${s.years[0]}&ndash;${s.years[s.years.length - 1]}</h2>
      <p class="card-sub">Ekonomi tumbuh di atas 5% dalam tiga tahun terakhir, setelah kontraksi 2,07% pada 2020.</p>
      ${barChart(s.years, s.values, { label: "Pertumbuhan ekonomi", color: "#1E40AF", unit: "%", decimals: 2 })}
      ${sourceLine(SERIES.tumbuh.source, "2015-2024")}`;
  } else if (tab === "inflasi") {
    const s = sliceYears("inflasi", n);
    chartHtml = `<h2>Inflasi tahunan, ${s.years[0]}&ndash;${s.years[s.years.length - 1]}</h2>
      <p class="card-sub">Inflasi 2024 hanya 1,57%, terendah sejak 2020. Lonjakan 2022 mengikuti kenaikan harga energi global.</p>
      ${lineChart(s.years, s.values, { label: "Inflasi", color: "#D97706", unit: "%", decimals: 2 })}
      ${sourceLine(SERIES.inflasi.source, "2015-2024")}`;
  } else {
    const ex = sliceYears("ekspor", n);
    const im = sliceYears("impor", n);
    chartHtml = `<h2>Perdagangan luar negeri, ${ex.years[0]}&ndash;${ex.years[ex.years.length - 1]}</h2>
      <p class="card-sub">Ekspor 2024 mencapai US$264,70 miliar, impor US$235,21 miliar, surplus US$29,49 miliar.</p>
      ${lineChart(ex.years, ex.values, { label: "Ekspor", color: "#16A34A", unit: "US$ miliar", decimals: 0 })}
      ${lineChart(im.years, im.values, { label: "Impor", color: "#1E40AF", unit: "US$ miliar", decimals: 0 })}
      ${sourceLine(SERIES.ekspor.source, "2015-2024")}`;
  }
  return `
  <section class="page-head">
    <h1>Ekonomi</h1>
    <p class="lede">PDB Indonesia 2024 mencapai Rp22.139 triliun, atau US$1,40 triliun, ekonomi terbesar
    ke-16 di dunia. Konsumsi rumah tangga menyumbang lebih dari separuh PDB.</p>
  </section>
  <section class="card">
    <div class="tabs" role="tablist" aria-label="Indikator ekonomi">
      ${tabs.map(([k, label]) => `<button role="tab" data-tab="${k}" aria-selected="${tab === k}" class="${tab === k ? "on" : ""}">${label}</button>`).join("")}
      <span class="tabs-range">${rangeButtons()}</span>
    </div>
    ${chartHtml}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Indonesia di dunia, 2024</h2>
      <dl class="facts">${WORLD_2024.map((w) => `<div><dt>${esc(w.label)}</dt><dd>${esc(w.value)}</dd><dd class="fact-src">${esc(w.source)}</dd></div>`).join("")}</dl>
    </article>
    <article class="card">
      <h2>PDB per kapita</h2>
      <p class="card-sub">Pendapatan per orang naik dari Rp45,14 juta (2015) menjadi Rp78,62 juta (2024).</p>
      ${lineChart(sliceYears("pdbPerKapita", n).years, sliceYears("pdbPerKapita", n).values, { label: "PDB per kapita", color: "#16A34A", unit: "Rp juta", decimals: 0 })}
      ${sourceLine(SERIES.pdbPerKapita.source, "2015-2024")}
    </article>
  </section>`;
}

function manusiaView() {
  const n = state.years;
  const ipm = sliceYears("ipm", n);
  const miskin = sliceYears("miskin", n);
  const tpt = sliceYears("pengangguran", n);
  return `
  <section class="page-head">
    <h1>Pembangunan manusia</h1>
    <p class="lede">IPM Indonesia 2024 mencapai 75,02 dan masuk kategori tinggi. Angka harapan hidup
    74,15 tahun, rata-rata lama sekolah 9,04 tahun, dan kemiskinan terus menurun.</p>
  </section>
  <section class="grid-3">
    <article class="kpi"><h3>IPM 2024</h3><p class="kpi-value">75,02 <span>skor</span></p><p class="kpi-change">Kategori tinggi, naik 0,63 poin</p>${sourceLine(SERIES.ipm.source, "2024")}</article>
    <article class="kpi"><h3>Angka harapan hidup</h3><p class="kpi-value">74,15 <span>tahun</span></p><p class="kpi-change">Naik dari 73,93 tahun (2023)</p>${sourceLine(SERIES.ipm.source, "2024")}</article>
    <article class="kpi"><h3>Rata-rata lama sekolah</h3><p class="kpi-value">9,04 <span>tahun</span></p><p class="kpi-change">Naik dari 8,98 tahun (2023)</p>${sourceLine(SERIES.ipm.source, "2024")}</article>
  </section>
  <section class="grid-2">
    <article class="card">
      <div class="card-head"><h2>Indeks Pembangunan Manusia</h2>${rangeButtons()}</div>
      ${lineChart(ipm.years, ipm.values, { label: "IPM", color: "#1E40AF", unit: "skor", decimals: 2 })}
      ${sourceLine(SERIES.ipm.source, "2015-2024")}
    </article>
    <article class="card">
      <div class="card-head"><h2>Kemiskinan menurun</h2></div>
      <p class="card-sub">Dari 11,22% pada 2015 menjadi 9,03% pada Maret 2024, setara 25,22 juta jiwa.</p>
      ${lineChart(miskin.years, miskin.values, { label: "Tingkat kemiskinan", color: "#16A34A", unit: "%", decimals: 2 })}
      ${sourceLine(SERIES.miskin.source, "Maret 2015-2024")}
    </article>
  </section>
  <section class="card">
    <h2>Pengangguran terbuka</h2>
    <p class="card-sub">Tingkat pengangguran terbuka Agustus 2024 sebesar 4,91%, terendah dalam satu dekade.
    Puncaknya 7,07% pada Agustus 2020, saat pandemi menekan pasar kerja.</p>
    ${barChart(tpt.years, tpt.values, { label: "Pengangguran terbuka", color: "#D97706", unit: "%", decimals: 2 })}
    ${sourceLine(SERIES.pengangguran.source, "Agustus 2015-2024")}
  </section>`;
}

function wilayahView() {
  const list = filterProvinces(state.wilQuery, state.island, state.wilSort, state.wilDir);
  return `
  <section class="page-head">
    <h1>Wilayah</h1>
    <p class="lede">38 provinsi di 8 gugus kepulauan. Jawa Barat adalah provinsi terpadat
    (49,94 juta jiwa); Papua Selatan yang paling sedikit (0,54 juta jiwa).</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>Semua provinsi, 2024</h2>
      <label class="search">Cari provinsi <input id="wil-search" type="search" value="${esc(state.wilQuery)}" placeholder="mis. Papua" aria-label="Cari provinsi"></label>
    </div>
    <div class="chips" role="group" aria-label="Filter pulau">
      ${ISLANDS.map((isl) => `<button data-island="${esc(isl)}" class="${state.island === isl ? "on" : ""}">${esc(isl)}</button>`).join("")}
    </div>
    <p class="card-sub">Klik judul kolom untuk mengurutkan. ${state.island !== "Semua" ? `Menampilkan provinsi di ${esc(state.island)}.` : "Menampilkan seluruh Indonesia."}</p>
    ${provinceTable(list, "wil", state.wilQuery, state.wilSort)}
    <p class="table-count">${list.length} dari 38 provinsi ditampilkan.</p>
    ${sourceLine(SERIES.penduduk.source, "Estimasi pertengahan tahun 2024; kepadatan BPS 2024")}
  </section>`;
}

function csvOfSeries(key) {
  const s = SERIES[key];
  const lines = ["tahun,nilai,satuan,sumber", ...YEARS.map((y, i) => `${y},${s.values[i]},"${s.unit}","${s.source}"`)];
  return lines.join("\n");
}

function csvOfProvinces() {
  const lines = ["provinsi,pulau,penduduk_juta,pangsa_persen,kepadatan_jiwa_per_km2,sumber,tahun",
    ...PROVINCES.map((p) => `"${p.name}","${p.island}",${p.pop},${((p.pop / TOTAL_POP_2024) * 100).toFixed(2)},${p.density},"${SERIES.penduduk.source}",2024`)];
  return lines.join("\n");
}

function dataView() {
  const q = state.dataQuery.toLowerCase();
  const keys = Object.keys(SERIES).filter((k) =>
    SERIES[k].label.toLowerCase().includes(q) || SERIES[k].note.toLowerCase().includes(q));
  return `
  <section class="page-head">
    <h1>Pusat data</h1>
    <p class="lede">Semua seri yang dipakai situs ini, lengkap dengan satuan, sumber, dan catatan.
    Unduh sebagai CSV dan olah sendiri: datanya terbuka, tanpa perlu mendaftar.</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>Penjelajah indikator</h2>
      <label class="search">Cari indikator <input id="data-search" type="search" value="${esc(state.dataQuery)}" placeholder="mis. inflasi" aria-label="Cari indikator"></label>
    </div>
    ${keys.length === 0 ? `<p class="empty">Tidak ada indikator yang cocok dengan “${esc(state.dataQuery)}”. Coba kata lain, misalnya “penduduk” atau “ekspor”.</p>` : `
    <ul class="indicators">${keys.map((k) => {
      const s = SERIES[k];
      const last = s.values[s.values.length - 1];
      return `<li>
        <div><h3>${esc(s.label)}</h3><p>${esc(s.note)} &middot; ${esc(s.source)}</p>
        <p class="ind-value">2024: <strong>${fmtID(last)} ${esc(s.unit)}</strong> &middot; 2015: ${fmtID(s.values[0])} ${esc(s.unit)}</p></div>
        <button class="btn small" data-csv="${k}">Unduh CSV</button>
      </li>`;
    }).join("")}</ul>`}
    <p class="table-count">${keys.length} dari ${Object.keys(SERIES).length} indikator ditampilkan.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Data provinsi</h2>
      <p class="card-sub">Penduduk, pangsa, dan kepadatan 38 provinsi, 2024.</p>
      <button class="btn" data-csv="provinces">Unduh CSV provinsi</button>
      ${sourceLine(SERIES.penduduk.source, "2024")}
    </article>
    <article class="card">
      <h2>Metodologi dan sumber</h2>
      <p class="card-sub">Angka di situs ini berasal dari publikasi resmi. Seri tahunan mengikuti
      definisi BPS; angka 2024 memakai rilis terbaru yang tersedia saat situs disusun.</p>
      <ul class="sources">
        <li>Badan Pusat Statistik, <span>bps.go.id</span>, publikasi Statistik Indonesia dan Berita Resmi Statistik.</li>
        <li>Bank Dunia, <span>World Development Indicators</span>, data PDB dan PDB per kapita 2024.</li>
        <li>Angka provinsi adalah estimasi pertengahan tahun 2024; kepadatan dihitung dari luas wilayah resmi.</li>
      </ul>
    </article>
  </section>`;
}

const ROUTES = {
  "": { title: "Beranda", render: homeView },
  "penduduk": { title: "Penduduk", render: pendudukView },
  "ekonomi": { title: "Ekonomi", render: ekonomiView },
  "manusia": { title: "Pembangunan Manusia", render: manusiaView },
  "wilayah": { title: "Wilayah", render: wilayahView },
  "data": { title: "Pusat Data", render: dataView },
};

export function routeName() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[hash] ? hash : "";
}

export function render() {
  const name = routeName();
  const main = document.getElementById("main");
  main.innerHTML = ROUTES[name].render();
  document.title = `NusaData — ${ROUTES[name].title} | Statistik Indonesia`;
  document.querySelectorAll("nav a").forEach((a) => {
    const href = a.getAttribute("href");
    a.classList.toggle("on", href === `#/${name}`);
    if (name === "" && href === "#/") a.classList.add("on");
  });
  bindControls();
}

function downloadCsv(filename, text) {
  const blob = new Blob(["\uFEFF" + text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function rerender() {
  render();
  const focus = document.activeElement;
  if (focus && focus.id) {
    const again = document.getElementById(focus.id);
    if (again) { again.focus(); if (again.setSelectionRange) { const v = again.value; again.setSelectionRange(v.length, v.length); } }
  }
}

function bindControls() {
  document.querySelectorAll("[data-years]").forEach((b) => b.addEventListener("click", () => {
    state.years = Number(b.dataset.years);
    rerender();
  }));
  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    state.econTab = b.dataset.tab;
    rerender();
  }));
  document.querySelectorAll("[data-island]").forEach((b) => b.addEventListener("click", () => {
    state.island = b.dataset.island;
    rerender();
  }));
  document.querySelectorAll("[data-sort]").forEach((b) => b.addEventListener("click", () => {
    const table = b.dataset.table;
    const key = b.dataset.sort;
    if (table === "prov") {
      if (state.provSort === key) state.provDir *= -1; else { state.provSort = key; state.provDir = key === "name" || key === "island" ? 1 : -1; }
    } else {
      if (state.wilSort === key) state.wilDir *= -1; else { state.wilSort = key; state.wilDir = key === "name" || key === "island" ? 1 : -1; }
    }
    rerender();
  }));
  document.querySelectorAll("tbody tr[data-prov]").forEach((tr) => tr.addEventListener("click", () => {
    state.selectedProv = state.selectedProv === tr.dataset.prov ? null : tr.dataset.prov;
    rerender();
  }));
  const closeBtn = document.querySelector("[data-close-detail]");
  if (closeBtn) closeBtn.addEventListener("click", () => { state.selectedProv = null; rerender(); });
  const provSearch = document.getElementById("prov-search");
  if (provSearch) provSearch.addEventListener("input", () => { state.provQuery = provSearch.value; render(); const again = document.getElementById("prov-search"); again.focus(); again.setSelectionRange(again.value.length, again.value.length); });
  const wilSearch = document.getElementById("wil-search");
  if (wilSearch) wilSearch.addEventListener("input", () => { state.wilQuery = wilSearch.value; render(); const again = document.getElementById("wil-search"); again.focus(); again.setSelectionRange(again.value.length, again.value.length); });
  const dataSearch = document.getElementById("data-search");
  if (dataSearch) dataSearch.addEventListener("input", () => { state.dataQuery = dataSearch.value; render(); const again = document.getElementById("data-search"); again.focus(); again.setSelectionRange(again.value.length, again.value.length); });
  document.querySelectorAll("[data-csv]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.csv === "provinces") downloadCsv("nusadata-provinsi-2024.csv", csvOfProvinces());
    else downloadCsv(`nusadata-${b.dataset.csv}-2015-2024.csv`, csvOfSeries(b.dataset.csv));
  }));
}

// charts.js — Grafik SVG buatan sendiri, tanpa library.
// lineChart(series, opts) menggambar garis + titik + label sumbu.
// barChart(rows, opts) menggambar batang vertikal per tahun.
// hbarChart(rows, opts) menggambar batang horizontal berlabel.
import { fmtID } from "./data.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const step = (max - min) / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += s) ticks.push(v);
  return { ticks, lo: Math.min(min, ticks[0]), hi: Math.max(max, ticks[ticks.length - 1]) };
}

export function lineChart(years, values, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const color = opts.color || "#1E40AF";
  const fill = opts.fill || "rgba(30,64,175,0.08)";
  const unit = opts.unit || "";
  const decimals = opts.decimals ?? 2;
  const padL = 58, padR = 14, padT = 16, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  let min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.12 || 1;
  min -= pad; max += pad;
  const t = niceTicks(min, max, 4);
  min = t.lo; max = t.hi;
  const x = (i) => padL + (iw * i) / (years.length - 1);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let grid = "";
  for (const tv of t.ticks) {
    const yy = y(tv);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#DCE6F2" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#64748B">${esc(fmtID(tv, decimals))}</text>`;
  }
  let labels = "";
  years.forEach((yr, i) => {
    if (years.length > 8 && i % 2 === 1) return;
    labels += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748B">${yr}</text>`;
  });
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${padT + ih} ${pts} ${x(years.length - 1).toFixed(1)},${padT + ih}`;
  let dots = "";
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2">` +
      `<title>${years[i]}: ${esc(fmtID(v, decimals))} ${esc(unit)}</title></circle>`;
  });
  const last = values[values.length - 1];
  const lastTag = `<text x="${x(years.length - 1) - 4}" y="${y(last) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${esc(fmtID(last, decimals))} ${esc(unit)}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik garis ${esc(opts.label || "")}">${grid}` +
    `<polygon points="${area}" fill="${fill}"/>` +
    `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${lastTag}${labels}</svg>`;
}

export function barChart(years, values, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const color = opts.color || "#16A34A";
  const negColor = opts.negColor || "#DC2626";
  const decimals = opts.decimals ?? 2;
  const unit = opts.unit || "";
  const padL = 58, padR = 14, padT = 22, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  let min = Math.min(0, ...values), max = Math.max(0, ...values);
  if (min === max) { min -= 1; max += 1; }
  const t = niceTicks(min, max, 4);
  min = t.lo; max = t.hi;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const slot = iw / years.length;
  const bw = Math.min(44, slot * 0.62);
  let grid = "";
  for (const tv of t.ticks) {
    const yy = y(tv);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#DCE6F2" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#64748B">${esc(fmtID(tv, decimals))}</text>`;
  }
  let bars = "";
  values.forEach((v, i) => {
    const bx = padL + slot * i + (slot - bw) / 2;
    const y0 = y(Math.max(v, 0)), y1 = y(Math.min(v, 0));
    bars += `<rect x="${bx.toFixed(1)}" y="${y0.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, y1 - y0).toFixed(1)}" rx="3" fill="${v < 0 ? negColor : color}">` +
      `<title>${years[i]}: ${esc(fmtID(v, decimals))} ${esc(unit)}</title></rect>` +
      `<text x="${(bx + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748B">${years[i]}</text>`;
    if (years.length <= 10) {
      bars += `<text x="${(bx + bw / 2).toFixed(1)}" y="${(v < 0 ? y1 + 14 : y0 - 6).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">${esc(fmtID(v, decimals))}</text>`;
    }
  });
  const zero = `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="#94A3B8" stroke-width="1"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang ${esc(opts.label || "")}">${grid}${zero}${bars}</svg>`;
}

export function hbarChart(rows, opts = {}) {
  const w = opts.width || 720;
  const rowH = opts.rowHeight || 30;
  const h = rowH * rows.length + 8;
  const color = opts.color || "#1E40AF";
  const decimals = opts.decimals ?? 2;
  const unit = opts.unit || "";
  const max = Math.max(...rows.map((r) => r.value));
  const padL = opts.labelWidth || 150, padR = 70;
  const iw = w - padL - padR;
  let out = "";
  rows.forEach((r, i) => {
    const y = 4 + i * rowH;
    const bw = Math.max(2, (r.value / max) * iw);
    out += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#0F2A4A">${esc(r.label)}</text>` +
      `<rect x="${padL}" y="${y + 4}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${color}">` +
      `<title>${esc(r.label)}: ${esc(fmtID(r.value, decimals))} ${esc(unit)}</title></rect>` +
      `<text x="${padL + bw + 8}" y="${y + 17}" font-size="12" font-weight="600" fill="#334155">${esc(fmtID(r.value, decimals))}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang horizontal">${out}</svg>`;
}

// Sparkline kecil untuk kartu KPI: garis tanpa sumbu.
export function sparkline(values, opts = {}) {
  const w = opts.width || 120, h = opts.height || 32;
  const color = opts.color || "#16A34A";
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => (w * i) / (values.length - 1);
  const y = (v) => 3 + (h - 6) * (1 - (v - min) / span);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

"use strict";
/* Superstore dashboard. Plain JavaScript, no libraries. Data comes from dashboard_data.js. */
const D = window.SUPERSTORE, N = D.sales.length, $ = id => document.getElementById(id);
const MAIN = "#e8892b", RED = "#b3261e", COOL = "#3d8fe8", GREEN = "#1fa35c";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ---------- Dimensions: each gives the label of row i ---------- */
const L = D.labels, YEARS = ["2014", "2015", "2016", "2017"], QUARTERS = ["Q1", "Q2", "Q3", "Q4"];
const dim = {
  Year: { get: i => YEARS[D.month[i] / 12 | 0], all: YEARS },
  Quarter: { get: i => QUARTERS[(D.month[i] % 12) / 3 | 0], all: QUARTERS },
  Month: { get: i => MONTHS[D.month[i] % 12], all: MONTHS },
  Region: { get: i => L.region[D.region[i]], all: L.region },
  State: { get: i => L.state[D.state[i]], all: L.state },
  Category: { get: i => L.category[D.category[i]], all: L.category },
  "Sub-category": { get: i => L.sub[D.sub[i]], all: L.sub },
  Segment: { get: i => L.segment[D.segment[i]], all: L.segment },
  "Ship mode": { get: i => L.ship[D.ship[i]], all: L.ship },
  "Discount band": { get: i => L.band[D.band[i]], all: L.band },
  Discount: { get: i => Math.round(D.discount[i] * 100) + "%", all: [...new Set(D.discount)].sort((a, b) => a - b).map(d => Math.round(d * 100) + "%") },
  Product: { get: i => L.product[D.product[i]], all: L.product },
  Customer: { get: i => L.customer[D.customer[i]], all: L.customer }
};
const SLICERS = ["Year", "Quarter", "Region", "Category", "Segment", "Discount band"], DROPS = ["State", "Sub-category", "Ship mode"];

/* ---------- State ---------- */
const F = {};                       // filters: F[dimension] = Set of labels
let page = "Overview", measure = "Profit", stay = 50;
const track = { key: "State", text: "", col: 2, up: false };   // tracker table: list, search, sorting
const asTable = new Set();          // cards now shown as a table

/* ---------- Number formats ---------- */
const sign = v => v < 0 ? "-" : "";
const usd = v => sign(Math.round(v)) + "$" + Math.abs(Math.round(v)).toLocaleString("en-US");
const usd2 = v => sign(v) + "$" + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = v => { const a = Math.abs(v); return sign(v) + "$" + (a >= 1e6 ? (a / 1e6).toFixed(2) + "M" : a >= 1e4 ? Math.round(a / 1e3) + "K" : a >= 1e3 ? (a / 1e3).toFixed(1) + "K" : Math.round(a)); };
const int = v => Math.round(v).toLocaleString("en-US"), pct = v => (v * 100).toFixed(1) + "%";
const M = {
  Sales: { f: a => a.s, short, long: usd }, Profit: { f: a => a.p, short, long: usd },
  "Profit margin": { f: a => a.s ? a.p / a.s : 0, short: pct, long: pct },
  Units: { f: a => a.q, short: int, long: int }, "Average discount": { f: a => a.n ? a.d / a.n : 0, short: pct, long: pct }
};

/* ---------- Filter and group ---------- */
function rows(skip) {
  const keys = Object.keys(F).filter(k => k !== skip && F[k].size), out = [];
  for (let i = 0; i < N; i++) if (keys.every(k => F[k].has(dim[k].get(i)))) out.push(i);
  return out;
}
const blank = () => ({ s: 0, p: 0, q: 0, n: 0, d: 0, loss: 0 });
function add(a, i) { a.s += D.sales[i]; a.p += D.profit[i]; a.q += D.quantity[i]; a.d += D.discount[i]; a.n++; if (D.profit[i] < 0) a.loss++; return a; }
const total = r => r.reduce(add, blank());
function group(key, skipOwn = true) {
  const m = new Map(), get = dim[key].get;
  for (const i of rows(skipOwn ? key : null)) { const k = get(i); if (!m.has(k)) m.set(k, blank()); add(m.get(k), i); }
  return m;
}
function toggle(key, v) {
  const s = F[key] || (F[key] = new Set()); s.has(v) ? s.delete(v) : s.add(v); if (!s.size) delete F[key]; render();
}
const faded = (key, v) => F[key] && !F[key].has(v);

/* ---------- Icons ---------- */
const ICON = {
  Overview: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", Products: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9", Places: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  Discounts: "M5 19L19 5M7.5 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16.5 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", Customers: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.500a3.5 3.5 0 0 1 0 6.500M18 14.500c2.3.8 3.5 2.7 3.5 5.5",
  Year: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", Segment: "M12 3v9h9A9 9 0 1 1 12 3zM16 3.500A9 9 0 0 1 20.5 8H16z", Category: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5", "Ship mode": "M2 6h12v11H2zM14 10h4l4 4v3h-8M6.5 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  Sales: "M12 3v18M16.5 7.500C16 6 14.3 5.5 12 5.500c-2.5 0-4.5 1-4.5 3.2 0 4.6 9 2 9 6.6 0 2.2-2 3.2-4.5 3.2-2.3 0-4.2-.8-4.7-2.5", Profit: "M3 17l6-6 4 4 8-9M15 6h6v6", Orders: "M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2", Loss: "M3 7l6 6 4-4 8 9M15 18h6v-6",
  down: "M6 9l6 6 6-6", table: "M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14", chart: "M5 19v-7M12 19V5M19 19v-10"
};
Object.assign(ICON, { Quarter: ICON.Year, Region: ICON.Places, State: ICON.Places, "Discount band": ICON.Discounts, "Sub-category": ICON.Products, Margin: ICON.Discounts });
const icon = (name, parent, color) => { const i = el("svg", { viewBox: "0 0 24 24", class: "ico", "aria-hidden": "true" }, parent); if (color) i.style.stroke = color; el("path", { d: ICON[name] }, i); return i; };

/* ---------- SVG helpers ---------- */
function el(tag, at = {}, parent, text) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; if (parent) parent.append(e); return e;
}
function h(tag, at = {}, parent, text) {
  const e = document.createElement(tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; if (parent) parent.append(e); return e;
}
const tip = $("tip");
function showTip(x, y, title, list) {
  tip.replaceChildren(); h("span", { class: "t" }, tip, title);
  for (const [k, v] of list) { const d = h("div", {}, tip); h("span", {}, d, k); h("b", {}, d, v); }
  tip.hidden = false; const w = tip.offsetWidth, t = tip.offsetHeight;
  tip.style.left = Math.max(4, Math.min(innerWidth - w - 6, x + 14)) + "px"; tip.style.top = (y + t + 18 > innerHeight ? Math.max(4, y - t - 10) : y + 14) + "px";
}
const hideTip = () => { tip.hidden = true; };
const facts = a => [["Sales", usd(a.s)], ["Profit", usd(a.p)], ["Margin", a.s ? pct(a.p / a.s) : "-"], ["Average discount", a.n ? pct(a.d / a.n) : "-"], ["Order lines", int(a.n)]];
function mark(parent, title, list, onClick, fade) {
  const g = el("g", { class: "mark" + (fade ? " fade" : ""), tabindex: 0, role: onClick ? "button" : "img", "aria-label": title + ". " + list.map(x => x.join(" ")).join(", ") }, parent);
  g.onpointermove = e => showTip(e.clientX, e.clientY, title, list); g.onpointerleave = hideTip;
  g.onfocus = () => { const b = g.getBoundingClientRect(); if (g.matches(":focus-visible")) showTip(b.right, b.top, title, list); }; g.onblur = hideTip;
  if (onClick) { g.onclick = () => { hideTip(); onClick(); }; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hideTip(); onClick(); } }; }
  return g;
}
function ticks(lo, hi, n) {
  const raw = (hi - lo || 1) / n, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= raw), out = [];
  for (let t = Math.ceil(lo / step - 1e-9) * step; t <= hi + step * 1e-6; t += step) out.push(Math.abs(t) < step / 1e6 ? 0 : t); return out;
}
const canvas = body => { const w = body.clientWidth, hgt = body.clientHeight; return [el("svg", { viewBox: `0 0 ${w} ${hgt}`, role: "group" }, body), w, hgt]; };
const fit = (s, px) => { const n = Math.floor(px / 6.1); return s.length > n ? s.slice(0, Math.max(1, n - 1)) + "…" : s; };
/* bar with a rounded data end and a square base */
function bar(x, y, w, hg, r, end) {
  r = Math.min(r, w / 2, hg / 2); const X = x + w, Y = y + hg;
  return { right: `M${x},${y}H${X - r}Q${X},${y} ${X},${y + r}V${Y - r}Q${X},${Y} ${X - r},${Y}H${x}Z`, left: `M${X},${y}H${x + r}Q${x},${y} ${x},${y + r}V${Y - r}Q${x},${Y} ${x + r},${Y}H${X}Z`,
    up: `M${x},${Y}V${y + r}Q${x},${y} ${x + r},${y}H${X - r}Q${X},${y} ${X},${y + r}V${Y}Z`, down: `M${x},${y}V${Y - r}Q${x},${Y} ${x + r},${Y}H${X - r}Q${X},${Y} ${X},${Y - r}V${y}Z` }[end];
}

/* ---------- Charts. data = [{k, v, a}] ---------- */
function hbars(body, data, key, m, fixed) {
  const [s, W, H] = canvas(body), lab = Math.min(W * .34, Math.max(...data.map(d => d.k.length)) * 6.3 + 8), step = H / data.length, th = Math.min(22, step * .7);
  const lo = Math.min(0, ...data.map(d => d.v)), hi = Math.max(0, ...data.map(d => d.v)), padL = lo < 0 ? 46 : 2, x0 = lab + padL, x1 = W - 52, x = v => x0 + (v - lo) / (hi - lo || 1) * (x1 - x0);
  data.forEach((d, i) => {
    const g = mark(s, d.k, facts(d.a), key && (() => toggle(key, d.k)), faded(key, d.k)), y = i * step + (step - th) / 2, neg = d.v < 0;
    el("rect", { x: 0, y: i * step, width: W, height: step, fill: "transparent" }, g);
    el("path", { d: bar(Math.min(x(0), x(d.v)), y, Math.max(1, Math.abs(x(d.v) - x(0))), th, 4, neg ? "left" : "right"), fill: neg ? RED : MAIN, class: "f" }, g);
    el("text", { x: lab, y: y + th / 2 + 4, "text-anchor": "end", class: "v" }, g, fit(d.k, lab));
    el("text", { x: x(d.v) + (neg ? -5 : 5), y: y + th / 2 + 4, "text-anchor": neg ? "end" : "start", class: "v" }, g, m.short(d.v));
  });
  el("line", { x1: x(0), x2: x(0), y1: 0, y2: H, class: "zero" }, s);
}
function columns(body, data, key, m, labels) {
  const [s, W, H] = canvas(body), L0 = 46, B = 20, T = 16, lo = Math.min(0, ...data.map(d => d.v)), hi = Math.max(0, ...data.map(d => d.v)), bot = H - B - (lo < 0 ? 14 : 0);
  const y = v => T + (hi - v) / (hi - lo || 1) * (bot - T), step = (W - L0) / data.length, w = Math.min(24, step * .7);
  for (const t of ticks(lo, hi, 4)) { el("line", { x1: L0, x2: W, y1: y(t), y2: y(t), class: t ? "grid" : "zero" }, s); el("text", { x: L0 - 6, y: y(t) + 4, "text-anchor": "end" }, s, m.short(t)); }
  data.forEach((d, i) => {
    const g = mark(s, d.k, facts(d.a).concat(d.extra || []), key && (() => toggle(key, d.k)), faded(key, d.k)), cx = L0 + (i + .5) * step, neg = d.v < 0;
    el("rect", { x: cx - step / 2, y: 0, width: step, height: H, fill: "transparent" }, g);
    el("path", { d: bar(cx - w / 2, Math.min(y(0), y(d.v)), w, Math.max(1, Math.abs(y(d.v) - y(0))), 4, neg ? "down" : "up"), fill: neg ? RED : MAIN, class: "f" }, g);
    el("text", { x: cx, y: H - 4, "text-anchor": "middle" }, g, step < 27 ? d.k[0] : d.k);
    if (labels && step > 34) el("text", { x: cx, y: y(d.v) + (neg ? 13 : -5), "text-anchor": "middle", class: "v" }, g, m.short(d.v));
  });
}
function line(body, data, m, o) {
  const [s, W, H] = canvas(body), L0 = 50, B = 20, T = o.peak ? 28 : 8, R = 12, vs = data.map(d => d.v), lo = Math.min(0, ...vs), hi = Math.max(0, ...vs);
  const x = i => L0 + i / Math.max(1, data.length - 1) * (W - L0 - R), y = v => T + (hi - v) / (hi - lo || 1) * (H - B - T);
  for (const t of ticks(lo, hi, 6)) { el("line", { x1: L0, x2: W - R, y1: y(t), y2: y(t), class: t ? "grid" : "zero" }, s); el("text", { x: L0 - 6, y: y(t) + 4, "text-anchor": "end" }, s, m.short(t)); }
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.v).toFixed(1)}`).join(" "), defs = el("defs", {}, s);
  for (const [id, op] of [["ln", 1], ["ar", .38]]) { const g = el("linearGradient", { id: id + o.id, gradientUnits: "userSpaceOnUse", x1: L0, x2: W - R, y1: 0, y2: 0 }, defs); el("stop", { offset: 0, "stop-color": MAIN, "stop-opacity": op }, g); el("stop", { offset: .55, "stop-color": "#c9a877", "stop-opacity": op }, g); el("stop", { offset: 1, "stop-color": COOL, "stop-opacity": op }, g); }
  el("polygon", { points: `${x(0)},${y(0)} ${pts} ${x(data.length - 1)},${y(0)}`, fill: `url(#ar${o.id})` }, s);
  el("polyline", { points: pts, fill: "none", stroke: `url(#ln${o.id})`, "stroke-width": 2.5, "stroke-linejoin": "round" }, s);
  if (o.peak && data.length > 1) {      // dark label on the best month
    const i = vs.indexOf(Math.max(...vs)), t = `Best: ${data[i].k}, ${m.short(vs[i])}`, w = t.length * 6 + 18, px = Math.max(L0, Math.min(W - R - w, x(i) - w / 2));
    el("line", { x1: x(i), x2: x(i), y1: 20, y2: H - B, stroke: "#2b2724", "stroke-dasharray": "3 3" }, s); el("circle", { cx: x(i), cy: y(vs[i]), r: 4, fill: "#2b2724", stroke: "#fff", "stroke-width": 1.5 }, s);
    el("rect", { x: px, y: 0, width: w, height: 20, rx: 10, fill: "#2b2724" }, s); el("text", { x: px + w / 2, y: 14, "text-anchor": "middle", class: "on b" }, s, t);
  }
  for (const [i, t] of o.xt) if (i < data.length) el("text", { x: x(i), y: H - 4, "text-anchor": i === 0 ? "start" : i === data.length - 1 ? "end" : "middle" }, s, t);
  const hair = el("line", { y1: T, y2: H - B, stroke: "#2b2724", visibility: "hidden" }, s), dot = el("circle", { r: 5, fill: "#2b2724", stroke: "#fff", "stroke-width": 2, visibility: "hidden" }, s);
  const hit = el("rect", { x: L0, y: 0, width: Math.max(1, W - L0), height: H, fill: "transparent", tabindex: 0, role: "img", "aria-label": o.label + ". Use the arrow keys to read values." }, s); let at = 0;
  const show = (i, cx, cy) => { at = Math.max(0, Math.min(data.length - 1, i)); for (const [e, a] of [[hair, { x1: x(at), x2: x(at) }], [dot, { cx: x(at), cy: y(data[at].v) }]]) { for (const k in a) e.setAttribute(k, a[k]); e.setAttribute("visibility", "visible"); } showTip(cx, cy, data[at].k, data[at].tip); };
  const off = () => { hideTip(); hair.setAttribute("visibility", "hidden"); dot.setAttribute("visibility", "hidden"); };
  hit.onpointermove = e => { const b = s.getBoundingClientRect(); show(Math.round((e.clientX - b.left - L0) / (W - L0 - R) * (data.length - 1)), e.clientX, e.clientY); };
  hit.onpointerleave = off; hit.onblur = off; if (o.click) { hit.style.cursor = "pointer"; hit.onclick = () => { off(); o.click(data[at]); }; }
  hit.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const b = s.getBoundingClientRect(); show(at + d, b.left + x(at), b.top + 20); } };
}
const mix = (a, b, t) => "#" + [0, 1, 2].map(i => Math.round(parseInt(a.slice(1 + 2 * i, 3 + 2 * i), 16) * (1 - t) + parseInt(b.slice(1 + 2 * i, 3 + 2 * i), 16) * t).toString(16).padStart(2, "0")).join("");
/* colour for a value: light at zero, orange above, red below; max = value with full colour. Second value: use white text */
const tone = (v, max) => { const t = Math.min(1, Math.abs(v) / (max || 1)); return v < 0 ? [mix("#edcfcb", RED, t), t > .4] : [mix("#f8efe2", MAIN, t), false]; };

function heat(body) {
  const cells = new Map(), R = new Set();
  for (const i of rows("Sub-category").filter(i => !F["Discount band"] || F["Discount band"].has(L.band[D.band[i]]))) { const a = L.sub[D.sub[i]], b = L.band[D.band[i]], k = a + "|" + b; R.add(a); if (!cells.has(k)) cells.set(k, blank()); add(cells.get(k), i); }
  const rs = [...R].sort(), [s, W, H] = canvas(body), lab = 78, T = 18, cw = (W - lab) / 4, ch = (H - T) / rs.length;
  L.band.forEach((b, j) => el("text", { x: lab + cw * (j + .5), y: 12, "text-anchor": "middle" }, s, b));
  rs.forEach((r, i) => {
    el("text", { x: lab - 6, y: T + ch * (i + .5) + 4, "text-anchor": "end", class: "v" }, s, r);
    L.band.forEach((b, j) => {
      const a = cells.get(r + "|" + b); if (!a) return; const v = a.p / a.n, [c, dark] = tone(v, 200);
      const g = mark(s, `${r}, ${b}`, [["Average profit per line", usd2(v)], ...facts(a)], () => toggle("Sub-category", r), faded("Sub-category", r));
      el("rect", { x: lab + cw * j + 1, y: T + ch * i + 1, width: cw - 2, height: Math.max(1, ch - 2), rx: 5, fill: c, class: "f" }, g);
      if (ch > 12) el("text", { x: lab + cw * (j + .5), y: T + ch * (i + .5) + 4, "text-anchor": "middle", class: dark ? "on" : "v" }, g, short(v));
    });
  });
}
const TILE = { AK: [0, 0], ME: [0, 10], VT: [1, 9], NH: [1, 10], WA: [2, 0], ID: [2, 1], MT: [2, 2], ND: [2, 3], MN: [2, 4], IL: [2, 5], WI: [2, 6], MI: [2, 7], NY: [2, 8], RI: [2, 9], MA: [2, 10], OR: [3, 0], NV: [3, 1], WY: [3, 2], SD: [3, 3], IA: [3, 4], IN: [3, 5], OH: [3, 6], PA: [3, 7], NJ: [3, 8], CT: [3, 9], CA: [4, 0], UT: [4, 1], CO: [4, 2], NE: [4, 3], MO: [4, 4], KY: [4, 5], WV: [4, 6], VA: [4, 7], MD: [4, 8], DE: [4, 9], AZ: [5, 1], NM: [5, 2], KS: [5, 3], AR: [5, 4], TN: [5, 5], NC: [5, 6], SC: [5, 7], DC: [5, 8], OK: [6, 3], LA: [6, 4], MS: [6, 5], AL: [6, 6], GA: [6, 7], HI: [7, 0], TX: [7, 3], FL: [7, 8] };
function tiles(body, data, m) {
  const [s, W, H] = canvas(body), c = Math.min(W / 11, H / 8 * 1.25), ch = Math.min(H / 8, c), ox = (W - c * 11) / 2, by = new Map(data.map(d => [D.abbr[d.k], d]));
  const mags = data.map(d => Math.abs(d.v)).sort((a, b) => b - a), top = mags[Math.min(4, mags.length - 1)] || 1;
  for (const ab in TILE) {
    const [r, q] = TILE[ab], d = by.get(ab), x = ox + q * c, y = r * ch;
    if (!d) { el("rect", { x: x + 1, y: y + 1, width: c - 2, height: ch - 2, rx: 3, fill: "rgba(255,255,255,.35)" }, s); el("text", { x: x + c / 2, y: y + ch / 2 + 4, "text-anchor": "middle", style: "fill:#7d756c" }, s, ab); continue; }
    const [col, dark] = tone(d.v, top), g = mark(s, d.k, facts(d.a), () => toggle("State", d.k), faded("State", d.k));
    el("rect", { x: x + 1, y: y + 1, width: c - 2, height: ch - 2, rx: 6, fill: col, class: "f" }, g); const two = ch > 30 && c > 40, low = !two && ch > 24 && d.v < 0;
    el("text", { x: x + c / 2, y: y + ch / 2 + (two ? -1 : low ? 1 : 4), "text-anchor": "middle", class: "b " + (dark ? "on" : "v") }, g, ab);
    if (two) el("text", { x: x + c / 2, y: y + ch / 2 + 12, "text-anchor": "middle", class: dark ? "on" : "v", style: "font-size:10px" }, g, m.short(d.v));
    if (low) el("text", { x: x + c / 2, y: y + ch / 2 + 10, "text-anchor": "middle", class: dark ? "on" : "v", style: "font-size:8px" }, g, "▼");
  }
}
function scatter(body, data) {
  const [s, W, H] = canvas(body), L0 = 46, B = 32, T = 8, R = 12, xs = data.map(d => d.x), ys = data.map(d => d.y), xh = Math.max(.1, ...xs) * 1.08, yl = Math.min(0, ...ys) - .05, yh = Math.max(.05, ...ys) + .05;
  const x = v => L0 + 8 + v / xh * (W - L0 - R - 8), y = v => T + (yh - v) / (yh - yl) * (H - B - T), mx = Math.max(...data.map(d => d.a.s));
  for (const t of ticks(yl, yh, 4)) { el("line", { x1: L0, x2: W - R, y1: y(t), y2: y(t), class: t ? "grid" : "zero" }, s); el("text", { x: L0 - 6, y: y(t) + 4, "text-anchor": "end" }, s, Math.round(t * 100) + "%"); }
  for (const t of ticks(0, xh, 4)) el("text", { x: x(t), y: H - 18, "text-anchor": "middle" }, s, +(t * 100).toFixed(1) + "%");
  el("text", { x: (W + L0) / 2, y: H - 3, "text-anchor": "middle" }, s, "Average discount per line"); 
  const labels = [], placed = [];      // label the biggest states, but skip a label that would cover another one
  [...data].sort((a, b) => b.a.s - a.a.s).forEach(d => {
    const g = mark(s, d.k, facts(d.a), () => toggle("State", d.k), faded("State", d.k)), r = 4 + 9 * Math.sqrt(d.a.s / mx);
    el("circle", { cx: x(d.x), cy: y(d.y), r: Math.max(12, r), fill: "transparent" }, g); el("circle", { cx: x(d.x), cy: y(d.y), r, fill: d.y < 0 ? RED : MAIN, "fill-opacity": .78, stroke: "#fff", "stroke-width": 1.5, class: "f" }, g);
    const right = x(d.x) < W * .75, w = d.k.length * 6.2, a = right ? x(d.x) + r + 4 : x(d.x) - r - 4 - w, yy = y(d.y);
    if (placed.length < 6 && d.a.s > mx * .1 && !placed.some(p => a < p[1] && a + w > p[0] && Math.abs(yy - p[2]) < 13)) { placed.push([a, a + w, yy]); labels.push([d.k, a, yy + 4]); }
  });
  for (const [k, a, b] of labels) el("text", { x: a, y: b, class: "v", style: "pointer-events:none;paint-order:stroke;stroke:#f7f1e9;stroke-width:3px" }, s, k);
}
function grid(body, head, list, key) {
  body.classList.add("scroll"); const t = h("table", {}, body), tr = h("tr", {}, h("thead", {}, t)); head.forEach(c => h("th", { scope: "col" }, tr, c)); const tb = h("tbody", {}, t);
  for (const r of list) { const row = h("tr", {}, tb); r.forEach((c, i) => { const td = h("td", i && /^-/.test(c) ? { class: "neg" } : {}, row, i || !key ? c : null); if (!i && key) h("button", { type: "button" }, td, c); }); if (key) { row.style.cursor = "pointer"; row.onclick = () => toggle(key, r[0]); if (F[key]?.has(r[0])) row.className = "on"; } }
}

/* ---------- Theme cards: gauge, donut, months, tracker ---------- */
function gauge(body, r) {
  const [s, W, H] = canvas(body), a = total(r), v = 1 - a.loss / a.n, n = 17, R = Math.min(W / 2 - 34, H - 26), cx = W / 2, cy = H - 10, th = Math.PI * R * .8 / n * .74, pt = (q, k) => [cx - Math.cos(q * Math.PI) * k, cy - Math.sin(q * Math.PI) * k];
  for (let i = 0; i < n; i++) { const q = (i + .5) / n, [x, y] = pt(q, R * .8); el("rect", { x: x - R * .2, y: y - th / 2, width: R * .4, height: th, rx: Math.min(6, th / 2), fill: q <= v ? MAIN : "#f3dcc0", transform: `rotate(${q * 180} ${x} ${y})` }, s); }
  for (const t of [0, .25, .5, .75, 1]) { const [x, y] = pt(t, R + 11); el("text", { x, y: y + 4, "text-anchor": t < .4 ? "end" : t > .6 ? "start" : "middle" }, s, t * 100); }
  const [x, y] = pt(v, R * .5), [p, q] = [Math.sin(v * Math.PI) * 4, -Math.cos(v * Math.PI) * 4]; el("path", { d: `M${cx - p},${cy - q}L${x},${y}L${cx + p},${cy + q}Z`, fill: "#2b2724" }, s); el("circle", { cx, cy, r: 6, fill: "#2b2724" }, s);
  const g = mark(s, "Lines that make profit", [["Share", pct(v)], ["Lines with profit or zero", int(a.n - a.loss)], ["Lines sold at a loss", int(a.loss)]]); el("rect", { x: cx - R, y: 0, width: 2 * R, height: H, fill: "transparent" }, g);
}
const HUES = { Furniture: GREEN, "Office Supplies": COOL, Technology: MAIN };   // a category keeps its colour
function donut(body, data) {
  const key = h("div", { class: "keys" }, body); data.forEach(d => { const k = h("span", {}, key, d.k); k.style.setProperty("--c", HUES[d.k]); }); key.style.cssText = "position:absolute;bottom:0;left:0;right:0";
  const [s, W, H0] = canvas(body), H = H0 - 22, R = Math.min(H / 2 - 6, W / 2 - 62), r0 = R * .6, cx = W / 2, cy = H / 2, sum = data.reduce((t, d) => t + d.a.s, 0); s.style.height = H + "px"; s.setAttribute("viewBox", `0 0 ${W} ${H}`); let at = 0;
  const P = (t, k) => `${cx + Math.sin(t * 2 * Math.PI) * k},${cy - Math.cos(t * 2 * Math.PI) * k}`, gap = data.length > 1 ? 4.5 / (2 * Math.PI * R) : 0;
  for (const d of data) {
    const q = d.a.s / sum, a = at + gap, b = Math.max(a + .002, at + Math.min(q, .9999) - gap), big = b - a > .5 ? 1 : 0, mid = at + q / 2; at += q;
    const g = mark(s, d.k, [["Share of sales", pct(q)], ...facts(d.a)], () => toggle("Category", d.k), faded("Category", d.k)), c = HUES[d.k];
    el("path", { d: `M${P(a, R)}A${R},${R} 0 ${big} 1 ${P(b, R)}L${P(b, r0)}A${r0},${r0} 0 ${big} 0 ${P(a, r0)}Z`, fill: c, stroke: c, "stroke-width": 5, "stroke-linejoin": "round", class: "ff" }, g);
    const right = Math.sin(mid * 2 * Math.PI) >= 0, [px, py] = P(mid, (R + r0) / 2).split(",").map(Number), ex = right ? cx + R + 14 : cx - R - 14;
    el("path", { d: `M${px},${py}H${ex}`, stroke: "#2b2724", opacity: .55 }, g); el("circle", { cx: px, cy: py, r: 3.5, fill: "#fff", stroke: c, "stroke-width": 2 }, g); el("text", { x: ex + (right ? 4 : -4), y: py + 4, "text-anchor": right ? "start" : "end", class: "v b" }, g, pct(q));
  }
  el("circle", { cx, cy, r: r0 - 7, fill: "rgba(255,255,255,.6)" }, s); el("text", { x: cx, y: cy + 3, "text-anchor": "middle", class: "huge" }, s, short(sum)); el("text", { x: cx, y: cy + 18, "text-anchor": "middle" }, s, "Total sales");
}
function calendar(body, data) {
  body.classList.add("cal"); const m = M[measure], ys = [null, ...YEARS], one = F.Year?.size === 1 ? [...F.Year][0] : null, at = ys.indexOf(one), yr = h("div", { class: "yr" }, body);
  const go = (t, d, name) => { h("button", { type: "button", "aria-label": name }, yr, t).onclick = () => { const y = ys[(at + d + 5) % 5]; if (y) F.Year = new Set([y]); else delete F.Year; render(); }; };
  go("‹", -1, "Year before"); h("span", {}, yr, one || (F.Year ? [...F.Year].sort().join(", ") : "All years")); go("›", 1, "Next year");
  const by = new Map(data.map(d => [d.k, d])), rank = [...data].sort((a, b) => b.v - a.v), top = Math.max(...data.map(d => Math.abs(d.v))), box = h("div", { class: "days" }, body);
  for (const k of MONTHS) { const d = by.get(k), b = h("button", { type: "button", "aria-pressed": !!F.Month?.has(k) }, box, k), [c, w] = d ? tone(d.v, top * 1.3) : ["transparent", false]; h("small", {}, b, d ? m.short(d.v) : "-"); b.style.background = c; if (w) b.style.color = "#fff"; if (d === rank[0]) b.className = "best"; if (faded("Month", k)) b.style.opacity = .4; b.onclick = () => toggle("Month", k); if (d) { b.onpointermove = e => showTip(e.clientX, e.clientY, k, facts(d.a)); b.onpointerleave = hideTip; } }
  const t3 = rank.slice(0, 3), say = h("div", { class: "say" }, body), sum = data.reduce((t, d) => t + d.v, 0), adds = ["Sales", "Profit", "Units"].includes(measure) && data.every(d => d.v >= 0);
  h("b", {}, say, "Top: " + t3.map(d => d.k).join(", ")); if (adds && data.length > 3) h("span", {}, say, pct(t3.reduce((t, d) => t + d.v, 0) / sum) + " of the total");
}
const STATUS = a => a.p < 0 ? ["Losing money", RED] : a.p / a.s < .1 ? ["Low margin", MAIN] : ["Healthy", GREEN];
function tracker(body, _, head) {
  const tools = h("div", { class: "tools" }), q = h("input", { type: "search", placeholder: "Search...", "aria-label": "Search the table" }, tools), sel = h("select", { "aria-label": "List" }, tools); for (const k of ["State", "Sub-category", "Product", "Customer"]) h("option", {}, sel, k); sel.value = track.key; q.value = track.text; head.append(tools); body.classList.add("scroll");
  const COLS = [x => x.k, x => x.a.s, x => x.a.p, x => x.a.p / x.a.s, x => x.a.d / x.a.n, x => x.a.n, x => x.a.p / x.a.s];
  const fill = () => {
    body.replaceChildren(); const key = track.key, f = COLS[track.col], list = [...group(key)].map(([k, a]) => ({ k, a })).filter(x => x.k.toLowerCase().includes(track.text.toLowerCase())).sort((x, y) => { const a = f(x), b = f(y); return (a < b ? -1 : a > b ? 1 : 0) * (track.up ? 1 : -1); });
    const t = h("table", { class: "track" }, body), tr = h("tr", {}, h("thead", {}, t)), tb = h("tbody", {}, t);
    [key, ...HEAD, "Status"].forEach((c, i) => { const th = h("th", { scope: "col", "aria-sort": i === track.col ? (track.up ? "ascending" : "descending") : "none" }, tr); h("button", { type: "button" }, th, c + (i === track.col ? (track.up ? " ↑" : " ↓") : "")).onclick = () => { if (track.col === i) track.up = !track.up; else { track.col = i; track.up = !i; } fill(); }; });
    for (const { k, a } of list.slice(0, 200)) { const row = h("tr", F[key]?.has(k) ? { class: "on" } : {}, tb), [st, c] = STATUS(a); h("button", { type: "button" }, h("td", {}, row), k); for (const v of [usd(a.s), usd(a.p), pct(a.p / a.s), pct(a.d / a.n), int(a.n)]) h("td", /^-/.test(v) ? { class: "neg" } : {}, row, v); const s = h("span", { class: "tag" }, h("td", {}, row), st); s.style.setProperty("--c", c); row.style.cursor = "pointer"; row.onclick = () => toggle(key, k); }
    if (!list.length) h("p", { class: "empty" }, body, "Nothing found."); else if (list.length > 200) h("p", { class: "note" }, body, `First 200 of ${int(list.length)} rows. Search to find more.`);
  };
  q.oninput = () => { track.text = q.value; fill(); }; sel.onchange = () => { track.key = sel.value; track.text = q.value = ""; fill(); }; fill();
}

/* ---------- Data for cards ---------- */
const series = (key, m = M[measure], order) => { const l = [...group(key)].map(([k, a]) => ({ k, a, v: m.f(a) })); const all = dim[key].all; return l.sort(order === "natural" ? (x, y) => all.indexOf(x.k) - all.indexOf(y.k) : (x, y) => y.v - x.v); };
const HEAD = ["Sales", "Profit", "Margin", "Avg discount", "Lines"], tab = (name, data) => [[name, ...HEAD], data.map(d => [d.k, usd(d.a.s), usd(d.a.p), d.a.s ? pct(d.a.p / d.a.s) : "-", pct(d.a.d / d.a.n), int(d.a.n)])];
function months() {
  const m = new Map(); for (const i of rows("Year")) { const k = D.month[i]; if (!m.has(k)) m.set(k, blank()); add(m.get(k), i); }
  const ys = F.Year ? YEARS.filter(y => F.Year.has(y)) : YEARS, out = []; for (const y of ys) for (let j = 0; j < 12; j++) { if (F.Quarter && !F.Quarter.has(QUARTERS[j / 3 | 0]) || F.Month && !F.Month.has(MONTHS[j])) continue; const a = m.get(YEARS.indexOf(y) * 12 + j) || blank(); out.push({ k: `${MONTHS[j]} ${y}`, year: y, a, v: M[measure].f(a), tip: facts(a) }); } return out;
}
function pareto() {
  const l = [...group("Customer", false)].map(([k, a]) => ({ k, a })).sort((x, y) => y.a.p - x.a.p), net = l.reduce((t, d) => t + d.a.p, 0); let c = 0;
  return l.map((d, i) => { c += d.a.p; return { k: `Top ${int(i + 1)} customers (${pct((i + 1) / l.length)})`, v: c, tip: [["Running profit", usd(c)], ["Share of net profit", net > 0 ? pct(c / net) : "-"], ["This customer", usd(d.a.p)]], who: d.k, a: d.a }; });
}
const best = (key, n, up) => [...group(key, false)].map(([k, a]) => ({ k, a })).sort((x, y) => up ? y.a.p - x.a.p : x.a.p - y.a.p).slice(0, n);
function whatIf() {
  let now = 0, gain = 0, n = 0, all = 0;
  for (const i of rows()) { all += D.profit[i]; if (D.discount[i] > .2) { n++; now += D.profit[i]; gain += D.sales[i] / (1 - D.discount[i]) * .8 - (D.sales[i] - D.profit[i]); } }
  return { n, now, all, change: gain * stay / 100 - now };
}

/* ---------- Pages ---------- */
const mName = () => measure, by = (key, cls, o = {}) => ({ id: key, cls, title: () => `${o.m || mName()} by ${key.toLowerCase()}`, data: () => series(key, M[o.m || measure], o.order), draw: (b, d) => (o.col ? columns : hbars)(b, d, key, M[o.m || measure], o.labels), table: d => tab(key, d), ...o.x });
const PAGES = {
  Overview: [
    { id: "trend", cls: "c3", big: () => [M[measure].long(M[measure].f(total(rows()))), measure === "Profit margin" || measure === "Average discount" ? "for all shown lines" : "in total"], title: () => `${measure} by month`, note: "Click the line to filter by that year.", data: months, draw: (b, d) => line(b, d, M[measure], { xt: d.map((x, i) => d.every(z => z.year === x.year) ? [i, x.k.slice(0, 3)] : !i || d[i - 1].year !== x.year ? [i, x.year] : null).filter(Boolean), id: "a", peak: true, label: measure + " by month", click: p => toggle("Year", p.year) }), table: d => tab("Month", d) },
    { id: "gauge", cls: "c2", title: () => "Order lines that make profit", big: () => { const a = total(rows()); return [pct(1 - a.loss / a.n), `${int(a.loss)} lines sold at a loss`]; }, data: () => { const r = rows(); return r.length ? [1] : []; }, draw: b => gauge(b, rows()) },
    { id: "donut", cls: "c2", title: () => "Sales by category", data: () => series("Category", M.Sales), draw: donut, table: d => tab("Category", d) },
    { id: "cal", cls: "c2", title: () => `Strong months: ${measure.toLowerCase()}`, data: () => series("Month", M[measure], "natural"), draw: calendar, table: d => tab("Month", d) },
    by("Region", "c2"),
    { id: "track", cls: "c4 wrap tall", title: () => "Profit tracker", data: () => [1], draw: tracker }],
  Products: [
    by("Sub-category", "c2 r2 tall"),
    { id: "heat", cls: "c2 r2 tall", title: () => "Average profit per line: product and discount", note: "Orange = profit, red = loss. Empty = no sales.", data: () => [...group("Sub-category")].map(([k, a]) => ({ k, a })), draw: heat, table: () => { const o = []; for (const s of L.sub) for (const b of L.band) { const a = blank(); for (const i of rows()) if (L.sub[D.sub[i]] === s && L.band[D.band[i]] === b) add(a, i); if (a.n) o.push([s + ", " + b, usd2(a.p / a.n), int(a.n)]); } return [["Product and discount", "Avg profit", "Lines"], o]; } },
    ...[["Most profitable products", true], ["Products with the biggest loss", false]].map(([t, up]) => ({ id: t, cls: "c2", title: () => t, data: () => best("Product", 10, up).filter(d => up ? d.a.p > 0 : d.a.p < 0), draw: (b, d) => grid(b, ["Product", "Sales", "Profit"], d.map(x => [x.k, usd(x.a.s), usd(x.a.p)]), "Product") }))],
  Places: [
    { id: "map", cls: "c3 r2", title: () => `${measure} by state`, note: "Orange = above zero, red = loss. Stronger colour = bigger. Click a state to filter.", data: () => series("State"), draw: (b, d) => tiles(b, d, M[measure]), table: d => tab("State", d) },
    by("Region", "c3"),
    { id: "scatter", cls: "c3", title: () => "Discount and profit margin by state (size = sales)", data: () => series("State").map(d => ({ ...d, x: d.a.d / d.a.n, y: d.a.p / d.a.s })), draw: scatter, table: d => tab("State", d) }],
  Discounts: [
    { id: "level", cls: "c4", title: () => "Average profit per line at each discount", data: () => series("Discount", { f: a => a.p / a.n }, "natural").map(d => ({ ...d, extra: [["Average profit per line", usd2(d.v)]] })), draw: (b, d) => columns(b, d, "Discount", M.Profit, true), table: d => [["Discount", "Avg profit per line", "Profit", "Lines"], d.map(x => [x.k, usd2(x.v), usd(x.a.p), int(x.a.n)])] },
    { id: "what", cls: "c2 short", title: () => "What if discounts stop at 20%?", data: () => [1], draw: b => {
      b.classList.add("what", "scroll"); h("p", {}, b, "Lines above 20% off are priced at 20% off. Costs stay the same."); const lab = h("label", {}, b), t = h("span", {}, lab), r = h("input", { type: "range", min: 0, max: 100, step: 5, value: stay }, lab), o = h("output", {}, b), p = h("p", {}, b);
      const go = () => { stay = +r.value; const w = whatIf(); t.textContent = `Buyers who stay: ${stay}%`; o.textContent = (w.change >= 0 ? "+" : "") + usd(w.change); p.textContent = `Profit change. From ${usd(w.all)} to ${usd(w.all + w.change)}. It covers ${int(w.n)} lines that earned ${usd(w.now)}. This is a simple scenario, not a forecast.`; }; r.oninput = go; go(); } },
    by("Discount band", "c2", { m: "Profit", order: "natural" }), by("Region", "c2", { m: "Average discount" }), by("Segment", "c2", { m: "Average discount" })],
  Customers: [
    { id: "pareto", cls: "c4", title: () => "Running total of profit, from best to worst customer", note: "The line falls at the end because the last customers lose money.", data: pareto, draw: (b, d) => line(b, d, M.Profit, { xt: [0, .2, .4, .6, .8, 1].map(q => [Math.round(q * (d.length - 1)), q * 100 + "%"]), id: "b", label: "Running profit" }), table: d => tab("Customer", d.map(x => ({ k: x.who, a: x.a }))) },
    by("Segment", "c2"),
    ...[["Best customers", true], ["Customers with the biggest loss", false]].map(([t, up]) => ({ id: t, cls: "c3", title: () => t, data: () => best("Customer", 10, up).filter(d => up ? d.a.p > 0 : d.a.p < 0), draw: (b, d) => grid(b, ["Customer", "Sales", "Profit", "Avg discount"], d.map(x => [x.k, usd(x.a.s), usd(x.a.p), pct(x.a.d / x.a.n)]), "Customer") }))]
};

/* ---------- Render ---------- */
const PAGE_TITLE = { Overview: "Superstore sales overview", Products: "Products", Places: "Places", Discounts: "Discounts", Customers: "Customers" };
function kpis() {
  const ids = r => ({ ...total(r), o: new Set(r.map(i => D.order[i])).size, c: new Set(r.map(i => D.customer[i])).size }), r = rows(), a = ids(r);
  // change: the latest chosen year against the year before it, with the same other filters
  const yr = F.Year ? [...F.Year].sort().pop() : "2017", old = String(yr - 1), ry = rows("Year"), now = ids(ry.filter(i => dim.Year.get(i) === yr)), was = ids(ry.filter(i => dim.Year.get(i) === old)), mar = x => x.p / x.s, los = x => x.loss / x.n;
  const list = [["Sales", usd(a.s), x => x.s, MAIN, "Products"], ["Profit", usd(a.p), x => x.p, GREEN, "Places"], ["Profit margin", a.s ? pct(a.p / a.s) : "-", mar, COOL, "Discounts"], ["Orders", int(a.o), x => x.o, MAIN, "Customers"], ["Customers", int(a.c), x => x.c, COOL], ["Loss lines", a.n ? pct(los(a)) : "-", los, RED]];
  $("kpis").replaceChildren();
  for (const [k, v, f, c, to] of page === "Overview" ? list.slice(0, 4) : list) {
    const box = h("div", { class: "kpi" }, $("kpis")), top = h("div", { class: "top" }, box); icon({ "Profit margin": "Margin", "Loss lines": "Loss" }[k] || k, h("span", { class: "bub" }, top), c); h("span", {}, top, k);
    h("strong", /^-./.test(v) ? { class: "neg" } : {}, box, v); const foot = h("div", { class: "foot" }, box), t = h("span", {}, foot), x = now.n && was.n ? (f === mar || f === los ? f(now) - f(was) : f(was) > 0 ? f(now) / f(was) - 1 : null) : null;
    if (x == null) t.textContent = was.n ? "No % change" : `No data for ${old}`; else { h("span", { class: x === 0 ? "" : (x > 0) === (f !== los) ? "up" : "down2" }, t, (x > 0 ? "▲ +" : x < 0 ? "▼ " : "") + (x * 100).toFixed(1) + (f === mar || f === los ? " pts" : "%")); t.append(` ${yr} vs ${old}`); }
    if (to) { const b = h("button", { type: "button", "aria-label": `${k} details: open ${to}` }, foot, "Details ↗"); b.onclick = () => { if (M[k]) measure = k; page = to; render(); }; }
  }
  const on = Object.entries(F).map(([k, s]) => `${k}: ${[...s].join(", ")}`), n = Object.values(F).reduce((t, x) => t + x.size, 0); $("title").textContent = PAGE_TITLE[page]; $("status").textContent = $("status").title = (on.length ? "Filters: " + on.join(" | ") : "All data, no filters") + `. ${int(a.n)} order lines.`; $("count").textContent = n ? `${n} filter${n > 1 ? "s" : ""} on` : "No filters on";
}
function render() {
  hideTip(); document.body.dataset.page = page; $("measure").value = measure;
  for (const b of $("tabs").children) b.setAttribute("aria-selected", b.textContent === page);
  for (const b of document.querySelectorAll(".opts button")) b.setAttribute("aria-pressed", !!F[b.dataset.k]?.has(b.textContent));
  for (const b of document.querySelectorAll(".badge")) { const n = F[b.dataset.k]?.size || 0; b.hidden = !n; b.textContent = n; }
  for (const s of document.querySelectorAll("select[data-k]")) { const f = F[s.dataset.k]; s.value = f ? (f.size === 1 ? [...f][0] : "*") : ""; }
  kpis(); const box = $("charts"); box.replaceChildren();
  const todo = PAGES[page].map(c => {
    const d = c.data(), ok = d.length && d.some(x => x === 1 || x.a.n), card = h("article", { class: "card " + c.cls }, box), head = h("div", { class: "head" }, card), id = page + c.id; h("h2", {}, head, c.title()); const isT = c.table && asTable.has(id);
    if (c.table) { const t = isT ? "Show chart" : "Show table", b = h("button", { type: "button", class: "round", title: t, "aria-label": t + ": " + c.title() }, head); icon(isT ? "chart" : "table", b); b.onclick = () => { isT ? asTable.delete(id) : asTable.add(id); render(); }; }
    if (c.big && ok && !isT) { const [v, t] = c.big(), p = h("p", { class: "big" }, card, v); h("small", {}, p, t); } if (c.note && !isT) h("p", { class: "note" }, card, c.note); return [c, h("div", { class: "body" }, card), isT, d, ok, head];
  });
  for (const [c, body, isT, d, ok, head] of todo) { if (!ok) h("p", { class: "empty" }, body, "No data for these filters."); else if (isT) grid(body, ...c.table(d)); else c.draw(body, d, head); }
}

/* ---------- Controls ---------- */
for (const p in PAGES) { const b = h("button", { type: "button", role: "tab" }, $("tabs")); icon(p, b); b.append(p); b.onclick = () => { page = p; $("content").parentElement.scrollTop = 0; render(); }; }
for (const m in M) h("option", {}, $("measure"), m); $("measure").onchange = e => { measure = e.target.value; render(); };
for (const k of [...SLICERS, ...DROPS]) {
  const box = h("details", ["Year", "Region"].includes(k) ? { open: "" } : {}, $("groups")), sum = h("summary", {}, box); icon(k, sum); h("span", {}, sum, k); h("span", { class: "badge", hidden: "", "data-k": k }, sum); icon("down", sum).classList.add("down");
  const o = h("div", { class: "opts", role: "group", "aria-label": k }, box);
  if (SLICERS.includes(k)) for (const v of dim[k].all) { const b = h("button", { type: "button", "aria-pressed": false }, o, v); b.dataset.k = k; b.onclick = () => toggle(k, v); }
  else { const s = h("select", { "aria-label": k, "data-k": k }, o); h("option", { value: "" }, s, "All"); h("option", { value: "*", hidden: "" }, s, "Several"); for (const v of [...dim[k].all].sort()) h("option", {}, s, v); s.onchange = () => { if (s.value) F[k] = new Set([s.value]); else delete F[k]; render(); }; }
}
/* Search: pick a result to filter the whole dashboard */
const found = $("found"), box = $("find");
box.oninput = () => {
  const q = box.value.trim().toLowerCase(); found.replaceChildren(); found.hidden = !q; if (!q) return; const hits = [];
  for (const k of ["State", "Sub-category", "Customer", "Product"]) { const l = dim[k].all.filter(v => v.toLowerCase().includes(q)); l.sort((a, b) => b.toLowerCase().startsWith(q) - a.toLowerCase().startsWith(q)); hits.push(...l.slice(0, 3).map(v => [k, v])); }
  for (const [k, v] of hits) { const b = h("button", { type: "button" }, found); h("span", {}, b, v); h("small", {}, b, k); b.onclick = () => { box.value = ""; found.hidden = true; if (!F[k]?.has(v)) toggle(k, v); }; } if (!hits.length) h("p", {}, found, "Nothing found.");
};
box.onkeydown = e => { if (e.key === "Enter") found.querySelector("button")?.click(); if (e.key === "Escape") { box.value = ""; found.hidden = true; } };
addEventListener("pointerdown", e => { if (!e.target.closest(".search")) found.hidden = true; });
$("clear").onclick = () => { for (const k in F) delete F[k]; measure = "Profit"; stay = 50; track.text = ""; render(); };
$("openFilters").onclick = e => { const o = $("slicers").classList.toggle("open"); e.target.setAttribute("aria-expanded", o); };
let wait, wide = innerWidth, tallness = innerHeight; addEventListener("resize", () => { clearTimeout(wait); wait = setTimeout(() => { if (innerWidth !== wide || innerWidth > 860 && innerHeight !== tallness) { wide = innerWidth; tallness = innerHeight; render(); } }, 120); });
render();

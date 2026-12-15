// Helper menggambar orisinal: semua scene digambar kode canvas, tanpa aset luar.
import { FONT, rng } from './config.js';

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, color, w) {
  c.strokeStyle = color; c.lineWidth = w || 2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function text(c, s, x, y, size, color, align, weight) {
  c.fillStyle = color;
  c.font = (weight || 700) + ' ' + size + 'px ' + FONT;
  c.textAlign = align || 'center';
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
export function skyGrad(c, w, h, stops) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [p, col] of stops) g.addColorStop(p, col);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}
export function sun(c, x, y, r, core, glow) {
  const g = c.createRadialGradient(x, y, r * 0.3, x, y, r * 3.2);
  g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,180,80,0)');
  c.fillStyle = g; c.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  circ(c, x, y, r, core);
}
export function moon(c, x, y, r) {
  circ(c, x, y, r, '#f4ecd2');
  circ(c, x - r * 0.35, y - r * 0.2, r * 0.22, '#e2d5ae');
  circ(c, x + r * 0.3, y + r * 0.35, r * 0.16, '#e2d5ae');
  circ(c, x + r * 0.45, y - r * 0.45, r * 0.12, '#e2d5ae');
}
export function stars(c, w, h, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < (n || 70); i++) {
    const x = r() * w, y = r() * h, s = 0.7 + r() * 1.6;
    c.fillStyle = 'rgba(255,246,214,' + (0.35 + r() * 0.6).toFixed(2) + ')';
    c.fillRect(x, y, s, s);
  }
}
export function cloud(c, x, y, s, color) {
  c.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [26, 4, 20], [-27, 5, 19], [8, -10, 20]]) {
    c.beginPath(); c.ellipse(x + dx * s, y + dy * s, r * s, r * 0.62 * s, 0, 0, Math.PI * 2); c.fill();
  }
}
export function bird(c, x, y, s, color) {
  c.strokeStyle = color; c.lineWidth = 2.2 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 9 * s, y); c.quadraticCurveTo(x - 3 * s, y - 6 * s, x, y);
  c.quadraticCurveTo(x + 3 * s, y - 6 * s, x + 9 * s, y);
  c.stroke();
}
// Lampu gantung dengan cahaya; on=false -> bohlam mati.
export function hangingLamp(c, x, yTop, drop, on, shade) {
  line(c, x, yTop, x, yTop + drop, 'rgba(40,26,18,.85)', 2.5);
  const y = yTop + drop;
  if (on) {
    const g = c.createRadialGradient(x, y + 16, 4, x, y + 16, 95);
    g.addColorStop(0, 'rgba(255,196,92,.55)'); g.addColorStop(1, 'rgba(255,196,92,0)');
    c.fillStyle = g; c.fillRect(x - 95, y - 80, 190, 190);
  }
  c.fillStyle = shade || '#8c3b2e';
  c.beginPath();
  c.moveTo(x - 26, y + 14); c.lineTo(x - 9, y - 8); c.lineTo(x + 9, y - 8); c.lineTo(x + 26, y + 14);
  c.closePath(); c.fill();
  circ(c, x, y + 18, 8, on ? '#ffd98a' : '#9a8f7d');
  if (on) circ(c, x - 2, y + 15, 3, '#fff6da');
}
// Rentengan lampu hias melengkung; mati = satu bohlam padam (indeks mati).
export function stringLights(c, x1, y1, x2, y2, sag, n, mati) {
  c.strokeStyle = 'rgba(45,30,20,.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); c.stroke();
  const cols = ['#ffd166', '#ff8fa3', '#8ecae6', '#b7e4a8', '#ffb703'];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    line(c, x, y, x, y + 6, 'rgba(45,30,20,.8)', 1.6);
    if (i === mati) { circ(c, x, y + 11, 5, '#6f6257'); continue; }
    const g = c.createRadialGradient(x, y + 11, 1, x, y + 11, 15);
    g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, 'rgba(255,220,150,0)');
    c.fillStyle = g; c.fillRect(x - 15, y - 4, 30, 30);
    circ(c, x, y + 11, 5, cols[i % cols.length]);
  }
}
// Papan kayu bertuliskan.
export function signBoard(c, x, y, w, h, lines, bg, fg) {
  c.fillStyle = 'rgba(0,0,0,.25)'; rr(c, x + 3, y + 4, w, h, 6); c.fill();
  c.fillStyle = bg || '#5d3a22'; rr(c, x, y, w, h, 6); c.fill();
  c.strokeStyle = 'rgba(255,230,190,.35)'; c.lineWidth = 2; rr(c, x + 4, y + 4, w - 8, h - 8, 4); c.stroke();
  const step = h / (lines.length + 0.4);
  lines.forEach((ln, i) => {
    text(c, ln.s, x + w / 2, y + step * (i + 0.75), ln.size || 15, ln.color || fg || '#ffe8bd');
  });
}
// Meja kayu dengan kaki.
export function table(c, x, y, w, top, leg) {
  c.fillStyle = leg || '#4a2c18';
  c.fillRect(x + 10, y + 12, 10, 62); c.fillRect(x + w - 20, y + 12, 10, 62);
  c.fillStyle = top || '#7a4a26'; rr(c, x, y, w, 16, 5); c.fill();
  c.fillStyle = 'rgba(255,220,170,.18)'; c.fillRect(x + 4, y + 3, w - 8, 3);
  c.strokeStyle = 'rgba(60,35,16,.5)'; c.lineWidth = 1.4;
  for (let i = 1; i < 4; i++) line(c, x + 6, y + 4 + i * 3.4, x + w - 6, y + 4 + i * 3.4, 'rgba(60,35,16,.35)', 1.2);
}
// Cangkir kopi + uap.
export function cup(c, x, y, color, steam) {
  ell(c, x, y + 20, 24, 6, 'rgba(0,0,0,.22)');
  c.fillStyle = color; rr(c, x - 17, y - 6, 34, 26, 6); c.fill();
  c.strokeStyle = color; c.lineWidth = 5;
  c.beginPath(); c.arc(x + 21, y + 6, 9, -1.2, 1.2); c.stroke();
  ell(c, x, y - 5, 16, 5, '#3a2113');
  ell(c, x - 4, y - 6, 7, 2.4, '#6b4429');
  if (steam) {
    c.strokeStyle = 'rgba(255,250,238,.75)'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (const dx of [-7, 4]) {
      c.beginPath(); c.moveTo(x + dx, y - 14);
      c.bezierCurveTo(x + dx - 6, y - 24, x + dx + 6, y - 30, x + dx, y - 42);
      c.stroke();
    }
  }
}
// Teko.
export function teapot(c, x, y, color) {
  ell(c, x, y + 26, 30, 7, 'rgba(0,0,0,.22)');
  c.fillStyle = color;
  c.beginPath(); c.ellipse(x, y + 8, 27, 21, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(x - 24, y + 2); c.lineTo(x - 42, y - 12); c.lineTo(x - 36, y + 8); c.closePath(); c.fill();
  c.strokeStyle = color; c.lineWidth = 6;
  c.beginPath(); c.arc(x + 28, y + 6, 12, -1.25, 1.25); c.stroke();
  ell(c, x, y - 12, 13, 6, color);
  circ(c, x, y - 18, 5, '#3a2a1c');
  ell(c, x - 9, y, 8, 12, 'rgba(255,255,255,.28)');
}
// Piring gorengan; n = jumlah gorengan.
export function fritters(c, x, y, n) {
  ell(c, x, y + 12, 38, 10, '#e8e0d0');
  ell(c, x, y + 9, 32, 8, '#f7f1e2');
  const pos = [[-18, 2], [0, -3], [18, 2], [-9, -9], [10, -9]];
  for (let i = 0; i < n && i < pos.length; i++) {
    const [dx, dy] = pos[i];
    ell(c, x + dx, y + dy, 13, 8, i % 2 ? '#d99a3d' : '#e8b45a');
    ell(c, x + dx - 3, y + dy - 2, 6, 3.4, '#f2cd85');
  }
}
// Kucing duduk; warna bebas, mata terbuka/tertutup, ekor kiri/kanan.
export function cat(c, x, y, s, fur, opts) {
  const o = opts || {};
  ell(c, x, y + 34 * s, 30 * s, 8 * s, 'rgba(0,0,0,.25)');
  c.strokeStyle = fur; c.lineWidth = 8 * s; c.lineCap = 'round';
  const dir = o.tailLeft ? -1 : 1;
  c.beginPath(); c.moveTo(x + dir * 18 * s, y + 30 * s);
  c.quadraticCurveTo(x + dir * 44 * s, y + 26 * s, x + dir * 40 * s, y - 2 * s); c.stroke();
  ell(c, x, y + 16 * s, 24 * s, 21 * s, fur);
  ell(c, x, y + 24 * s, 13 * s, 13 * s, o.belly || 'rgba(255,255,255,.16)');
  circ(c, x, y - 12 * s, 19 * s, fur);
  for (const d of [-1, 1]) {
    c.fillStyle = fur;
    c.beginPath();
    c.moveTo(x + d * 16 * s, y - 24 * s); c.lineTo(x + d * 13 * s, y - 40 * s); c.lineTo(x + d * 3 * s, y - 29 * s);
    c.closePath(); c.fill();
    c.fillStyle = '#e58aa5';
    c.beginPath();
    c.moveTo(x + d * 13 * s, y - 26 * s); c.lineTo(x + d * 11.5 * s, y - 35 * s); c.lineTo(x + d * 6 * s, y - 28 * s);
    c.closePath(); c.fill();
  }
  if (o.stripes) {
    c.strokeStyle = 'rgba(120,60,10,.55)'; c.lineWidth = 3 * s;
    for (const dx of [-8, 0, 8]) line(c, x + dx * s, y - 30 * s, x + dx * s, y - 22 * s, 'rgba(120,60,10,.55)', 3 * s);
  }
  if (o.sleep) {
    c.strokeStyle = '#2b1c12'; c.lineWidth = 2.2 * s;
    for (const d of [-1, 1]) {
      c.beginPath(); c.arc(x + d * 8 * s, y - 14 * s, 4.4 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    }
  } else {
    for (const d of [-1, 1]) {
      ell(c, x + d * 8 * s, y - 14 * s, 4.6 * s, 5.6 * s, '#ffe9a8');
      ell(c, x + d * 8 * s, y - 14 * s, 1.9 * s, 4.6 * s, '#241812');
    }
  }
  c.fillStyle = '#e58aa5';
  c.beginPath(); c.moveTo(x - 3 * s, y - 7 * s); c.lineTo(x + 3 * s, y - 7 * s); c.lineTo(x, y - 3.4 * s); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.3 * s;
  for (const d of [-1, 1]) for (const dy of [-6, -2]) {
    line(c, x + d * 10 * s, y + dy * s, x + d * 24 * s, y + (dy - 2) * s, 'rgba(255,255,255,.5)', 1.3 * s);
  }
  ell(c, x - 12 * s, y + 35 * s, 9 * s, 5 * s, fur);
  ell(c, x + 12 * s, y + 35 * s, 9 * s, 5 * s, fur);
}
// Tanaman pot; warna bunga bebas, nBunga.
export function plant(c, x, y, s, flower, nFlower) {
  c.fillStyle = '#a8542f';
  c.beginPath(); c.moveTo(x - 20 * s, y); c.lineTo(x + 20 * s, y); c.lineTo(x + 14 * s, y + 30 * s); c.lineTo(x - 14 * s, y + 30 * s); c.closePath(); c.fill();
  c.fillStyle = '#c0663a'; rr(c, x - 23 * s, y - 7 * s, 46 * s, 10 * s, 3 * s); c.fill();
  const r = rng(77);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.34;
    const lx = x + Math.cos(a) * 34 * s, ly = y - 8 * s + Math.sin(a) * 34 * s;
    c.strokeStyle = '#3f7d3a'; c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(x, y - 6 * s); c.quadraticCurveTo(x + Math.cos(a) * 18 * s, y - 20 * s, lx, ly); c.stroke();
    ell(c, lx, ly, 9 * s, 5 * s, i % 2 ? '#4c9448' : '#5cab57');
  }
  const spots = [[-26, -34], [0, -46], [26, -34], [-13, -24], [14, -26]];
  for (let i = 0; i < (nFlower == null ? 3 : nFlower) && i < spots.length; i++) {
    const [dx, dy] = spots[i];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circ(c, x + (dx + Math.cos(a) * 6) * s, y + (dy + Math.sin(a) * 6) * s, 5.4 * s, flower);
    }
    circ(c, x + dx * s, y + dy * s, 4 * s, '#ffe08a');
    void r;
  }
}
// Orang chibi duduk/berdiri sederhana; ekspresi: senyum|kaget|ngantuk|sedih.
export function person(c, x, y, s, o) {
  const skin = o.skin || '#e8b48c';
  ell(c, x, y + 62 * s, 26 * s, 7 * s, 'rgba(0,0,0,.22)');
  // badan
  c.fillStyle = o.shirt || '#38618c';
  rr(c, x - 20 * s, y + 12 * s, 40 * s, 46 * s, 12 * s); c.fill();
  if (o.stripes) { c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 3; i++) c.fillRect(x - 20 * s, y + (22 + i * 12) * s, 40 * s, 5 * s); }
  // lengan
  c.strokeStyle = o.shirt || '#38618c'; c.lineWidth = 11 * s; c.lineCap = 'round';
  const armY = o.armUp ? y - 6 * s : y + 40 * s;
  c.beginPath(); c.moveTo(x - 18 * s, y + 20 * s); c.lineTo(x - 30 * s, armY); c.stroke();
  c.beginPath(); c.moveTo(x + 18 * s, y + 20 * s); c.lineTo(x + 30 * s, y + 40 * s); c.stroke();
  circ(c, x - 30 * s, armY, 6.4 * s, skin);
  circ(c, x + 30 * s, y + 40 * s, 6.4 * s, skin);
  // kepala
  circ(c, x, y - 12 * s, 24 * s, skin);
  ell(c, x - 14 * s, y - 2 * s, 6 * s, 4 * s, 'rgba(232,120,110,.4)');
  ell(c, x + 14 * s, y - 2 * s, 6 * s, 4 * s, 'rgba(232,120,110,.4)');
  // rambut / penutup kepala
  if (o.hijab) {
    c.fillStyle = o.hijab;
    c.beginPath(); c.arc(x, y - 14 * s, 27 * s, Math.PI * 0.95, Math.PI * 2.05); c.fill();
    rr(c, x - 27 * s, y - 16 * s, 10 * s, 40 * s, 5 * s); c.fill();
    rr(c, x + 17 * s, y - 16 * s, 10 * s, 40 * s, 5 * s); c.fill();
  } else if (o.cap) {
    c.fillStyle = o.cap;
    c.beginPath(); c.arc(x, y - 18 * s, 24 * s, Math.PI, 0); c.fill();
    ell(c, x + 24 * s, y - 18 * s, 16 * s, 5 * s, o.cap);
  } else if (o.hat) {
    ell(c, x, y - 26 * s, 34 * s, 8 * s, o.hat);
    c.fillStyle = o.hat; rr(c, x - 17 * s, y - 44 * s, 34 * s, 20 * s, 7 * s); c.fill();
    c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x - 17 * s, y - 30 * s, 34 * s, 5 * s);
  } else if (o.bun) {
    c.fillStyle = o.hair || '#4a3220';
    c.beginPath(); c.arc(x, y - 16 * s, 24 * s, Math.PI * 0.98, Math.PI * 2.02); c.fill();
    circ(c, x, y - 40 * s, 10 * s, o.hair || '#4a3220');
  } else {
    c.fillStyle = o.hair || '#2e2018';
    c.beginPath(); c.arc(x, y - 17 * s, 24 * s, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    rr(c, x - 24 * s, y - 26 * s, 48 * s, 10 * s, 5 * s); c.fill();
  }
  // wajah
  const eyeY = y - 12 * s;
  if (o.face === 'ngantuk') {
    c.strokeStyle = '#33241a'; c.lineWidth = 2.4 * s;
    for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * 9 * s, eyeY - 2 * s, 4.6 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
    ell(c, x, y + 2 * s, 4.6 * s, 5.6 * s, '#8a4a3a');
  } else if (o.face === 'kaget') {
    for (const d of [-1, 1]) { circ(c, x + d * 9 * s, eyeY, 5 * s, '#fff'); circ(c, x + d * 9 * s, eyeY, 2.4 * s, '#33241a'); }
    ell(c, x, y + 3 * s, 5 * s, 6.4 * s, '#8a4a3a');
  } else if (o.face === 'sedih') {
    for (const d of [-1, 1]) circ(c, x + d * 9 * s, eyeY, 2.8 * s, '#33241a');
    c.strokeStyle = '#33241a'; c.lineWidth = 2.4 * s;
    c.beginPath(); c.arc(x, y + 9 * s, 7 * s, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  } else {
    for (const d of [-1, 1]) { ell(c, x + d * 9 * s, eyeY, 3 * s, 4.2 * s, '#33241a'); circ(c, x + d * 9 * s + 1, eyeY - 1.4 * s, 1.1 * s, '#fff'); }
    c.strokeStyle = '#8a4a3a'; c.lineWidth = 2.6 * s; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y - 2 * s, 8 * s, Math.PI * 0.18, Math.PI * 0.82); c.stroke();
  }
  if (o.glasses) {
    c.strokeStyle = '#2b2b33'; c.lineWidth = 2.2 * s;
    for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * 9 * s, eyeY, 8 * s, 0, Math.PI * 2); c.stroke(); }
    line(c, x - 1 * s, eyeY, x + 1 * s, eyeY, '#2b2b33', 2.2 * s);
  }
  if (o.mustache) {
    c.strokeStyle = '#5a4632'; c.lineWidth = 4.4 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 10 * s, y + 1 * s); c.quadraticCurveTo(x, y + 5 * s, x + 10 * s, y + 1 * s); c.stroke();
  }
}
// Jendela dengan bingkai; tirai warna, hujan opsional.
export function window_(c, x, y, w, h, o) {
  const opt = o || {};
  c.fillStyle = '#4a2c18'; rr(c, x - 5, y - 5, w + 10, h + 10, 6); c.fill();
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, opt.top || '#f7b267'); g.addColorStop(1, opt.bottom || '#c95d3b');
  c.fillStyle = g; c.fillRect(x, y, w, h);
  if (opt.moon) moon(c, x + w - 26, y + 26, 13);
  if (opt.sun) circ(c, x + 30, y + h - 26, 16, '#ffe3a3');
  c.strokeStyle = '#4a2c18'; c.lineWidth = 5;
  line(c, x + w / 2, y, x + w / 2, y + h, '#4a2c18', 5);
  line(c, x, y + h / 2, x + w, y + h / 2, '#4a2c18', 5);
  if (opt.rain) {
    const r = rng(41);
    c.strokeStyle = 'rgba(220,238,255,.65)'; c.lineWidth = 1.6;
    for (let i = 0; i < 26; i++) {
      const rx = x + 6 + r() * (w - 12), ry = y + 6 + r() * (h - 22);
      line(c, rx, ry, rx - 3, ry + 11, 'rgba(220,238,255,.6)', 1.6);
    }
  }
  if (opt.curtain) {
    c.fillStyle = opt.curtain;
    for (const d of [0, 1]) {
      const cx = d ? x + w - 20 : x;
      c.beginPath();
      c.moveTo(cx, y); c.lineTo(cx + 20, y);
      c.quadraticCurveTo(cx + (d ? 4 : 16), y + h * 0.55, cx + (d ? 14 : 6), y + h);
      c.lineTo(cx, y + h); c.closePath(); c.fill();
    }
    c.fillStyle = 'rgba(0,0,0,.14)';
    for (const d of [0, 1]) { const cx = d ? x + w - 14 : x + 6; c.fillRect(cx, y, 3, h); }
  }
}
// Pohon.
export function tree(c, x, y, s, leaf, fruit) {
  c.fillStyle = '#5a3a22';
  c.beginPath(); c.moveTo(x - 9 * s, y); c.lineTo(x - 4 * s, y - 70 * s); c.lineTo(x + 4 * s, y - 70 * s); c.lineTo(x + 9 * s, y); c.closePath(); c.fill();
  c.strokeStyle = '#5a3a22'; c.lineWidth = 7 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y - 55 * s); c.lineTo(x - 30 * s, y - 88 * s); c.stroke();
  c.beginPath(); c.moveTo(x, y - 60 * s); c.lineTo(x + 30 * s, y - 92 * s); c.stroke();
  const blobs = [[0, -118, 46], [-40, -92, 34], [40, -94, 36], [-16, -140, 32], [20, -138, 30]];
  for (const [dx, dy, r] of blobs) circ(c, x + dx * s, y + dy * s, r * s, leaf);
  const r2 = rng(9);
  for (let i = 0; i < 26; i++) {
    const a = r2() * Math.PI * 2, d = r2() * 52 * s;
    circ(c, x + Math.cos(a) * d, y - 112 * s + Math.sin(a) * d * 0.72, 7 * s, 'rgba(255,255,255,.10)');
  }
  if (fruit) {
    const spots = [[-34, -104], [8, -128], [38, -88], [-8, -88], [24, -116]];
    for (let i = 0; i < fruit && i < spots.length; i++) {
      circ(c, x + spots[i][0] * s, y + spots[i][1] * s, 7 * s, '#e2543e');
      circ(c, x + spots[i][0] * s - 2, y + spots[i][1] * s - 2, 2.2 * s, '#ffb59d');
    }
  }
}
// Jam dinding; jarum jam/menit dalam derajat.
export function wallClock(c, x, y, r, hourDeg, minDeg) {
  circ(c, x, y, r + 4, '#4a2c18');
  circ(c, x, y, r, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6), i % 3 === 0 ? 2.6 : 1.5, '#6b4a2e');
  }
  const ha = (hourDeg * Math.PI) / 180, ma = (minDeg * Math.PI) / 180;
  line(c, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, '#33241a', 4);
  line(c, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, '#33241a', 2.6);
  circ(c, x, y, 3.4, '#c0392b');
}

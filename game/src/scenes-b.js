// Scene level 4-6. paint(c, d): d = Set indeks perbedaan yang aktif (panel kanan).
import * as A from './art.js';
import { rng } from './config.js';

// ---------- Level 4: Dapur Nenek ----------
function paintDapur(c, d) {
  A.skyGrad(c, 560, 430, [[0, '#f3e2c2'], [0.7, '#ecd3ac'], [1, '#dfc294']]);
  // keramik dinding
  c.strokeStyle = 'rgba(180,140,90,.35)'; c.lineWidth = 1.6;
  for (let x = 0; x <= 560; x += 56) A.line(c, x, 0, x, 318, 'rgba(180,140,90,.3)', 1.6);
  for (let y = 0; y <= 318; y += 53) A.line(c, 0, y, 560, y, 'rgba(180,140,90,.3)', 1.6);
  c.fillStyle = '#b98a5a'; c.fillRect(0, 318, 560, 112);
  for (let x = 0; x < 560; x += 70) A.line(c, x, 318, x - 26, 430, 'rgba(120,80,45,.45)', 2.4);
  // jendela tirai
  A.window_(c, 36, 44, 140, 150, {
    curtain: d.has(0) ? '#4c9448' : '#c0392b',
    top: '#bfe6f7', bottom: '#eaf7d8', sun: true,
  });
  A.plant(c, 72, 202, 0.6, '#ff8fa3', 3);
  // kalender
  c.fillStyle = '#fdf6e3'; A.rr(c, 216, 46, 74, 92, 4); c.fill();
  c.fillStyle = '#c0392b'; A.rr(c, 216, 46, 74, 24, 4); c.fill();
  A.text(c, 'DESEMBER', 253, 58, 12.5, '#fff');
  A.text(c, d.has(5) ? '16' : '15', 253, 102, 40, '#3a2a1c');
  A.text(c, '2026', 253, 128, 12, '#8a6a45');
  // jam dapur
  A.wallClock(c, 510, 66, 26, d.has(3) ? 150 : 330, 60);
  // rak bumbu
  c.fillStyle = '#7a4a26'; c.fillRect(322, 138, 150, 8);
  const jarCols = ['#d99a3d', d.has(2) ? '#2e7fb8' : '#b8452f', '#7a9e43', '#e8b45a'];
  jarCols.forEach((col, i) => {
    const jx = 330 + i * 37;
    c.fillStyle = 'rgba(240,248,255,.55)'; A.rr(c, jx, 100, 28, 38, 5); c.fill();
    c.fillStyle = col; A.rr(c, jx + 3, 114, 22, 21, 4); c.fill();
    c.fillStyle = '#5d3a22'; A.rr(c, jx + 2, 93, 24, 8, 3); c.fill();
  });
  // panci gantung
  for (const [px, col] of [[352, '#9aa2ae'], [404, '#b87333'], [452, '#9aa2ae']]) {
    A.line(c, px, 162, px, 182, '#5a4632', 2.4);
    A.circ(c, px, 202, 21, col);
    A.circ(c, px, 202, 15, 'rgba(0,0,0,.18)');
    A.circ(c, px - 6, 194, 5, 'rgba(255,255,255,.5)');
  }
  // kompor + panci besar beruap
  c.fillStyle = '#4a4f58'; A.rr(c, 252, 288, 150, 62, 6); c.fill();
  c.fillStyle = '#33373f'; A.rr(c, 252, 288, 150, 14, 6); c.fill();
  for (const kx of [278, 312, 346, 378]) A.circ(c, kx, 322, 8, '#22262d');
  A.ell(c, 316, 288, 44, 9, '#22262d');
  c.fillStyle = '#b8bec8'; A.rr(c, 278, 238, 76, 50, 8); c.fill();
  c.fillStyle = '#9aa2ae'; A.rr(c, 272, 230, 88, 13, 6); c.fill();
  A.circ(c, 316, 226, 7, '#5d3a22');
  A.ell(c, 296, 262, 12, 18, 'rgba(255,255,255,.35)');
  if (!d.has(1)) {
    c.strokeStyle = 'rgba(255,252,244,.85)'; c.lineWidth = 4; c.lineCap = 'round';
    for (const dx of [-20, 0, 20]) {
      c.beginPath(); c.moveTo(316 + dx, 216);
      c.bezierCurveTo(308 + dx, 198, 324 + dx, 190, 316 + dx, 172);
      c.stroke();
    }
  }
  // ketel kecil
  A.teapot(c, 442, 272, '#c0392b');
  c.fillStyle = '#6e4525'; c.fillRect(414, 300, 96, 10);
  // nenek berkacamata
  A.person(c, 168, 252, 1.12, {
    shirt: '#7b4b94', face: 'senyum', bun: true, hair: '#d8d2c8',
    glasses: !d.has(4),
  });
  // meja makan kecil + mangkuk
  A.table(c, 428, 338, 116, '#8a5a30', '#6e4525');
  A.ell(c, 470, 332, 26, 10, '#2e7fb8');
  A.ell(c, 470, 328, 21, 7.6, '#fdf3e0');
  A.cup(c, 520, 326, '#e8b45a', true);
  // tanaman pojok kiri bawah
  A.plant(c, 56, 378, 0.95, d.has(6) ? '#8ecae6' : '#e2543e', 4);
  // kucing dapur: arah ekor berubah
  A.cat(c, 330, 378, 0.92, '#e08a3c', { stripes: true, tailLeft: false, belly: '#f7d9ae' });
  // sapu bersandar
  A.line(c, 128, 250, 104, 392, '#a9743c', 5);
  c.fillStyle = '#d9b380';
  c.beginPath(); c.moveTo(92, 392); c.lineTo(118, 392); c.lineTo(110, 352); c.lineTo(100, 352); c.closePath(); c.fill();
}

export const levelDapur = {
  name: 'Dapur Nenek',
  sub: 'Sup ayam hampir matang, jangan sampai gosong.',
  paint: paintDapur,
  diffs: [
    { x: 106, y: 118, r: 52, label: 'Warna tirai jendela berubah' },
    { x: 316, y: 196, r: 40, label: 'Uap panci hilang' },
    { x: 381, y: 116, r: 32, label: 'Warna isi toples berubah' },
    { x: 510, y: 66, r: 34, label: 'Jarum jam berubah' },
    { x: 168, y: 238, r: 36, label: 'Kacamata nenek hilang' },
    { x: 253, y: 96, r: 40, label: 'Tanggal kalender berubah' },
    { x: 56, y: 342, r: 38, label: 'Warna bunga pot berubah' },
  ],
};

// ---------- Level 5: Stasiun Kecil ----------
function paintStasiun(c, d) {
  A.skyGrad(c, 560, 430, [[0, '#7fb2d9'], [0.55, '#f2c48d'], [1, '#e8906b']]);
  A.sun(c, 508, 66, 24, '#ffe9a8', 'rgba(255,190,110,.85)');
  A.cloud(c, 150, 52, 0.85, 'rgba(255,240,225,.9)');
  A.cloud(c, 330, 36, 0.65, 'rgba(255,240,225,.8)');
  A.bird(c, 96, 92, 1, '#5a4632');
  A.bird(c, 130, 108, 0.85, '#5a4632');
  if (!d.has(6)) A.bird(c, 64, 70, 1.1, '#5a4632');
  // gunung latar
  c.fillStyle = 'rgba(90,110,140,.55)';
  c.beginPath(); c.moveTo(0, 210); c.lineTo(120, 120); c.lineTo(250, 210); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(330, 210); c.lineTo(470, 108); c.lineTo(560, 190); c.lineTo(560, 210); c.closePath(); c.fill();
  // bangunan stasiun kiri
  c.fillStyle = '#e8d9b8'; c.fillRect(18, 168, 150, 128);
  c.fillStyle = '#9c4a34';
  c.beginPath(); c.moveTo(8, 170); c.lineTo(93, 128); c.lineTo(178, 170); c.closePath(); c.fill();
  A.window_(c, 44, 206, 44, 56, { top: '#ffe9a8', bottom: '#f2b267' });
  c.fillStyle = '#5d3a22'; A.rr(c, 112, 216, 40, 80, 4); c.fill();
  A.circ(c, 144, 258, 3.4, '#ffd98a');
  // jam stasiun di dinding
  A.wallClock(c, 93, 186, 17, d.has(4) ? 60 : 300, 0);
  // papan nama stasiun
  c.fillStyle = '#5d3a22'; c.fillRect(196, 96, 8, 76); c.fillRect(356, 96, 8, 76);
  A.signBoard(c, 186, 52, 188, 50, [
    { s: d.has(0) ? 'STASIUN FAJAR' : 'STASIUN SENJA', size: 20, color: '#ffd98a' },
    { s: 'jalur 1 · kereta sore', size: 12 },
  ], '#274156');
  // kereta
  c.fillStyle = '#2e6e5e'; A.rr(c, 196, 196, 344, 86, 14); c.fill();
  c.fillStyle = '#f2c48d'; c.fillRect(196, 246, 344, 12);
  c.fillStyle = '#24584b'; A.rr(c, 196, 196, 344, 20, 10); c.fill();
  for (let i = 0; i < 5; i++) {
    const wx = 218 + i * 64;
    c.fillStyle = '#cfeaf7'; A.rr(c, wx, 222, 46, 40, 6); c.fill();
    c.strokeStyle = '#1d463c'; c.lineWidth = 3; A.rr(c, wx, 222, 46, 40, 6); c.stroke();
    if (i === 2 && !d.has(2)) {
      // penumpang melambai di jendela tengah
      A.circ(c, wx + 23, 240, 11, '#e8b48c');
      c.fillStyle = '#2e2018'; c.beginPath(); c.arc(wx + 23, 236, 11, Math.PI, 0); c.fill();
      A.circ(c, wx + 19, 240, 1.8, '#33241a'); A.circ(c, wx + 27, 240, 1.8, '#33241a');
      c.strokeStyle = '#8a4a3a'; c.lineWidth = 2;
      c.beginPath(); c.arc(wx + 23, 244, 4.6, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      A.line(c, wx + 34, 254, wx + 42, 232, '#e8b48c', 5);
    }
  }
  c.fillStyle = '#1d463c'; A.rr(c, 498, 216, 34, 66, 6); c.fill();
  A.circ(c, 515, 236, 7, '#ffe9a8');
  for (const wx of [240, 300, 420, 486]) {
    A.circ(c, wx, 292, 17, '#2b2b33'); A.circ(c, wx, 292, 7, '#9aa2ae');
  }
  // rel + peron
  c.fillStyle = '#8a7a68'; c.fillRect(0, 296, 560, 134);
  c.fillStyle = '#c9b896'; c.fillRect(0, 296, 560, 52);
  A.line(c, 0, 310, 560, 310, '#5a5a62', 4);
  A.line(c, 0, 330, 560, 330, '#5a5a62', 4);
  for (let x = 8; x < 560; x += 34) A.line(c, x, 304, x, 336, '#6e5a44', 7);
  c.fillStyle = 'rgba(255,255,255,.5)';
  for (let x = 10; x < 560; x += 44) c.fillRect(x, 356, 26, 5);
  // sinyal
  c.fillStyle = '#3a3f4a'; c.fillRect(524, 196, 7, 104);
  A.rr(c, 512, 158, 30, 52, 7); c.fillStyle = '#22262d'; c.fill();
  A.circ(c, 527, 172, 8.4, d.has(1) ? '#e2543e' : '#5a2e28');
  A.circ(c, 527, 194, 8.4, d.has(1) ? '#2e4a34' : '#57cc6a');
  if (!d.has(1)) { const g = c.createRadialGradient(527, 194, 2, 527, 194, 26); g.addColorStop(0, 'rgba(87,204,106,.55)'); g.addColorStop(1, 'rgba(87,204,106,0)'); c.fillStyle = g; c.fillRect(501, 168, 52, 52); }
  // penumpang menunggu + koper
  A.person(c, 118, 322, 1.05, { shirt: '#b8452f', face: 'senyum', hat: '#38618c' });
  c.fillStyle = d.has(3) ? '#c0392b' : '#8a5a30';
  A.rr(c, 150, 372, 56, 42, 7); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3;
  A.rr(c, 150, 372, 56, 42, 7); c.stroke();
  A.line(c, 168, 372, 168, 414, 'rgba(0,0,0,.3)', 4);
  A.line(c, 188, 372, 188, 414, 'rgba(0,0,0,.3)', 4);
  c.strokeStyle = '#5d3a22'; c.lineWidth = 4;
  c.beginPath(); c.arc(178, 372, 13, Math.PI, 0); c.stroke();
  // bangku + kucing
  c.fillStyle = '#6e4525';
  A.rr(c, 356, 376, 132, 11, 4); c.fill();
  A.rr(c, 356, 348, 132, 9, 4); c.fill();
  c.fillRect(366, 387, 9, 30); c.fillRect(469, 387, 9, 30);
  if (d.has(5)) A.cat(c, 422, 338, 0.8, '#e08a3c', { stripes: true, sleep: true, belly: '#f7d9ae' });
  else A.cat(c, 422, 338, 0.8, '#2b2320', { sleep: true, belly: '#453a34' });
  A.plant(c, 532, 396, 0.8, '#ff8fa3', 3);
  A.hangingLamp(c, 300, 118, 26, true, '#274156');
}

export const levelStasiun = {
  name: 'Stasiun Kecil',
  sub: 'Kereta sore sebentar lagi berangkat.',
  paint: paintStasiun,
  diffs: [
    { x: 280, y: 77, r: 52, label: 'Nama stasiun berubah' },
    { x: 527, y: 183, r: 34, label: 'Lampu sinyal berubah warna' },
    { x: 369, y: 242, r: 36, label: 'Penumpang di jendela hilang' },
    { x: 178, y: 393, r: 38, label: 'Warna koper berubah' },
    { x: 93, y: 186, r: 30, label: 'Jarum jam stasiun berubah' },
    { x: 422, y: 332, r: 38, label: 'Warna kucing di bangku berubah' },
    { x: 64, y: 70, r: 30, label: 'Seekor burung hilang' },
  ],
};

// ---------- Level 6: Taman Kota ----------
function paintTaman(c, d) {
  A.skyGrad(c, 560, 430, [[0, '#8fd3f4'], [0.6, '#cdeffb'], [1, '#eaf9e2']]);
  A.sun(c, 64, 56, 25, '#ffe9a8', 'rgba(255,220,130,.8)');
  A.cloud(c, 250, 46, 0.9, 'rgba(255,255,255,.95)');
  A.cloud(c, 470, 88, 0.7, 'rgba(255,255,255,.88)');
  A.bird(c, 356, 70, 0.95, '#4a6a7a');
  // layangan
  const kx = 452, ky = 64;
  A.line(c, kx, ky + 22, 392, 238, 'rgba(90,70,50,.65)', 1.6);
  c.fillStyle = d.has(1) ? '#2e7fb8' : '#e2543e';
  c.beginPath(); c.moveTo(kx, ky - 26); c.lineTo(kx + 22, ky); c.lineTo(kx, ky + 30); c.lineTo(kx - 22, ky); c.closePath(); c.fill();
  c.fillStyle = d.has(1) ? '#8ecae6' : '#ffb59d';
  c.beginPath(); c.moveTo(kx, ky - 26); c.lineTo(kx + 22, ky); c.lineTo(kx, ky); c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) {
    A.circ(c, kx - 4 - i * 7, ky + 36 + i * 13, 4.6, i % 2 ? '#ffd166' : '#ff8fa3');
  }
  // gedung latar
  c.fillStyle = 'rgba(140,165,190,.6)';
  c.fillRect(392, 150, 62, 130); c.fillRect(466, 178, 52, 102);
  c.fillStyle = 'rgba(255,255,255,.55)';
  const r = rng(23);
  for (let i = 0; i < 18; i++) c.fillRect(398 + r() * 112, 160 + r() * 104, 9, 12);
  // rumput + jalan setapak
  c.fillStyle = '#7ec850'; c.fillRect(0, 282, 560, 148);
  c.fillStyle = '#69b843'; c.fillRect(0, 282, 560, 16);
  c.fillStyle = '#e8d9b8';
  c.beginPath(); c.moveTo(226, 430); c.lineTo(288, 318); c.lineTo(330, 318); c.lineTo(420, 430); c.closePath(); c.fill();
  const r2 = rng(55);
  for (let i = 0; i < 90; i++) {
    A.line(c, r2() * 560, 300 + r2() * 124, r2() * 560, 292 + r2() * 124, 'rgba(70,150,60,.5)', 1.8);
  }
  // pohon besar berbuah
  A.tree(c, 108, 330, 1.18, '#4c9448', d.has(0) ? 2 : 5);
  // air mancur
  A.ell(c, 308, 356, 74, 20, '#b8c4cc');
  A.ell(c, 308, 350, 66, 16, '#7fd4f7');
  c.fillStyle = '#9aa8b2'; A.rr(c, 300, 300, 16, 48, 5); c.fill();
  A.ell(c, 308, 300, 30, 9, '#b8c4cc');
  A.ell(c, 308, 297, 24, 6.6, '#7fd4f7');
  if (!d.has(2)) {
    c.strokeStyle = 'rgba(160,225,250,.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
    for (const dx of [-42, -20, 0, 20, 42]) {
      c.beginPath(); c.moveTo(308, 292);
      c.quadraticCurveTo(308 + dx * 0.7, 252, 308 + dx * 1.35, 344);
      c.stroke();
    }
    for (let i = 0; i < 14; i++) A.circ(c, 262 + r2() * 92, 330 + r2() * 22, 2.4, 'rgba(255,255,255,.85)');
  }
  // bangku + pembaca buku
  c.fillStyle = '#6e4525';
  A.rr(c, 150, 372, 118, 11, 4); c.fill();
  A.rr(c, 150, 344, 118, 9, 4); c.fill();
  c.fillRect(160, 383, 9, 30); c.fillRect(249, 383, 9, 30);
  A.person(c, 206, 318, 0.98, d.has(5)
    ? { shirt: '#e8b45a', face: 'senyum' }
    : { shirt: '#e8b45a', face: 'senyum', cap: '#c0392b' });
  c.fillStyle = '#fdf6e3'; A.rr(c, 188, 352, 38, 26, 3); c.fill();
  A.line(c, 207, 352, 207, 378, '#c9b896', 2.4);
  c.strokeStyle = 'rgba(90,70,50,.5)'; c.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) { A.line(c, 193, 359 + i * 6, 203, 359 + i * 6, 'rgba(90,70,50,.5)', 1.6); A.line(c, 211, 359 + i * 6, 221, 359 + i * 6, 'rgba(90,70,50,.5)', 1.6); }
  // gerobak es krim
  const umb = d.has(3) ? '#7b4b94' : '#ff8fa3';
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? '#fdf6e3' : umb;
    c.beginPath(); c.moveTo(486, 216);
    c.arc(486, 262, 58, Math.PI + (i / 6) * Math.PI, Math.PI + ((i + 1) / 6) * Math.PI);
    c.closePath(); c.fill();
  }
  A.line(c, 486, 216, 486, 330, '#5a4632', 4);
  c.fillStyle = '#fdf6e3'; A.rr(c, 440, 300, 94, 52, 7); c.fill();
  c.strokeStyle = '#d9b380'; c.lineWidth = 3; A.rr(c, 440, 300, 94, 52, 7); c.stroke();
  A.text(c, 'ES KRIM', 487, 322, 16, '#c0392b');
  A.text(c, '5rb saja', 487, 342, 12, '#8a6a45');
  A.circ(c, 458, 362, 13, '#3a3f4a'); A.circ(c, 516, 362, 13, '#3a3f4a');
  // penjual es krim kecil
  A.person(c, 414, 306, 0.82, { shirt: '#2a9d8f', face: 'senyum', cap: '#fdf6e3' });
  // bedeng bunga
  const bed = d.has(4) ? '#8ecae6' : '#ff8fa3';
  A.ell(c, 120, 404, 92, 18, '#5d8a3c');
  const r3 = rng(71);
  for (let i = 0; i < 22; i++) {
    const fx = 44 + r3() * 152, fy = 392 + r3() * 22;
    A.circ(c, fx, fy, 5.4, i % 3 === 0 ? '#ffd166' : bed);
    A.circ(c, fx, fy, 2, '#fff3d6');
  }
  // kucing taman
  A.cat(c, 386, 392, 0.88, '#2b2320', { sleep: !d.has(6), belly: '#453a34' });
  // papan taman + lampu
  A.signBoard(c, 24, 196, 104, 44, [
    { s: 'TAMAN KOTA', size: 15, color: '#ffd98a' },
    { s: 'jaga kebersihan', size: 11 },
  ], '#38618c');
  c.fillStyle = '#5d3a22'; c.fillRect(72, 240, 8, 52);
}

export const levelTaman = {
  name: 'Taman Kota',
  sub: 'Sore cerah, es krim dan layangan.',
  paint: paintTaman,
  diffs: [
    { x: 108, y: 196, r: 52, label: 'Buah di pohon berkurang' },
    { x: 452, y: 64, r: 38, label: 'Warna layangan berubah' },
    { x: 308, y: 300, r: 48, label: 'Air mancur berhenti' },
    { x: 486, y: 238, r: 46, label: 'Warna payung gerobak berubah' },
    { x: 120, y: 402, r: 44, label: 'Warna bunga taman berubah' },
    { x: 206, y: 286, r: 36, label: 'Topi pembaca hilang' },
    { x: 386, y: 386, r: 38, label: 'Kucing terbangun' },
  ],
};

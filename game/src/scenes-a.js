// Scene level 1-3. paint(c, d): d = Set indeks perbedaan yang aktif (panel kanan).
import * as A from './art.js';
import { rng } from './config.js';

function floorBoards(c, y, h, base, dark) {
  c.fillStyle = base; c.fillRect(0, y, 560, h);
  for (let i = 0; i < 8; i++) A.line(c, 0, y + 8 + i * (h / 8), 560, y + 8 + i * (h / 8), dark, 2);
  const r = rng(31);
  for (let i = 0; i < 40; i++) {
    c.fillStyle = 'rgba(0,0,0,.08)';
    c.fillRect(r() * 560, y + r() * h, 18 + r() * 30, 2.4);
  }
}
function jars(c, x, y, cols) {
  cols.forEach((col, i) => {
    const jx = x + i * 34;
    c.fillStyle = 'rgba(240,248,255,.5)'; A.rr(c, jx, y, 26, 36, 5); c.fill();
    c.fillStyle = col; A.rr(c, jx + 3, y + 12, 20, 21, 4); c.fill();
    c.fillStyle = '#8c3b2e'; A.rr(c, jx + 2, y - 6, 22, 8, 3); c.fill();
  });
}

// ---------- Level 1: Warung Kopi Senja ----------
function paintWarung(c, d) {
  A.skyGrad(c, 560, 430, [[0, '#6e3b2a'], [0.62, '#8a4f30'], [1, '#5d3423']]);
  // papan dinding vertikal
  for (let x = 0; x < 560; x += 46) A.line(c, x, 0, x, 322, 'rgba(50,26,14,.35)', 2.4);
  floorBoards(c, 322, 108, '#4e2e1a', 'rgba(30,16,8,.6)');
  // jendela hujan senja
  A.window_(c, 34, 52, 128, 138, { rain: true, sun: true, curtain: '#b8452f', top: '#f2a65a', bottom: '#b84a39' });
  A.plant(c, 66, 196, 0.62, '#e58aa5', 2);
  // rak toples
  c.fillStyle = '#4a2c18'; c.fillRect(196, 128, 128, 8);
  jars(c, 202, 88, ['#d99a3d', '#b8452f', '#7a9e43']);
  // jam dinding
  A.wallClock(c, 356, 78, 27, 175, 300);
  // papan menu
  A.signBoard(c, 398, 40, 132, 104, [
    { s: 'MENU', size: 17, color: '#ffd98a' },
    { s: d.has(2) ? 'Kopi ..... 8rb' : 'Kopi ..... 5rb', size: 14.5 },
    { s: 'Gorengan 1rb', size: 14.5 },
    { s: 'Indomie .. 12rb', size: 14.5 },
  ]);
  // lampu gantung + rentengan
  A.hangingLamp(c, 118, 0, 40, true);
  A.hangingLamp(c, 280, 0, 48, !d.has(1));
  A.hangingLamp(c, 452, 0, 38, true, '#38618c');
  A.stringLights(c, 8, 18, 552, 14, 42, 13, -1);
  // poster kecil
  c.fillStyle = '#f2e3c2'; A.rr(c, 190, 158, 76, 82, 4); c.fill();
  A.cup(c, 228, 190, '#b8452f', true);
  A.text(c, 'NGOPI DULU', 228, 226, 11, '#6e3b2a');
  // meja + sajian
  A.table(c, 150, 292, 250);
  A.teapot(c, 262, 258, '#38618c');
  A.fritters(c, 196, 278, d.has(4) ? 3 : 5);
  A.cup(c, 338, 272, d.has(3) ? '#2e7fb8' : '#c0392b', true);
  A.cup(c, 300, 282, '#e8e0d0', false);
  // bangku
  c.fillStyle = '#5d3a22'; A.rr(c, 408, 322, 92, 12, 4); c.fill();
  c.fillRect(416, 334, 9, 44); c.fillRect(483, 334, 9, 44);
  // pelanggan bertopi
  A.person(c, 452, 238, 1.05, d.has(5)
    ? { shirt: '#7a9e43', face: 'senyum' }
    : { shirt: '#7a9e43', face: 'senyum', hat: '#c9a227' });
  // pemilik warung di kiri meja
  A.person(c, 118, 246, 0.98, { shirt: '#b8452f', face: 'senyum', hijab: '#e8b45a' });
  // kucing hitam kesayangan
  if (d.has(0)) A.cat(c, 84, 362, 1.0, '#e08a3c', { stripes: true, belly: '#f7d9ae' });
  else A.cat(c, 84, 362, 1.0, '#2b2320', { belly: '#453a34' });
  // tanaman pojok
  A.plant(c, 514, 368, 1.05, d.has(6) ? '#ffd166' : '#ff8fa3', 4);
  // karung kopi
  c.fillStyle = '#a98a5f'; A.rr(c, 486, 300, 52, 44, 12); c.fill();
  A.text(c, 'KOPI', 512, 322, 13, '#5d3a22');
}

export const levelWarung = {
  name: 'Warung Kopi Senja',
  sub: 'Hujan gerimis, kopi masih mengepul.',
  paint: paintWarung,
  diffs: [
    { x: 84, y: 356, r: 42, label: 'Warna kucing berubah' },
    { x: 280, y: 64, r: 34, label: 'Lampu tengah padam' },
    { x: 464, y: 82, r: 40, label: 'Harga kopi di menu berubah' },
    { x: 338, y: 272, r: 32, label: 'Warna cangkir berubah' },
    { x: 196, y: 274, r: 36, label: 'Gorengan berkurang' },
    { x: 452, y: 200, r: 36, label: 'Topi pelanggan hilang' },
    { x: 514, y: 332, r: 38, label: 'Warna bunga berubah' },
  ],
};

// ---------- Level 2: Pasar Pagi ----------
function crate(c, x, y, fruit, n) {
  c.fillStyle = '#8a5a30'; A.rr(c, x, y, 96, 44, 4); c.fill();
  c.strokeStyle = 'rgba(60,35,16,.55)'; c.lineWidth = 2;
  for (let i = 1; i < 3; i++) A.line(c, x + 3, y + i * 15, x + 93, y + i * 15, 'rgba(60,35,16,.5)', 2);
  for (let i = 0; i < n; i++) {
    const fx = x + 16 + (i % 4) * 22, fy = y - 8 - Math.floor(i / 4) * 17;
    A.circ(c, fx, fy, 11, fruit);
    A.circ(c, fx - 3, fy - 3, 3.4, 'rgba(255,255,255,.45)');
    A.ell(c, fx + 4, fy - 11, 5, 2.8, '#4c9448');
  }
}
function paintPasar(c, d) {
  A.skyGrad(c, 560, 430, [[0, '#aee2f5'], [0.55, '#fdf0c8'], [1, '#f7d9a0']]);
  A.sun(c, 66, 58, 26, '#ffe9a8', 'rgba(255,214,120,.8)');
  A.cloud(c, 210, 52, 0.9, 'rgba(255,255,255,.92)');
  A.cloud(c, 392, 38, 0.7, 'rgba(255,255,255,.85)');
  A.bird(c, 428, 66, 1, '#4a5a6a');
  A.bird(c, 462, 84, 0.85, '#4a5a6a');
  if (!d.has(3)) A.bird(c, 494, 60, 1.1, '#4a5a6a');
  // atap rumah latar
  c.fillStyle = '#c98a6b';
  for (const [x, w, h] of [[0, 120, 70], [430, 130, 84]]) {
    c.fillRect(x, 196 - h, w, h);
    c.fillStyle = '#9c4a34';
    c.beginPath(); c.moveTo(x - 8, 196 - h); c.lineTo(x + w / 2, 158 - h); c.lineTo(x + w + 8, 196 - h); c.closePath(); c.fill();
    c.fillStyle = '#c98a6b';
  }
  // tanah pasar
  c.fillStyle = '#d9b380'; c.fillRect(0, 330, 560, 100);
  const r = rng(17);
  for (let i = 0; i < 60; i++) { c.fillStyle = 'rgba(150,105,60,.35)'; c.fillRect(r() * 560, 336 + r() * 88, 7, 3); }
  // lapak kiri: tenda garis
  const awn = d.has(0) ? '#2e7fb8' : '#c0392b';
  for (let i = 0; i < 7; i++) {
    c.fillStyle = i % 2 ? '#fdf6e3' : awn;
    c.beginPath();
    c.moveTo(28 + i * 34, 128); c.lineTo(62 + i * 34, 128); c.lineTo(70 + i * 34, 168); c.lineTo(20 + i * 34, 168);
    c.closePath(); c.fill();
    A.circ(c, 45 + i * 34, 170, 15, i % 2 ? '#fdf6e3' : awn);
  }
  c.fillStyle = '#6e4525'; c.fillRect(40, 168, 9, 168); c.fillRect(238, 168, 9, 168);
  A.table(c, 34, 292, 224, '#8a5a30', '#6e4525');
  crate(c, 48, 252, d.has(1) ? '#8fbf4d' : '#f28c28', 8);
  crate(c, 152, 252, '#e2543e', 8);
  // timbangan gantung
  A.line(c, 196, 168, 196, 196, '#5a4632', 2.4);
  A.line(c, 172, 196, 220, 196, '#5a4632', 3);
  for (const dx of [-24, 24]) {
    A.line(c, 196 + dx, 196, 196 + dx, 212, '#5a4632', 1.6);
    A.ell(c, 196 + dx, 216, 17, 6, '#b08a4f');
  }
  A.circ(c, 172, 208, 8, '#f28c28'); A.circ(c, 220, 208, 8, '#8a8f96');
  // penjual berhijab
  A.person(c, 306, 238, 1.12, { shirt: '#8e5aa8', face: 'senyum', hijab: d.has(2) ? '#2a9d8f' : '#7b4b94' });
  // pembeli bertopi cap
  A.person(c, 392, 252, 1.02, { shirt: '#38618c', face: 'kaget', cap: '#c9a227', armUp: true });
  // papan pasar
  A.signBoard(c, 404, 116, 140, 52, [
    { s: d.has(4) ? 'PASAR SORE' : 'PASAR PAGI', size: 19, color: '#ffd98a' },
    { s: 'buka tiap hari', size: 12.5 },
  ], '#38618c');
  c.fillStyle = '#5d3a22'; c.fillRect(466, 168, 9, 150);
  // keranjang telur
  c.fillStyle = '#b08a4f';
  c.beginPath(); c.moveTo(330, 352); c.lineTo(394, 352); c.lineTo(384, 388); c.lineTo(340, 388); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(110,75,35,.6)'; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) A.line(c, 334, 362 + i * 9, 390, 362 + i * 9, 'rgba(110,75,35,.55)', 2);
  const eggs = d.has(6) ? 3 : 6;
  for (let i = 0; i < eggs; i++) A.ell(c, 344 + (i % 3) * 18, 346 - Math.floor(i / 3) * 13, 8, 10, '#fdf3e0');
  // karung beras + sayur
  c.fillStyle = '#e8e0d0'; A.rr(c, 262, 344, 50, 46, 12); c.fill();
  A.text(c, 'BERAS', 287, 367, 12, '#8a6a45');
  for (let i = 0; i < 5; i++) A.ell(c, 96 + i * 16, 356, 9, 16, i % 2 ? '#5cab57' : '#4c9448');
  // kucing pasar
  A.cat(c, 486, 368, 0.95, '#2b2320', { sleep: d.has(5), belly: '#453a34' });
  A.plant(c, 34, 388, 0.8, '#ff8fa3', 3);
}

export const levelPasar = {
  name: 'Pasar Pagi',
  sub: 'Tawar-menawar sebelum matahari tinggi.',
  paint: paintPasar,
  diffs: [
    { x: 146, y: 146, r: 52, label: 'Warna tenda lapak berubah' },
    { x: 96, y: 246, r: 42, label: 'Warna buah di peti berubah' },
    { x: 306, y: 206, r: 40, label: 'Warna hijab penjual berubah' },
    { x: 494, y: 60, r: 30, label: 'Seekor burung hilang' },
    { x: 474, y: 142, r: 44, label: 'Tulisan papan pasar berubah' },
    { x: 486, y: 362, r: 38, label: 'Kucing tertidur' },
    { x: 362, y: 348, r: 36, label: 'Telur di keranjang berkurang' },
  ],
};

// ---------- Level 3: Pos Ronda Malam ----------
function paintPos(c, d) {
  A.skyGrad(c, 560, 430, [[0, '#101c3a'], [0.6, '#1d2c52'], [1, '#2c3a5e']]);
  A.stars(c, 560, 210, 123, 90);
  if (!d.has(0)) A.moon(c, 492, 56, 27);
  else A.cloud(c, 492, 56, 0.95, 'rgba(70,84,120,.95)');
  A.cloud(c, 120, 48, 0.8, 'rgba(52,66,102,.9)');
  // siluet rumah + jendela menyala
  c.fillStyle = '#16223f';
  c.fillRect(0, 210, 110, 130); c.fillRect(452, 196, 108, 144);
  c.beginPath(); c.moveTo(-6, 212); c.lineTo(55, 172); c.lineTo(116, 212); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(446, 198); c.lineTo(506, 156); c.lineTo(566, 198); c.closePath(); c.fill();
  for (const [x, y] of [[24, 240], [64, 272], [478, 232], [516, 268]]) {
    c.fillStyle = '#ffd98a'; c.fillRect(x, y, 20, 26);
    A.line(c, x + 10, y, x + 10, y + 26, '#16223f', 3);
  }
  // tanah
  c.fillStyle = '#1c2a44'; c.fillRect(0, 340, 560, 90);
  c.fillStyle = 'rgba(255,240,200,.07)'; c.fillRect(0, 340, 560, 6);
  // pos ronda: tiang, atap, lantai panggung
  c.fillStyle = '#5d3a22';
  c.fillRect(140, 196, 11, 150); c.fillRect(404, 196, 11, 150);
  c.fillStyle = '#8c3b2e';
  c.beginPath(); c.moveTo(112, 198); c.lineTo(278, 128); c.lineTo(444, 198); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    A.line(c, 140 + i * 8, 188 - i * 12, 416 - i * 8, 188 - i * 12, 'rgba(0,0,0,.25)', 2.2);
  }
  c.fillStyle = '#6e4525'; A.rr(c, 128, 322, 300, 16, 4); c.fill();
  for (let x = 138; x < 420; x += 28) A.line(c, x, 324, x, 336, 'rgba(40,22,10,.5)', 2);
  // dinding belakang pos
  c.fillStyle = '#7a5230'; c.fillRect(151, 196, 253, 126);
  for (let x = 170; x < 404; x += 32) A.line(c, x, 198, x, 320, 'rgba(50,30,14,.4)', 2.2);
  // rentengan lampu (satu padam di panel kanan)
  A.stringLights(c, 110, 168, 446, 168, 30, 11, d.has(3) ? 3 : -1);
  A.hangingLamp(c, 278, 176, 20, true);
  // kentongan tergantung
  if (!d.has(1)) {
    A.line(c, 186, 210, 186, 232, '#3a2a1c', 2.4);
    c.fillStyle = '#a9743c';
    A.rr(c, 174, 232, 24, 62, 11); c.fill();
    c.fillStyle = 'rgba(0,0,0,.28)'; A.rr(c, 182, 244, 8, 38, 4); c.fill();
    A.line(c, 202, 246, 220, 282, '#8a5a30', 5);
    A.circ(c, 202, 246, 6, '#c9a227');
  }
  // jam pos
  if (d.has(6)) A.wallClock(c, 348, 240, 24, 30, 0);
  else A.wallClock(c, 348, 240, 24, 345, 0);
  // papan RT
  A.signBoard(c, 402, 252, 92, 44, [
    { s: d.has(4) ? 'RT 05' : 'RT 03', size: 19, color: '#ffd98a' },
    { s: 'jaga malam', size: 11.5 },
  ], '#274156');
  // petugas ronda mengantuk
  A.person(c, 278, 252, 1.08, {
    shirt: '#38618c', cap: '#274156',
    face: d.has(2) ? 'kaget' : 'ngantuk',
  });
  // meja kecil: termos, cangkir, radio
  A.table(c, 322, 300, 96, '#7a4a26', '#4a2c18');
  c.fillStyle = '#b8452f'; A.rr(c, 336, 262, 20, 38, 6); c.fill();
  c.fillStyle = '#e8e0d0'; A.rr(c, 338, 254, 16, 10, 3); c.fill();
  A.cup(c, 382, 288, '#e8e0d0', true);
  c.fillStyle = '#3a3f4a'; A.rr(c, 226, 282, 44, 26, 4); c.fill();
  A.circ(c, 240, 295, 8, '#c9a227'); A.circ(c, 258, 295, 4.6, '#e8e0d0');
  A.line(c, 264, 282, 292, 250, '#9aa2ae', 2.4);
  // kucing pos
  if (d.has(5)) A.cat(c, 82, 372, 0.95, '#e8e0d0', { belly: '#fffaf0' });
  else A.cat(c, 82, 372, 0.95, '#2b2320', { belly: '#453a34' });
  A.plant(c, 516, 386, 0.85, '#8ecae6', 3);
  // sepeda bersandar (roda + rangka sederhana)
  c.strokeStyle = '#9aa2ae'; c.lineWidth = 3.4;
  for (const wx of [452, 512]) { c.beginPath(); c.arc(wx, 396, 19, 0, Math.PI * 2); c.stroke(); }
  A.line(c, 452, 396, 480, 362, '#b8452f', 4);
  A.line(c, 480, 362, 512, 396, '#b8452f', 4);
  A.line(c, 480, 362, 476, 396, '#b8452f', 4);
  A.line(c, 468, 358, 488, 358, '#3a2a1c', 5);
}

export const levelPos = {
  name: 'Pos Ronda Malam',
  sub: 'Kentongan siap, kopi jangan sampai dingin.',
  paint: paintPos,
  diffs: [
    { x: 492, y: 56, r: 38, label: 'Bulan tertutup awan' },
    { x: 188, y: 262, r: 40, label: 'Kentongan hilang' },
    { x: 278, y: 238, r: 38, label: 'Ekspresi petugas berubah' },
    { x: 217, y: 194, r: 30, label: 'Satu lampu hias padam' },
    { x: 448, y: 274, r: 40, label: 'Nomor RT di papan berubah' },
    { x: 82, y: 366, r: 38, label: 'Warna kucing berubah' },
    { x: 348, y: 240, r: 32, label: 'Jarum jam berubah' },
  ],
};

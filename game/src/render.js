// Render: latar, HUD, dua panel, marker, loupe zoom, overlay menang/kalah.
import { W, H, PANEL_W, PANEL_H, PANEL_Y, PANEL_X, fmtTime } from './config.js';
import * as A from './art.js';
import { LEVELS } from './scenes.js';

const off = [document.createElement('canvas'), document.createElement('canvas')];
off.forEach((cv) => { cv.width = PANEL_W; cv.height = PANEL_H; });

function panelScene(idx, level, variant) {
  const c = off[idx].getContext('2d');
  c.clearRect(0, 0, PANEL_W, PANEL_H);
  c.save();
  c.beginPath(); c.rect(0, 0, PANEL_W, PANEL_H); c.clip();
  level.paint(c, variant ? new Set(level.diffs.keys()) : new Set());
  c.restore();
  return off[idx];
}

function pill(c, x, y, w, label, value, accent) {
  c.fillStyle = 'rgba(255,244,220,.10)';
  A.rr(c, x, y, w, 52, 12); c.fill();
  c.strokeStyle = 'rgba(255,220,170,.28)'; c.lineWidth = 1.6;
  A.rr(c, x, y, w, 52, 12); c.stroke();
  A.text(c, label, x + w / 2, y + 15, 12.5, '#d9b98c');
  A.text(c, value, x + w / 2, y + 37, 21, accent || '#fff3d6');
}

export function draw(c, st, now) {
  const level = LEVELS[st.level];
  // latar kayu gelap
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2b1a12'); g.addColorStop(1, '#1a100b');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 92) A.line(c, x, 0, x, H, 'rgba(0,0,0,.18)', 3);
  A.stringLights(c, -10, 6, W + 10, 6, 26, 21, -1);

  // judul + level
  A.text(c, 'Warung Kopi Senja', 42, 52, 34, '#ffd98a', 'left', 800);
  A.text(c, '— Cari Bedanya', 42, 84, 19, '#e8c9a0', 'left', 600);
  A.text(c, 'Level ' + (st.level + 1) + '/6 · ' + level.name, W - 42, 46, 23, '#fff3d6', 'right', 800);
  A.text(c, level.sub, W - 42, 76, 15.5, '#d9b98c', 'right', 500);

  // HUD tengah: sisa, waktu, skor, hint
  const sisa = level.diffs.length - st.found.size;
  pill(c, 452, 30, 150, 'PERBEDAAN', 'Sisa ' + sisa + ' dari ' + level.diffs.length, sisa ? '#ffd98a' : '#9fe8a8');
  pill(c, 614, 30, 104, 'WAKTU', fmtTime(st.timeLeft), st.timeLeft < 30 ? '#ff9d8a' : '#fff3d6');
  pill(c, 730, 30, 104, 'SKOR', String(st.score));
  // tombol hint
  st.hintBtn = { x: 452, y: 90, w: 150, h: 30 };
  c.fillStyle = st.hints > 0 ? '#8c5a1e' : 'rgba(255,244,220,.08)';
  A.rr(c, st.hintBtn.x, st.hintBtn.y, st.hintBtn.w, st.hintBtn.h, 9); c.fill();
  A.text(c, 'Petunjuk (' + st.hints + ')  [H]', st.hintBtn.x + 75, st.hintBtn.y + 16, 15, '#ffe8bd');
  st.zoomBtn = { x: 614, y: 90, w: 104, h: 30 };
  c.fillStyle = st.zoom ? '#38618c' : 'rgba(255,244,220,.08)';
  A.rr(c, st.zoomBtn.x, st.zoomBtn.y, st.zoomBtn.w, st.zoomBtn.h, 9); c.fill();
  A.text(c, 'Zoom [Z]', st.zoomBtn.x + 52, st.zoomBtn.y + 16, 15, '#d6ecff');
  st.restartBtn = { x: 730, y: 90, w: 104, h: 30 };
  c.fillStyle = 'rgba(255,244,220,.08)';
  A.rr(c, st.restartBtn.x, st.restartBtn.y, st.restartBtn.w, st.restartBtn.h, 9); c.fill();
  A.text(c, 'Ulang [R]', st.restartBtn.x + 52, st.restartBtn.y + 16, 15, '#e8c9a0');

  // titik progres level
  for (let i = 0; i < LEVELS.length; i++) {
    const x = W - 42 - (LEVELS.length - 1 - i) * 30;
    A.circ(c, x, 104, 10, i === st.level ? '#ffd166' : (st.stars[i] ? '#7a9e43' : 'rgba(255,244,220,.16)'));
    A.text(c, String(i + 1), x, 105, 12.5, i === st.level ? '#4a2c10' : '#ffe8bd');
  }

  // dua panel
  const shake = st.shakeUntil > now ? Math.sin(now / 18) * 5 : 0;
  for (let p = 0; p < 2; p++) {
    const x = PANEL_X[p] + (p === st.shakePanel ? shake : 0);
    const y = PANEL_Y;
    c.fillStyle = 'rgba(0,0,0,.45)'; A.rr(c, x + 5, y + 8, PANEL_W, PANEL_H, 14); c.fill();
    c.save();
    A.rr(c, x, y, PANEL_W, PANEL_H, 14); c.clip();
    c.drawImage(panelScene(p, level, p === 1), x, y);
    c.restore();
    c.strokeStyle = '#c9a227'; c.lineWidth = 3.4;
    A.rr(c, x, y, PANEL_W, PANEL_H, 14); c.stroke();
    // label panel
    c.fillStyle = 'rgba(30,18,10,.82)';
    A.rr(c, x + 12, y + 10, 92, 28, 8); c.fill();
    A.text(c, p === 0 ? 'ASLI' : 'BERBEDA', x + 58, y + 25, 14.5, '#ffd98a');
  }

  // marker perbedaan ditemukan: lingkaran emas berdenyut di kedua panel
  const pulse = 1 + Math.sin(now / 260) * 0.07;
  for (const i of st.found) {
    const df = level.diffs[i];
    for (let p = 0; p < 2; p++) {
      const x = PANEL_X[p] + df.x, y = PANEL_Y + df.y;
      c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 7;
      c.beginPath(); c.arc(x, y, df.r * 0.82 * pulse, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#ffd166'; c.lineWidth = 4.4;
      c.beginPath(); c.arc(x, y, df.r * 0.82 * pulse, 0, Math.PI * 2); c.stroke();
      A.circ(c, x + df.r * 0.58, y - df.r * 0.58, 13, '#57cc6a');
      c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x + df.r * 0.58 - 6, y - df.r * 0.58);
      c.lineTo(x + df.r * 0.58 - 1.6, y - df.r * 0.58 + 4.6);
      c.lineTo(x + df.r * 0.58 + 6.4, y - df.r * 0.58 - 4.6);
      c.stroke();
    }
  }

  // sorotan petunjuk: lingkaran putus-putus di area perbedaan berikutnya
  if (st.hintIdx != null && st.hintUntil > now) {
    const df = level.diffs[st.hintIdx];
    for (let p = 0; p < 2; p++) {
      const x = PANEL_X[p] + df.x, y = PANEL_Y + df.y;
      c.strokeStyle = 'rgba(126,212,247,.95)'; c.lineWidth = 3.6;
      c.setLineDash([10, 8]); c.lineDashOffset = -now / 40;
      c.beginPath(); c.arc(x, y, df.r + 26 + Math.sin(now / 200) * 5, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
  }

  // tanda silang salah klik
  if (st.wrongMark && st.wrongMark.until > now) {
    const { x, y } = st.wrongMark;
    c.strokeStyle = '#e2543e'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 15, y - 15); c.lineTo(x + 15, y + 15);
    c.moveTo(x + 15, y - 15); c.lineTo(x - 15, y + 15);
    c.stroke();
    A.text(c, '-5 dtk', x, y - 34, 17, '#ff9d8a');
  }

  // kursor keyboard
  if (st.kbCursor.show && st.phase === 'play') {
    const x = PANEL_X[0] + st.kbCursor.x, y = PANEL_Y + st.kbCursor.y;
    c.strokeStyle = '#7fd4f7'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2); c.stroke();
    A.line(c, x - 24, y, x - 8, y, '#7fd4f7', 2.6);
    A.line(c, x + 8, y, x + 24, y, '#7fd4f7', 2.6);
    A.line(c, x, y - 24, x, y - 8, '#7fd4f7', 2.6);
    A.line(c, x, y + 8, x, y + 24, '#7fd4f7', 2.6);
  }

  // loupe zoom mengikuti mouse / kursor keyboard
  if (st.zoom && st.phase === 'play') {
    const src = st.zoomSrc;
    if (src) {
      const R = 96, zoomF = 2.1;
      const cx = Math.min(Math.max(src.x, R + 8), W - R - 8);
      const cy = Math.min(Math.max(src.y, PANEL_Y + R - 30), PANEL_Y + PANEL_H - R + 40);
      c.save();
      c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.clip();
      const img = off[src.panel];
      c.drawImage(img,
        src.lx - R / zoomF, src.ly - R / zoomF, (2 * R) / zoomF, (2 * R) / zoomF,
        cx - R, cy - R, 2 * R, 2 * R);
      c.restore();
      c.strokeStyle = '#c9a227'; c.lineWidth = 5;
      c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
      A.line(c, cx + R * 0.72, cy + R * 0.72, cx + R * 1.12, cy + R * 1.12, '#8a5a30', 13);
    }
  }

  // pesan melayang (label perbedaan / info)
  if (st.toast && st.toast.until > now) {
    c.font = '700 19px "Segoe UI", Verdana, sans-serif';
    const tw = c.measureText(st.toast.text).width + 44;
    c.fillStyle = 'rgba(30,18,10,.88)';
    A.rr(c, (W - tw) / 2, PANEL_Y + PANEL_H + 14, tw, 38, 11); c.fill();
    c.strokeStyle = 'rgba(255,209,102,.55)'; c.lineWidth = 1.8;
    A.rr(c, (W - tw) / 2, PANEL_Y + PANEL_H + 14, tw, 38, 11); c.stroke();
    A.text(c, st.toast.text, W / 2, PANEL_Y + PANEL_H + 34, 19, '#ffe8bd');
  }

  // kaki: cara main
  A.text(c, 'Klik perbedaan di panel mana pun  ·  Panah + Enter: tandai  ·  H: petunjuk  ·  Z: zoom  ·  R: ulang level  ·  Salah klik: -5 detik',
    W / 2, H - 26, 16, '#c9a97e', 'center', 500);

  if (st.phase === 'win' || st.phase === 'lose' || st.phase === 'complete') drawOverlay(c, st, now);
}

function drawOverlay(c, st, now) {
  c.fillStyle = 'rgba(16,9,5,.66)'; c.fillRect(0, 0, W, H);
  const bw = 560, bh = 360, bx = (W - bw) / 2, by = (H - bh) / 2 - 10;
  c.fillStyle = '#2f1d12'; A.rr(c, bx, by, bw, bh, 20); c.fill();
  c.strokeStyle = '#c9a227'; c.lineWidth = 3; A.rr(c, bx, by, bw, bh, 20); c.stroke();
  A.stringLights(c, bx + 24, by + 14, bx + bw - 24, by + 14, 24, 9, -1);
  const level = LEVELS[st.level];
  if (st.phase === 'lose') {
    A.text(c, 'Waktu Habis!', W / 2, by + 86, 42, '#ff9d8a', 'center', 800);
    A.text(c, 'Masih ada ' + (level.diffs.length - st.found.size) + ' perbedaan yang belum ketemu di ' + level.name + '.',
      W / 2, by + 134, 19, '#ffe8bd', 'center', 500);
    A.cat(c, W / 2, by + 196, 0.9, '#2b2320', { sleep: true, belly: '#453a34' });
    A.text(c, 'Tekan R atau klik untuk coba lagi', W / 2, by + 300, 20, '#ffd98a');
    return;
  }
  const complete = st.phase === 'complete';
  A.text(c, complete ? 'Semua Level Selesai!' : 'Level Selesai!', W / 2, by + 82, 42, '#ffd98a', 'center', 800);
  A.text(c, complete ? 'Mata elang! Enam tempat, 42 perbedaan, semua ketemu.' : level.name + ' bersih — semua 7 perbedaan ketemu.',
    W / 2, by + 122, 18.5, '#ffe8bd', 'center', 500);
  // bintang
  const stars = complete ? Math.round(st.stars.reduce((a, b) => a + b, 0) / LEVELS.length) : st.lastStars;
  for (let i = 0; i < 3; i++) {
    const x = W / 2 + (i - 1) * 86, y = by + 182, r = i === 1 ? 36 : 29;
    const pop = 1 + Math.max(0, Math.sin(Math.min(1, (now - st.phaseAt) / 700) * Math.PI)) * 0.12;
    drawStar(c, x, y, r * pop, i < stars ? '#ffd166' : 'rgba(255,244,220,.18)');
  }
  A.text(c, 'Skor ' + st.score + '   ·   Sisa waktu ' + fmtTime(st.timeLeft) + '   ·   Salah klik ' + st.mistakes,
    W / 2, by + 244, 19, '#fff3d6');
  A.cat(c, W / 2 - 228, by + 272, 0.72, '#2b2320', { belly: '#453a34' });
  A.text(c, complete ? 'Klik / Enter: main lagi dari awal' : 'Klik / Enter: level berikutnya  ·  R: ulangi level ini',
    W / 2 + 26, by + 306, 19, '#ffd98a');
}

function drawStar(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.46 : r;
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fill();
}

// Warung Kopi Senja — Cari Bedanya
// Game cari-perbedaan orisinal: 6 level scene Indonesia digambar kode,
// 7 perbedaan per level, klik panel mana pun, petunjuk, zoom, bintang.
import { W, H, PANEL_W, PANEL_H, PANEL_Y, PANEL_X, LEVEL_TIME, HINTS_PER_LEVEL, WRONG_PENALTY } from './config.js';
import { LEVELS } from './scenes.js';
import { draw } from './render.js';
import { sfx } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const st = {
  level: 0, found: new Set(), timeLeft: LEVEL_TIME, score: 0,
  hints: HINTS_PER_LEVEL, mistakes: 0, combo: 0, lastFoundAt: 0,
  phase: 'play', phaseAt: 0, stars: [0, 0, 0, 0, 0, 0], lastStars: 0,
  hintIdx: null, hintUntil: 0, toast: null, wrongMark: null,
  shakeUntil: 0, shakePanel: -1, zoom: false, zoomSrc: null,
  kbCursor: { x: PANEL_W / 2, y: PANEL_H / 2, show: false },
  mouse: { x: 0, y: 0 }, hintBtn: null, zoomBtn: null, restartBtn: null,
  shotMode: false,
};

function startLevel(i, keepScore) {
  st.level = i;
  st.found = new Set();
  st.timeLeft = LEVEL_TIME;
  st.hints = HINTS_PER_LEVEL;
  st.mistakes = 0;
  st.combo = 0;
  st.phase = 'play';
  st.hintIdx = null;
  st.wrongMark = null;
  if (!keepScore) st.score = 0;
  st.toast = { text: 'Level ' + (i + 1) + ': ' + LEVELS[i].name + ' — temukan 7 perbedaan!', until: performance.now() + 2600 };
}

function toast(text, ms) {
  st.toast = { text, until: performance.now() + (ms || 2400) };
}

function markAt(lx, ly, panel, sx, sy) {
  if (st.phase !== 'play') return;
  const level = LEVELS[st.level];
  let best = -1, bestDist = Infinity;
  level.diffs.forEach((df, i) => {
    if (st.found.has(i)) return;
    const dist = Math.hypot(lx - df.x, ly - df.y);
    if (dist <= df.r + 8 && dist < bestDist) { best = i; bestDist = dist; }
  });
  const now = performance.now();
  if (best >= 0) {
    st.found.add(best);
    st.combo = now - st.lastFoundAt < 6000 ? st.combo + 1 : 0;
    st.lastFoundAt = now;
    const gain = 1000 + st.combo * 100;
    st.score += gain;
    st.hintIdx = null;
    sfx.found(st.combo);
    toast('Ketemu! ' + level.diffs[best].label + '  ·  +' + gain);
    if (st.found.size === level.diffs.length) winLevel(now);
  } else {
    st.mistakes++;
    st.combo = 0;
    st.timeLeft = Math.max(0, st.timeLeft - WRONG_PENALTY);
    st.wrongMark = { x: sx, y: sy, until: now + 900 };
    st.shakeUntil = now + 320;
    st.shakePanel = panel;
    sfx.wrong();
    if (st.timeLeft <= 0) loseLevel(now);
  }
}

function winLevel(now) {
  const timeBonus = Math.round(st.timeLeft) * 10;
  st.score += timeBonus;
  st.lastStars = st.mistakes === 0 && st.hints === HINTS_PER_LEVEL ? 3
    : (st.mistakes <= 3 ? 2 : 1);
  st.stars[st.level] = Math.max(st.stars[st.level], st.lastStars);
  st.phase = st.level === LEVELS.length - 1 ? 'complete' : 'win';
  st.phaseAt = now;
  sfx.win();
}

function loseLevel(now) {
  st.phase = 'lose';
  st.phaseAt = now;
  sfx.lose();
}

function useHint() {
  if (st.phase !== 'play') return;
  const level = LEVELS[st.level];
  const remaining = level.diffs.map((_, i) => i).filter((i) => !st.found.has(i));
  if (!remaining.length) return;
  if (st.hints <= 0) { toast('Petunjuk habis untuk level ini.'); sfx.wrong(); return; }
  st.hints--;
  st.hintIdx = remaining[Math.floor(Math.random() * remaining.length)];
  st.hintUntil = performance.now() + 3500;
  sfx.hint();
  toast('Petunjuk: periksa area yang dilingkari biru');
}

function advance() {
  if (st.phase === 'win') startLevel(st.level + 1, true);
  else if (st.phase === 'complete') { st.stars = [0, 0, 0, 0, 0, 0]; startLevel(0, false); }
  else if (st.phase === 'lose') startLevel(st.level, true);
}

function canvasPos(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}
function inBtn(btn, p) {
  return btn && p.x >= btn.x && p.x <= btn.x + btn.w && p.y >= btn.y && p.y <= btn.y + btn.h;
}
function panelAt(p) {
  for (let i = 0; i < 2; i++) {
    if (p.x >= PANEL_X[i] && p.x <= PANEL_X[i] + PANEL_W && p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
      return { panel: i, lx: p.x - PANEL_X[i], ly: p.y - PANEL_Y };
    }
  }
  return null;
}

canvas.addEventListener('pointermove', (ev) => {
  const p = canvasPos(ev);
  st.mouse = p;
  const hit = panelAt(p);
  st.zoomSrc = hit ? { panel: hit.panel, lx: hit.lx, ly: hit.ly, x: p.x, y: p.y } : null;
});
canvas.addEventListener('pointerdown', (ev) => {
  const p = canvasPos(ev);
  if (st.phase !== 'play') { advance(); return; }
  if (inBtn(st.hintBtn, p)) { useHint(); return; }
  if (inBtn(st.zoomBtn, p)) { st.zoom = !st.zoom; sfx.click(); return; }
  if (inBtn(st.restartBtn, p)) { startLevel(st.level, true); sfx.click(); return; }
  const hit = panelAt(p);
  if (hit) markAt(hit.lx, hit.ly, hit.panel, p.x, p.y);
});

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  if (st.phase !== 'play') {
    if (k === 'enter' || k === ' ') advance();
    else if (k === 'r') startLevel(st.level, true);
    return;
  }
  const step = ev.shiftKey ? 34 : 15;
  const cur = st.kbCursor;
  if (k.startsWith('arrow')) {
    cur.show = true;
    if (k === 'arrowleft') cur.x = Math.max(10, cur.x - step);
    if (k === 'arrowright') cur.x = Math.min(PANEL_W - 10, cur.x + step);
    if (k === 'arrowup') cur.y = Math.max(10, cur.y - step);
    if (k === 'arrowdown') cur.y = Math.min(PANEL_H - 10, cur.y + step);
    st.zoomSrc = { panel: 0, lx: cur.x, ly: cur.y, x: PANEL_X[0] + cur.x, y: PANEL_Y + cur.y };
  } else if (k === 'enter' || k === ' ') {
    cur.show = true;
    markAt(cur.x, cur.y, 0, PANEL_X[0] + cur.x, PANEL_Y + cur.y);
  } else if (k === 'h') useHint();
  else if (k === 'z') {
    st.zoom = !st.zoom;
    st.zoomSrc = { panel: 0, lx: cur.x, ly: cur.y, x: PANEL_X[0] + cur.x, y: PANEL_Y + cur.y };
  } else if (k === 'r') startLevel(st.level, true);
  else if (k >= '1' && k <= '6') {
    const i = Number(k) - 1;
    if (i === 0 || st.stars[i - 1] > 0 || i <= st.level) startLevel(i, true);
  }
});

// mode screenshot untuk dossier
const params = new URLSearchParams(location.search);
if (params.get('shot')) applyShot(st, params.get('shot'), performance.now());
else startLevel(0, false);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (st.phase === 'play' && !st.shotMode) {
    st.timeLeft -= dt;
    if (st.timeLeft <= 0) { st.timeLeft = 0; loseLevel(now); }
  }
  draw(ctx, st, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

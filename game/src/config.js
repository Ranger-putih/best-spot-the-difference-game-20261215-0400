// Warung Kopi Senja — Cari Bedanya. Konfigurasi layar dan panel.
export const W = 1280;
export const H = 720;
export const PANEL_W = 560;
export const PANEL_H = 430;
export const PANEL_Y = 128;
export const PANEL_X = [40, 680];
export const DIFFS_PER_LEVEL = 7;
export const LEVEL_TIME = 180; // detik
export const HINTS_PER_LEVEL = 3;
export const WRONG_PENALTY = 5; // detik

export const FONT = '"Segoe UI", "Trebuchet MS", Verdana, sans-serif';

export function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}

// RNG deterministik supaya tekstur scene sama persis di kedua panel.
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

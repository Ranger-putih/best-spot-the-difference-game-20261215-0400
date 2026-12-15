// Suara sintesis WebAudio: tanpa berkas suara.
let ctx = null;
function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type, vol, delay, slideTo) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + (delay || 0);
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  gain.gain.setValueAtTime(vol || 0.16, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain); gain.connect(a.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}
export const sfx = {
  found(combo) {
    const base = 660 + Math.min(combo || 0, 6) * 60;
    tone(base, 0.16, 'sine', 0.2);
    tone(base * 1.5, 0.24, 'sine', 0.18, 0.09);
  },
  wrong() { tone(180, 0.22, 'sawtooth', 0.1, 0, 120); },
  hint() { tone(880, 0.14, 'triangle', 0.16); tone(1174, 0.2, 'triangle', 0.14, 0.1); },
  click() { tone(520, 0.07, 'triangle', 0.1); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.34, 'triangle', 0.18, i * 0.13)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.34, 'triangle', 0.16, i * 0.16)); },
};

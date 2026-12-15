// Mode screenshot deterministik: ?shot=cover|pasar|pos|menang
// Menyetel keadaan persis seperti pemain yang sudah menemukan sebagian perbedaan.
export function applyShot(st, name, now) {
  const found = (idxs) => { st.found = new Set(idxs); };
  if (name === 'cover') {
    st.level = 0; found([0, 1, 3, 5]);
    st.timeLeft = 132; st.score = 4250; st.hints = 2; st.mistakes = 1;
    st.toast = { text: 'Ketemu! Topi pelanggan hilang  ·  +1100', until: now + 60000 };
  } else if (name === 'pasar') {
    st.level = 1; found([0, 2, 4]);
    st.timeLeft = 148; st.score = 3100; st.hints = 3; st.mistakes = 0;
    st.toast = { text: 'Ketemu! Tulisan papan pasar berubah  ·  +1000', until: now + 60000 };
  } else if (name === 'pos') {
    st.level = 2; found([1, 5]);
    st.timeLeft = 96; st.score = 2050; st.hints = 1; st.mistakes = 2;
    st.hintIdx = 0; st.hintUntil = now + 60000;
    st.toast = { text: 'Petunjuk: periksa area yang dilingkari biru', until: now + 60000 };
  } else if (name === 'menang') {
    st.level = 5; found([0, 1, 2, 3, 4, 5, 6]);
    st.timeLeft = 74; st.score = 8940; st.hints = 1; st.mistakes = 1;
    st.stars = [3, 3, 2, 3, 2, 3]; st.lastStars = 3;
    st.phase = 'win'; st.phaseAt = now - 900;
  }
  else if (name === 'dapur') {
    st.level = 3; found([0, 4, 5]);
    st.timeLeft = 121; st.score = 3050; st.hints = 2; st.mistakes = 1;
  } else if (name === 'stasiun') {
    st.level = 4; found([0, 1, 3]);
    st.timeLeft = 108; st.score = 2980; st.hints = 2; st.mistakes = 0;
  } else if (name === 'taman') {
    st.level = 5; found([1, 2, 6]);
    st.timeLeft = 139; st.score = 3120; st.hints = 3; st.mistakes = 0;
  }
  st.shotMode = true;
}

# Warung Kopi Senja — Cari Bedanya

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Ranger-putih/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Ranger-putih/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Game cari-perbedaan orisinal untuk bounty make.fun
`best-spot-the-difference-game-20261215-0400`. Dua gambar nyaris identik
berdampingan; temukan 7 perbedaan di tiap level sebelum waktu habis.

## Cara main

- **Klik** perbedaan di panel mana pun (ASLI atau BERBEDA). Marker lingkaran
  emas + centang muncul di kedua panel, penghitung "Sisa N dari 7" berkurang.
- **Salah klik**: -5 detik, panel bergoyang, tanda silang merah.
- **Petunjuk (H)**: 3 per level, menyorot area satu perbedaan dengan
  lingkaran putus-putus biru.
- **Zoom (Z)**: loupe 2,1x mengikuti mouse / kursor keyboard.
- **Keyboard**: panah menggerakkan kursor bidik, Enter menandai, H petunjuk,
  Z zoom, R ulang level, 1-6 pilih level yang sudah terbuka.
- Skor 1000 per perbedaan + bonus combo beruntun + bonus sisa waktu;
  bintang 1-3 dari kesalahan dan pemakaian petunjuk.

## Level

Enam scene Indonesia, semuanya digambar kode canvas (tanpa aset luar,
tanpa jaringan): Warung Kopi Senja, Pasar Pagi, Pos Ronda Malam,
Dapur Nenek, Stasiun Kecil, Taman Kota. Perbedaan berupa warna berubah,
benda hilang, tulisan berubah, ekspresi berubah, jumlah berkurang, dan
lampu padam — kucing hitam kesayangan muncul di setiap level.

## Menjalankan

```sh
node serve.ts        # http://localhost:8080
```

atau buka `game/index.html` lewat server statis apa pun. `main.ts` adalah
program serah-terima make.fun (menyalin `game/` + `screenshots/` ke
`/output` dan menulis `dossier.json`).

## Struktur

- `game/src/art.js` — helper gambar (kucing, orang, lampu, papan, pohon…)
- `game/src/scenes-a.js`, `scenes-b.js` — enam scene + data 7 perbedaan/level
- `game/src/render.js` — HUD, panel, marker, loupe, overlay menang/kalah
- `game/src/main.js` — keadaan game, input mouse + keyboard, skor, timer
- `game/src/audio.js` — efek suara sintesis WebAudio
- `game/src/shots.js` — keadaan deterministik untuk screenshot (`?shot=…`)

Lisensi MIT.

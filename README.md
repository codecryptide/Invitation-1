# Kabar dari Laut — Bara & Setiani (Morph Scrollable Wedding Invitation)

Undangan pernikahan digital **Morph Scrollable 2.5D** bertema **Cat Air Bahari & Tenun Sutra Nusantara (*Kabar dari laut*)** untuk **Bara & Setiani** — **Sabtu, 17 Juli 2027 di Pantai Tarakan**.

---

## Alur 5 Babak Morph Scrollable (Sesuai Video Referensi)

1. **Babak 1 (`0%–21%`) — Kain Tenun Sutra → Kapal Pinisi & *"kami akan Menikah"***:
   * Dibuka dengan kain tenun sutra coral-pink, toska, krem, dan benang emas bertuliskan *"Kabar dari laut"*.
   * Saat di-scroll, kamera menarik mundur memperlihatkan kain tersebut adalah layar **kapal Pinisi** di atas ombak cat air toska-lavender, pohon kelapa, rumah panggung pesisir, awan langit senja pastel, burung camar melintas, serta tulisan marun *"kami akan Menikah"*.
2. **Transisi 1 (`20%–29.5%`) — Sapuan Ombak Cat Air Penuh Layar**:
   * Ombak toska-mint dan lavender menyapu penuh ke atas lalu menyurut menyingkap babak berikutnya.
3. **Babak 2 (`26%–47%`) — Layar Putih Berkibar, 2 Camar & *"Bara & Setiani"***:
   * Close-up layar krem dengan tiang kayu & tali temali, dua burung camar melintas, serta kaligrafi marun *"Bara & Setiani"* tergambar bertahap.
4. **Babak 3 (`45%–73%`) — Peta Bahari Klasik (*"Save the Date"*)**:
   * Peta perkamen klasik naik miring dari kiri bawah dan berputar tegak, *Compass Rose* antik berputar, kapal Pinisi mini berlayar menyusuri garis putus-putus marun menuju **Tarakan**, lalu hati marun mekar di titik tujuan.
5. **Transisi 2 (`73%–81%`) — Lipatan Cahaya Diagonal → Babak 4 Dermaga Bintang (`76%–100%`)**:
   * Lipatan cahaya diagonal mengupas peta menuju langit malam indigo bertabur bintang, sorot mercusuar putih, dermaga kayu berlentera emas, **foto PNG transparan Bara & Setiani**, dan teks **SABTU · 17 Juli 2027 · Pantai TARAKAN**.

---

## Cara Mengganti Foto Prewedding PNG, Video & Data Acara

- **Foto Prewedding PNG Transparan**: Timpa file di `public/images/prewed/` (`hero-1.png` s.d. `hero-4.png`, `solo-bara.png`, `solo-setiani.png`).
- **Video Prewedding**: Edit `preweddingVideo` di [`src/data/wedding.ts`](./src/data/wedding.ts) untuk memakai `.mp4` lokal (`public/videos/prewedding.mp4`) atau ID YouTube.
- **Teks Babak Morph**: Edit di [`src/data/morphScenes.ts`](./src/data/morphScenes.ts).
- **Jadwal, Lokasi, Nama Orang Tua & Rekening**: Edit di [`src/data/wedding.ts`](./src/data/wedding.ts).

---

## Menjalankan Lokal & Deploy GitHub Pages

```bash
npm install
npm run dev
```

Build produksi:
```bash
npm run build
```

Aktifkan **GitHub Pages (Settings → Pages → Source: GitHub Actions)** untuk live otomatis di `https://codecryptide.github.io/Invitation-1/`.

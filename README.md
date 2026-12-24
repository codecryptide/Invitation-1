# BARA × SETIANI — Black × Gold × Red Saber 2.5D Wedding Invitation

Undangan pernikahan digital **2.5D** bertema **Obsidian Black × Metallic Gold × Red Saber** yang menggabungkan kemewahan editorial pernikahan dengan elemen visualisasi khas `https://tbhx.net/en/` (*TO BE HERO X*): 5-plane 2.5D mouse/scroll parallax, Red Saber glowing X-blades, `TRUST VALUE ∞` telemetry HUD, interactive 2.5D tilt cards, dan 10 kartu jajaran genjang miring (`skewX(-36.4deg)`).

---

## Fitur Utama

- **5-Act Scroll-Scrubbed 2.5D Morph Journey ("Kabar dari laut" → Pantai Tarakan)** (`src/components/sections/MorphScrollExperience.tsx` & `src/data/morphScenes.ts`):
  - **Act 1**: Macro woven Gold × Obsidian × Red Saber sail zoom-out → kapal Pinisi 2.5D + ombak parallax + burung emas + `"kami akan Menikah"`.
  - **Wipe 1**: Sapuan ombak 4 lapis menutup penuh layar (`100%`).
  - **Act 2**: Close-up layar berkibar + tali temali + 2 burung melintas + `"Bara & Setiani"` tergambar halus.
  - **Act 3**: Peta bahari 2.5D berputar & membesar (`"Save the Date"`), **Compass Rose emas berputar**, kapal mini berlayar persis di atas garis putus-putus **Red Saber** menuju **Tarakan**, dan hati Red Saber menyala.
  - **Wipe 2**: Tebasan **Red Saber Laser Diagonal** mengupas peta menjadi dermaga malam berbintang.
  - **Act 4**: Dermaga malam **Sabtu, 17 Juli 2027 — Pantai TARAKAN** dengan sorot mercusuar volumetrik, lentera emas, dan **PNG transparan Bara & Setiani** berdiri di atas dermaga, dilengkapi **Scrubber 4 Babak**, **`AUTO-PLAY MORPH`**, dan **`SKIP ↓`**.
- **Opening Curtain Preloader (`0%`–`100%`)**: Sapaan personal nama tamu lewat parameter URL (`?to=Nama+Tamu`), shortcut `#skip`, serta opsi masuk dengan/tanpa musik latar.
- **Hero Stage + 4-Theme `VISUAL SELECTER`**: 4 tema visual bold ala *TO BE HERO X* (`VIVID RED`, `MONO WHITE`, `CRIMSON NOIR`, `POP COLLAGE`) dengan **layering foto prewedding PNG transparan** + multi-speed **GSAP Parallax** + efek glitch pada monogram `BARA × SETIANI`.
- **Prewedding Video Band & Fullscreen Modal**: Bingkai X-shard kiri-kanan + kursor kustom `mix-blend-mode: difference` berputar (`PLAY FILM`). Mendukung **MP4 lokal**, **YouTube embed**, maupun **Editorial Motion Reel** bawaan.
- **Schedule & Live Countdown**: Hitung mundur real-time, kartu jadwal **Akad Nikah / Resepsi / Portrait Session** beraksen merah-hitam, tombol **Google Maps**, dan **Add to Google Calendar**.
- **Love Story (Light/Black Split + 5-Chapter Swiper Timeline)**: Narasi dua kontras ekstrem + modal timeline 5 babak cerita (`#01`–`#05`) berbasis **Swiper**.
- **Couple, Families & Special Notes Modal**: Kartu spotlight PNG Bara & Setiani + daftar miring (`skewX(-10deg)`) dengan tombol ikon komentar yang membuka modal pesan spesial.
- **10 Kartu Miring Prewedding Moments (`skewX(-36.4deg)`)**: Grid jajaran genjang khas `tbhx.net` yang membuka detail full-screen secara instan tanpa reload, lengkap dengan tombol ganti pose alternatif dan bar switcher di bawah.
- **RSVP, Live Guestbook & Wedding Gift**: Form kehadiran yang otomatis mengisi nama tamu dari `?to=`, daftar ucapan tersimpan lokal, modal **Wedding Gift** (salin nomor rekening 1 klik), dan **Guest Link Generator** di footer.
- **Bilingual (`ID / EN`)**: Seluruh konten 100% terjemahan konsisten Indonesia & Inggris.

---

## Cara Mengganti Foto Prewedding PNG & Video

### 1. Ganti Foto Prewedding Format `.png` (Transparan / Cutout)
Siapkan foto prewedding yang sudah dihapus latar belakangnya (*background removed* / RGBA transparan, rekomendasi rasio potret `3:4` seperti `900×1200 px` atau `1200×1600 px`), lalu timpa file di folder `public/images/prewed/`:

```text
public/images/prewed/
├── hero-1.png        # Visual 01 — Vivid Red (Hero & Moment 01/10)
├── hero-2.png        # Visual 02 — Mono White (Hero & Moment 02/07)
├── hero-3.png        # Visual 03 — Crimson Noir (Hero & Moment 03)
├── hero-4.png        # Visual 04 — Pop Collage (Hero & Moment 04/08)
├── solo-bara.png     # Potret solo Bara (Couple Card & Moment 05)
└── solo-setiani.png  # Potret solo Setiani (Couple Card & Moment 06/09)
```

> **Tip**: Tidak perlu mengubah kode apa pun selama nama filenya sama! Jika ingin menambah foto khusus untuk masing-masing 10 kartu Moments, tambahkan file `.png` baru lalu ubah path `portraitPng` di `src/data/wedding.ts`.

### 2. Pasang Video Prewedding Asli
Buka [`src/data/wedding.ts`](./src/data/wedding.ts) pada bagian `preweddingVideo`:

- **Pakai file MP4 lokal** (disarankan 1080p terkompresi < 15 MB):
  1. Taruh video di `public/videos/prewedding.mp4`
  2. Ubah `mode: 'mp4'`
- **Pakai YouTube Prewedding**:
  1. Isi `youtubeId: 'ID_VIDEO_YOUTUBE_ANDA'`
  2. Ubah `mode: 'youtube'`

### 3. Pasang Musik Latar Sendiri (Opsional)
Taruh file lagu MP3 di `public/audio/wedding-bgm.mp3` — tombol `SOUND ON` akan otomatis memutar lagu tersebut.

### 4. Ubah Data Acara, Nama Orang Tua, Rekening & Warna
- **Semua teks, tanggal, lokasi, rekening, & cerita**: edit di [`src/data/wedding.ts`](./src/data/wedding.ts).
- **Palet warna utama**: edit variabel `:root` di [`src/styles/tokens.css`](./src/styles/tokens.css).

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

---

## Deploy Otomatis ke GitHub Pages

Repository ini sudah dilengkapi GitHub Actions workflow di [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

1. Buka repository GitHub Anda → **Settings** → **Pages**.
2. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
3. Setiap kali Anda `git push` ke branch `main`, website otomatis ter-build dan live di:
   `https://codecryptide.github.io/Invitation-1/`
4. Untuk mengirim link personal ke tamu, tambahkan `?to=Nama+Tamu` (atau gunakan **Guest Link Generator** di bagian bawah halaman):
   `https://codecryptide.github.io/Invitation-1/?to=Budi+Santoso+%26+Partner`

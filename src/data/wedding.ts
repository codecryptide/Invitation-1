export type Locale = 'id' | 'en';
export type HeroThemeId = 'vis1' | 'vis2' | 'vis3' | 'vis4';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface HeroTheme {
  id: HeroThemeId;
  code: string;
  label: LocalizedText;
  subtitle: LocalizedText;
  /** Path under public/ — replace with your own transparent prewedding .png cutout! */
  couplePng: string;
  /** Optional secondary accent layer PNG or graphic mode */
  bgColor: string;
  surfaceMode: 'red' | 'white' | 'crimson' | 'pop';
  accentColor: string;
  textColor: string;
  metaThemeColor: string;
  bigWordBehind: string;
  captionTag: LocalizedText;
}

export interface WeddingEventItem {
  id: string;
  number: string;
  dateCode: string;
  title: LocalizedText;
  time: LocalizedText;
  venueName: string;
  venueAddress: string;
  dressCode: LocalizedText;
  mapsUrl: string;
  calendarStart: string; // YYYYMMDDTHHMMSS
  calendarEnd: string;
}

export interface StoryChapter {
  id: string;
  number: string;
  year: string;
  title: LocalizedText;
  headline: LocalizedText;
  body: LocalizedText;
  image: string;
  accent: string;
  location: string;
}

export interface PersonProfile {
  id: string;
  role: LocalizedText;
  fullName: string;
  shortName: string;
  parentsLine: LocalizedText;
  instagram: string;
  portraitPng: string;
  accentColor: string;
  noteTitle: LocalizedText;
  noteBody: LocalizedText;
}

export interface SpecialNoteItem {
  id: string;
  tag: LocalizedText;
  name: string;
  relation: LocalizedText;
  portraitPng: string;
  accentColor: string;
  message: LocalizedText;
}

export interface PreweddingMoment {
  id: string;
  rankNo: string;
  codeName: string;
  title: LocalizedText;
  themeLabel: LocalizedText;
  accentColor: string;
  portraitPng: string;
  altPortraitPng: string;
  quote: LocalizedText;
  description: LocalizedText;
  shootLocation: string;
  wardrobe: LocalizedText;
  /** Optional YouTube ID specific to this moment's ambient background */
  ambientYoutubeId?: string;
}

export interface GiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  accent: string;
}

export interface InitialWish {
  id: string;
  name: string;
  attendance: 'attending' | 'declined';
  guests: number;
  message: string;
  createdAt: string;
}

export const WEDDING_DATA = {
  couple: {
    groomShort: 'BARA',
    brideShort: 'SETIANI',
    monogram: 'B × S',
    titleLine: 'BARA × SETIANI',
    weddingDateISO: '2027-07-17T08:00:00+08:00',
    displayDate: '2027.07.17',
    displayDayCity: {
      id: 'SABTU, 17 JULI 2027 — PANTAI TARAKAN',
      en: 'SATURDAY, JULY 17, 2027 — PANTAI TARAKAN',
    },
    hashtag: '#BaraXSetiani',
    catchphrase: {
      id: 'DUA JIWA. SATU CERITA. SELAMANYA DIMULAI DI SINI.',
      en: 'TWO SOULS. ONE STORY. FOREVER STARTS HERE.',
    },
  },

  /**
   * PENGATURAN VIDEO PREWEDDING (#prewedding)
   * - mode: 'editorial-reel' -> Built-in cinematic reel menggunakan foto PNG prewedding Anda (langsung jalan 100% tanpa file berat)
   * - mode: 'mp4'            -> Taruh file video di `public/videos/prewedding.mp4` lalu ubah mode menjadi 'mp4'
   * - mode: 'youtube'        -> Isi `youtubeId` (contoh: 'dQw4w9WgXcQ') lalu ubah mode menjadi 'youtube'
   */
  preweddingVideo: {
    mode: 'editorial-reel' as 'editorial-reel' | 'mp4' | 'youtube',
    mp4Path: 'videos/prewedding.mp4',
    youtubeId: '',
    filmTitle: 'BARA × SETIANI — OFFICIAL PREWEDDING FILM',
    durationLabel: '02:48',
    directorCredit: 'DIRECTED FOR BARA & SETIANI • SHOT AT PANTAI TARAKAN',
    chapters: [
      {
        time: '00:00',
        label: { id: 'BABAK 01 — THE SPARK', en: 'ACT 01 — THE SPARK' },
        image: 'images/prewed/hero-1.png',
        bg: '#ff211e',
      },
      {
        time: '00:46',
        label: { id: 'BABAK 02 — MONOCHROME VOW', en: 'ACT 02 — MONOCHROME VOW' },
        image: 'images/prewed/hero-2.png',
        bg: '#141414',
      },
      {
        time: '01:32',
        label: { id: 'BABAK 03 — CRIMSON PROMISE', en: 'ACT 03 — CRIMSON PROMISE' },
        image: 'images/prewed/hero-3.png',
        bg: '#9c2511',
      },
      {
        time: '02:15',
        label: { id: 'BABAK 04 — FOREVER AFTER', en: 'ACT 04 — FOREVER AFTER' },
        image: 'images/prewed/hero-4.png',
        bg: '#000000',
      },
    ],
  },

  /**
   * PENGATURAN MUSIK LATAR (Opsional)
   * Taruh file MP3 di `public/audio/wedding-bgm.mp3` agar tombol musik memutar lagu pilihan Anda.
   * Jika file belum ada, sistem otomatis memakai ambient chord synthesizer lembut bebas error.
   */
  music: {
    mp3Path: 'audio/wedding-bgm.mp3',
    trackLabel: 'BARA × SETIANI — WEDDING SCORE',
  },

  /**
   * 4 TEMA VISUAL HERO (`VISUAL SELECTER`)
   * Semua foto menggunakan format .png transparan (cutout) agar bisa berlapis dengan tipografi & parallax!
   * Ganti gambar cukup dengan menimpa file di `public/images/prewed/hero-1.png` s.d. `hero-4.png`.
   */
  heroThemes: [
    {
      id: 'vis1',
      code: 'VISUAL 01',
      label: { id: 'RED SABER', en: 'RED SABER' },
      subtitle: { id: 'OBSIDIAN × RED SABER OVERDRIVE', en: 'OBSIDIAN × RED SABER OVERDRIVE' },
      couplePng: 'images/prewed/hero-1.png',
      bgColor: '#060608',
      surfaceMode: 'red',
      accentColor: '#ff1a24',
      textColor: '#f6f1e6',
      metaThemeColor: '#060608',
      bigWordBehind: 'FOREVER',
      captionTag: { id: 'POSE 01 — RED SABER SLASH', en: 'POSE 01 — RED SABER SLASH' },
    },
    {
      id: 'vis2',
      code: 'VISUAL 02',
      label: { id: 'IMPERIAL GOLD', en: 'IMPERIAL GOLD' },
      subtitle: { id: 'GOLD × NOIR DIAGONAL X', en: 'GOLD × NOIR DIAGONAL X' },
      couplePng: 'images/prewed/hero-2.png',
      bgColor: '#090807',
      surfaceMode: 'white',
      accentColor: '#d4af37',
      textColor: '#f6f1e6',
      metaThemeColor: '#090807',
      bigWordBehind: 'B × S',
      captionTag: { id: 'POSE 02 — IMPERIAL GOLD', en: 'POSE 02 — IMPERIAL GOLD' },
    },
    {
      id: 'vis3',
      code: 'VISUAL 03',
      label: { id: 'CRIMSON THRONE', en: 'CRIMSON THRONE' },
      subtitle: { id: 'SABER CRIMSON × CHAMPAGNE', en: 'SABER CRIMSON × CHAMPAGNE' },
      couplePng: 'images/prewed/hero-3.png',
      bgColor: '#1b0307',
      surfaceMode: 'crimson',
      accentColor: '#faebb2',
      textColor: '#f6f1e6',
      metaThemeColor: '#1b0307',
      bigWordBehind: 'VOWS',
      captionTag: { id: 'POSE 03 — CRIMSON THRONE', en: 'POSE 03 — CRIMSON THRONE' },
    },
    {
      id: 'vis4',
      code: 'VISUAL 04',
      label: { id: 'SHARD 2.5D', en: 'SHARD 2.5D' },
      subtitle: { id: 'GOLD × SABER PRISM SHARDS', en: 'GOLD × SABER PRISM SHARDS' },
      couplePng: 'images/prewed/hero-4.png',
      bgColor: '#0a0a0f',
      surfaceMode: 'pop',
      accentColor: '#ff1a24',
      textColor: '#f6f1e6',
      metaThemeColor: '#0a0a0f',
      bigWordBehind: '07.17',
      captionTag: { id: 'POSE 04 — PRISM 2.5D', en: 'POSE 04 — PRISM 2.5D' },
    },
  ] as HeroTheme[],

  events: [
    {
      id: 'akad',
      number: '01',
      dateCode: '2027.07.17',
      title: { id: 'AKAD NIKAH / SACRED VOWS', en: 'SOLEMNIZATION / AKAD NIKAH' },
      time: { id: '08:00 — 10:00 WITA', en: '08:00 AM — 10:00 AM WITA' },
      venueName: 'Pavilion Pesisir — Pantai Tarakan',
      venueAddress: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
      dressCode: { id: 'Formal Modern • Hitam / Emas / Sentuhan Merah', en: 'Modern Formal • Black / Gold / Crimson Touch' },
      mapsUrl: 'https://maps.google.com/?q=Pantai+Amal+Tarakan+Kalimantan+Utara',
      calendarStart: '20270717T080000',
      calendarEnd: '20270717T100000',
    },
    {
      id: 'resepsi',
      number: '02',
      dateCode: '2027.07.17',
      title: { id: 'RESEPSI PERNIKAHAN / GALA RECEPTION', en: 'WEDDING RECEPTION & DINNER' },
      time: { id: '11:30 — 15:00 WITA', en: '11:30 AM — 03:00 PM WITA' },
      venueName: 'Grand Ocean Hall — Pantai Tarakan',
      venueAddress: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
      dressCode: { id: 'Black Tie • Obsidian & Champagne Gold', en: 'Black Tie • Obsidian & Champagne Gold' },
      mapsUrl: 'https://maps.google.com/?q=Pantai+Amal+Tarakan+Kalimantan+Utara',
      calendarStart: '20270717T113000',
      calendarEnd: '20270717T150000',
    },
    {
      id: 'afterparty',
      number: '03',
      dateCode: '2027.07.17',
      title: { id: 'STARLIT PIER TOAST & SESI FOTO', en: 'STARLIT PIER TOAST & PORTRAITS' },
      time: { id: '18:30 — 21:00 WITA', en: '06:30 PM — 09:00 PM WITA' },
      venueName: 'Dermaga Senja — Pantai Tarakan',
      venueAddress: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
      dressCode: { id: 'Evening Chic • Black & Gold', en: 'Evening Chic • Black & Gold' },
      mapsUrl: 'https://maps.google.com/?q=Pantai+Amal+Tarakan+Kalimantan+Utara',
      calendarStart: '20270717T183000',
      calendarEnd: '20270717T210000',
    },
  ] as WeddingEventItem[],

  introduction: {
    lightLead: {
      id: 'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menjadi saksi atas ikrar suci dan awal babak baru kehidupan kami.',
      en: 'With gratitude and joy in our hearts, we warmly invite you to celebrate the sacred union and the beginning of our newest chapter together.',
    },
    lightHighlight: {
      id: 'Sebuah perayaan cinta yang berani, tulus, dan tak terlupakan dimulai pada Sabtu, 17 Juli 2027 di Pantai Tarakan!',
      en: 'A bold, heartfelt, and unforgettable celebration of love begins Saturday, July 17, 2027 at Pantai Tarakan!',
    },
    darkBody: {
      id: 'Dari ribuan percakapan sederhana, tawa di tengah hujan, hingga keyakinan untuk melangkah beriringan melewati setiap musim hidup. Kepercayaan yang kami bangun hari demi hari membawa kami pada satu janji mutlak—saling memilih, setiap hari, selamanya.',
      en: 'From countless simple conversations and shared laughter to the unwavering resolve to walk through every season side by side. The trust we built day after day has led us to one promise—choosing each other, every single day.',
    },
    darkClimax: {
      id: 'Satu janji. Dua nama yang disatukan... Bara & Setiani.',
      en: 'One promise. Two hearts united... Bara & Setiani.',
    },
  },

  storyChapters: [
    {
      id: 'ch-01',
      number: '#01',
      year: '2021',
      title: { id: 'PERTEMUAN PERTAMA', en: 'THE FIRST SPARK' },
      headline: { id: 'Dua dunia yang bersinggungan secara tak terduga.', en: 'Two worlds crossing paths unexpectedly.' },
      body: {
        id: 'Pertemuan singkat yang awalnya terasa biasa saja, perlahan berubah menjadi obrolan panjang yang selalu ditunggu setiap harinya.',
        en: 'A brief encounter that felt ordinary at first slowly grew into long conversations we both looked forward to every single day.',
      },
      image: 'images/prewed/hero-1.png',
      accent: '#ff211e',
      location: 'Pantai Tarakan',
    },
    {
      id: 'ch-02',
      number: '#02',
      year: '2022',
      title: { id: 'SATU FREKUENSI', en: 'SAME WAVELENGTH' },
      headline: { id: 'Menemukan rumah dalam wujud seseorang.', en: 'Finding a home in another person.' },
      body: {
        id: 'Melalui tawa, ambisi, kopi sore, dan tantangan kerja, kami sadar bahwa kebersamaan membuat langkah yang berat terasa ringan.',
        en: 'Through laughter, late afternoon coffees, and life challenges, we realized being together makes every steep road feel effortless.',
      },
      image: 'images/prewed/hero-2.png',
      accent: '#008db7',
      location: 'Bandung',
    },
    {
      id: 'ch-03',
      number: '#03',
      year: '2024',
      title: { id: 'DUA KELUARGA', en: 'TWO FAMILIES' },
      headline: { id: 'Restu hangat yang menguatkan langkah.', en: 'Warm blessings that anchored our journey.' },
      body: {
        id: 'Ketika dua keluarga saling bertemu dan tersenyum di meja yang sama, kami tahu ini bukan sekadar cerita singkat—melainkan masa depan.',
        en: 'When both families met around the same table with open arms, we knew this was not a passing chapter—it was our future.',
      },
      image: 'images/prewed/hero-3.png',
      accent: '#9c2511',
      location: 'Yogyakarta',
    },
    {
      id: 'ch-04',
      number: '#04',
      year: '2025',
      title: { id: 'THE PROPOSAL', en: 'THE PROPOSAL' },
      headline: { id: 'Satu pertanyaan, satu jawaban pasti.', en: 'One question, one fearless yes.' },
      body: {
        id: 'Di bawah langit senja yang tenang, Bara mengutarakan niat tulusnya—dan Setiani menjawab ya dengan senyum yang tak pernah pudar.',
        en: 'Under a quiet golden sky, Bara asked the most meaningful question of his life—and Setiani answered with an unforgettable yes.',
      },
      image: 'images/prewed/hero-4.png',
      accent: '#fcc800',
      location: 'Bali',
    },
    {
      id: 'ch-05',
      number: '#05',
      year: '2027',
      title: { id: 'THE WEDDING DAY', en: 'THE WEDDING DAY' },
      headline: { id: 'Babak utama Bara & Setiani dimulai.', en: 'The main chapter of Bara & Setiani begins.' },
      body: {
        id: 'Kini tiba saatnya kami mengikat janji di hadapan keluarga dan sahabat terbaik. Kehadiran serta doa Anda adalah bagian terindah dari kisah ini.',
        en: 'Now the moment arrives to seal our vows before family and closest friends. Your presence and blessings complete this story.',
      },
      image: 'images/prewed/hero-1.png',
      accent: '#ff4040',
      location: 'Pantai Tarakan',
    },
  ] as StoryChapter[],

  brideAndGroom: [
    {
      id: 'groom',
      role: { id: 'MEMPELAI PRIA / THE GROOM', en: 'THE GROOM' },
      fullName: 'Bara Pratama, S.Kom.',
      shortName: 'BARA',
      parentsLine: {
        id: 'Putra pertama dari Bapak Hendra Wijaya & Ibu Ratna Dewi',
        en: 'First son of Mr. Hendra Wijaya & Mrs. Ratna Dewi',
      },
      instagram: '@bara.official',
      portraitPng: 'images/prewed/solo-bara.png',
      accentColor: '#ff211e',
      noteTitle: { id: 'PESAN DARI BARA', en: 'A NOTE FROM BARA' },
      noteBody: {
        id: 'Bertemu Setiani mengajarkan saya arti ketenangan dan keberanian sekaligus. Terima kasih telah selalu percaya dan berjalan bersama. Kami sangat menantikan kehadiran kalian semua di hari spesial kami!',
        en: 'Meeting Setiani taught me both peace and courage at once. Thank you for always trusting and walking with me. We cannot wait to celebrate this day with all of you!',
      },
    },
    {
      id: 'bride',
      role: { id: 'MEMPELAI WANITA / THE BRIDE', en: 'THE BRIDE' },
      fullName: 'Setiani Kusuma, S.Ds.',
      shortName: 'SETIANI',
      parentsLine: {
        id: 'Putri kedua dari Bapak Santoso Kusuma & Ibu Sri Lestari',
        en: 'Second daughter of Mr. Santoso Kusuma & Mrs. Sri Lestari',
      },
      instagram: '@setiani.official',
      portraitPng: 'images/prewed/solo-setiani.png',
      accentColor: '#f8e58c',
      noteTitle: { id: 'PESAN DARI SETIANI', en: 'A NOTE FROM SETIANI' },
      noteBody: {
        id: 'Setiap detail undangan dan acara ini kami siapkan dengan penuh cinta untuk merayakan babak baru hidup kami bersama orang-orang tersayang. Doa dan senyum kalian adalah kado terindah untuk kami.',
        en: 'Every detail of this celebration has been crafted with love to mark our new beginning alongside the people who mean the world to us. Your prayers and smiles are our greatest gift.',
      },
    },
  ] as PersonProfile[],

  weddingCredits: [
    {
      role: { id: 'KELUARGA MEMPELAI PRIA', en: 'GROOM PARENTS' },
      names: 'Bpk. Hendra Wijaya & Ibu Ratna Dewi',
    },
    {
      role: { id: 'KELUARGA MEMPELAI WANITA', en: 'BRIDE PARENTS' },
      names: 'Bpk. Santoso Kusuma & Ibu Sri Lestari',
    },
    {
      role: { id: 'VENUE & HOSPITALITY', en: 'VENUE & HOSPITALITY' },
      names: 'Pavilion Pesisir — Pantai Tarakan, Kalimantan Utara',
    },
    {
      role: { id: 'PREWEDDING DIRECTION', en: 'PREWEDDING DIRECTION' },
      names: 'Bara × Setiani Editorial Studio',
    },
    {
      role: { id: 'ATTIRE & STYLING', en: 'ATTIRE & STYLING' },
      names: 'Noir & Ivory Couture Atelier',
    },
    {
      role: { id: 'FILM & PHOTOGRAPHY', en: 'FILM & PHOTOGRAPHY' },
      names: 'Crimson Frame Visuals',
    },
    {
      role: { id: 'MUSIC DIRECTION', en: 'MUSIC DIRECTION' },
      names: 'Orchestra Modern Ensemble',
    },
  ],

  specialNotes: [
    {
      id: 'note-bara',
      tag: { id: 'GROOM', en: 'GROOM' },
      name: 'Bara Pratama',
      relation: { id: 'Mempelai Pria', en: 'The Groom' },
      portraitPng: 'images/prewed/solo-bara.png',
      accentColor: '#ff211e',
      message: {
        id: 'Kehadiran dan doa restu dari keluarga serta sahabat adalah energi terbesar bagi langkah awal rumah tangga kami. Sampai jumpa di 17 Juli 2027 di Pantai Tarakan!',
        en: 'The presence and blessings of family and friends mean everything as we begin our marriage. See you on July 17, 2027 at Pantai Tarakan!',
      },
    },
    {
      id: 'note-setiani',
      tag: { id: 'BRIDE', en: 'BRIDE' },
      name: 'Setiani Kusuma',
      relation: { id: 'Mempelai Wanita', en: 'The Bride' },
      portraitPng: 'images/prewed/solo-setiani.png',
      accentColor: '#f8e58c',
      message: {
        id: 'Terima kasih telah menjadi bagian dari perjalanan cerita kami selama ini. Mari ciptakan kenangan paling hangat bersama di hari pernikahan kami.',
        en: 'Thank you for being part of our journey thus far. Let us create the warmest memories together on our wedding day.',
      },
    },
    {
      id: 'note-parents-g',
      tag: { id: 'FAMILY', en: 'FAMILY' },
      name: 'Kel. Hendra Wijaya',
      relation: { id: 'Orang Tua Mempelai Pria', en: 'Parents of the Groom' },
      portraitPng: 'images/prewed/hero-3.png',
      accentColor: '#fcc800',
      message: {
        id: 'Semoga Bara dan Setiani senantiasa diberi keberkahan, kesabaran, dan cinta yang tumbuh semakin kuat di setiap tahun pernikahan.',
        en: 'May Bara and Setiani always be blessed with grace, patience, and a love that grows stronger every passing year.',
      },
    },
    {
      id: 'note-parents-b',
      tag: { id: 'FAMILY', en: 'FAMILY' },
      name: 'Kel. Santoso Kusuma',
      relation: { id: 'Orang Tua Mempelai Wanita', en: 'Parents of the Bride' },
      portraitPng: 'images/prewed/hero-2.png',
      accentColor: '#00fa9a',
      message: {
        id: 'Doa terbaik kami menyertai setiap langkah kalian berdua. Terima kasih atas kehadiran seluruh tamu undangan yang turut memeriahkan hari bahagia ini.',
        en: 'Our deepest prayers go with both of you. Thank you to every guest joining us to celebrate this joyful milestone.',
      },
    },
    {
      id: 'note-bestman',
      tag: { id: 'SQUAD', en: 'SQUAD' },
      name: 'Dimas & Nadya',
      relation: { id: 'Best Man & Maid of Honor', en: 'Best Man & Maid of Honor' },
      portraitPng: 'images/prewed/hero-4.png',
      accentColor: '#008db7',
      message: {
        id: 'Dari awal mereka kenalan sampai akhirnya pelaminan, pasangan ini selalu jadi definisi partner sejati. Selamat menempuh hidup baru, Bara & Setiani!',
        en: 'From day one to the altar, these two have always been the ultimate team. Congratulations on your forever, Bara & Setiani!',
      },
    },
  ] as SpecialNoteItem[],

  /**
   * 10 PREWEDDING MOMENTS (Skewed Parallelogram Grid mirroring tbhx.net's 11 Hero Cards!)
   * Setiap kartu memakai foto .png transparan agar tampil dinamis di atas warna aksen unik masing-masing.
   */
  moments: [
    {
      id: 'iconic-red',
      rankNo: '01',
      codeName: 'RED SABER',
      title: { id: 'SABER OVERDRIVE', en: 'SABER OVERDRIVE' },
      themeLabel: { id: 'EDITORIAL HERO SERIES', en: 'EDITORIAL HERO SERIES' },
      accentColor: '#8c0c14',
      portraitPng: 'images/prewed/hero-1.png',
      altPortraitPng: 'images/prewed/hero-3.png',
      quote: { id: 'Berani memilih satu sama lain di atas segalanya.', en: 'Fearlessly choosing each other above all else.' },
      description: {
        id: 'Sesi pembuka bertema bold noir editorial—memadukan siluet tuksedo hitam tajam, gaun satin ivory modern, dan aura Red Saber menyala.',
        en: 'The signature bold noir editorial series pairing sharp black tailoring, sculptural ivory satin, and blazing Red Saber contrast.',
      },
      shootLocation: 'Studio Loft, Jakarta',
      wardrobe: { id: 'Black Double-Breasted Tuxedo & Architectural Ivory Gown', en: 'Black Double-Breasted Tuxedo & Architectural Ivory Gown' },
    },
    {
      id: 'mono-vow',
      rankNo: '02',
      codeName: 'IMPERIAL GOLD',
      title: { id: 'GILDED CONTRAST', en: 'GILDED CONTRAST' },
      themeLabel: { id: 'GOLD STUDIO EDITION', en: 'GOLD STUDIO EDITION' },
      accentColor: '#9c7820',
      portraitPng: 'images/prewed/hero-2.png',
      altPortraitPng: 'images/prewed/hero-4.png',
      quote: { id: 'Kemewahan sejati lahir dari ketulusan paling murni.', en: 'True luxury is born from the purest sincerity.' },
      description: {
        id: 'Potret editorial bernuansa hitam dan emas metalik dengan sentuhan bunga calla lily merah sebagai simbol satu cinta yang tak tergantikan.',
        en: 'Black and metallic gold fashion portraiture accented by a single crimson calla lily symbolizing one irreplaceable love.',
      },
      shootLocation: 'White Gallery Space, South Jakarta',
      wardrobe: { id: 'Sleek Black Suit & Minimalist Silk Dress', en: 'Sleek Black Suit & Minimalist Silk Dress' },
    },
    {
      id: 'crimson-noir',
      rankNo: '03',
      codeName: 'MIDNIGHT VOW',
      title: { id: 'CRIMSON THRONE', en: 'CRIMSON THRONE' },
      themeLabel: { id: 'EVENING FORMAL', en: 'EVENING FORMAL' },
      accentColor: '#4f070e',
      portraitPng: 'images/prewed/hero-3.png',
      altPortraitPng: 'images/prewed/hero-1.png',
      quote: { id: 'Elegan dalam diam, kuat dalam kebersamaan.', en: 'Graceful in stillness, unbreakable together.' },
      description: {
        id: 'Nuansa gala malam dengan gaun beludru merah tua, kilau emas champagne, dan pencahayaan dramatis ala poster film layar lebar.',
        en: 'Midnight gala energy featuring deep velvet crimson couture, champagne gold highlights, and dramatic cinema-poster lighting.',
      },
      shootLocation: 'Heritage Hall, Jakarta',
      wardrobe: { id: 'Classic Black Tie & Crimson Velvet Gown', en: 'Classic Black Tie & Crimson Velvet Gown' },
    },
    {
      id: 'pop-joy',
      rankNo: '04',
      codeName: 'CHAMPAGNE SPARK',
      title: { id: 'PRISM EDITORIAL', en: 'PRISM EDITORIAL' },
      themeLabel: { id: 'PLAYFUL 2.5D MOTION', en: 'PLAYFUL 2.5D MOTION' },
      accentColor: '#b88c24',
      portraitPng: 'images/prewed/hero-4.png',
      altPortraitPng: 'images/prewed/hero-2.png',
      quote: { id: 'Tawa yang selalu jadi alasan terbaik untuk pulang.', en: 'Laughter that remains our favorite reason to come home.' },
      description: {
        id: 'Menangkap sisi spontan dan penuh tawa Bara & Setiani—gaya modern chic dibingkai pecahan emas dan kilat merah.',
        en: 'Capturing the spontaneous, joyful rhythm of Bara & Setiani—modern chic styling framed by gold and crimson shards.',
      },
      shootLocation: 'Rooftop Urban Deck, Jakarta',
      wardrobe: { id: 'Modern Blazer Chic & Short Sculptural Couture', en: 'Modern Blazer Chic & Short Sculptural Couture' },
    },
    {
      id: 'portrait-bara',
      rankNo: '05',
      codeName: 'THE GROOM',
      title: { id: 'BARA PRATAMA', en: 'BARA PRATAMA' },
      themeLabel: { id: 'SOLO NOIR EDITORIAL', en: 'SOLO NOIR EDITORIAL' },
      accentColor: '#1c1b22',
      portraitPng: 'images/prewed/solo-bara.png',
      altPortraitPng: 'images/prewed/hero-1.png',
      quote: { id: 'Tenang melangkah, teguh menjaga janji.', en: 'Calm in stride, steadfast in every promise.' },
      description: {
        id: 'Potret solo mempelai pria dalam balutan tuksedo hitam berpotongan tegas dengan kilau rim-light emas & red saber.',
        en: 'Solo portrait of the groom dressed in razor-sharp black tuxedo tailoring with gold and red saber rim light.',
      },
      shootLocation: 'Studio Loft, Jakarta',
      wardrobe: { id: 'Tailored Peak-Lapel Tuxedo', en: 'Tailored Peak-Lapel Tuxedo' },
    },
    {
      id: 'portrait-setiani',
      rankNo: '06',
      codeName: 'THE BRIDE',
      title: { id: 'SETIANI KUSUMA', en: 'SETIANI KUSUMA' },
      themeLabel: { id: 'SOLO GOLD EDITORIAL', en: 'SOLO GOLD EDITORIAL' },
      accentColor: '#7a1924',
      portraitPng: 'images/prewed/solo-setiani.png',
      altPortraitPng: 'images/prewed/hero-2.png',
      quote: { id: 'Anggun dalam setiap detail, hangat dalam setiap senyum.', en: 'Grace in every detail, warmth in every smile.' },
      description: {
        id: 'Potret solo mempelai wanita mengenakan gaun satin ivory arsitektural dengan aksen emas dan mutiara minimalis.',
        en: 'Solo portrait of the bride wearing an architectural ivory satin wedding gown finished with gold and minimalist pearls.',
      },
      shootLocation: 'White Gallery Space, South Jakarta',
      wardrobe: { id: 'Architectural Ivory Satin Gown', en: 'Architectural Ivory Satin Gown' },
    },
    {
      id: 'golden-vow',
      rankNo: '07',
      codeName: 'GOLDEN HOUR',
      title: { id: 'AMBER PROMISE', en: 'AMBER PROMISE' },
      themeLabel: { id: 'GILDED CHAPTER', en: 'GILDED CHAPTER' },
      accentColor: '#805714',
      portraitPng: 'images/prewed/hero-2.png',
      altPortraitPng: 'images/prewed/hero-3.png',
      quote: { id: 'Setiap senja terasa lebih indah saat disaksikan berdua.', en: 'Every sunset feels warmer when watched side by side.' },
      description: {
        id: 'Seri bernuansa emas amber hangat yang merayakan ketenangan menjelang hari besar.',
        en: 'A warm gilded amber portrait set celebrating quiet serenity ahead of the big day.',
      },
      shootLocation: 'Uluwatu Cliffside, Bali',
      wardrobe: { id: 'Warm Editorial Formal', en: 'Warm Editorial Formal' },
    },
    {
      id: 'emerald-pulse',
      rankNo: '08',
      codeName: 'SCARLET PULSE',
      title: { id: 'SABER EDGE', en: 'SABER EDGE' },
      themeLabel: { id: 'CONTEMPORARY EDGE', en: 'CONTEMPORARY EDGE' },
      accentColor: '#a8101c',
      portraitPng: 'images/prewed/hero-4.png',
      altPortraitPng: 'images/prewed/hero-1.png',
      quote: { id: 'Melangkah ke masa depan dengan energi penuh keberanian.', en: 'Stepping into tomorrow with fearless energy.' },
      description: {
        id: 'Sentuhan kontemporer penuh energi Red Saber yang merefleksikan dinamika kreatif Bara & Setiani.',
        en: 'A bold contemporary set infused with Red Saber energy reflecting the creative pulse of Bara & Setiani.',
      },
      shootLocation: 'Urban Art District, Jakarta',
      wardrobe: { id: 'Street-Meets-Couture Editorial', en: 'Street-Meets-Couture Editorial' },
    },
    {
      id: 'rose-bloom',
      rankNo: '09',
      codeName: 'ROSE GOLD',
      title: { id: 'VELVET ECHO', en: 'VELVET ECHO' },
      themeLabel: { id: 'INTIMATE FRAME', en: 'INTIMATE FRAME' },
      accentColor: '#692a2e',
      portraitPng: 'images/prewed/solo-setiani.png',
      altPortraitPng: 'images/prewed/hero-4.png',
      quote: { id: 'Kelembutan yang menjadi kekuatan paling nyata.', en: 'Tenderness that becomes the truest strength.' },
      description: {
        id: 'Eksplorasi cahaya rose-gold lembut di antara geometri obsidian tegas—harmoni antara romantisme dan gaya editorial.',
        en: 'Soft rose-gold luminosity framed by obsidian geometry—a harmony between romance and modern editorial edge.',
      },
      shootLocation: 'Atelier Studio, Jakarta',
      wardrobe: { id: 'Ivory Silk & Flowing Tulle', en: 'Ivory Silk & Flowing Tulle' },
    },
    {
      id: 'forever-x',
      rankNo: '10',
      codeName: 'CHAPTER X',
      title: { id: 'CROWN OF FOREVER', en: 'CROWN OF FOREVER' },
      themeLabel: { id: 'GRAND FINALE', en: 'GRAND FINALE' },
      accentColor: '#c49a28',
      portraitPng: 'images/prewed/hero-1.png',
      altPortraitPng: 'images/prewed/hero-2.png',
      quote: { id: 'Bukan akhir dari penantian, melainkan awal dari selamanya.', en: 'Not the end of waiting, but the beginning of forever.' },
      description: {
        id: 'Frame penutup seri prewedding berlapis emas & red saber yang merangkum seluruh perjalanan menuju 17 Juli 2027 di Pantai Tarakan.',
        en: 'The closing gold-and-saber frame capturing the culmination of our journey toward July 17, 2027 at Pantai Tarakan.',
      },
      shootLocation: 'Main Stage Editorial Set, Jakarta',
      wardrobe: { id: 'Signature Formal Couture', en: 'Signature Formal Couture' },
    },
  ] as PreweddingMoment[],

  gift: {
    subtitle: {
      id: 'Doa restu Anda merupakan karunia terindah bagi kami. Namun apabila ingin memberikan tanda kasih, dapat disalurkan melalui rekening berikut:',
      en: 'Your prayers and presence are our greatest blessing. Should you wish to send a token of love, you may use the details below:',
    },
    accounts: [
      {
        id: 'bca',
        bankName: 'BANK BCA',
        accountNumber: '1234 5678 90',
        accountHolder: 'Bara Pratama',
        accent: '#ff211e',
      },
      {
        id: 'mandiri',
        bankName: 'BANK MANDIRI',
        accountNumber: '0987 6543 2109',
        accountHolder: 'Setiani Kusuma',
        accent: '#fdd35c',
      },
    ] as GiftAccount[],
    shippingAddress: {
      recipient: 'Bara Pratama & Setiani Kusuma',
      address: 'Kawasan Senopati, Kebayoran Baru, Jakarta Selatan',
    },
  },

  initialWishes: [
    {
      id: 'w-1',
      name: 'Raka Aditya',
      attendance: 'attending',
      guests: 2,
      message: 'Konsep undangannya keren banget ala poster film! Selamat menempuh hidup baru Bara & Setiani, semoga selalu harmonis dan bahagia selamanya!',
      createdAt: '2026.10.01',
    },
    {
      id: 'w-2',
      name: 'Nadia Putri',
      attendance: 'attending',
      guests: 1,
      message: 'Happy wedding Setiani & Bara! Can’t wait to celebrate your big day together. Wishing you a lifetime full of love and laughter!',
      createdAt: '2026.10.03',
    },
    {
      id: 'w-3',
      name: 'Fajar Ramadhan',
      attendance: 'attending',
      guests: 2,
      message: 'MasyaAllah, lancar sampai hari H ya Bar & Setiani! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.',
      createdAt: '2026.10.05',
    },
  ] as InitialWish[],
};

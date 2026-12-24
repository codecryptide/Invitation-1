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
  couplePng: string;
  bgColor: string;
  surfaceMode: 'sunset' | 'sail' | 'parchment' | 'starlit';
  accentColor: string;
  textColor: string;
  metaThemeColor: string;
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
  calendarStart: string;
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
    groomShort: 'Bara',
    brideShort: 'Setiani',
    monogram: 'B & S',
    titleLine: 'Bara & Setiani',
    weddingDateISO: '2027-07-17T08:00:00+08:00',
    displayDate: '17 Juli 2027',
    displayDayCity: {
      id: 'Sabtu, 17 Juli 2027 — Pantai Tarakan',
      en: 'Saturday, July 17, 2027 — Pantai Tarakan',
    },
    hashtag: '#KabarDariLautBaraSetiani',
    catchphrase: {
      id: 'Kabar bahagia dari laut — dua hati berlabuh dalam satu janji suci.',
      en: 'Tidings of joy from the sea — two hearts anchored in one sacred vow.',
    },
  },

  /**
   * PENGATURAN VIDEO PREWEDDING (#prewedding)
   * - mode: 'editorial-reel' -> Reel bawaan bertema cat air bahari memakai foto PNG prewedding Anda
   * - mode: 'mp4'            -> Taruh file di `public/videos/prewedding.mp4` lalu ubah mode menjadi 'mp4'
   * - mode: 'youtube'        -> Isi `youtubeId` lalu ubah mode menjadi 'youtube'
   */
  preweddingVideo: {
    mode: 'editorial-reel' as 'editorial-reel' | 'mp4' | 'youtube',
    mp4Path: 'videos/prewedding.mp4',
    youtubeId: '',
    filmTitle: 'Kabar dari Laut — Film Prewedding Bara & Setiani',
    durationLabel: '02:48',
    directorCredit: 'Kabar dari Laut • Pantai Tarakan, Kalimantan Utara',
    chapters: [
      {
        time: '00:00',
        label: { id: 'Babak 01 — Senja Pinisi', en: 'Act 01 — Sunset Pinisi' },
        image: 'images/prewed/hero-1.png',
        bg: '#f4d3c4',
      },
      {
        time: '00:46',
        label: { id: 'Babak 02 — Layar & Camar', en: 'Act 02 — Sail & Seagulls' },
        image: 'images/prewed/hero-2.png',
        bg: '#f5eddc',
      },
      {
        time: '01:32',
        label: { id: 'Babak 03 — Peta Pelayaran', en: 'Act 03 — Voyage Map' },
        image: 'images/prewed/hero-3.png',
        bg: '#e9dcc3',
      },
      {
        time: '02:15',
        label: { id: 'Babak 04 — Dermaga Bintang', en: 'Act 04 — Starlit Pier' },
        image: 'images/prewed/hero-4.png',
        bg: '#2c2356',
      },
    ],
  },

  music: {
    mp3Path: 'audio/wedding-bgm.mp3',
    trackLabel: 'Kabar dari Laut — Alunan Pernikahan Bara & Setiani',
  },

  /**
   * 4 SUASANA FOTO PREWEDDING PNG TRANSPARAN (Mencerminkan 4 Dunia di Video!)
   * Cukup ganti `public/images/prewed/hero-1.png` s.d. `hero-4.png` dengan foto cutout asli Anda!
   */
  heroThemes: [
    {
      id: 'vis1',
      code: 'Suasana 01',
      label: { id: 'Senja Pinisi', en: 'Sunset Pinisi' },
      subtitle: { id: 'Langit Pastel & Ombak Toska', en: 'Pastel Sky & Seafoam Waves' },
      couplePng: 'images/prewed/hero-1.png',
      bgColor: '#f5d6c8',
      surfaceMode: 'sunset',
      accentColor: '#7b1831',
      textColor: '#2c2428',
      metaThemeColor: '#f5d6c8',
      captionTag: { id: 'Pose 01 — Busana Adat Pesisir', en: 'Pose 01 — Coastal Heritage Attire' },
    },
    {
      id: 'vis2',
      code: 'Suasana 02',
      label: { id: 'Layar Putih', en: 'Canvas Sail' },
      subtitle: { id: 'Kain Layar & Burung Camar', en: 'Billowing Sail & Seagulls' },
      couplePng: 'images/prewed/hero-2.png',
      bgColor: '#f5eddc',
      surfaceMode: 'sail',
      accentColor: '#42b9b2',
      textColor: '#2c2428',
      metaThemeColor: '#f5eddc',
      captionTag: { id: 'Pose 02 — Angin Laut Krem', en: 'Pose 02 — Ivory Sea Breeze' },
    },
    {
      id: 'vis3',
      code: 'Suasana 03',
      label: { id: 'Peta Bahari', en: 'Sea Map' },
      subtitle: { id: 'Perkamen Klasik & Kompas Emas', en: 'Vintage Parchment & Compass' },
      couplePng: 'images/prewed/hero-3.png',
      bgColor: '#efe3cc',
      surfaceMode: 'parchment',
      accentColor: '#7b1831',
      textColor: '#2c2428',
      metaThemeColor: '#efe3cc',
      captionTag: { id: 'Pose 03 — Songket Marun', en: 'Pose 03 — Maroon Songket' },
    },
    {
      id: 'vis4',
      code: 'Suasana 04',
      label: { id: 'Dermaga Bintang', en: 'Starlit Pier' },
      subtitle: { id: 'Malam Indigo & Sorot Mercusuar', en: 'Indigo Night & Lighthouse' },
      couplePng: 'images/prewed/hero-4.png',
      bgColor: '#261f4d',
      surfaceMode: 'starlit',
      accentColor: '#f2d48f',
      textColor: '#faf5eb',
      metaThemeColor: '#261f4d',
      captionTag: { id: 'Pose 04 — Senja Pantai Tarakan', en: 'Pose 04 — Tarakan Beach Breeze' },
    },
  ] as HeroTheme[],

  events: [
    {
      id: 'akad',
      number: '01',
      dateCode: '17 Juli 2027',
      title: { id: 'Akad Nikah', en: 'Solemnization / Akad Nikah' },
      time: { id: '08:00 — 10:00 WITA', en: '08:00 AM — 10:00 AM WITA' },
      venueName: 'Pendopo Pesisir — Pantai Tarakan',
      venueAddress: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
      dressCode: { id: 'Busana Tradisional / Pastel Krem, Toska & Coral', en: 'Traditional / Pastel Cream, Turquoise & Coral' },
      mapsUrl: 'https://maps.google.com/?q=Pantai+Amal+Tarakan+Kalimantan+Utara',
      calendarStart: '20270717T080000',
      calendarEnd: '20270717T100000',
    },
    {
      id: 'resepsi',
      number: '02',
      dateCode: '17 Juli 2027',
      title: { id: 'Resepsi Pernikahan', en: 'Wedding Reception' },
      time: { id: '11:30 — 15:00 WITA', en: '11:30 AM — 03:00 PM WITA' },
      venueName: 'Balai Samudra — Pantai Tarakan',
      venueAddress: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
      dressCode: { id: 'Tenun Nusantara / Formal Hangat', en: 'Nusantara Woven Heritage / Warm Formal' },
      mapsUrl: 'https://maps.google.com/?q=Pantai+Amal+Tarakan+Kalimantan+Utara',
      calendarStart: '20270717T113000',
      calendarEnd: '20270717T150000',
    },
    {
      id: 'afterparty',
      number: '03',
      dateCode: '17 Juli 2027',
      title: { id: 'Ramah Tamah & Senja di Dermaga', en: 'Starlit Pier Toast & Portraits' },
      time: { id: '18:30 — 21:00 WITA', en: '06:30 PM — 09:00 PM WITA' },
      venueName: 'Dermaga Cahaya — Pantai Tarakan',
      venueAddress: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
      dressCode: { id: 'Santai Elegan • Nuansa Laut Malam', en: 'Coastal Evening Chic' },
      mapsUrl: 'https://maps.google.com/?q=Pantai+Amal+Tarakan+Kalimantan+Utara',
      calendarStart: '20270717T183000',
      calendarEnd: '20270717T210000',
    },
  ] as WeddingEventItem[],

  introduction: {
    lightLead: {
      id: 'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir memberikan doa restu pada hari pernikahan kami.',
      en: 'With gratitude and warm hearts, we joyfully invite you to join us and share your blessings on our wedding day.',
    },
    lightHighlight: {
      id: 'Seperti kapal Pinisi yang setia membelah ombak menuju pelabuhan pulang, perjalanan cinta kami berlabuh pada Sabtu, 17 Juli 2027 di Pantai Tarakan.',
      en: 'Like a Pinisi ship sailing faithfully across the waves toward home, our journey anchors on Saturday, July 17, 2027 at Pantai Tarakan.',
    },
    darkBody: {
      id: 'Di bawah langit malam berbintang dan cahaya mercusuar yang menuntun arah, kami mengikat janji untuk saling menjaga di setiap pasang surut kehidupan.',
      en: 'Beneath a starlit night sky and the guiding beam of the lighthouse, we vow to cherish and protect each other through every tide of life.',
    },
    darkClimax: {
      id: 'Satu pelayaran, satu pelabuhan selamanya... Bara & Setiani.',
      en: 'One voyage, one harbor forever... Bara & Setiani.',
    },
  },

  storyChapters: [
    {
      id: 'ch-01',
      number: '01',
      year: '2021',
      title: { id: 'Awal Pelayaran', en: 'First Horizon' },
      headline: { id: 'Pertemuan hangat yang menumbuhkan senyum pertama.', en: 'A warm encounter that sparked our very first smile.' },
      body: {
        id: 'Berawal dari sapaan sederhana yang tak terduga, percakapan kami mengalir begitu akrab seperti angin laut di sore hari.',
        en: 'Beginning with an unexpected hello, our conversations flowed as naturally as an afternoon ocean breeze.',
      },
      image: 'images/prewed/hero-1.png',
      accent: '#e8848c',
      location: 'Tarakan',
    },
    {
      id: 'ch-02',
      number: '02',
      year: '2022',
      title: { id: 'Satu Arah Angin', en: 'Same Wind' },
      headline: { id: 'Menemukan rumah dalam wujud seseorang.', en: 'Finding a peaceful home in one another.' },
      body: {
        id: 'Lewat tawa, cerita panjang, dan saling mendukung di masa sulit, kami yakin bahwa langkah berdua jauh lebih indah.',
        en: 'Through shared laughter and steady support during quiet storms, we realized life is infinitely richer side by side.',
      },
      image: 'images/prewed/hero-2.png',
      accent: '#42b9b2',
      location: 'Balikpapan',
    },
    {
      id: 'ch-03',
      number: '03',
      year: '2024',
      title: { id: 'Restu Dua Keluarga', en: 'Two Families' },
      headline: { id: 'Pertemuan hangat yang menyatukan dua keluarga besar.', en: 'A heartfelt gathering uniting both of our families.' },
      body: {
        id: 'Ketika dua keluarga duduk bersama dalam senyum dan doa, kami tahu pelayaran ini telah menemukan arah sejatinya.',
        en: 'When both families met around one table in warmth and prayer, we knew our voyage had found its true compass.',
      },
      image: 'images/prewed/hero-3.png',
      accent: '#c99c4d',
      location: 'Samarinda',
    },
    {
      id: 'ch-04',
      number: '04',
      year: '2025',
      title: { id: 'Lamaran di Tepi Laut', en: 'Coastal Proposal' },
      headline: { id: 'Satu pertanyaan tulus, satu jawaban penuh haru.', en: 'One heartfelt question, one unforgettable yes.' },
      body: {
        id: 'Di bawah langit senja berwarna pastel yang tenang, Bara meminta Setiani menjadi teman hidupnya selamanya.',
        en: 'Under a serene pastel sunset sky, Bara asked Setiani to walk through every season together forever.',
      },
      image: 'images/prewed/hero-4.png',
      accent: '#98213f',
      location: 'Pantai Amal',
    },
    {
      id: 'ch-05',
      number: '05',
      year: '2027',
      title: { id: 'Berlabuh Selamanya', en: 'Anchored Forever' },
      headline: { id: 'Sabtu, 17 Juli 2027 di Pantai Tarakan.', en: 'Saturday, July 17, 2027 at Pantai Tarakan.' },
      body: {
        id: 'Hari bahagia yang kami nantikan akhirnya tiba. Kehadiran serta doa restu Anda melengkapi kisah cinta kami.',
        en: 'The day we have dreamed of has arrived. Your presence and heartfelt blessings complete our story.',
      },
      image: 'images/prewed/hero-1.png',
      accent: '#2c2356',
      location: 'Pantai Tarakan',
    },
  ] as StoryChapter[],

  brideAndGroom: [
    {
      id: 'groom',
      role: { id: 'Mempelai Pria', en: 'The Groom' },
      fullName: 'Bara Pratama, S.Kom.',
      shortName: 'Bara',
      parentsLine: {
        id: 'Putra pertama dari Bapak Hendra Wijaya & Ibu Ratna Dewi',
        en: 'First son of Mr. Hendra Wijaya & Mrs. Ratna Dewi',
      },
      instagram: '@bara.official',
      portraitPng: 'images/prewed/solo-bara.png',
      accentColor: '#42b9b2',
      noteTitle: { id: 'Pesan dari Bara', en: 'A Note from Bara' },
      noteBody: {
        id: 'Bertemu Setiani mengajarkan saya arti ketenangan dan kebahagiaan yang tulus. Terima kasih telah selalu percaya dan melangkah bersama. Kami menantikan kehadiran Bapak/Ibu serta sahabat semua di Pantai Tarakan!',
        en: 'Meeting Setiani taught me the true meaning of calm and sincere joy. Thank you for always walking beside me. We cannot wait to celebrate with all of you at Pantai Tarakan!',
      },
    },
    {
      id: 'bride',
      role: { id: 'Mempelai Wanita', en: 'The Bride' },
      fullName: 'Setiani Kusuma, S.Ds.',
      shortName: 'Setiani',
      parentsLine: {
        id: 'Putri kedua dari Bapak Santoso Kusuma & Ibu Sri Lestari',
        en: 'Second daughter of Mr. Santoso Kusuma & Mrs. Sri Lestari',
      },
      instagram: '@setiani.official',
      portraitPng: 'images/prewed/solo-setiani.png',
      accentColor: '#e8848c',
      noteTitle: { id: 'Pesan dari Setiani', en: 'A Note from Setiani' },
      noteBody: {
        id: 'Setiap detail undangan ini kami siapkan dengan penuh rasa syukur untuk merayakan hari bahagia bersama orang-orang tersayang. Kehadiran dan doa kalian adalah kado terindah bagi kami berdua.',
        en: 'Every detail of this invitation was prepared with deep gratitude to celebrate our new beginning with everyone we love. Your presence and prayers are our finest gift.',
      },
    },
  ] as PersonProfile[],

  weddingCredits: [
    {
      role: { id: 'Keluarga Mempelai Pria', en: 'Groom’s Parents' },
      names: 'Bpk. Hendra Wijaya & Ibu Ratna Dewi',
    },
    {
      role: { id: 'Keluarga Mempelai Wanita', en: 'Bride’s Parents' },
      names: 'Bpk. Santoso Kusuma & Ibu Sri Lestari',
    },
    {
      role: { id: 'Lokasi Acara', en: 'Wedding Venue' },
      names: 'Pendopo Pesisir — Pantai Tarakan, Kalimantan Utara',
    },
    {
      role: { id: 'Tema & Busana', en: 'Heritage Attire' },
      names: 'Tenun Sutra Nusantara — Coral, Toska & Emas',
    },
    {
      role: { id: 'Dokumentasi & Film', en: 'Photo & Film' },
      names: 'Kabar Dari Laut Visuals',
    },
  ],

  specialNotes: [
    {
      id: 'note-bara',
      tag: { id: 'Mempelai Pria', en: 'Groom' },
      name: 'Bara Pratama',
      relation: { id: 'Calon Pengantin Pria', en: 'The Groom' },
      portraitPng: 'images/prewed/solo-bara.png',
      accentColor: '#42b9b2',
      message: {
        id: 'Kehadiran dan doa restu dari keluarga serta sahabat adalah berkah terbesar bagi langkah awal rumah tangga kami. Sampai bertemu di 17 Juli 2027 di Pantai Tarakan!',
        en: 'The presence and blessings of our family and friends mean everything as we begin our marriage. See you on July 17, 2027 at Pantai Tarakan!',
      },
    },
    {
      id: 'note-setiani',
      tag: { id: 'Mempelai Wanita', en: 'Bride' },
      name: 'Setiani Kusuma',
      relation: { id: 'Calon Pengantin Wanita', en: 'The Bride' },
      portraitPng: 'images/prewed/solo-setiani.png',
      accentColor: '#e8848c',
      message: {
        id: 'Terima kasih telah menjadi bagian dari cerita indah kami. Mari merayakan kehangatan cinta bersama di tepi laut Tarakan.',
        en: 'Thank you for being part of our story. Let us celebrate this warm milestone together by the sea in Tarakan.',
      },
    },
    {
      id: 'note-parents-g',
      tag: { id: 'Keluarga', en: 'Family' },
      name: 'Kel. Hendra Wijaya',
      relation: { id: 'Orang Tua Mempelai Pria', en: 'Parents of the Groom' },
      portraitPng: 'images/prewed/hero-3.png',
      accentColor: '#c99c4d',
      message: {
        id: 'Semoga Bara dan Setiani senantiasa diberi keberkahan, kerukunan, dan cinta yang tumbuh semakin hangat di setiap musim kehidupan.',
        en: 'May Bara and Setiani always be blessed with harmony, grace, and a love that deepens every year.',
      },
    },
    {
      id: 'note-parents-b',
      tag: { id: 'Keluarga', en: 'Family' },
      name: 'Kel. Santoso Kusuma',
      relation: { id: 'Orang Tua Mempelai Wanita', en: 'Parents of the Bride' },
      portraitPng: 'images/prewed/hero-2.png',
      accentColor: '#42b9b2',
      message: {
        id: 'Doa terbaik kami menyertai setiap langkah kalian berdua. Terima kasih atas kehadiran seluruh tamu undangan yang turut berbahagia bersama kami.',
        en: 'Our warmest prayers accompany every step you take together. Thank you to all guests celebrating with our families.',
      },
    },
  ] as SpecialNoteItem[],

  /**
   * 8 KARTU GALERI MOMEN PREWEDDING (Nuansa Cat Air Bahari & Tenun Sutra!)
   */
  moments: [
    {
      id: 'senja-pinisi',
      rankNo: '01',
      codeName: 'Tenun Sutra',
      title: { id: 'Kabar dari Laut', en: 'Tidings from the Sea' },
      themeLabel: { id: 'Busana Adat Pesisir', en: 'Coastal Heritage' },
      accentColor: '#f3d4cc',
      portraitPng: 'images/prewed/hero-1.png',
      altPortraitPng: 'images/prewed/hero-2.png',
      quote: { id: 'Dua jiwa berlayar dalam satu tenunan cinta.', en: 'Two souls sailing in one woven tapestry of love.' },
      description: {
        id: 'Potret utama mengenakan busana tradisional bernuansa coral-pink, sutra toska, dan benang emas terinspirasi tenun maritim Nusantara.',
        en: 'Our signature portrait in coral-rose silk, seafoam turquoise sarong, and woven gold motifs inspired by Nusantara maritime heritage.',
      },
      shootLocation: 'Pantai Amal, Tarakan',
      wardrobe: { id: 'Beskap Coral, Songkok Emas & Baju Bodo Sutra', en: 'Coral Beskap, Gold Songkok & Silk Baju Bodo' },
    },
    {
      id: 'layar-camar',
      rankNo: '02',
      codeName: 'Layar Putih',
      title: { id: 'Angin & Camar', en: 'Sail & Seagulls' },
      themeLabel: { id: 'Pesisir Minimalis', en: 'Coastal Ivory' },
      accentColor: '#dcefe9',
      portraitPng: 'images/prewed/hero-2.png',
      altPortraitPng: 'images/prewed/hero-4.png',
      quote: { id: 'Ketulusan yang mengalir lembut sehangat angin pantai.', en: 'Sincerity flowing gently like a coastal breeze.' },
      description: {
        id: 'Komposisi lembut bernuansa krem gading dan toska laut bersama buket bunga coral yang manis.',
        en: 'A gentle ivory and turquoise portrait accented by a fresh coral coastal bouquet.',
      },
      shootLocation: 'Dermaga Pagi, Tarakan',
      wardrobe: { id: 'Jas Linen Krem & Gaun Sutra Pastel', en: 'Ivory Linen Suit & Pastel Silk Dress' },
    },
    {
      id: 'songket-marun',
      rankNo: '03',
      codeName: 'Peta Bahari',
      title: { id: 'Rona Marun & Emas', en: 'Maroon & Gold' },
      themeLabel: { id: 'Formal Malam', en: 'Evening Heritage' },
      accentColor: '#ebd9c8',
      portraitPng: 'images/prewed/hero-3.png',
      altPortraitPng: 'images/prewed/hero-1.png',
      quote: { id: 'Keanggunan klasik yang tak lekang oleh waktu.', en: 'Timeless classic elegance across the tides.' },
      description: {
        id: 'Perpaduan songket marun anggun dan beskap indigo malam yang serasi dengan nuansa peta klasik.',
        en: 'Pairing deep maroon songket and midnight indigo tailoring inspired by classic maritime charts.',
      },
      shootLocation: 'Rumah Adat Pesisir, Tarakan',
      wardrobe: { id: 'Beskap Indigo & Gaun Songket Marun', en: 'Indigo Beskap & Maroon Songket Gown' },
    },
    {
      id: 'ombak-senja',
      rankNo: '04',
      codeName: 'Senja Pantai',
      title: { id: 'Langkah Bahagia', en: 'Joyful Tides' },
      themeLabel: { id: 'Kasual Pesisir', en: 'Beachfront Joy' },
      accentColor: '#e4dcf0',
      portraitPng: 'images/prewed/hero-4.png',
      altPortraitPng: 'images/prewed/hero-2.png',
      quote: { id: 'Tawa ringan yang selalu jadi alasan pulang.', en: 'Joyful laughter that always feels like home.' },
      description: {
        id: 'Menangkap tawa spontan Bara & Setiani berjalan bergandengan tangan di tepi pantai dengan veil berkibar.',
        en: 'Capturing Bara & Setiani walking hand-in-hand along the shoreline with a breezy veil.',
      },
      shootLocation: 'Pantai Amal Lama, Tarakan',
      wardrobe: { id: 'Linen Santai & Gaun Coral Ringan', en: 'Breezy Linen & Light Coral Dress' },
    },
    {
      id: 'potret-bara',
      rankNo: '05',
      codeName: 'Mempelai Pria',
      title: { id: 'Bara Pratama', en: 'Bara Pratama' },
      themeLabel: { id: 'Potret Solo', en: 'Solo Portrait' },
      accentColor: '#d3ece8',
      portraitPng: 'images/prewed/solo-bara.png',
      altPortraitPng: 'images/prewed/hero-1.png',
      quote: { id: 'Tenang mengemudi layar, setia menjaga janji.', en: 'Steady at the helm, faithful to every vow.' },
      description: {
        id: 'Potret solo mempelai pria mengenakan beskap coral, songkok emas, dan sarung tenun sutra toska.',
        en: 'Solo portrait of the groom wearing a coral beskap, gold songkok, and turquoise woven silk sarong.',
      },
      shootLocation: 'Pavilion Pesisir, Tarakan',
      wardrobe: { id: 'Beskap Coral & Songkok Emas', en: 'Coral Beskap & Gold Songkok' },
    },
    {
      id: 'potret-setiani',
      rankNo: '06',
      codeName: 'Mempelai Wanita',
      title: { id: 'Setiani Kusuma', en: 'Setiani Kusuma' },
      themeLabel: { id: 'Potret Solo', en: 'Solo Portrait' },
      accentColor: '#f6d8dc',
      portraitPng: 'images/prewed/solo-setiani.png',
      altPortraitPng: 'images/prewed/hero-2.png',
      quote: { id: 'Anggun dalam kelembutan, hangat dalam setiap doa.', en: 'Graceful in tenderness, warm in every blessing.' },
      description: {
        id: 'Potret solo mempelai wanita dalam balutan sutra coral-toska dan mahkota bunga emas tradisional.',
        en: 'Solo portrait of the bride wearing coral-and-turquoise silk finished with a delicate gold floral crown.',
      },
      shootLocation: 'Pavilion Pesisir, Tarakan',
      wardrobe: { id: 'Baju Bodo Sutra & Mahkota Emas', en: 'Silk Baju Bodo & Gold Floral Crown' },
    },
    {
      id: 'dermaga-bintang',
      rankNo: '07',
      codeName: 'Malam Tarakan',
      title: { id: 'Cahaya Mercusuar', en: 'Lighthouse Glow' },
      themeLabel: { id: 'Dermaga Malam', en: 'Starlit Pier' },
      accentColor: '#d6d1ea',
      portraitPng: 'images/prewed/hero-1.png',
      altPortraitPng: 'images/prewed/hero-3.png',
      quote: { id: 'Di bawah langit berbintang, cinta kita menemukan cahayanya.', en: 'Under starlit skies, our love finds its guiding light.' },
      description: {
        id: 'Terinspirasi dari adegan penutup dermaga kayu berlentera di Pantai Tarakan pada malam hari.',
        en: 'Inspired by the glowing wooden pier and sweeping lighthouse beam on Tarakan’s night shore.',
      },
      shootLocation: 'Dermaga Cahaya, Tarakan',
      wardrobe: { id: 'Busana Adat Coral & Toska', en: 'Coral & Turquoise Heritage Attire' },
    },
    {
      id: 'pelabuhan-hati',
      rankNo: '08',
      codeName: '17 Juli 2027',
      title: { id: 'Pelabuhan Hati', en: 'Harbor of Hearts' },
      themeLabel: { id: 'Hari Bahagia', en: 'The Big Day' },
      accentColor: '#f2e4cc',
      portraitPng: 'images/prewed/hero-2.png',
      altPortraitPng: 'images/prewed/hero-1.png',
      quote: { id: 'Bukan akhir perjalanan, melainkan awal selamanya.', en: 'Not the end of the journey, but the start of forever.' },
      description: {
        id: 'Kenangan manis menjelang hari pernikahan Sabtu, 17 Juli 2027 di Pantai Tarakan.',
        en: 'Warm memories leading up to Saturday, July 17, 2027 at Pantai Tarakan.',
      },
      shootLocation: 'Pantai Tarakan, Kalimantan Utara',
      wardrobe: { id: 'Nuansa Krem & Pastel Laut', en: 'Cream & Seafoam Pastel' },
    },
  ] as PreweddingMoment[],

  gift: {
    subtitle: {
      id: 'Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila ingin memberikan tanda kasih, dapat disalurkan melalui:',
      en: 'Your prayers and presence are our greatest gift. Should you wish to share a token of love, you may use the details below:',
    },
    accounts: [
      {
        id: 'bca',
        bankName: 'BANK BCA',
        accountNumber: '1234 5678 90',
        accountHolder: 'Bara Pratama',
        accent: '#42b9b2',
      },
      {
        id: 'mandiri',
        bankName: 'BANK MANDIRI',
        accountNumber: '0987 6543 2109',
        accountHolder: 'Setiani Kusuma',
        accent: '#e8848c',
      },
    ] as GiftAccount[],
    shippingAddress: {
      recipient: 'Bara Pratama & Setiani Kusuma',
      address: 'Kawasan Pantai Amal, Tarakan Timur, Kalimantan Utara',
    },
  },

  initialWishes: [
    {
      id: 'w-1',
      name: 'Raka Aditya',
      attendance: 'attending',
      guests: 2,
      message: 'MasyaAllah konsep Kabar dari Laut-nya manis dan unik sekali! Selamat menempuh hidup baru Bara & Setiani, semoga selalu sakinah dan bahagia!',
      createdAt: '2027.06.20',
    },
    {
      id: 'w-2',
      name: 'Nadia Putri',
      attendance: 'attending',
      guests: 1,
      message: 'Happy wedding Setiani & Bara! Can’t wait to celebrate with you at Pantai Tarakan. Wishing you a lifetime of calm seas and endless love!',
      createdAt: '2027.06.24',
    },
    {
      id: 'w-3',
      name: 'Fajar Ramadhan',
      attendance: 'attending',
      guests: 2,
      message: 'Lancar sampai hari H ya Bar & Setiani! Semoga pelayaran rumah tangganya selalu penuh berkah dan kehangatan.',
      createdAt: '2027.07.01',
    },
  ] as InitialWish[],
};

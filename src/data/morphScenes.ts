import { LocalizedText } from './wedding';

/**
 * KONFIGURASI MODULAR ("KONSEP-ABLE") UNTUK 5-ACT MORPH SCROLLABLE EXPERIENCE
 * Ubah teks, foto PNG cutout, tekstur layar tenun, atau koordinat tujuan langsung di sini
 * tanpa perlu mengubah logika animasi GSAP di MorphScrollExperience.tsx.
 */
export interface MorphActMarker {
  id: string;
  code: string;
  label: LocalizedText;
  /** Target scroll progress (0..1) inside the 580vh morph track */
  scrollRatio: number;
}

export const MORPH_SCENES_CONFIG = {
  /** Durasi tinggi scroll (dalam vh) — makin besar makin lambat & detail transisinya */
  trackHeightVh: 580,

  /** ACT 1: Macro Woven Sail Zoom-Out -> Pinisi 2.5D */
  act1: {
    openingTitle: {
      id: 'Kabar dari laut',
      en: 'Tidings from the Sea',
    },
    announcePre: {
      id: 'kami akan',
      en: 'we are getting',
    },
    announceMain: {
      id: 'Menikah',
      en: 'Married',
    },
    scrollHint: {
      id: 'SCROLL KE BAWAH ATAU KLIK AUTO-PLAY',
      en: 'SCROLL DOWN OR TAP AUTO-PLAY',
    },
    /** Opsional: isi path gambar kain tenun asli di public/images/... jika ingin menimpa pola tenun Gold × Obsidian × Saber bawaan */
    customFabricTextureUrl: '',
  },

  /** ACT 2: Close-up Sail + Gliding Birds + Name Stroke Reveal */
  act2: {
    groomName: 'Bara',
    brideName: 'Setiani',
    tagline: {
      id: 'DUA JIWA • SATU PELAYARAN ABADI',
      en: 'TWO SOULS • ONE ETERNAL VOYAGE',
    },
    /** Foto PNG transparan opsional sebagai siluet halus di belakang layar */
    silhouettePng: 'images/prewed/hero-2.png',
  },

  /** ACT 3: 2.5D Rotating Archipelago Journey Map ("Save the Date") */
  act3: {
    headlineTop: 'Save',
    headlineMid: 'the',
    headlineBottom: 'Date',
    originLabel: 'ORIGIN',
    destinationLabel: 'TARAKAN',
    destinationSub: {
      id: 'PELABUHAN CINTA • TRUST ∞',
      en: 'HARBOR OF LOVE • TRUST ∞',
    },
  },

  /** ACT 4: Starlit Midnight Pier Finale */
  act4: {
    day: {
      id: 'SABTU',
      en: 'SATURDAY',
    },
    date: {
      id: '17 Juli 2027',
      en: 'July 17, 2027',
    },
    venuePre: {
      id: 'Pantai',
      en: 'Beachfront',
    },
    venueMain: 'TARAKAN',
    /** Foto PNG transparan mempelai yang berdiri tepat di atas dermaga malam 2.5D! */
    finaleCouplePng: 'images/prewed/hero-1.png',
    continueCta: {
      id: 'JELAJAHI STUDIO & DETAIL ACARA',
      en: 'EXPLORE STUDIO & WEDDING DETAILS',
    },
  },

  /** Navigasi cepat Scrubber HUD sisi kanan (tepat di puncak reveal tiap babak) */
  acts: [
    { id: 'act-1', code: '01', label: { id: 'KABAR LAUT', en: 'VOYAGE' }, scrollRatio: 0.175 },
    { id: 'act-2', code: '02', label: { id: 'BARA & SETIANI', en: 'COUPLE' }, scrollRatio: 0.45 },
    { id: 'act-3', code: '03', label: { id: 'SAVE THE DATE', en: 'MAP ROUTE' }, scrollRatio: 0.715 },
    { id: 'act-4', code: '04', label: { id: '17 JULI 2027', en: 'TARAKAN PIER' }, scrollRatio: 0.985 },
  ] as MorphActMarker[],
};

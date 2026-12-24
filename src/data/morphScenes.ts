import { LocalizedText } from './wedding';

/**
 * KONFIGURASI MODULAR ("KONSEP-ABLE") — KABAR DARI LAUT (5-ACT MORPH)
 * Ubah teks, foto PNG transparan pengantin, atau rasio babak langsung di sini.
 */
export interface MorphActMarker {
  id: string;
  code: string;
  label: LocalizedText;
  scrollRatio: number;
}

export const MORPH_SCENES_CONFIG = {
  trackHeightVh: 580,

  /** ACT 1: Kain Tenun Sutra -> Zoom-Out Kapal Pinisi & "kami akan Menikah" */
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
      id: 'SCROLL KE BAWAH ATAU KLIK PUTAR',
      en: 'SCROLL DOWN OR TAP AUTO-PLAY',
    },
    customFabricTextureUrl: '',
  },

  /** ACT 2: Layar Putih Berkibar + 2 Burung Camar + "Bara & Setiani" */
  act2: {
    groomName: 'Bara',
    brideName: 'Setiani',
    tagline: {
      id: 'Dua Hati • Satu Pelayaran Bahagia',
      en: 'Two Hearts • One Joyful Voyage',
    },
  },

  /** ACT 3: Peta Bahari Klasik ("Save the Date") + Kapal + Kompas + Hati */
  act3: {
    headlineTop: 'Save',
    headlineMid: 'the',
    headlineBottom: 'Date',
    destinationLabel: 'TARAKAN',
  },

  /** ACT 4: Dermaga Malam Berbintang + Mercusuar + Pengantin di Pantai Tarakan */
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
    finaleCouplePng: 'images/prewed/hero-1.png',
    continueCta: {
      id: 'BUKA DETAIL UNDANGAN',
      en: 'VIEW WEDDING DETAILS',
    },
  },

  acts: [
    { id: 'act-1', code: '01', label: { id: 'Kabar Laut', en: 'Voyage' }, scrollRatio: 0.175 },
    { id: 'act-2', code: '02', label: { id: 'Bara & Setiani', en: 'Couple' }, scrollRatio: 0.45 },
    { id: 'act-3', code: '03', label: { id: 'Save the Date', en: 'Sea Map' }, scrollRatio: 0.715 },
    { id: 'act-4', code: '04', label: { id: '17 Juli 2027', en: 'Tarakan' }, scrollRatio: 0.985 },
  ] as MorphActMarker[],
};

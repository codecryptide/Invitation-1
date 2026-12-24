import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Gift, Share2, Menu, X } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

interface HudHeaderDrawerProps {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  activeSection: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenGift: () => void;
  onOpenStoryModal: () => void;
  onShare: () => void;
}

const NAV_ITEMS = [
  { id: 'morph', code: '01', label: { id: 'Kabar dari Laut', en: 'Sea Morph Story' } },
  { id: 'fv', code: '02', label: { id: 'Studio Potret', en: 'Portrait Studio' } },
  { id: 'prewedding', code: '03', label: { id: 'Film Prewedding', en: 'Prewedding Film' } },
  { id: 'schedule', code: '04', label: { id: 'Jadwal Acara', en: 'Wedding Schedule' } },
  { id: 'story', code: '05', label: { id: 'Kisah Kami', en: 'Love Story' } },
  { id: 'couple', code: '06', label: { id: 'Mempelai & Keluarga', en: 'Couple & Family' } },
  { id: 'moments', code: '07', label: { id: 'Galeri Momen', en: 'Moments Gallery' } },
  { id: 'rsvp', code: '08', label: { id: 'RSVP & Doa', en: 'RSVP & Wishes' } },
];

export function HudHeaderDrawer({
  locale,
  onChangeLocale,
  activeSection,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  musicPlaying,
  onToggleMusic,
  onOpenGift,
  onOpenStoryModal,
  onShare,
}: HudHeaderDrawerProps) {
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) onCloseMenu();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen, onCloseMenu]);

  const handleNavClick = (id: string) => {
    onCloseMenu();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* TOP-LEFT FLOATING PILL MENU BUTTON (Warm Cream & Maroon) */}
      <button
        type="button"
        onClick={onToggleMenu}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        style={{ zIndex: 'var(--z-hud-top)' as unknown as number }}
        className={`fixed top-3 left-3 sm:top-4 sm:left-5 h-11 px-4 rounded-full flex items-center gap-2 border shadow-md backdrop-blur-md transition-all cursor-pointer ${
          menuOpen
            ? 'bg-[#7b1831] border-[#f2d48f] text-[#faf5eb]'
            : 'bg-[#faf5eb]/92 border-[#c99c4d]/70 text-[#7b1831] hover:bg-[#7b1831] hover:text-[#faf5eb]'
        }`}
      >
        {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        <span className="u-font-body text-xs tracking-[0.14em] uppercase font-bold">
          {menuOpen ? 'Tutup' : 'Menu'}
        </span>
      </button>

      {/* TOP-RIGHT FLOATING HUD: MUSIC + GIFT + LANGUAGE */}
      <div
        style={{ zIndex: 'var(--z-hud-top)' as unknown as number }}
        className="fixed top-3 right-3 sm:top-4 sm:right-5 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicPlaying ? 'Mute background music' : 'Play background music'}
          className={`h-11 px-3.5 rounded-full flex items-center gap-2 border text-xs u-font-body font-semibold shadow-md backdrop-blur-md transition-colors cursor-pointer ${
            musicPlaying
              ? 'bg-[#42b9b2] border-[#42b9b2] text-white'
              : 'bg-[#faf5eb]/92 border-[#c99c4d]/65 text-[#7b1831] hover:bg-[#42b9b2] hover:text-white hover:border-[#42b9b2]'
          }`}
        >
          {musicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span className="hidden sm:inline">{musicPlaying ? 'Musik Aktif' : 'Musik'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenGift}
          aria-label="Open Wedding Gift"
          className="h-11 px-3.5 rounded-full flex items-center gap-1.5 bg-[#faf5eb]/92 hover:bg-[#7b1831] border border-[#c99c4d]/65 text-[#7b1831] hover:text-[#faf5eb] text-xs u-font-body font-semibold shadow-md backdrop-blur-md transition-colors cursor-pointer"
        >
          <Gift className="w-4 h-4" />
          <span className="hidden sm:inline">Tanda Kasih</span>
        </button>

        <div className="h-11 rounded-full bg-[#faf5eb]/92 border border-[#c99c4d]/65 shadow-md backdrop-blur-md flex items-center p-1 u-font-body text-xs font-bold">
          <button
            type="button"
            onClick={() => onChangeLocale('id')}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              locale === 'id' ? 'bg-[#7b1831] text-white' : 'text-[#5c4e52] hover:text-[#7b1831]'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => onChangeLocale('en')}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              locale === 'en' ? 'bg-[#7b1831] text-white' : 'text-[#5c4e52] hover:text-[#7b1831]'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* FULL-SCREEN WATERCOLOR PARCHMENT NAVIGATION DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="hud-drawer"
            aria-label="Primary Wedding Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 'var(--z-drawer)' as unknown as number }}
            className="fixed inset-0 watercolor-parchment-bg text-[#2c2428] overflow-y-auto"
          >
            <div className="tenun-border-strip w-full" />

            {/* Soft Couple Watermark Backdrop */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <img
                src={assetUrl('images/prewed/hero-1.png')}
                alt=""
                aria-hidden="true"
                className="absolute right-[-4%] bottom-0 h-[82vh] w-auto object-contain opacity-15"
              />
            </div>

            <div className="relative z-10 min-h-screen max-w-4xl mx-auto px-6 sm:px-12 pt-24 pb-12 flex flex-col justify-between">
              <div className="text-center border-b border-[#c99c4d]/40 pb-6">
                <p className="u-font-serif italic text-base text-[#42b9b2] mb-1">
                  Kabar dari laut — Undangan Pernikahan
                </p>
                <a
                  href="#morph"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('morph');
                  }}
                  className="u-font-script text-5xl sm:text-6xl text-[#7b1831]"
                >
                  Bara &amp; Setiani
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 my-10">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`group flex items-baseline justify-between border-b pb-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#7b1831] text-[#7b1831]'
                          : 'border-[#c99c4d]/35 text-[#2c2428] hover:border-[#7b1831] hover:text-[#7b1831]'
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="u-font-serif italic text-sm text-[#42b9b2] font-semibold">
                          {item.code}
                        </span>
                        <span className="u-font-serif text-2xl sm:text-3xl font-semibold group-hover:translate-x-1.5 transition-transform">
                          {item.label[locale]}
                        </span>
                      </span>
                      <span className="text-sm text-[#c99c4d] group-hover:text-[#7b1831]">→</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#c99c4d]/40 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onCloseMenu();
                      window.setTimeout(() => onOpenStoryModal(), 220);
                    }}
                    className="maritime-btn rounded-full bg-[#7b1831] text-[#faf5eb] px-5 py-2.5 u-font-body text-xs tracking-[0.12em] uppercase font-bold cursor-pointer"
                  >
                    {locale === 'id' ? 'Timeline 5 Babak Cinta' : '5-Chapter Love Story'}
                  </button>
                  <button
                    type="button"
                    onClick={onShare}
                    className="inline-flex items-center gap-2 rounded-full border border-[#c99c4d] bg-white/75 hover:bg-[#42b9b2] hover:text-white hover:border-[#42b9b2] text-[#7b1831] px-4 py-2.5 u-font-body text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{locale === 'id' ? 'Bagikan Undangan' : 'Share Invitation'}</span>
                  </button>
                </div>

                <div className="u-font-serif italic text-sm text-[#5c4e52]">
                  {WEDDING_DATA.couple.displayDayCity[locale]}
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

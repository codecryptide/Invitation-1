import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Gift, Share2 } from 'lucide-react';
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
  { id: 'fv', code: '01', label: { id: 'BERANDA', en: 'TOP / HERO' } },
  { id: 'prewedding', code: '02', label: { id: 'FILM PREWED', en: 'PREWEDDING' } },
  { id: 'schedule', code: '03', label: { id: 'JADWAL ACARA', en: 'SCHEDULE' } },
  { id: 'story', code: '04', label: { id: 'KISAH KAMI', en: 'LOVE STORY' } },
  { id: 'couple', code: '05', label: { id: 'MEMPELAI', en: 'COUPLE & FAMILY' } },
  { id: 'moments', code: '06', label: { id: 'GALERI MOMEN', en: 'MOMENTS' } },
  { id: 'rsvp', code: '07', label: { id: 'RSVP & DOA', en: 'RSVP & WISHES' } },
  { id: 'gift', code: '08', label: { id: 'TANDA KASIH', en: 'WEDDING GIFT' } },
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
    if (id === 'gift') {
      window.setTimeout(() => onOpenGift(), 220);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* TOP-LEFT FIXED MENU BUTTON (always above drawer so CLOSE is never occluded) */}
      <button
        type="button"
        onClick={onToggleMenu}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        style={{ zIndex: 'var(--z-hud-top)' as unknown as number }}
        className={`fixed top-0 left-0 w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] flex flex-col items-center justify-center gap-1.5 transition-colors duration-250 cursor-pointer border-r border-b border-white/15 shadow-lg ${
          menuOpen ? 'bg-[#ff211e] text-white' : 'bg-black text-white hover:bg-[#ff211e]'
        }`}
      >
        <span className="relative w-7 h-4 flex flex-col justify-center items-center">
          <span
            className={`block w-7 h-[2.5px] bg-white transition-transform duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[1px]' : '-translate-y-1.5'
            }`}
          />
          <span
            className={`block w-7 h-[2.5px] bg-white transition-transform duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[1.5px]' : 'translate-y-1.5'
            }`}
          />
        </span>
        <span className="u-font-oswald text-[10px] tracking-[0.22em] font-medium">
          {menuOpen ? 'CLOSE' : 'MENU'}
        </span>
      </button>

      {/* TOP-RIGHT FIXED HUD: LANGUAGE + MUSIC + GIFT (remains clickable even when drawer is open) */}
      <div
        style={{ zIndex: 'var(--z-hud-top)' as unknown as number }}
        className="fixed top-3 right-3 sm:top-4 sm:right-5 flex items-center gap-2"
      >
        {/* Music Toggle */}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicPlaying ? 'Mute background music' : 'Play background music'}
          className={`h-10 px-3 flex items-center gap-2 border text-xs u-font-oswald tracking-[0.18em] transition-colors cursor-pointer ${
            musicPlaying
              ? 'bg-[#ff211e] border-[#ff211e] text-white'
              : 'bg-black/85 border-white/25 text-white hover:border-[#ff4040]'
          }`}
        >
          {musicPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{musicPlaying ? 'SOUND ON' : 'SOUND OFF'}</span>
        </button>

        {/* Quick Gift Button */}
        <button
          type="button"
          onClick={onOpenGift}
          aria-label="Open Wedding Gift"
          className="h-10 px-3 flex items-center gap-1.5 bg-black/85 hover:bg-[#ff211e] border border-white/25 hover:border-[#ff211e] text-white text-xs u-font-oswald tracking-[0.18em] transition-colors cursor-pointer"
        >
          <Gift className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">GIFT</span>
        </button>

        {/* Language Switcher (ID / EN) */}
        <div className="h-10 bg-black/85 border border-white/25 flex items-center px-1 u-font-oswald text-xs tracking-[0.16em]">
          <button
            type="button"
            onClick={() => onChangeLocale('id')}
            className={`px-2 py-1 transition-colors cursor-pointer ${
              locale === 'id' ? 'bg-[#ff211e] text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => onChangeLocale('en')}
            className={`px-2 py-1 transition-colors cursor-pointer ${
              locale === 'en' ? 'bg-[#ff211e] text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* FULL-SCREEN NAVIGATION DRAWER (strictly above all embeds/iframes!) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="hud-drawer"
            aria-label="Primary Wedding Navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 'var(--z-drawer)' as unknown as number }}
            className="fixed inset-0 bg-black text-white overflow-y-auto"
          >
            {/* Monochrome Couple Backdrop */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <img
                src={assetUrl('images/prewed/hero-3.png')}
                alt=""
                aria-hidden="true"
                className="absolute right-[-6%] bottom-0 h-[92vh] w-auto object-contain opacity-15 grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/65" />
            </div>

            <div className="relative z-10 min-h-screen max-w-5xl mx-auto px-6 sm:px-12 pt-24 pb-12 flex flex-col justify-between">
              {/* Centered Brand Mark */}
              <div className="text-center border-b border-white/15 pb-6">
                <p className="u-font-oswald text-xs tracking-[0.34em] text-[#ff4040] mb-1">
                  THE WEDDING OF
                </p>
                <a
                  href="#fv"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('fv');
                  }}
                  className="u-font-oswald text-4xl sm:text-5xl font-bold tracking-[0.16em] hover:text-[#ff4040] transition-colors"
                >
                  BARA <span className="text-[#ff211e]">×</span> SETIANI
                </a>
              </div>

              {/* 2-Column x 4-Row Navigation Grid (mirroring tbhx.net drawer) */}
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
                          ? 'border-[#ff211e] text-[#ff4040]'
                          : 'border-white/15 text-white hover:border-[#ff4040] hover:text-[#ff4040]'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="u-font-oswald text-xs tracking-[0.25em] text-[#ff4040]">
                          {item.code}
                        </span>
                        <span className="u-font-oswald text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.08em] group-hover:translate-x-2 transition-transform">
                          {item.label[locale]}
                        </span>
                      </span>
                      <span className="u-font-oswald text-sm opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                        →
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Drawer Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onCloseMenu();
                      window.setTimeout(() => onOpenStoryModal(), 220);
                    }}
                    className="u-bg-skew bg-[#ff211e] hover:bg-white hover:text-black text-white px-5 py-2 u-font-oswald text-xs tracking-[0.22em] transition-colors cursor-pointer"
                  >
                    <span>{locale === 'id' ? 'TIMELINE 5 BABAK CINTA' : '5-CHAPTER LOVE TIMELINE'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onShare}
                    className="inline-flex items-center gap-2 border border-white/25 hover:border-[#ff4040] px-4 py-2 u-font-oswald text-xs tracking-[0.2em] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{locale === 'id' ? 'BAGIKAN UNDANGAN' : 'SHARE INVITATION'}</span>
                  </button>
                </div>

                <div className="u-font-oswald text-xs tracking-[0.24em] text-white/60">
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

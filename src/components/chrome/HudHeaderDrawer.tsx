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
  { id: 'morph', code: '01', label: { id: 'MORPH JOURNEY', en: 'MORPH JOURNEY' } },
  { id: 'fv', code: '02', label: { id: 'STUDIO 2.5D', en: '2.5D STUDIO' } },
  { id: 'prewedding', code: '03', label: { id: 'FILM PREWED', en: 'PREWEDDING FILM' } },
  { id: 'schedule', code: '04', label: { id: 'JADWAL ACARA', en: 'SCHEDULE' } },
  { id: 'story', code: '05', label: { id: 'KISAH KAMI', en: 'LOVE STORY' } },
  { id: 'couple', code: '06', label: { id: 'MEMPELAI', en: 'COUPLE & FAMILY' } },
  { id: 'moments', code: '07', label: { id: 'GALERI MOMEN', en: 'MOMENTS' } },
  { id: 'rsvp', code: '08', label: { id: 'RSVP & GIFT', en: 'RSVP & GIFT' } },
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
      {/* TOP-LEFT FIXED MENU BUTTON (Obsidian + Gold border -> Glowing Red Saber CLOSE) */}
      <button
        type="button"
        onClick={onToggleMenu}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        style={{ zIndex: 'var(--z-hud-top)' as unknown as number }}
        className={`fixed top-0 left-0 w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] flex flex-col items-center justify-center gap-1.5 transition-all duration-250 cursor-pointer border-r border-b ${
          menuOpen
            ? 'bg-[#ff1a24] border-[#ffe4e6]/50 text-white shadow-[0_0_24px_rgba(255,26,36,0.8)]'
            : 'bg-[#08080c]/95 border-[#d4af37]/45 text-[#faebb2] hover:bg-[#ff1a24] hover:border-[#ff1a24] hover:text-white hover:shadow-[0_0_20px_rgba(255,26,36,0.65)]'
        }`}
      >
        <span className="relative w-7 h-4 flex flex-col justify-center items-center">
          <span
            className={`block w-7 h-[2.5px] bg-current transition-transform duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[1px]' : '-translate-y-1.5'
            }`}
          />
          <span
            className={`block w-7 h-[2.5px] bg-current transition-transform duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[1.5px]' : 'translate-y-1.5'
            }`}
          />
        </span>
        <span className="u-font-oswald text-[10px] tracking-[0.24em] font-semibold">
          {menuOpen ? 'CLOSE' : 'MENU'}
        </span>
      </button>

      {/* TOP-RIGHT FIXED HUD: MUSIC + GIFT + LANGUAGE */}
      <div
        style={{ zIndex: 'var(--z-hud-top)' as unknown as number }}
        className="fixed top-3 right-3 sm:top-4 sm:right-5 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicPlaying ? 'Mute background music' : 'Play background music'}
          className={`saber-hover-btn h-10 px-3 flex items-center gap-2 border text-xs u-font-oswald tracking-[0.18em] cursor-pointer ${
            musicPlaying
              ? 'bg-[#ff1a24] border-[#ffe4e6]/40 text-white shadow-[0_0_16px_rgba(255,26,36,0.65)]'
              : 'bg-[#08080c]/90 border-[#d4af37]/40 text-[#faebb2] hover:border-[#ff1a24]'
          }`}
        >
          {musicPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{musicPlaying ? 'SOUND ON' : 'SOUND OFF'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenGift}
          aria-label="Open Wedding Gift"
          className="saber-hover-btn h-10 px-3 flex items-center gap-1.5 bg-[#08080c]/90 hover:bg-[#d4af37] border border-[#d4af37]/45 hover:border-[#faebb2] text-[#faebb2] hover:text-black text-xs u-font-oswald tracking-[0.18em] font-semibold cursor-pointer"
        >
          <Gift className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">GIFT</span>
        </button>

        <div className="h-10 bg-[#08080c]/90 border border-[#d4af37]/40 flex items-center px-1 u-font-oswald text-xs tracking-[0.16em]">
          <button
            type="button"
            onClick={() => onChangeLocale('id')}
            className={`px-2 py-1 transition-colors cursor-pointer ${
              locale === 'id'
                ? 'bg-[#ff1a24] text-white shadow-[0_0_10px_rgba(255,26,36,0.7)]'
                : 'text-[#faebb2]/60 hover:text-white'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => onChangeLocale('en')}
            className={`px-2 py-1 transition-colors cursor-pointer ${
              locale === 'en'
                ? 'bg-[#ff1a24] text-white shadow-[0_0_10px_rgba(255,26,36,0.7)]'
                : 'text-[#faebb2]/60 hover:text-white'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* FULL-SCREEN NAVIGATION DRAWER (Obsidian × Gold × Red Saber) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="hud-drawer"
            aria-label="Primary Wedding Navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 'var(--z-drawer)' as unknown as number }}
            className="fixed inset-0 bg-[#060608] text-[#f6f1e6] overflow-y-auto tbhx-obsidian-grid"
          >
            {/* Glowing Diagonal Red Saber Backdrop + Monochrome Silhouette */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <div
                className="absolute left-[18%] top-[-20%] bottom-[-20%] w-[3px] bg-[#ff1a24] opacity-70"
                style={{
                  transform: 'rotate(24deg)',
                  boxShadow: '0 0 24px #ff1a24, 0 0 54px rgba(255,26,36,0.5)',
                }}
              />
              <img
                src={assetUrl('images/prewed/hero-3.png')}
                alt=""
                aria-hidden="true"
                className="absolute right-[-6%] bottom-0 h-[92vh] w-auto object-contain opacity-20 drop-shadow-[0_0_32px_rgba(212,175,55,0.25)]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-[#060608]/92 to-[#060608]/60" />
            </div>

            <div className="relative z-10 min-h-screen max-w-5xl mx-auto px-6 sm:px-12 pt-24 pb-12 flex flex-col justify-between">
              {/* Centered Brand Mark */}
              <div className="text-center border-b border-[#d4af37]/25 pb-6">
                <p className="u-font-oswald text-xs tracking-[0.34em] text-[#d4af37] mb-1">
                  THE WEDDING OF
                </p>
                <a
                  href="#morph"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('morph');
                  }}
                  className="u-font-oswald text-4xl sm:text-5xl font-bold tracking-[0.16em]"
                >
                  <span className="text-gold-metallic">BARA</span>{' '}
                  <span
                    className="text-[#ff1a24]"
                    style={{ textShadow: '0 0 18px rgba(255,26,36,0.85)' }}
                  >
                    ×
                  </span>{' '}
                  <span className="text-gold-metallic">SETIANI</span>
                </a>
              </div>

              {/* 2-Column x 4-Row Navigation Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 my-10">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`group relative flex items-baseline justify-between border-b pb-3 text-left transition-all cursor-pointer overflow-hidden ${
                        isActive
                          ? 'border-[#ff1a24] text-[#faebb2]'
                          : 'border-[#d4af37]/20 text-[#f6f1e6] hover:border-[#ff1a24]'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="u-font-oswald text-xs tracking-[0.25em] text-[#ff1a24] font-bold">
                          {item.code}
                        </span>
                        <span className="u-font-oswald text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.08em] group-hover:translate-x-2.5 group-hover:text-[#faebb2] transition-all">
                          {item.label[locale]}
                        </span>
                      </span>
                      <span className="u-font-oswald text-sm text-[#d4af37] group-hover:text-[#ff1a24] group-hover:translate-x-1 transition-all">
                        →
                      </span>
                      {/* Hover Red Saber underline beam */}
                      <span className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1a24] shadow-[0_0_12px_#ff1a24] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                    </button>
                  );
                })}
              </div>

              {/* Drawer Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d4af37]/25 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onCloseMenu();
                      window.setTimeout(() => onOpenStoryModal(), 220);
                    }}
                    className="saber-hover-btn u-bg-skew bg-[#ff1a24] text-white px-5 py-2 u-font-oswald text-xs tracking-[0.22em] font-bold cursor-pointer"
                  >
                    <span>{locale === 'id' ? 'TIMELINE 5 BABAK CINTA' : '5-CHAPTER LOVE TIMELINE'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onShare}
                    className="saber-hover-btn inline-flex items-center gap-2 border border-[#d4af37]/45 hover:border-[#ff1a24] text-[#faebb2] px-4 py-2 u-font-oswald text-xs tracking-[0.2em] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{locale === 'id' ? 'BAGIKAN UNDANGAN' : 'SHARE INVITATION'}</span>
                  </button>
                </div>

                <div className="u-font-oswald text-xs tracking-[0.24em] text-[#d4af37]/75">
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

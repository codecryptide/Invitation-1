import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, VolumeX } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';

interface PreloaderProps {
  locale: Locale;
  guestName: string | null;
  onEnter: (withMusic: boolean) => void;
}

/**
 * Exact 00:00 Opening Screen from the reference video:
 * Full-bleed Coral Pink, Seafoam Turquoise, Warm Cream & Gold Woven Tenun Curtain,
 * Maroon Calligraphy "Kabar dari laut" with white halo, Parchment Guest Card, and Play/Open Button!
 */
export function Preloader({ locale, guestName, onEnter }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#skip') {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!visible) {
      onEnter(false);
      return;
    }

    document.body.classList.add('scroll-locked');

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          setReady(true);
          return 100;
        }
        return prev + 5;
      });
    }, 18);

    return () => {
      window.clearInterval(timer);
      document.body.classList.remove('scroll-locked');
    };
  }, [visible, onEnter]);

  const handleOpen = (withMusic: boolean) => {
    if (exiting) return;
    setExiting(true);
    document.body.classList.remove('scroll-locked');
    onEnter(withMusic);
    window.setTimeout(() => {
      setVisible(false);
    }, 600);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ zIndex: 'var(--z-preloader)' as unknown as number }}
          className="fixed inset-0 bg-[#f7f0e2] text-[#2c2428] flex flex-col justify-between overflow-hidden select-none"
          aria-label="Kabar dari Laut — Pembuka Undangan"
        >
          {/* Full-Bleed Pink, Turquoise, Cream & Gold Woven Tenun Curtain Backdrop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 1000"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <defs>
              <pattern id="preloaderTenun" width="110" height="110" patternUnits="userSpaceOnUse">
                <rect width="110" height="110" fill="#f7f0e2" />
                <rect x="0" y="0" width="38" height="110" fill="#ec8b93" />
                <rect x="60" y="0" width="32" height="110" fill="#44bbb4" />
                <rect x="0" y="24" width="110" height="28" fill="#44bbb4" opacity="0.6" />
                <rect x="0" y="72" width="110" height="20" fill="#ec8b93" opacity="0.56" />
                <line x1="38" y1="0" x2="38" y2="110" stroke="#c99c4d" strokeWidth="3.5" />
                <line x1="60" y1="0" x2="60" y2="110" stroke="#c99c4d" strokeWidth="3" />
                <line x1="92" y1="0" x2="92" y2="110" stroke="#c99c4d" strokeWidth="3" />
                <line x1="0" y1="24" x2="110" y2="24" stroke="#c99c4d" strokeWidth="2.4" />
                <line x1="0" y1="52" x2="110" y2="52" stroke="#c99c4d" strokeWidth="2.4" />
                <polygon points="19,29 29,38 19,47 9,38" fill="none" stroke="#f7f0e2" strokeWidth="1.8" />
                <polygon points="76,75 85,82 76,89 67,82" fill="none" stroke="#f7f0e2" strokeWidth="1.8" />
              </pattern>
              <linearGradient id="preloaderDrape" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5c3e32" stopOpacity="0.32" />
                <stop offset="22%" stopColor="#ffffff" stopOpacity="0.14" />
                <stop offset="48%" stopColor="#5c3e32" stopOpacity="0.22" />
                <stop offset="76%" stopColor="#ffffff" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#5c3e32" stopOpacity="0.32" />
              </linearGradient>
            </defs>
            <rect width="800" height="1000" fill="url(#preloaderTenun)" />
            <rect width="800" height="1000" fill="url(#preloaderDrape)" />
          </svg>

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6">
            <span className="rounded-full bg-[#faf5eb]/90 border border-[#c99c4d]/60 px-4 py-1 u-font-serif font-semibold text-xs sm:text-sm tracking-[0.12em] text-[#7b1831]">
              {WEDDING_DATA.couple.titleLine} • {WEDDING_DATA.couple.displayDate}
            </span>
            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="rounded-full bg-[#faf5eb]/85 hover:bg-[#7b1831] hover:text-white border border-[#c99c4d]/60 px-4 py-1 u-font-body text-xs font-semibold text-[#7b1831] transition-colors cursor-pointer"
            >
              Lewati →
            </button>
          </div>

          {/* Centerpiece: Exact "Kabar dari laut" + Play/Open Button + Guest Card */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
            <motion.h1
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="u-font-script text-6xl sm:text-8xl md:text-[112px] leading-tight text-[#7b1831]"
              style={{
                WebkitTextStroke: '2.5px #fffaf0',
                paintOrder: 'stroke fill',
                textShadow: '0 6px 22px rgba(123, 24, 49, 0.25), 0 0 18px rgba(255, 250, 240, 0.95)',
              }}
            >
              {locale === 'id' ? 'Kabar dari laut' : 'Tidings from the Sea'}
            </motion.h1>

            {/* Parchment Guest Invitation Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
              transition={{ duration: 0.45 }}
              className="mt-6 rounded-2xl bg-[#faf5eb]/94 backdrop-blur-sm border-2 border-[#c99c4d]/75 px-7 py-5 max-w-md w-full shadow-[0_18px_45px_rgba(74,45,38,0.22)]"
            >
              <p className="u-font-serif italic text-sm text-[#7b1831]">
                {locale === 'id' ? 'Kepada Yth. Bapak / Ibu / Saudara/i' : 'Warmly Invited Guest'}
              </p>
              <p className="mt-1 u-font-serif font-bold text-2xl text-[#2c2428]">
                {guestName || (locale === 'id' ? 'Tamu Undangan Terhormat' : 'Honored Guest & Partner')}
              </p>
              <p className="mt-2 text-xs text-[#5c4e52]">
                {WEDDING_DATA.couple.displayDayCity[locale]}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpen(true)}
                  className="maritime-btn inline-flex items-center gap-2.5 rounded-full bg-[#7b1831] hover:bg-[#98213f] text-[#faf5eb] px-7 py-3 u-font-body text-xs tracking-[0.14em] uppercase font-bold shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{locale === 'id' ? 'Buka Undangan' : 'Open Invitation'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c99c4d] bg-white/80 hover:bg-[#42b9b2] hover:text-white hover:border-[#42b9b2] text-[#5c4e52] px-4 py-3 u-font-body text-xs font-semibold transition-colors cursor-pointer"
                >
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>{locale === 'id' ? 'Tanpa Suara' : 'Muted'}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Progress Strip */}
          <div className="relative z-10 px-6 sm:px-10 pb-6">
            <div className="max-w-md mx-auto bg-[#faf5eb]/90 rounded-full p-1.5 border border-[#c99c4d]/50 shadow-sm">
              <div className="w-full h-1.5 bg-[#e6d6bc] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #42b9b2 0%, #c99c4d 55%, #7b1831 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

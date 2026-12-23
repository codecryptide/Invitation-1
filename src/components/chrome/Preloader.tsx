import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';

interface PreloaderProps {
  locale: Locale;
  guestName: string | null;
  onEnter: (withMusic: boolean) => void;
}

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
        return prev + 4;
      });
    }, 20);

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
    }, 650);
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
          className="fixed inset-0 bg-[#060608] text-[#f6f1e6] flex flex-col justify-between overflow-hidden select-none tbhx-obsidian-grid"
          aria-label="Wedding Invitation Opening Screen"
        >
          {/* Glowing Dual Red Saber & Metallic Gold X-Blades */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="preSaberGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <motion.line
              x1="0"
              y1="0"
              x2="1440"
              y2="900"
              stroke="#ff1a24"
              strokeWidth="4"
              filter="url(#preSaberGlow)"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.72 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.line
              x1="0"
              y1="0"
              x2="1440"
              y2="900"
              stroke="#ffe4e6"
              strokeWidth="1.1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.line
              x1="1440"
              y1="0"
              x2="0"
              y2="900"
              stroke="#d4af37"
              strokeWidth="2.5"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.55 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Top Red Saber Beam Bar */}
          <div className="relative z-10 w-full saber-beam" />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between px-6 sm:px-12 pt-5">
            <span className="u-font-oswald text-xs tracking-[0.28em] text-[#d4af37]">
              THE WEDDING INVITATION • {WEDDING_DATA.couple.displayDate}
            </span>
            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="u-font-oswald text-xs tracking-[0.22em] text-[#f6f1e6]/60 hover:text-[#ff3340] transition-colors cursor-pointer"
            >
              SKIP INTRO →
            </button>
          </div>

          {/* Centerpiece Monogram + Guest Card + CTA */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="inline-block u-bg-skew bg-[#ff1a24] px-5 py-1 text-xs u-font-oswald tracking-[0.28em] text-white font-bold shadow-[0_0_22px_rgba(255,26,36,0.75)]">
                <span>{WEDDING_DATA.couple.hashtag} • RED SABER EDITION</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="u-font-oswald font-bold tracking-[0.14em] text-5xl sm:text-7xl md:text-8xl leading-none"
            >
              <span className="text-gold-metallic">BARA</span>
              <span
                className="text-[#ff1a24] mx-3 sm:mx-5 inline-block tbhx-saber-pulse"
                style={{ textShadow: '0 0 24px rgba(255,26,36,0.95)' }}
              >
                ×
              </span>
              <span className="text-gold-metallic">SETIANI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0.45 }}
              transition={{ duration: 0.4 }}
              className="mt-5 max-w-xl u-font-oswald tracking-[0.24em] text-xs sm:text-sm text-[#faebb2]/85"
            >
              {WEDDING_DATA.couple.catchphrase[locale]}
            </motion.p>

            {/* Personalized Guest Card (?to=Nama+Tamu) with Gold Tactical Corners */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="relative mt-8 border border-[#d4af37]/45 bg-[#0c0c12]/90 backdrop-blur-sm px-7 py-5 max-w-md w-full shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
            >
              <span aria-hidden="true" className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#ff1a24]" />
              <span aria-hidden="true" className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#ff1a24]" />
              <p className="u-font-oswald text-[11px] tracking-[0.3em] text-[#d4af37]">
                {locale === 'id' ? 'KEPADA YTH. BAPAK / IBU / SAUDARA/I' : 'SPECIALLY INVITED GUEST'}
              </p>
              <p className="mt-1.5 text-lg sm:text-xl font-bold tracking-wide text-white">
                {guestName || (locale === 'id' ? 'Tamu Undangan Terhormat' : 'Honored Guest & Partner')}
              </p>
            </motion.div>

            {/* Enter Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 16 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={() => handleOpen(true)}
                className="saber-hover-btn group relative inline-flex items-center gap-3 bg-[#ff1a24] border border-[#ffe4e6]/30 hover:bg-[#d4af37] hover:text-black text-white px-7 py-3.5 u-font-oswald text-sm tracking-[0.24em] font-bold shadow-[0_0_24px_rgba(255,26,36,0.55)] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{locale === 'id' ? 'BUKA UNDANGAN' : 'OPEN INVITATION'}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => handleOpen(false)}
                className="saber-hover-btn inline-flex items-center gap-2 border border-[#d4af37]/50 hover:border-[#ff1a24] text-[#faebb2] hover:text-white bg-black/75 px-5 py-3.5 u-font-oswald text-xs tracking-[0.22em] cursor-pointer"
              >
                <VolumeX className="w-3.5 h-3.5" />
                <span>{locale === 'id' ? 'TANPA SUARA' : 'ENTER MUTED'}</span>
              </button>
            </motion.div>
          </div>

          {/* Bottom TBHX Red Saber Loading Bar */}
          <div className="relative z-10 px-6 sm:px-12 pb-7">
            <div className="w-full h-[3px] bg-[#d4af37]/20 mb-3 overflow-hidden">
              <div
                className="h-full transition-all duration-75"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #d4af37 0%, #ff1a24 72%, #ffe4e6 100%)',
                  boxShadow: '0 0 16px rgba(255, 26, 36, 0.9)',
                }}
              />
            </div>
            <div className="flex items-center justify-between u-font-oswald text-xs tracking-[0.28em]">
              <span className="text-[#d4af37]/80">
                {ready
                  ? locale === 'id'
                    ? 'TRUST VALUE TERKUNCI — KLIK UNTUK MASUK'
                    : 'TRUST VALUE LOCKED — CLICK TO ENTER'
                  : 'INITIALIZING 2.5D STAGE'}
              </span>
              <span className="text-[#ff3340] font-bold text-sm">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

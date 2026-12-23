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
    }, 22);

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
          className="fixed inset-0 bg-black text-white flex flex-col justify-between overflow-hidden select-none"
          aria-label="Wedding Invitation Opening Screen"
        >
          {/* Animated red diagonal X graphic lines in background */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="0"
              x2="1440"
              y2="900"
              stroke="#ff211e"
              strokeWidth="2"
              className="tbhx-stroke-path"
            />
            <line
              x1="1440"
              y1="0"
              x2="0"
              y2="900"
              stroke="#ff211e"
              strokeWidth="2"
              className="tbhx-stroke-path-delay"
            />
          </svg>

          {/* Curtain reveal accent bar that lifts on 100% */}
          <motion.div
            initial={{ scaleY: 1 }}
            animate={{ scaleY: ready ? 0 : 1 }}
            transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute inset-x-0 top-0 h-2 bg-[#ff211e]"
          />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between px-6 sm:px-12 pt-7">
            <span className="u-font-oswald text-xs tracking-[0.28em] text-white/70">
              THE WEDDING INVITATION • {WEDDING_DATA.couple.displayDate}
            </span>
            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="u-font-oswald text-xs tracking-[0.22em] text-white/60 hover:text-[#ff4040] transition-colors cursor-pointer"
            >
              SKIP INTRO →
            </button>
          </div>

          {/* Centerpiece Logo + Guest Greeting + CTA */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="inline-block u-bg-skew bg-[#ff211e] px-4 py-1 text-xs u-font-oswald tracking-[0.26em] text-white font-semibold">
                <span>{WEDDING_DATA.couple.hashtag}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="u-font-oswald font-bold tracking-[0.14em] text-5xl sm:text-7xl md:text-8xl leading-none"
            >
              <span>BARA</span>
              <span className="text-[#ff211e] mx-3 sm:mx-5 inline-block">×</span>
              <span>SETIANI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0.45 }}
              transition={{ duration: 0.4 }}
              className="mt-5 max-w-xl u-font-oswald tracking-[0.22em] text-xs sm:text-sm text-white/80"
            >
              {WEDDING_DATA.couple.catchphrase[locale]}
            </motion.p>

            {/* Personalized Guest Card (?to=Nama+Tamu) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-8 border border-white/25 bg-[#141414]/90 px-6 py-4 max-w-md w-full"
            >
              <p className="u-font-oswald text-[11px] tracking-[0.28em] text-[#ff4040]">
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
                className="group relative inline-flex items-center gap-3 bg-[#ff211e] hover:bg-white hover:text-black text-white px-7 py-3.5 u-font-oswald text-sm tracking-[0.22em] font-semibold transition-all duration-200 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{locale === 'id' ? 'BUKA UNDANGAN' : 'OPEN INVITATION'}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => handleOpen(false)}
                className="inline-flex items-center gap-2 border border-white/35 hover:border-[#ff4040] hover:text-[#ff4040] text-white/80 px-5 py-3.5 u-font-oswald text-xs tracking-[0.22em] transition-colors cursor-pointer"
              >
                <VolumeX className="w-3.5 h-3.5" />
                <span>{locale === 'id' ? 'TANPA SUARA' : 'ENTER MUTED'}</span>
              </button>
            </motion.div>
          </div>

          {/* Bottom TBHX-style Loading Progress Bar & Counter */}
          <div className="relative z-10 px-6 sm:px-12 pb-7">
            <div className="w-full h-[2px] bg-white/15 mb-3 overflow-hidden">
              <div
                className="h-full bg-[#ff211e] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between u-font-oswald text-xs tracking-[0.28em]">
              <span className="text-white/70">
                {ready
                  ? locale === 'id'
                    ? 'SIAP DIBUKA — KLIK UNTUK MASUK'
                    : 'READY — CLICK TO ENTER'
                  : 'LOADING'}
              </span>
              <span className="text-[#ff4040] font-semibold text-sm">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, Share2, ChevronDown } from 'lucide-react';
import { HeroTheme, HeroThemeId, Locale, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

interface HeroStageProps {
  locale: Locale;
  activeThemeId: HeroThemeId;
  onSelectTheme: (id: HeroThemeId) => void;
  guestName: string | null;
  onShare: () => void;
}

/**
 * 5-Plane Interactive 2.5D Hero Stage in Black × Metallic Gold × Red Saber
 * - Mouse-driven smooth stereoscopic parallax across 5 Z-planes
 * - GSAP ScrollTrigger depth shift
 * - Authentic TBHX Glowing Crossed Red Saber X-Blades, HUD Reticle & Glitch Monogram
 */
export function HeroStage({
  locale,
  activeThemeId,
  onSelectTheme,
  guestName,
  onShare,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stage25dRef = useRef<HTMLDivElement>(null);
  const bgPlaneRef = useRef<HTMLDivElement>(null);
  const wordPlaneRef = useRef<HTMLDivElement>(null);
  const couplePlaneRef = useRef<HTMLDivElement>(null);
  const fgShardsRef = useRef<HTMLDivElement>(null);
  const [glitching, setGlitching] = useState(false);

  const theme: HeroTheme =
    WEDDING_DATA.heroThemes.find((t) => t.id === activeThemeId) || WEDDING_DATA.heroThemes[0];

  // Periodic TBHX glitch monogram loop
  useEffect(() => {
    const interval = window.setInterval(() => {
      setGlitching(true);
      window.setTimeout(() => setGlitching(false), 380);
    }, 4400);
    return () => window.clearInterval(interval);
  }, []);

  // True 2.5D Mouse-Driven Multi-Plane Parallax (smooth 60fps spring lerp)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mq.matches || reduced) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.075;
      cur.y += (target.y - cur.y) * 0.075;

      // Subtle overall 2.5D stage rotation
      if (stage25dRef.current) {
        stage25dRef.current.style.transform = `rotateY(${(cur.x * 4.2).toFixed(2)}deg) rotateX(${(-cur.y * 3.2).toFixed(2)}deg)`;
      }
      // Plane 0 (Far Saber Backdrop): opposite deep shift
      if (bgPlaneRef.current) {
        bgPlaneRef.current.style.transform = `translate3d(${(-cur.x * 26).toFixed(1)}px, ${(-cur.y * 18).toFixed(1)}px, -110px) scale(1.08)`;
      }
      // Plane 2 (Monumental Gold Word Behind Couple)
      if (wordPlaneRef.current) {
        wordPlaneRef.current.style.transform = `translate3d(${(-cur.x * 16).toFixed(1)}px, ${(-cur.y * 12).toFixed(1)}px, -36px)`;
      }
      // Plane 3 (Transparent Couple PNG — pops forward!)
      if (couplePlaneRef.current) {
        couplePlaneRef.current.style.transform = `translate3d(${(cur.x * 18).toFixed(1)}px, ${(cur.y * 10).toFixed(1)}px, 42px)`;
      }
      // Plane 4 (Foreground Floating Gold & Red Saber Shards — nearest Z plane!)
      if (fgShardsRef.current) {
        fgShardsRef.current.style.transform = `translate3d(${(cur.x * 42).toFixed(1)}px, ${(cur.y * 28).toFixed(1)}px, 96px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  // Scroll-Linked Depth Parallax (GSAP ScrollTrigger)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (couplePlaneRef.current) {
        gsap.to(couplePlaneRef.current, {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (wordPlaneRef.current) {
        gsap.to(wordPlaneRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeThemeId]);

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'The Wedding of Bara & Setiani'
  )}&dates=20271018T010000Z/20271018T080000Z&location=${encodeURIComponent(
    'The Glass Pavilion, Senopati, Jakarta Selatan'
  )}&details=${encodeURIComponent('Wedding Celebration of Bara Pratama & Setiani Kusuma')}`;

  return (
    <section
      id="fv"
      ref={sectionRef}
      style={{ backgroundColor: theme.bgColor, color: theme.textColor }}
      className="stage-25d relative w-full min-h-[100svh] overflow-hidden transition-colors duration-500 flex flex-col justify-between tbhx-obsidian-grid"
    >
      {/* ============================================================
          2.5D PERSPECTIVE DEPTH CONTAINER (PLANES 0 -> 4)
         ============================================================ */}
      <div
        ref={stage25dRef}
        className="plane-25d pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* PLANE 0: THEME-SPECIFIC BLACK × GOLD × RED SABER ARCHITECTURAL BACKDROP */}
        <div ref={bgPlaneRef} className="absolute inset-0" aria-hidden="true">
          {/* Atmospheric Radial Plasma & Gold Spotlight */}
          <div
            className="absolute inset-0 transition-all duration-700"
            style={{
              background:
                theme.surfaceMode === 'red'
                  ? 'radial-gradient(circle at 52% 48%, rgba(255,26,36,0.34) 0%, rgba(168,0,16,0.14) 42%, rgba(6,6,8,0.96) 80%)'
                  : theme.surfaceMode === 'white'
                    ? 'radial-gradient(circle at 52% 46%, rgba(212,175,55,0.28) 0%, rgba(153,115,30,0.12) 45%, rgba(9,8,7,0.96) 82%)'
                    : theme.surfaceMode === 'crimson'
                      ? 'radial-gradient(circle at 50% 42%, rgba(255,26,36,0.42) 0%, rgba(84,6,14,0.68) 48%, rgba(6,4,6,0.98) 86%)'
                      : 'radial-gradient(circle at 50% 48%, rgba(212,175,55,0.24) 0%, rgba(255,26,36,0.18) 38%, rgba(10,10,15,0.96) 80%)',
            }}
          />

          {/* Glowing Dual Crossed TBHX "X" RED SABER & METALLIC GOLD BLADES */}
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <filter id="heroSaberGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="10" result="blur1" />
                <feGaussianBlur stdDeviation="3" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur1" />
                  <feMergeNode in="blur2" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="goldSlashGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#faebb2" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#d4af37" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#99731e" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            {/* Primary Giant Obsidian Facet Stripes */}
            {theme.surfaceMode === 'red' && (
              <>
                <polygon points="340,0 500,0 1200,900 1040,900" fill="rgba(255,26,36,0.14)" />
                <polygon points="1090,0 1230,0 480,900 340,900" fill="rgba(212,175,55,0.08)" />
              </>
            )}

            {theme.surfaceMode === 'white' && (
              <>
                <polygon points="440,0 580,0 1240,900 1100,900" fill="url(#goldSlashGrad)" opacity="0.24" />
                <polygon points="1030,0 1170,0 480,900 340,900" fill="rgba(255,26,36,0.16)" />
              </>
            )}

            {theme.surfaceMode === 'pop' && (
              <>
                <polygon points="0,0 320,0 140,340 0,220" fill="#ff1a24" opacity="0.32" />
                <polygon points="1440,0 1110,0 1290,340 1440,210" fill="#d4af37" opacity="0.34" />
                <polygon points="560,120 900,80 800,360 490,280" fill="#d4af37" opacity="0.14" />
                <polygon points="880,460 1140,370 1020,690 800,600" fill="#ff1a24" opacity="0.22" />
              </>
            )}

            {/* SIGNATURE TBHX RED SABER X-BEAM #1 (White-Hot Core + Blazing Crimson Halo) */}
            <line
              x1="280"
              y1="-40"
              x2="1220"
              y2="940"
              stroke="#ff1a24"
              strokeWidth={theme.surfaceMode === 'red' || theme.surfaceMode === 'crimson' ? '12' : '7'}
              filter="url(#heroSaberGlow)"
              className="tbhx-saber-pulse"
            />
            <line
              x1="280"
              y1="-40"
              x2="1220"
              y2="940"
              stroke="#ffe4e6"
              strokeWidth="2.4"
            />

            {/* SIGNATURE TBHX METALLIC GOLD + SABER X-BEAM #2 */}
            <line
              x1="1180"
              y1="-40"
              x2="260"
              y2="940"
              stroke={theme.surfaceMode === 'white' ? '#faebb2' : '#d4af37'}
              strokeWidth={theme.surfaceMode === 'white' ? '9' : '4.5'}
              filter="url(#heroSaberGlow)"
              opacity="0.88"
            />
            <line
              x1="1180"
              y1="-40"
              x2="260"
              y2="940"
              stroke="#fff8db"
              strokeWidth="1.4"
            />

            {/* Tactical TBHX Gold Reticle Circle Centerpiece */}
            <circle
              cx="720"
              cy="450"
              r="290"
              fill="none"
              stroke="#d4af37"
              strokeWidth="1.2"
              strokeDasharray="10 10"
              opacity="0.38"
            />
            <circle
              cx="720"
              cy="450"
              r="345"
              fill="none"
              stroke="#ff1a24"
              strokeWidth="1"
              strokeDasharray="2 14"
              opacity="0.45"
            />
          </svg>

          <div className="absolute inset-0 tbhx-halftone opacity-35" />
          <div className="absolute inset-0 tbhx-scanlines opacity-55" />
        </div>

        {/* PLANE 2: MONUMENTAL METALLIC GOLD DEPTH WORD BEHIND THE PNG COUPLE */}
        <div
          ref={wordPlaneRef}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={theme.id}
              initial={{ opacity: 0, scale: 1.09 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              className="u-font-oswald font-bold tracking-[0.08em] whitespace-nowrap leading-none"
              style={{
                fontSize: 'clamp(7.5rem, 23vw, 24rem)',
                color: 'rgba(212, 175, 55, 0.08)',
                WebkitTextStroke:
                  theme.surfaceMode === 'red' || theme.surfaceMode === 'crimson'
                    ? '2px rgba(255, 26, 36, 0.34)'
                    : '2px rgba(212, 175, 55, 0.36)',
              }}
            >
              {theme.bigWordBehind}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* PLANE 3: TRANSPARENT PREWEDDING PNG CUTOUT (FLOATING FORWARD IN 2.5D!) */}
        <div
          ref={couplePlaneRef}
          className="absolute inset-x-0 bottom-28 md:bottom-0 top-28 sm:top-12 flex items-end justify-center z-10"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={theme.couplePng}
              src={assetUrl(theme.couplePng)}
              alt={`Bara & Setiani Prewedding Editorial — ${theme.label[locale]}`}
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-[52svh] sm:h-[78svh] md:h-[86svh] w-auto max-w-[92vw] object-contain object-bottom select-none"
              style={{
                filter:
                  theme.surfaceMode === 'white'
                    ? 'drop-shadow(0 22px 36px rgba(0,0,0,0.75)) drop-shadow(0 0 24px rgba(212,175,55,0.28))'
                    : 'drop-shadow(0 24px 40px rgba(0,0,0,0.82)) drop-shadow(0 0 24px rgba(255,26,36,0.34))',
              }}
              draggable={false}
            />
          </AnimatePresence>
        </div>

        {/* PLANE 4: FOREGROUND FLOATING 2.5D GOLD & RED SABER SHARDS (IN FRONT OF PNG!) */}
        <div ref={fgShardsRef} aria-hidden="true" className="absolute inset-0 z-20 overflow-hidden">
          {/* Glowing Red Saber Diagonal Floating Blade Shard (Bottom Left) */}
          <div
            className="hidden md:block absolute left-[10%] bottom-[24%] w-32 h-[4px] bg-[#ff1a24] tbhx-float-25d"
            style={{
              transform: 'skewX(-38deg)',
              boxShadow: '0 0 18px #ff1a24, 0 0 36px rgba(255,26,36,0.65)',
            }}
          />
          {/* Floating Metallic Gold Hollow Diamond (Top Right) */}
          <div
            className="hidden md:block absolute right-[14%] top-[23%] w-16 h-16 border-2 border-[#d4af37]/75 shadow-[0_0_20px_rgba(212,175,55,0.35)]"
            style={{ transform: 'rotate(45deg)' }}
          />
          {/* Tiny Red Saber Accent Diamond (Mid Left) */}
          <div
            className="hidden lg:block absolute left-[22%] top-[34%] w-5 h-5 bg-[#ff1a24]/90 shadow-[0_0_16px_#ff1a24]"
            style={{ transform: 'rotate(45deg)' }}
          />
          {/* Floating Gold Architectural Frame Shard (Bottom Right) */}
          <div
            className="hidden lg:block absolute right-[20%] bottom-[26%] w-24 h-2 border border-[#faebb2]/80 bg-[#d4af37]/25"
            style={{ transform: 'skewX(-36deg)' }}
          />
        </div>
      </div>

      {/* ============================================================
          TOP HERO MASTHEAD (METALLIC GOLD + RED SABER GLITCH MONOGRAM)
         ============================================================ */}
      <div className="relative z-30 pt-20 sm:pt-7 px-5 sm:pl-28 sm:pr-48 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="inline-block bg-[#060608]/55 backdrop-blur-[3px] px-4 py-2.5 border-l-4 border-[#ff1a24] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="u-bg-skew bg-[#ff1a24] text-white px-3 py-0.5 u-font-oswald text-[11px] tracking-[0.24em] font-bold shadow-[0_0_14px_rgba(255,26,36,0.65)]">
              <span>{theme.code} • {theme.subtitle[locale]}</span>
            </span>
            {guestName && (
              <span className="inline-block bg-[#d4af37] text-black px-3 py-0.5 u-font-oswald text-[11px] tracking-[0.16em] font-bold">
                FOR: {guestName}
              </span>
            )}
          </div>

          <h1
            data-text="BARA × SETIANI"
            className={`tbhx-glitch u-font-oswald font-bold text-4xl sm:text-6xl md:text-7xl tracking-[0.09em] leading-[0.95] ${
              glitching ? 'is-glitching' : ''
            }`}
          >
            <span className="text-gold-metallic">BARA</span>{' '}
            <span
              className="text-[#ff1a24]"
              style={{ textShadow: '0 0 22px rgba(255,26,36,0.9)' }}
            >
              ×
            </span>{' '}
            <span className="text-gold-metallic">SETIANI</span>
          </h1>
          <p className="mt-1.5 u-font-oswald text-xs sm:text-sm tracking-[0.28em] font-medium text-[#faebb2]/85">
            THE WEDDING INVITATION • {WEDDING_DATA.couple.displayDate}
          </p>
        </div>
      </div>

      {/* ============================================================
          LEFT VERTICAL HUD RAIL (OFFICIAL / SAVE THE DATE / SHARE)
         ============================================================ */}
      <aside className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4">
        <span className="tbhx-vertical-rl u-font-oswald text-[11px] tracking-[0.34em] font-semibold text-[#d4af37]">
          TRUST ∞ • {WEDDING_DATA.couple.hashtag}
        </span>
        <span className="w-[1.5px] h-10 bg-gradient-to-b from-[#d4af37] to-[#ff1a24]" />
        <a
          href={calendarUrl}
          target="_blank"
          rel="noreferrer"
          title="Save the Date (Google Calendar)"
          className="saber-hover-btn w-9 h-9 bg-[#0a0a0e] text-[#faebb2] hover:bg-[#ff1a24] hover:text-white flex items-center justify-center border border-[#d4af37]/45"
        >
          <CalendarPlus className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={onShare}
          title="Share Wedding Invitation"
          className="saber-hover-btn w-9 h-9 bg-[#0a0a0e] text-[#faebb2] hover:bg-[#ff1a24] hover:text-white flex items-center justify-center border border-[#d4af37]/45 cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </aside>

      {/* ============================================================
          RIGHT VERTICAL HUD: VISUAL SELECTOR (4 BLACK × GOLD × SABER THEMES)
         ============================================================ */}
      <aside
        aria-label="Visual Selector"
        className="relative md:absolute md:right-5 md:top-1/2 md:-translate-y-1/2 z-30 px-4 md:px-0 mt-auto md:mt-0 mb-3 md:mb-0"
      >
        <div className="flex md:flex-col items-center justify-center gap-2.5">
          <span className="hidden md:block tbhx-vertical-rl u-font-oswald text-[10px] tracking-[0.34em] font-semibold mb-1 text-[#d4af37]">
            VISUAL SELECTOR
          </span>

          <div className="flex md:flex-col gap-2 bg-[#08080c]/85 backdrop-blur-md p-1.5 border border-[#d4af37]/40 shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
            {WEDDING_DATA.heroThemes.map((item, idx) => {
              const selected = item.id === activeThemeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTheme(item.id)}
                  aria-pressed={selected}
                  title={`${item.code}: ${item.label[locale]}`}
                  className={`group relative w-14 h-14 md:w-16 md:h-14 overflow-hidden border-2 transition-all cursor-pointer ${
                    selected
                      ? 'border-[#ff1a24] scale-105 shadow-[0_0_16px_rgba(255,26,36,0.85)]'
                      : 'border-[#d4af37]/30 opacity-75 hover:opacity-100 hover:border-[#faebb2]'
                  }`}
                  style={{ backgroundColor: item.bgColor }}
                >
                  <img
                    src={assetUrl(item.couplePng)}
                    alt={item.label[locale]}
                    className="w-full h-full object-cover object-top"
                  />
                  <span
                    className={`absolute bottom-0 right-0 u-font-oswald text-[9px] px-1 leading-tight font-bold ${
                      selected ? 'bg-[#ff1a24] text-white' : 'bg-black/85 text-[#faebb2]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ============================================================
          BOTTOM BROADCAST-STYLE DATE & TRUST HUD BAR
         ============================================================ */}
      <div className="relative z-30 px-4 sm:px-8 pb-5 pt-2 flex flex-col items-center">
        <div className="relative bg-[#08080c]/95 border border-[#d4af37]/45 px-5 sm:px-10 py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.75)] max-w-3xl w-full overflow-hidden">
          <div className="absolute inset-x-0 top-0 saber-beam-solid" />
          <span className="u-bg-skew bg-[#ff1a24] text-white px-2.5 py-0.5 u-font-oswald text-[11px] tracking-[0.2em] font-bold shadow-[0_0_12px_rgba(255,26,36,0.7)]">
            <span>SAVE THE DATE</span>
          </span>
          <span className="u-font-oswald text-sm sm:text-lg tracking-[0.18em] font-semibold text-center text-[#faebb2]">
            {WEDDING_DATA.couple.displayDayCity[locale]}
          </span>
          <a
            href="#prewedding"
            className="inline-flex items-center gap-1 text-[#ff3340] hover:text-[#faebb2] u-font-oswald text-xs tracking-[0.2em] transition-colors font-semibold"
          >
            <span>SCROLL</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

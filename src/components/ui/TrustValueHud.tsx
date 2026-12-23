import { useEffect, useRef, useState } from 'react';
import { Locale } from '../../data/wedding';
import { Tilt25D } from './Tilt25D';

interface TrustValueHudProps {
  locale: Locale;
}

/**
 * Signature TO BE HERO X lore visualization reimagined for Bara & Setiani:
 * Displays animated TRUST VALUE telemetry, LOVE SYNC energy bars, and RANK No. 01 badge
 * in Obsidian Black, Metallic Gold, and Red Saber plasma glow!
 */
export function TrustValueHud({ locale }: TrustValueHudProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          let current = 0;
          const target = 999999999;
          const step = Math.ceil(target / 34);
          const timer = window.setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              setLocked(true);
              window.clearInterval(timer);
            } else {
              setCount(current);
            }
          }, 28);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const bars = [38, 56, 72, 64, 88, 95, 100, 92, 100, 100, 100, 100];

  return (
    <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 py-6">
      <Tilt25D maxTilt={4}>
        <div className="relative overflow-hidden bg-[#0c0c11]/95 border border-[#d4af37]/35 p-6 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.65)]">
          {/* Corner TBHX Tactical Gold Brackets */}
          <span aria-hidden="true" className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#d4af37]" />
          <span aria-hidden="true" className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#ff1a24]" />
          <span aria-hidden="true" className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#ff1a24]" />
          <span aria-hidden="true" className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#d4af37]" />

          {/* Subtle Diagonal Red Saber Slash Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-0 bottom-0 w-44 opacity-25"
            style={{
              background: 'linear-gradient(120deg, transparent, #ff1a24 50%, transparent)',
              transform: 'skewX(-28deg)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: TRUST VALUE Counter */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff1a24] shadow-[0_0_12px_#ff1a24] animate-pulse" />
                <span className="u-font-oswald text-xs tracking-[0.3em] text-[#d4af37] font-semibold">
                  TBHX TELEMETRY • {locale === 'id' ? 'INDEKS KEPERCAYAAN' : 'TRUST INDEX'}
                </span>
              </div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="u-font-oswald font-bold text-4xl sm:text-5xl tracking-[0.06em] text-gold-metallic leading-none">
                  {locked ? '∞ INFINITE' : count.toLocaleString('en-US')}
                </span>
                <span className="u-bg-skew bg-[#ff1a24] text-white px-2.5 py-0.5 u-font-oswald text-[10px] tracking-[0.22em] font-bold shadow-[0_0_14px_rgba(255,26,36,0.7)]">
                  <span>OVERDRIVE</span>
                </span>
              </div>
              <p className="mt-2 text-xs text-[#f6f1e6]/65">
                {locale === 'id'
                  ? 'Kepercayaan tanpa batas yang menyatukan Bara & Setiani menuju selamanya.'
                  : 'Boundless trust uniting Bara & Setiani on their lifelong journey.'}
              </p>
            </div>

            {/* Center: Red Saber Equalizer Energy Meter */}
            <div className="lg:col-span-4">
              <div className="flex items-center justify-between u-font-oswald text-[11px] tracking-[0.22em] mb-2">
                <span className="text-[#f6f1e6]/70">LOVE SYNC RATIO</span>
                <span className="text-[#ff3340] font-bold">100.00%</span>
              </div>
              <div className="flex items-end gap-1.5 h-12 bg-black/70 border border-[#d4af37]/25 p-2">
                {bars.map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 transition-all duration-700"
                    style={{
                      height: `${locked ? height : 14}%`,
                      background:
                        idx >= 8
                          ? 'linear-gradient(180deg, #ffe4e6 0%, #ff1a24 55%, #a80010 100%)'
                          : 'linear-gradient(180deg, #faebb2 0%, #d4af37 70%, #876316 100%)',
                      boxShadow:
                        idx >= 8
                          ? '0 0 10px rgba(255, 26, 36, 0.8)'
                          : '0 0 6px rgba(212, 175, 55, 0.35)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right: Rank No. 01 Badge */}
            <div className="lg:col-span-3 lg:text-right border-t lg:border-t-0 lg:border-l border-[#d4af37]/25 pt-4 lg:pt-0 lg:pl-6">
              <span className="block u-font-oswald text-[10px] tracking-[0.28em] text-[#d4af37]">
                FOREVER RANKING
              </span>
              <div className="u-font-oswald font-bold text-4xl sm:text-5xl leading-none mt-1">
                <span className="text-white">No.</span>
                <span
                  className="text-[#ff1a24] ml-1"
                  style={{ textShadow: '0 0 18px rgba(255, 26, 36, 0.8)' }}
                >
                  01
                </span>
              </div>
              <span className="block mt-1 u-font-oswald text-[11px] tracking-[0.24em] text-[#f6f1e6]/70">
                BARA × SETIANI
              </span>
            </div>
          </div>
        </div>
      </Tilt25D>
    </div>
  );
}

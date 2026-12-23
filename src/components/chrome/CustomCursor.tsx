import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'play' | 'interactive';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };

    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="play"]')) {
        setMode('play');
      } else if (target?.closest('a, button, [role="button"], input, textarea, select')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.17;
      pos.y += (mouse.y - pos.y) * 0.17;
      if (cursorRef.current) {
        gsap.set(cursorRef.current, { x: pos.x, y: pos.y });
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      style={{ zIndex: 'var(--z-cursor)' as unknown as number }}
      className="fixed top-0 left-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center"
      aria-hidden="true"
    >
      {mode === 'play' ? (
        <div className="relative w-[116px] h-[116px] flex items-center justify-center drop-shadow-[0_0_16px_rgba(255,26,36,0.8)]">
          <svg viewBox="0 0 116 116" className="w-full h-full tbhx-cursor-ring-spin">
            <defs>
              <path
                id="cursorPlayRing"
                d="M 58, 58 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
              />
            </defs>
            <circle cx="58" cy="58" r="54" fill="rgba(6,6,8,0.65)" stroke="#ff1a24" strokeWidth="1.6" />
            <circle cx="58" cy="58" r="48" fill="none" stroke="#d4af37" strokeWidth="0.9" strokeDasharray="4 4" />
            <text
              fill="#faebb2"
              fontSize="9.2"
              fontFamily="Oswald, sans-serif"
              letterSpacing="3.4"
            >
              <textPath href="#cursorPlayRing">
                PLAY FILM • BARA × SETIANI • PLAY FILM •
              </textPath>
            </text>
          </svg>
          <span
            className="absolute w-0 h-0 ml-1"
            style={{
              borderTop: '9px solid transparent',
              borderBottom: '9px solid transparent',
              borderLeft: '16px solid #ff1a24',
              filter: 'drop-shadow(0 0 8px #ff1a24)',
            }}
          />
        </div>
      ) : (
        <div
          className={`rounded-full transition-all duration-200 flex items-center justify-center ${
            mode === 'interactive'
              ? 'w-12 h-12 border-2 border-[#ff1a24] bg-[#ff1a24]/15 shadow-[0_0_18px_rgba(255,26,36,0.7)] scale-110'
              : 'w-7 h-7 border border-[#d4af37]/80 bg-transparent shadow-[0_0_10px_rgba(212,175,55,0.4)]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              mode === 'interactive'
                ? 'bg-[#ffe4e6] shadow-[0_0_8px_#ff1a24]'
                : 'bg-[#d4af37]'
            }`}
          />
        </div>
      )}
    </div>
  );
}

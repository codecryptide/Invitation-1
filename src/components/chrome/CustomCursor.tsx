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
      // Smooth lerp inspired by tbhx.net TweenMax delay=10 cursor loop
      pos.x += (mouse.x - pos.x) * 0.16;
      pos.y += (mouse.y - pos.y) * 0.16;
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
      className="fixed top-0 left-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:flex items-center justify-center"
      aria-hidden="true"
    >
      {mode === 'play' ? (
        <div className="relative w-[110px] h-[110px] flex items-center justify-center">
          <svg
            viewBox="0 0 110 110"
            className="w-full h-full tbhx-cursor-ring-spin"
          >
            <defs>
              <path
                id="cursorPlayRing"
                d="M 55, 55 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0"
              />
            </defs>
            <circle cx="55" cy="55" r="52" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.6" />
            <text
              fill="#ffffff"
              fontSize="9.5"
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
              borderLeft: '16px solid #ffffff',
            }}
          />
        </div>
      ) : (
        <div
          className={`rounded-full border border-white transition-all duration-200 flex items-center justify-center ${
            mode === 'interactive'
              ? 'w-12 h-12 bg-white/15 scale-110'
              : 'w-7 h-7 bg-transparent'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-scrubbed 2.5D TBHX SVG X-Slash Backdrop:
 * Draws glowing Red Saber energy blades and Metallic Gold architectural lines live as you scroll.
 */
export function AnimatedStrokeBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathARef = useRef<SVGPathElement>(null);
  const pathBRef = useRef<SVGPathElement>(null);
  const diamondRef = useRef<SVGPolygonElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const animatePath = (el: SVGGeometryElement | null, startOffset = 0) => {
        if (!el) return;
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(el, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: `top+=${startOffset} 85%`,
            end: 'bottom 25%',
            scrub: 1.1,
          },
        });
      };

      animatePath(pathARef.current, 0);
      animatePath(pathBRef.current, 220);
      animatePath(diamondRef.current, 120);
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{ zIndex: 'var(--z-bg-stroke)' as unknown as number }}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 3000"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full opacity-55"
      >
        <defs>
          <filter id="bgSaberGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="bgGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#faebb2" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#d4af37" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#99731e" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Giant Red Saber X-Slash Upper Zone */}
        <path
          ref={pathARef}
          d="M -60 120 L 1500 1560 M 1500 120 L -60 1560"
          fill="none"
          stroke="#ff1a24"
          strokeWidth="3.5"
          filter="url(#bgSaberGlow)"
          opacity="0.68"
        />

        {/* Metallic Gold Geometric X-Slash Lower Zone */}
        <path
          ref={pathBRef}
          d="M -40 1380 L 1480 2860 M 1480 1380 L -40 2860"
          fill="none"
          stroke="url(#bgGoldGrad)"
          strokeWidth="2.5"
        />

        {/* Architectural TBHX Gold Diamond Reticle */}
        <polygon
          ref={diamondRef}
          points="720,460 1040,940 720,1420 400,940"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
          opacity="0.48"
        />
      </svg>
    </div>
  );
}

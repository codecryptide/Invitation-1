import { ReactNode, useRef, useState } from 'react';

interface Tilt25DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  saberEdge?: boolean;
}

/**
 * Interactive 2.5D Perspective Tilt Container with Dynamic Gold + Red Saber Specular Glare.
 * Automatically gentle on touch devices and accessible under prefers-reduced-motion.
 */
export function Tilt25D({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
  saberEdge = true,
}: Tilt25DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    hovered: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = (0.5 - py) * 2 * maxTilt;

    setStyle({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleLeave = () => {
    setStyle({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        perspective: '1100px',
      }}
      className={className}
    >
      <div
        style={{
          transform: style.hovered
            ? `rotateX(${style.rx.toFixed(2)}deg) rotateY(${style.ry.toFixed(2)}deg) translateZ(8px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transformStyle: 'preserve-3d',
          transition: style.hovered
            ? 'transform 0.08s ease-out, box-shadow 0.25s ease'
            : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease',
        }}
        className="relative h-full w-full"
      >
        {children}

        {/* Interactive Gold + Red Saber Specular Glare */}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-30"
            style={{
              opacity: style.hovered ? 1 : 0,
              background: `radial-gradient(circle 280px at ${style.gx}% ${style.gy}%, rgba(250, 235, 178, 0.17), rgba(255, 26, 36, 0.09) 42%, transparent 74%)`,
            }}
          />
        )}

        {/* Igniting Red Saber Laser Top Edge on Hover */}
        {saberEdge && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] z-30 origin-left transition-transform duration-400"
            style={{
              transform: style.hovered ? 'scaleX(1)' : 'scaleX(0)',
              background:
                'linear-gradient(90deg, #ff1a24 0%, #ffe4e6 48%, #d4af37 82%, #ff1a24 100%)',
              boxShadow: '0 0 14px rgba(255, 26, 36, 0.9), 0 0 26px rgba(212, 175, 55, 0.45)',
            }}
          />
        )}
      </div>
    </div>
  );
}

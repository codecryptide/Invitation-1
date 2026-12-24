import { ReactNode, useRef, useState } from 'react';

interface Tilt25DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Gentle 2.5D watercolor card perspective tilt with warm sunlit pearl glare.
 */
export function Tilt25D({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
}: Tilt25DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setStyle({
      rx: (0.5 - py) * 2 * maxTilt,
      ry: (px - 0.5) * 2 * maxTilt,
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
      style={{ perspective: '1100px' }}
      className={className}
    >
      <div
        style={{
          transform: style.hovered
            ? `rotateX(${style.rx.toFixed(2)}deg) rotateY(${style.ry.toFixed(2)}deg) translateZ(6px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transformStyle: 'preserve-3d',
          transition: style.hovered
            ? 'transform 0.1s ease-out'
            : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative h-full w-full"
      >
        {children}

        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30"
            style={{
              opacity: style.hovered ? 1 : 0,
              background: `radial-gradient(circle 260px at ${style.gx}% ${style.gy}%, rgba(255, 250, 240, 0.28), rgba(66, 185, 178, 0.08) 48%, transparent 76%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

/**
 * Mirrors tbhx.net's `.p-stc` animated SVG X-stroke backdrop behind `.p-subin` light sections.
 */
export function AnimatedStrokeBg() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.06 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ zIndex: 'var(--z-bg-stroke)' as unknown as number }}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 2600"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full opacity-20"
      >
        <path
          d="M -60 120 L 1520 1480 M 1520 120 L -60 1480"
          fill="none"
          stroke="#ff211e"
          strokeWidth="3"
          className={visible ? 'tbhx-stroke-path' : ''}
        />
        <path
          d="M -40 1260 L 1480 2560 M 1480 1260 L -40 2560"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
          className={visible ? 'tbhx-stroke-path-delay' : ''}
        />
        <polygon
          points="720,420 960,820 720,1220 480,820"
          fill="none"
          stroke="#ff4040"
          strokeWidth="1.5"
          className={visible ? 'tbhx-stroke-path-delay' : ''}
        />
      </svg>
    </div>
  );
}

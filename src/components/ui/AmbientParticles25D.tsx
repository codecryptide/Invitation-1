import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number; // 0.3 (far) -> 1.4 (near foreground 2.5D depth)
  vx: number;
  vy: number;
  size: number;
  kind: 'gold' | 'saber' | 'shard';
  alpha: number;
  angle: number;
}

/**
 * Lightweight 60fps 2.5D Obsidian, Metallic Gold Dust & Red Saber Sparks Canvas.
 * Shifts smoothly in parallax with cursor movement and respects prefers-reduced-motion.
 */
export function AmbientParticles25D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;
    const count = isMobile ? 28 : 62;

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const roll = i % 7;
      const kind: Particle['kind'] = roll === 0 ? 'saber' : roll === 3 ? 'shard' : 'gold';
      const z = 0.35 + Math.random() * 1.1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.28 * z,
        vy: -(0.18 + Math.random() * 0.42) * z,
        size: kind === 'shard' ? 4 + Math.random() * 6 : 1.4 + Math.random() * 2.4,
        kind,
        alpha: 0.22 + Math.random() * 0.55,
        angle: Math.random() * Math.PI * 2,
      };
    });

    const onMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / width - 0.5) * 2;
      mouse.targetY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += 0.006 * p.z;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        // 2.5D depth parallax offset proportional to Z plane
        const px = p.x - mouse.x * 26 * p.z;
        const py = p.y - mouse.y * 18 * p.z;

        ctx.save();
        ctx.translate(px, py);
        ctx.globalAlpha = p.alpha;

        if (p.kind === 'saber') {
          // Glowing Red Saber Diagonal Spark Streak
          ctx.rotate(-0.62);
          ctx.shadowColor = '#ff1a24';
          ctx.shadowBlur = 12;
          ctx.fillStyle = '#ff1a24';
          ctx.fillRect(-p.size * 5, -0.9, p.size * 10, 1.8);
          ctx.fillStyle = '#ffe4e6';
          ctx.fillRect(-p.size * 3, -0.35, p.size * 6, 0.7);
        } else if (p.kind === 'shard') {
          // Tiny floating Metallic Gold diamond shard
          ctx.rotate(p.angle);
          ctx.strokeStyle = '#d4af37';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.65, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.65, 0);
          ctx.closePath();
          ctx.stroke();
        } else {
          // Metallic Gold Dust Ember
          ctx.shadowColor = '#d4af37';
          ctx.shadowBlur = 8;
          ctx.fillStyle = p.z > 0.9 ? '#faebb2' : '#d4af37';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * p.z * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ zIndex: 'var(--z-particles)' as unknown as number }}
      className="pointer-events-none fixed inset-0 opacity-80"
    />
  );
}

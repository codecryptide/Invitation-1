import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, ChevronsDown, Sparkles } from 'lucide-react';
import { Locale, HeroThemeId, WEDDING_DATA } from '../../data/wedding';
import { MORPH_SCENES_CONFIG } from '../../data/morphScenes';
import { assetUrl } from '../../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

interface MorphScrollExperienceProps {
  locale: Locale;
  activeThemeId: HeroThemeId;
  guestName: string | null;
}

const STAR_COORDS = [
  { x: 8, y: 10, s: 2.2 }, { x: 18, y: 16, s: 1.5 }, { x: 26, y: 8, s: 2.8 },
  { x: 35, y: 14, s: 1.6 }, { x: 44, y: 7, s: 2.0 }, { x: 56, y: 12, s: 2.6 },
  { x: 64, y: 6, s: 1.5 }, { x: 74, y: 15, s: 2.4 }, { x: 83, y: 9, s: 1.8 },
  { x: 92, y: 18, s: 2.5 }, { x: 12, y: 28, s: 1.7 }, { x: 24, y: 24, s: 2.1 },
  { x: 39, y: 29, s: 1.4 }, { x: 68, y: 26, s: 2.0 }, { x: 81, y: 28, s: 2.3 },
  { x: 90, y: 34, s: 1.5 }, { x: 15, y: 40, s: 1.9 }, { x: 77, y: 38, s: 1.6 },
  { x: 51, y: 22, s: 1.4 }, { x: 30, y: 37, s: 1.8 }, { x: 62, y: 35, s: 2.2 },
];

export function MorphScrollExperience({
  locale,
  activeThemeId,
  guestName,
}: MorphScrollExperienceProps) {
  const trackRef = useRef<HTMLElement>(null);
  const stage25dRef = useRef<HTMLDivElement>(null);

  // Act 1 refs
  const act1Ref = useRef<HTMLDivElement>(null);
  const macroBackdropRef = useRef<HTMLDivElement>(null);
  const vesselGroupRef = useRef<HTMLDivElement>(null);
  const openingTitleRef = useRef<HTMLDivElement>(null);
  const waveBackRef = useRef<SVGSVGElement>(null);
  const waveFrontRef = useRef<SVGSVGElement>(null);
  const bird1Ref = useRef<SVGSVGElement>(null);
  const announcePreRef = useRef<HTMLParagraphElement>(null);
  const announceMainRef = useRef<HTMLHeadingElement>(null);

  // Wipe 1 ref (Full-screen 4-layer wave surge)
  const waveWipeRef = useRef<HTMLDivElement>(null);

  // Act 2 refs
  const act2Ref = useRef<HTMLDivElement>(null);
  const bird2TopRef = useRef<SVGSVGElement>(null);
  const bird2BotRef = useRef<SVGSVGElement>(null);
  const nameGroomRef = useRef<HTMLSpanElement>(null);
  const nameAmpRef = useRef<HTMLSpanElement>(null);
  const nameBrideRef = useRef<HTMLSpanElement>(null);
  const act2TagRef = useRef<HTMLParagraphElement>(null);

  // Act 3 refs (2.5D Map + Ship along dashed curve + Compass + Heart + Diagonal Peel)
  const mapLayerRef = useRef<HTMLDivElement>(null);
  const mapCardRef = useRef<HTMLDivElement>(null);
  const mapTitleRef = useRef<HTMLDivElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);
  const mapShipRef = useRef<SVGGElement>(null);
  const compassRef = useRef<SVGGElement>(null);
  const mapHeartRef = useRef<SVGGElement>(null);
  const saberLaserOuterRef = useRef<SVGLineElement>(null);
  const saberLaserCoreRef = useRef<SVGLineElement>(null);
  const saberLaserSvgRef = useRef<SVGSVGElement>(null);

  // Act 4 refs (Starlit Pier Finale)
  const act4Ref = useRef<HTMLDivElement>(null);
  const lighthouseBeamRef = useRef<SVGPolygonElement>(null);
  const finaleCoupleRef = useRef<HTMLDivElement>(null);
  const finaleDayRef = useRef<HTMLParagraphElement>(null);
  const finaleDateRef = useRef<HTMLHeadingElement>(null);
  const finaleVenueRef = useRef<HTMLDivElement>(null);
  const finaleCtaRef = useRef<HTMLDivElement>(null);

  const [progressPct, setProgressPct] = useState(0);
  const [activeActIdx, setActiveActIdx] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const autoPlayRafRef = useRef<number | null>(null);

  const cfg = MORPH_SCENES_CONFIG;
  const activeHeroTheme =
    WEDDING_DATA.heroThemes.find((t) => t.id === activeThemeId) || WEDDING_DATA.heroThemes[0];

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRafRef.current !== null) {
      window.cancelAnimationFrame(autoPlayRafRef.current);
      autoPlayRafRef.current = null;
    }
    setAutoPlaying(false);
  }, []);

  // Gentle 2.5D camera mouse tilt on desktop
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mq.matches || reduced) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      if (stage25dRef.current) {
        stage25dRef.current.style.transform = `rotateY(${(cur.x * 2.4).toFixed(2)}deg) rotateX(${(-cur.y * 1.8).toFixed(2)}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  // Master GSAP ScrollTrigger Morph Choreography (t = 0 -> 100)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      // Prepare SVG dashed route path length for exact pixel-locked ship sailing
      const routeEl = routePathRef.current;
      const totalRouteLen = routeEl ? routeEl.getTotalLength() : 780;
      if (routeEl) {
        gsap.set(routeEl, {
          strokeDasharray: `${totalRouteLen}`,
          strokeDashoffset: totalRouteLen,
        });
      }

      const routeProxy = { p: 0 };
      const peelProxy = { p: 0 };

      const updateShipAlongRoute = () => {
        if (!routeEl || !mapShipRef.current) return;
        const dist = Math.max(0, Math.min(1, routeProxy.p)) * totalRouteLen;
        const pt = routeEl.getPointAtLength(dist);
        const ptAhead = routeEl.getPointAtLength(Math.min(totalRouteLen, dist + 6));
        const angleRad = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x);
        const tiltDeg = Math.max(-18, Math.min(18, (angleRad * 180) / Math.PI * 0.35));
        mapShipRef.current.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${tiltDeg.toFixed(1)})`
        );
      };

      const updateDiagonalPeel = () => {
        if (!mapLayerRef.current) return;
        const v = peelProxy.p; // 0 = full map visible, 100 = completely peeled down-right
        if (v <= 0.1) {
          mapLayerRef.current.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
          if (saberLaserSvgRef.current) saberLaserSvgRef.current.style.opacity = '0';
          return;
        }
        if (v >= 99.9) {
          mapLayerRef.current.style.clipPath = 'polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%)';
          if (saberLaserSvgRef.current) saberLaserSvgRef.current.style.opacity = '0';
          return;
        }
        // Diagonal frontier sweeping mathematically from top-left (0,0) to bottom-right (100,100)
        const d = v * 2; // 0..200
        const topX = Math.min(100, d);
        const rightY = Math.max(0, d - 100);
        const leftY = Math.min(100, d);
        const bottomX = Math.max(0, d - 100);

        mapLayerRef.current.style.clipPath = `polygon(${topX}% ${rightY}%, 100% ${rightY}%, 100% 100%, ${bottomX}% 100%, ${bottomX}% ${leftY}%)`;

        // Lock glowing Red Saber laser blade pixel-exact to the peel frontier!
        if (saberLaserSvgRef.current && saberLaserOuterRef.current && saberLaserCoreRef.current) {
          saberLaserSvgRef.current.style.opacity = String(
            Math.min(1, Math.sin((v / 100) * Math.PI) * 1.45)
          );
          const x1 = `${topX}%`;
          const y1 = `${rightY}%`;
          const x2 = `${bottomX}%`;
          const y2 = `${leftY}%`;
          saberLaserOuterRef.current.setAttribute('x1', x1);
          saberLaserOuterRef.current.setAttribute('y1', y1);
          saberLaserOuterRef.current.setAttribute('x2', x2);
          saberLaserOuterRef.current.setAttribute('y2', y2);
          saberLaserCoreRef.current.setAttribute('x1', x1);
          saberLaserCoreRef.current.setAttribute('y1', y1);
          saberLaserCoreRef.current.setAttribute('x2', x2);
          saberLaserCoreRef.current.setAttribute('y2', y2);
        }
      };

      // Initial states
      gsap.set(act1Ref.current, { opacity: 1 });
      gsap.set(macroBackdropRef.current, { opacity: 1, scale: 1.45, transformOrigin: '50% 50%' });
      gsap.set(vesselGroupRef.current, { scale: 2.75, yPercent: 4, transformOrigin: '52% 46%' });
      gsap.set(openingTitleRef.current, { opacity: 1, y: 0, scale: 1 });
      gsap.set(bird1Ref.current, { xPercent: -45, yPercent: -15, opacity: 0 });
      gsap.set(announcePreRef.current, { opacity: 0, y: 18 });
      gsap.set(announceMainRef.current, { clipPath: 'inset(0 100% 0 0)', opacity: 1 });

      gsap.set(waveWipeRef.current, { yPercent: 112 });

      gsap.set(act2Ref.current, { opacity: 0 });
      gsap.set(bird2TopRef.current, { xPercent: -55, yPercent: 10, opacity: 0 });
      gsap.set(bird2BotRef.current, { xPercent: 55, yPercent: 25, opacity: 0 });
      gsap.set(nameGroomRef.current, { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(nameAmpRef.current, { opacity: 0, scale: 0.65 });
      gsap.set(nameBrideRef.current, { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(act2TagRef.current, { opacity: 0, y: 14 });

      gsap.set(mapLayerRef.current, { opacity: 0, pointerEvents: 'none' });
      gsap.set(mapCardRef.current, {
        xPercent: -24,
        yPercent: 95,
        rotation: -14,
        rotateX: 16,
        scale: 0.64,
        transformOrigin: '50% 50%',
      });
      gsap.set(mapTitleRef.current, { clipPath: 'inset(0 100% 0 0)', opacity: 1 });
      gsap.set(mapHeartRef.current, { scale: 0, opacity: 0, transformOrigin: 'center center' });
      updateShipAlongRoute();

      gsap.set(act4Ref.current, { opacity: 0 });
      gsap.set(finaleCoupleRef.current, { y: 24, opacity: 0.2, scale: 0.96 });
      gsap.set(finaleDayRef.current, { opacity: 0, y: 16 });
      gsap.set(finaleDateRef.current, { opacity: 0, y: 18, scale: 0.96 });
      gsap.set(finaleVenueRef.current, { opacity: 0, y: 18 });
      gsap.set(finaleCtaRef.current, { opacity: 0, y: 16 });

      // MASTER 0..100 TIMELINE
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            setProgressPct(Math.round(p * 100));
            if (p < 0.25) setActiveActIdx(0);
            else if (p < 0.47) setActiveActIdx(1);
            else if (p < 0.76) setActiveActIdx(2);
            else setActiveActIdx(3);
          },
        },
      });

      // === ACT 1 (0 -> 21): Macro Sail Zoom-Out -> Pinisi 2.5D & "kami akan Menikah" ===
      tl.to(openingTitleRef.current, { opacity: 0, y: -32, scale: 0.92, duration: 5.5 }, 0.5)
        .to(macroBackdropRef.current, { scale: 0.38, opacity: 0, duration: 8.5, ease: 'power2.inOut' }, 0)
        .to(vesselGroupRef.current, { scale: 1, yPercent: 0, duration: 11, ease: 'power2.out' }, 0)
        .to(waveBackRef.current, { xPercent: -6, duration: 20 }, 0)
        .to(waveFrontRef.current, { xPercent: 7, duration: 20 }, 0)
        .to(bird1Ref.current, { xPercent: 68, yPercent: 18, opacity: 1, duration: 11 }, 8.5)
        .to(announcePreRef.current, { opacity: 1, y: 0, duration: 3.2, ease: 'power2.out' }, 10.5)
        .to(announceMainRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 4.8, ease: 'power1.inOut' }, 12);

      // === WIPE 1 (20 -> 29.5): Full-Screen 4-Layer Wave Surge ===
      tl.to(waveWipeRef.current, { yPercent: -8, duration: 4.5, ease: 'power2.inOut' }, 20)
        .set(act1Ref.current, { opacity: 0 }, 24.5)
        .set(act2Ref.current, { opacity: 1 }, 24.5)
        .to(waveWipeRef.current, { yPercent: 115, duration: 4.8, ease: 'power2.inOut' }, 25);

      // === ACT 2 (26 -> 47): Close-up Billowing Sail + Birds + Stroke "Bara & Setiani" ===
      tl.to(bird2TopRef.current, { xPercent: 52, yPercent: -14, opacity: 1, duration: 19 }, 27)
        .to(bird2BotRef.current, { xPercent: -50, yPercent: -8, opacity: 0.95, duration: 19 }, 28)
        .to(nameGroomRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 5.5, ease: 'power1.inOut' }, 29.5)
        .to(nameAmpRef.current, { opacity: 1, scale: 1, duration: 3, ease: 'back.out(1.7)' }, 34)
        .to(nameBrideRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 6, ease: 'power1.inOut' }, 36.5)
        .to(act2TagRef.current, { opacity: 1, y: 0, duration: 3.5 }, 41);

      // === ACT 3 (45 -> 73): 2.5D Rotating Journey Map + Ship + Compass + Red Saber Heart ===
      tl.set(mapLayerRef.current, { opacity: 1 }, 45)
        .to(
          mapCardRef.current,
          {
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            rotateX: 0,
            scale: 1,
            duration: 7.5,
            ease: 'power2.out',
          },
          45
        )
        .to(act2Ref.current, { opacity: 0, duration: 2 }, 51.5)
        .to(mapTitleRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 5.5, ease: 'power1.inOut' }, 52.5)
        .to(
          routePathRef.current,
          {
            strokeDashoffset: 0,
            duration: 14,
            ease: 'power1.inOut',
          },
          55
        )
        .to(
          routeProxy,
          {
            p: 1,
            duration: 14,
            ease: 'power1.inOut',
            onUpdate: updateShipAlongRoute,
          },
          55
        )
        .to(compassRef.current, { rotation: 165, transformOrigin: 'center center', duration: 22 }, 51)
        .to(mapHeartRef.current, { scale: 1, opacity: 1, duration: 3.5, ease: 'back.out(2.2)' }, 68.5);

      // === WIPE 2 (73 -> 81): Diagonal Red Saber Slice & Page-Peel Reveal into Act 4 ===
      tl.set(act4Ref.current, { opacity: 1 }, 72.5)
        .to(
          peelProxy,
          {
            p: 100,
            duration: 8.5,
            ease: 'power2.inOut',
            onUpdate: updateDiagonalPeel,
          },
          73
        )
        .set(mapLayerRef.current, { opacity: 0 }, 81.6);

      // === ACT 4 (76 -> 100): Starlit Midnight Pier Finale ("SABTU · 17 Juli 2027 · Pantai TARAKAN") ===
      tl.to(finaleCoupleRef.current, { y: 0, opacity: 1, scale: 1, duration: 7, ease: 'power2.out' }, 76.5)
        .fromTo(
          lighthouseBeamRef.current,
          { rotation: -9, transformOrigin: '88% 58%' },
          { rotation: 6, duration: 22, ease: 'sine.inOut' },
          77
        )
        .to(finaleDayRef.current, { opacity: 1, y: 0, duration: 3.5, ease: 'power2.out' }, 81.5)
        .to(finaleDateRef.current, { opacity: 1, y: 0, scale: 1, duration: 4.5, ease: 'power2.out' }, 84.5)
        .to(finaleVenueRef.current, { opacity: 1, y: 0, duration: 4.5, ease: 'power2.out' }, 88.5)
        .to(finaleCtaRef.current, { opacity: 1, y: 0, duration: 4, ease: 'power2.out' }, 93);
    }, trackRef);

    return () => ctx.revert();
  }, []);

  // Auto-play smooth cinematic cruise (yields immediately on user wheel/touch)
  const toggleAutoPlay = () => {
    if (autoPlaying) {
      stopAutoPlay();
      return;
    }
    const track = trackRef.current;
    if (!track) return;

    const maxMorphScroll = track.offsetTop + track.offsetHeight - window.innerHeight;
    if (window.scrollY >= maxMorphScroll - 12) {
      window.scrollTo({ top: track.offsetTop, behavior: 'auto' });
    }

    setAutoPlaying(true);

    const cancelOnInput = () => {
      stopAutoPlay();
      window.removeEventListener('wheel', cancelOnInput);
      window.removeEventListener('touchstart', cancelOnInput);
    };
    window.addEventListener('wheel', cancelOnInput, { passive: true });
    window.addEventListener('touchstart', cancelOnInput, { passive: true });

    let lastTime = performance.now();
    const speedPxPerSec = Math.max(210, (maxMorphScroll - track.offsetTop) / 17.5);

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const nextY = window.scrollY + speedPxPerSec * dt;
      if (nextY >= maxMorphScroll) {
        window.scrollTo(0, maxMorphScroll);
        stopAutoPlay();
        window.removeEventListener('wheel', cancelOnInput);
        window.removeEventListener('touchstart', cancelOnInput);
        return;
      }
      window.scrollTo(0, nextY);
      autoPlayRafRef.current = window.requestAnimationFrame(step);
    };

    autoPlayRafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => () => stopAutoPlay(), [stopAutoPlay]);

  const jumpToRatio = (ratio: number) => {
    stopAutoPlay();
    const track = trackRef.current;
    if (!track) return;
    const targetY = track.offsetTop + (track.offsetHeight - window.innerHeight) * ratio;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const skipToHeroStudio = () => {
    stopAutoPlay();
    const el = document.getElementById('fv');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="morph"
      ref={trackRef}
      style={{ height: `${cfg.trackHeightVh}vh` }}
      className="relative w-full bg-[#060608]"
      aria-label="Interactive Scrollable Morph Wedding Journey"
    >
      {/* STICKY 100SVH 2.5D CINEMATIC MORPH STAGE */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden stage-25d bg-[#060608] select-none">
        <div ref={stage25dRef} className="plane-25d relative w-full h-full">
          {/* ================================================================
              ACT 1: MACRO WOVEN SAIL ZOOM-OUT -> PINISI 2.5D & "KAMI AKAN MENIKAH"
             ================================================================ */}
          <div
            ref={act1Ref}
            className="absolute inset-0 overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #07060b 0%, #1b070e 36%, #3a1214 62%, #180c09 78%, #07070b 100%)',
            }}
          >
            {/* Subtle TBHX Diagonal Red Saber Horizon Rays */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
            >
              <line x1="220" y1="0" x2="1220" y2="900" stroke="#ff1a24" strokeWidth="2.5" opacity="0.55" />
              <line x1="1220" y1="0" x2="220" y2="900" stroke="#d4af37" strokeWidth="1.6" opacity="0.55" />
              <circle cx="720" cy="520" r="240" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="6 10" opacity="0.35" />
            </svg>

            {/* Sky Bird Act 1 (Gliding Metallic Gold Sea Bird) */}
            <svg
              ref={bird1Ref}
              aria-hidden="true"
              viewBox="0 0 140 70"
              className="pointer-events-none absolute top-[11%] left-[12%] w-24 sm:w-32 h-auto z-20 drop-shadow-[0_0_12px_rgba(212,175,55,0.65)]"
            >
              <path
                d="M6 26 Q34 4 68 32 Q98 6 134 22 Q102 26 74 44 Q64 50 56 44 Q32 26 6 26 Z"
                fill="#faebb2"
                stroke="#d4af37"
                strokeWidth="2"
              />
              <path d="M56 40 L76 40 L68 50 Z" fill="#ff1a24" />
            </svg>

            {/* "kami akan Menikah" Sky Reveal Typography */}
            <div className="pointer-events-none absolute inset-x-0 top-[15%] sm:top-[14%] z-20 text-center px-5">
              <p
                ref={announcePreRef}
                className="u-font-editorial italic text-xl sm:text-3xl tracking-[0.14em] text-[#faebb2]/90"
              >
                {cfg.act1.announcePre[locale]}
              </p>
              <h2
                ref={announceMainRef}
                className="u-font-script text-6xl sm:text-8xl md:text-[106px] leading-[1.08] text-gold-metallic drop-shadow-[0_8px_28px_rgba(255,26,36,0.5)] mt-1"
              >
                {cfg.act1.announceMain[locale]}
              </h2>
            </div>

            {/* ZOOM-OUT VESSEL + MACRO WOVEN SAIL GROUP (Scales 3.05 -> 1.0!) */}
            <div
              ref={vesselGroupRef}
              className="absolute inset-0 flex items-end justify-center pb-[12vh] sm:pb-[10vh] z-10"
            >
              <svg
                viewBox="0 0 960 660"
                className="w-[105vw] sm:w-[82vw] max-w-[920px] h-auto overflow-visible drop-shadow-[0_20px_36px_rgba(0,0,0,0.8)]"
              >
                <defs>
                  {/* Custom Black × Metallic Gold × Red Saber Woven Tenun Sail Pattern */}
                  <pattern
                    id="saberGoldWeave"
                    width="56"
                    height="56"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="56" height="56" fill="#0d0b10" />
                    <rect x="0" y="0" width="22" height="56" fill="#7c0a14" opacity="0.88" />
                    <rect x="26" y="0" width="14" height="56" fill="#17141d" />
                    <rect x="44" y="0" width="8" height="56" fill="#a87c1e" opacity="0.65" />
                    <rect x="0" y="14" width="56" height="14" fill="#d4af37" opacity="0.34" />
                    <rect x="0" y="38" width="56" height="8" fill="#ff1a24" opacity="0.45" />
                    {/* Fine metallic gold thread crosshatch */}
                    <line x1="22" y1="0" x2="22" y2="56" stroke="#faebb2" strokeWidth="1.4" opacity="0.85" />
                    <line x1="25" y1="0" x2="25" y2="56" stroke="#d4af37" strokeWidth="0.8" />
                    <line x1="43" y1="0" x2="43" y2="56" stroke="#faebb2" strokeWidth="1.1" opacity="0.7" />
                    <line x1="0" y1="14" x2="56" y2="14" stroke="#faebb2" strokeWidth="1" opacity="0.75" />
                    <line x1="0" y1="28" x2="56" y2="28" stroke="#d4af37" strokeWidth="0.9" opacity="0.6" />
                    {/* Subtle geometric diamond motif inside weave */}
                    <polygon points="11,16 17,21 11,26 5,21" fill="none" stroke="#faebb2" strokeWidth="0.9" opacity="0.75" />
                    <polygon points="33,40 38,44 33,48 28,44" fill="none" stroke="#d4af37" strokeWidth="0.9" opacity="0.75" />
                  </pattern>
                  <linearGradient id="sailShade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
                    <stop offset="28%" stopColor="#ffffff" stopOpacity="0.1" />
                    <stop offset="52%" stopColor="#000000" stopOpacity="0.22" />
                    <stop offset="76%" stopColor="#faebb2" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.48" />
                  </linearGradient>
                  <linearGradient id="hullGold" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#26170f" />
                    <stop offset="50%" stopColor="#523519" />
                    <stop offset="100%" stopColor="#1b110c" />
                  </linearGradient>
                </defs>

                {/* Right Coastal Palm Silhouettes & Stilted Hut */}
                <g opacity="0.62" transform="translate(650, 260)">
                  <path d="M120 260 Q105 160 72 80" stroke="#181214" strokeWidth="12" fill="none" />
                  <path d="M72 80 Q20 55 -10 92 M72 80 Q32 32 4 42 M72 80 Q82 22 128 38 M72 80 Q118 55 152 88 M72 80 Q95 92 122 132" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="5" fill="none" strokeLinecap="round" />
                  <path d="M188 260 Q180 185 164 115" stroke="#181214" strokeWidth="9" fill="none" />
                  <path d="M164 115 Q122 92 102 124 M164 115 Q148 72 192 78 M164 115 Q204 95 232 128" stroke="#d4af37" strokeOpacity="0.35" strokeWidth="4" fill="none" strokeLinecap="round" />
                  {/* Stilted coastal pavilion roof */}
                  <polygon points="36,210 130,175 210,210" fill="#120e12" stroke="#d4af37" strokeWidth="1.5" strokeOpacity="0.45" />
                  <rect x="52" y="210" width="140" height="48" fill="#0b090d" stroke="#d4af37" strokeWidth="1" strokeOpacity="0.3" />
                </g>

                {/* PINISI SHIP Masts & Rigging */}
                <line x1="276" y1="110" x2="276" y2="490" stroke="#d4af37" strokeWidth="7" />
                <line x1="566" y1="86" x2="566" y2="495" stroke="#d4af37" strokeWidth="8" />
                <line x1="276" y1="115" x2="78" y2="435" stroke="#faebb2" strokeWidth="1.5" opacity="0.55" />
                <line x1="566" y1="92" x2="790" y2="430" stroke="#faebb2" strokeWidth="1.8" opacity="0.6" />
                <line x1="276" y1="120" x2="566" y2="95" stroke="#d4af37" strokeWidth="1.5" opacity="0.65" />

                {/* Fluttering Red Saber & Gold Pennants */}
                <g>
                  <polygon points="566,88 532,76 538,94" fill="#ff1a24" />
                  <polygon points="276,112 246,102 252,118" fill="#d4af37" />
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <polygon
                      key={i}
                      points={`${566 - i * 26},${106 + i * 28} ${548 - i * 26},${118 + i * 28} ${560 - i * 26},${126 + i * 28}`}
                      fill={i % 2 === 0 ? '#ff1a24' : '#d4af37'}
                    />
                  ))}
                </g>

                {/* Rear Woven Sail */}
                <polygon
                  points="196,232 320,256 336,448 158,448"
                  fill="url(#saberGoldWeave)"
                  stroke="#d4af37"
                  strokeWidth="2.5"
                />
                <polygon points="196,232 320,256 336,448 158,448" fill="url(#sailShade)" />

                {/* Upper Triangular Champagne Gaff Sails */}
                <polygon
                  points="276,120 330,248 192,226"
                  fill="#19161d"
                  stroke="#d4af37"
                  strokeWidth="2"
                />
                <polygon
                  points="566,96 638,236 424,200"
                  fill="#1d1922"
                  stroke="#faebb2"
                  strokeWidth="2"
                />
                {/* Forward Jib Sail */}
                <polygon
                  points="572,188 785,420 598,426"
                  fill="#1c1821"
                  stroke="#d4af37"
                  strokeWidth="2"
                />

                {/* HERO CENTERPIECE MACRO WOVEN SAIL (What fills 100% of screen at t=0!) */}
                <path
                  d="M424 198 L618 238 Q634 345 648 456 L362 456 Q390 332 424 198 Z"
                  fill="url(#saberGoldWeave)"
                  stroke="#faebb2"
                  strokeWidth="3"
                />
                <path
                  d="M424 198 L618 238 Q634 345 648 456 L362 456 Q390 332 424 198 Z"
                  fill="url(#sailShade)"
                />
                {/* Glowing Red Saber Trim Line along Spar */}
                <line x1="418" y1="196" x2="624" y2="239" stroke="#ff1a24" strokeWidth="4" />

                {/* Pinisi Ornate Hull */}
                <path
                  d="M115 430 L645 450 L795 405 L725 495 Q440 538 148 504 Z"
                  fill="url(#hullGold)"
                  stroke="#d4af37"
                  strokeWidth="3"
                />
                <path d="M135 462 Q435 494 748 454" stroke="#ff1a24" strokeWidth="3.5" fill="none" />
                <path d="M150 480 Q440 510 726 474" stroke="#faebb2" strokeWidth="1.5" fill="none" opacity="0.7" />
              </svg>
            </div>

            {/* 2.5D PARALLAX OCEAN WAVES (Back & Front) */}
            <svg
              ref={waveBackRef}
              aria-hidden="true"
              viewBox="0 0 1600 260"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-[8%] bottom-[4vh] w-[116%] h-[22vh] z-10 opacity-85"
            >
              <path
                d="M0 150 Q120 40 260 120 T560 95 T880 125 T1220 85 T1600 130 L1600 260 L0 260 Z"
                fill="#140b10"
                stroke="#d4af37"
                strokeWidth="3"
              />
            </svg>

            <svg
              ref={waveFrontRef}
              aria-hidden="true"
              viewBox="0 0 1600 260"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-[8%] bottom-0 w-[116%] h-[20vh] z-20"
            >
              <path
                d="M0 120 Q140 18 310 110 T640 70 T980 120 T1320 60 T1600 115 L1600 260 L0 260 Z"
                fill="#07070b"
                stroke="#ff1a24"
                strokeWidth="3.5"
              />
              <path
                d="M0 148 Q160 72 340 142 T700 105 T1060 150 T1400 95 T1600 145 L1600 260 L0 260 Z"
                fill="#050507"
                stroke="#faebb2"
                strokeWidth="2"
                opacity="0.75"
              />
            </svg>

            {/* FULL-BLEED MACRO WOVEN SAIL CURTAIN (Fills 100% of desktop & 390x844 mobile at 0%!) */}
            <div
              ref={macroBackdropRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-25 overflow-hidden"
            >
              <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <defs>
                  <pattern id="macroFullWeave" width="90" height="90" patternUnits="userSpaceOnUse">
                    <rect width="90" height="90" fill="#0d0b10" />
                    <rect x="0" y="0" width="34" height="90" fill="#820b15" opacity="0.92" />
                    <rect x="42" y="0" width="22" height="90" fill="#18151f" />
                    <rect x="70" y="0" width="12" height="90" fill="#b38420" opacity="0.72" />
                    <rect x="0" y="22" width="90" height="22" fill="#d4af37" opacity="0.32" />
                    <rect x="0" y="60" width="90" height="12" fill="#ff1a24" opacity="0.45" />
                    <line x1="34" y1="0" x2="34" y2="90" stroke="#faebb2" strokeWidth="2.2" opacity="0.85" />
                    <line x1="39" y1="0" x2="39" y2="90" stroke="#d4af37" strokeWidth="1.2" />
                    <line x1="69" y1="0" x2="69" y2="90" stroke="#faebb2" strokeWidth="1.6" opacity="0.75" />
                    <line x1="0" y1="22" x2="90" y2="22" stroke="#faebb2" strokeWidth="1.6" opacity="0.75" />
                    <line x1="0" y1="44" x2="90" y2="44" stroke="#d4af37" strokeWidth="1.2" opacity="0.6" />
                    <polygon points="17,25 26,33 17,41 8,33" fill="none" stroke="#faebb2" strokeWidth="1.4" opacity="0.82" />
                    <polygon points="53,60 61,66 53,72 45,66" fill="none" stroke="#d4af37" strokeWidth="1.4" opacity="0.82" />
                  </pattern>
                  <linearGradient id="drapeShadow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.58" />
                    <stop offset="20%" stopColor="#000000" stopOpacity="0.1" />
                    <stop offset="38%" stopColor="#000000" stopOpacity="0.48" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.06" />
                    <stop offset="65%" stopColor="#000000" stopOpacity="0.45" />
                    <stop offset="84%" stopColor="#faebb2" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.62" />
                  </linearGradient>
                </defs>
                <rect width="800" height="1000" fill="url(#macroFullWeave)" />
                <rect width="800" height="1000" fill="url(#drapeShadow)" />
              </svg>
            </div>

            {/* OPENING MACRO TITLE OVERLAY ("Kabar dari laut" at t = 0) */}
            <div
              ref={openingTitleRef}
              className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 bg-black/28"
            >
              {guestName && (
                <span className="mb-4 inline-block bg-[#060608]/85 border border-[#d4af37]/60 px-4 py-1 u-font-oswald text-xs tracking-[0.26em] text-[#faebb2]">
                  FOR: {guestName}
                </span>
              )}
              <h1
                className="u-font-script text-6xl sm:text-8xl md:text-[112px] text-[#faebb2] leading-tight"
                style={{
                  textShadow:
                    '0 4px 24px rgba(0,0,0,0.9), 0 0 28px rgba(255,26,36,0.85), 0 0 8px rgba(212,175,55,0.75)',
                }}
              >
                {cfg.act1.openingTitle[locale]}
              </h1>
              <div className="mt-4 w-44 saber-beam" />
              <p className="mt-5 u-font-oswald text-xs sm:text-sm tracking-[0.34em] text-[#faebb2]/90 bg-[#060608]/75 border border-[#d4af37]/40 px-5 py-2">
                {cfg.act1.scrollHint[locale]}
              </p>
            </div>
          </div>

          {/* ================================================================
              ACT 2: BILLOWING GOLD-OBSIDIAN SAIL + BIRDS + STROKE "Bara & Setiani"
             ================================================================ */}
          <div
            ref={act2Ref}
            className="absolute inset-0 overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 65% 42%, #241d15 0%, #100e13 55%, #060608 100%)',
            }}
          >
            {/* Architectural Billowing Sail Folds & Gold/Saber Rigging SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              {/* Sweeping Champagne-Gold Satin Sail Seams */}
              <path d="M180 0 Q560 420 1240 0" fill="none" stroke="#d4af37" strokeWidth="1.8" opacity="0.45" />
              <path d="M140 160 Q680 560 1440 240" fill="none" stroke="#faebb2" strokeWidth="1.2" opacity="0.3" />
              <path d="M120 420 Q720 760 1440 520" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.35" />
              {/* Left Side Mast & Taut Rigging */}
              <rect x="34" y="0" width="22" height="900" fill="#09080c" stroke="#d4af37" strokeWidth="2" />
              <line x1="78" y1="0" x2="112" y2="900" stroke="#d4af37" strokeWidth="2.5" opacity="0.7" />
              <line x1="106" y1="0" x2="152" y2="900" stroke="#ff1a24" strokeWidth="2" opacity="0.75" />
              <line x1="138" y1="0" x2="178" y2="900" stroke="#faebb2" strokeWidth="1.2" opacity="0.4" />
            </svg>

            {/* Subtle Transparent Couple PNG Aura in Deep Background */}
            <img
              src={assetUrl(cfg.act2.silhouettePng)}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-[4%] bottom-0 h-[82vh] w-auto object-contain opacity-15 mix-blend-screen"
            />

            {/* Two Gliding Metallic Gold Sea Birds */}
            <svg
              ref={bird2TopRef}
              aria-hidden="true"
              viewBox="0 0 150 75"
              className="pointer-events-none absolute top-[18%] left-[24%] w-28 sm:w-40 h-auto z-20 drop-shadow-[0_0_16px_rgba(212,175,55,0.65)]"
            >
              <path
                d="M8 28 Q38 4 74 34 Q108 6 144 24 Q110 30 80 48 Q68 54 60 48 Q34 28 8 28 Z"
                fill="#faebb2"
                stroke="#d4af37"
                strokeWidth="2"
              />
              <path d="M62 42 L82 42 L72 54 Z" fill="#ff1a24" />
            </svg>

            <svg
              ref={bird2BotRef}
              aria-hidden="true"
              viewBox="0 0 150 75"
              className="pointer-events-none absolute bottom-[16%] right-[22%] w-24 sm:w-36 h-auto z-20 drop-shadow-[0_0_14px_rgba(255,26,36,0.55)]"
            >
              <path
                d="M8 28 Q38 4 74 34 Q108 6 144 24 Q110 30 80 48 Q68 54 60 48 Q34 28 8 28 Z"
                fill="#d4af37"
                stroke="#faebb2"
                strokeWidth="2"
              />
            </svg>

            {/* Centerpiece Stroke-Revealed "Bara & Setiani" */}
            <div className="relative z-20 w-full h-full flex flex-col items-center justify-center text-center px-6">
              <span
                ref={nameGroomRef}
                className="block u-font-script text-7xl sm:text-9xl md:text-[132px] leading-[0.98] text-gold-metallic drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)]"
              >
                {cfg.act2.groomName}
              </span>

              <span
                ref={nameAmpRef}
                className="block my-1 sm:my-2 u-font-editorial italic text-5xl sm:text-7xl text-[#ff1a24]"
                style={{ textShadow: '0 0 26px rgba(255,26,36,0.95)' }}
              >
                &amp;
              </span>

              <span
                ref={nameBrideRef}
                className="block u-font-script text-7xl sm:text-9xl md:text-[132px] leading-[1.02] text-gold-metallic drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)]"
              >
                {cfg.act2.brideName}
              </span>

              <p
                ref={act2TagRef}
                className="mt-6 u-font-oswald text-xs sm:text-sm tracking-[0.34em] text-[#d4af37] border-y border-[#d4af37]/40 py-2 px-6"
              >
                {cfg.act2.tagline[locale]}
              </p>
            </div>
          </div>

          {/* ================================================================
              WIPE 1: FULL-SCREEN 4-LAYER WAVE SURGE CURTAIN (20% -> 29.5%)
             ================================================================ */}
          <div
            ref={waveWipeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30"
          >
            <svg
              viewBox="0 0 1440 1000"
              preserveAspectRatio="none"
              className="w-full h-[118%] -mt-[8%]"
            >
              <path
                d="M0 160 Q180 20 360 130 T720 80 T1080 140 T1440 70 L1440 1000 L0 1000 Z"
                fill="#14060a"
                stroke="#ff1a24"
                strokeWidth="5"
              />
              <path
                d="M0 290 Q200 150 420 260 T840 210 T1220 280 T1440 220 L1440 1000 L0 1000 Z"
                fill="#0d0b10"
                stroke="#d4af37"
                strokeWidth="4"
              />
              <path
                d="M0 450 Q170 310 370 430 T780 370 T1160 440 T1440 390 L1440 1000 L0 1000 Z"
                fill="#08080c"
                stroke="#faebb2"
                strokeWidth="3"
              />
              <path
                d="M0 640 Q220 510 460 620 T920 560 T1440 630 L1440 1000 L0 1000 Z"
                fill="#050507"
                stroke="#ff1a24"
                strokeWidth="4"
              />
            </svg>
          </div>

          {/* ================================================================
              ACT 4 (UNDERNEATH ACT 3 FOR DIAGONAL PEEL REVEAL!):
              STARLIT MIDNIGHT PIER FINALE — "SABTU · 17 Juli 2027 · Pantai TARAKAN"
             ================================================================ */}
          <div
            ref={act4Ref}
            className="absolute inset-0 z-30 overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #04040a 0%, #0b0918 32%, #190913 54%, #090c14 70%, #050508 100%)',
            }}
          >
            {/* Starry Night Sky + Horizon + Lighthouse Beam + 2.5D Wooden Pier */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <defs>
                <radialGradient id="lighthouseGlow" cx="88%" cy="58%" r="28%">
                  <stop offset="0%" stopColor="#faebb2" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#ff1a24" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#04040a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="beamSweep" x1="1" y1="0.5" x2="0" y2="0.5">
                  <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.72" />
                  <stop offset="32%" stopColor="#d4af37" stopOpacity="0.32" />
                  <stop offset="70%" stopColor="#ff1a24" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#ff1a24" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="pierDeck" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1b1512" />
                  <stop offset="100%" stopColor="#080709" />
                </linearGradient>
              </defs>

              {/* Twinkling Metallic Gold Stars */}
              {STAR_COORDS.map((st, idx) => (
                <circle
                  key={idx}
                  cx={(st.x / 100) * 1440}
                  cy={(st.y / 100) * 900}
                  r={st.s}
                  fill={idx % 5 === 0 ? '#ff6670' : '#faebb2'}
                  opacity={idx % 2 === 0 ? 0.9 : 0.55}
                />
              ))}

              {/* Sweeping Volumetric Lighthouse Beam */}
              <circle cx="1267" cy="522" r="240" fill="url(#lighthouseGlow)" />
              <polygon
                ref={lighthouseBeamRef}
                points="1267,522 180,310 180,520"
                fill="url(#beamSweep)"
              />

              {/* Sea Horizon Line */}
              <rect x="0" y="572" width="1440" height="328" fill="#070a12" />
              <line x1="0" y1="572" x2="1440" y2="572" stroke="#d4af37" strokeWidth="1.5" opacity="0.5" />

              {/* Shimmering Gold & Saber Water Reflections */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <line
                  key={i}
                  x1={1020 - i * 40}
                  y1={594 + i * 26}
                  x2={1320 - i * 25}
                  y2={594 + i * 26}
                  stroke={i % 2 === 0 ? '#faebb2' : '#ff1a24'}
                  strokeWidth={2.5 - i * 0.25}
                  opacity={0.55 - i * 0.06}
                />
              ))}

              {/* Left Distant Pinisi Silhouette on Horizon */}
              <g transform="translate(140, 505) scale(0.32)" opacity="0.72">
                <path d="M40 175 L340 175 L390 140 L350 205 L70 205 Z" fill="#181214" stroke="#d4af37" strokeWidth="3" />
                <polygon points="150,40 245,70 250,170 130,170" fill="#2c0b12" stroke="#d4af37" strokeWidth="3" />
                <polygon points="265,30 355,155 268,165" fill="#1f1a22" stroke="#faebb2" strokeWidth="3" />
              </g>

              {/* Right Headland & Obsidian-Gold Lighthouse */}
              <path d="M1130 574 Q1240 530 1440 546 L1440 582 L1110 582 Z" fill="#0c0a0f" />
              <polygon points="1256,554 1278,554 1274,504 1260,504" fill="#1a1720" stroke="#d4af37" strokeWidth="2" />
              <circle cx="1267" cy="502" r="7" fill="#fff3c4" />

              {/* 2.5D PERSPECTIVE WOODEN/OBSIDIAN PIER */}
              <polygon
                points="585,610 855,610 1070,900 370,900"
                fill="url(#pierDeck)"
                stroke="#d4af37"
                strokeWidth="2.5"
              />
              {/* Perspective Pier Planks */}
              {[638, 668, 704, 746, 796, 852].map((yPos, idx) => {
                const spread = 135 + idx * 38;
                return (
                  <line
                    key={yPos}
                    x1={720 - spread}
                    y1={yPos}
                    x2={720 + spread}
                    y2={yPos}
                    stroke="#d4af37"
                    strokeOpacity="0.3"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Glowing Pier Bollards & Warm Gold Lanterns */}
              {[
                { x: 560, y: 650, s: 0.7 },
                { x: 880, y: 650, s: 0.7 },
                { x: 470, y: 760, s: 1 },
                { x: 970, y: 760, s: 1 },
              ].map((post, idx) => (
                <g key={idx}>
                  <rect
                    x={post.x - 7 * post.s}
                    y={post.y - 38 * post.s}
                    width={14 * post.s}
                    height={75 * post.s}
                    fill="#141115"
                    stroke="#d4af37"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={post.x}
                    cy={post.y - 44 * post.s}
                    r={11 * post.s}
                    fill="#faebb2"
                    opacity="0.92"
                  />
                  <circle
                    cx={post.x}
                    cy={post.y - 44 * post.s}
                    r={28 * post.s}
                    fill="#ff1a24"
                    opacity="0.18"
                  />
                </g>
              ))}
            </svg>

            {/* STAGGERED STARLIT SKY TYPOGRAPHY ("SABTU · 17 Juli 2027 · Pantai TARAKAN") */}
            <div className="relative z-20 pt-[10vh] sm:pt-[9vh] text-center px-5">
              <p
                ref={finaleDayRef}
                className="u-font-oswald text-sm sm:text-base tracking-[0.42em] text-[#faebb2]/85 font-semibold"
              >
                {cfg.act4.day[locale]}
              </p>

              <h2
                ref={finaleDateRef}
                className="mt-1 u-font-editorial font-bold text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-gold-metallic drop-shadow-[0_6px_26px_rgba(0,0,0,0.85)]"
              >
                {cfg.act4.date[locale]}
              </h2>

              <div className="mx-auto my-3 w-36 saber-beam" />

              <div ref={finaleVenueRef}>
                <p className="u-font-editorial italic text-xl sm:text-2xl text-[#faebb2]/90">
                  {cfg.act4.venuePre[locale]}
                </p>
                <p className="u-font-oswald font-bold text-2xl sm:text-4xl tracking-[0.3em] text-white drop-shadow-[0_0_18px_rgba(255,26,36,0.55)]">
                  {cfg.act4.venueMain}
                </p>
              </div>
            </div>

            {/* BARA & SETIANI TRANSPARENT PNG COUPLE STANDING ON THE 2.5D PIER! */}
            <div
              ref={finaleCoupleRef}
              className="pointer-events-none absolute inset-x-0 bottom-[13vh] sm:bottom-[5vh] flex justify-center z-20"
            >
              <img
                src={assetUrl(activeHeroTheme.couplePng || cfg.act4.finaleCouplePng)}
                alt="Bara & Setiani on Starlit Pier Tarakan"
                className="h-[40svh] sm:h-[52svh] w-auto object-contain object-bottom"
                style={{
                  filter:
                    'drop-shadow(0 20px 32px rgba(0,0,0,0.92)) drop-shadow(0 0 24px rgba(212,175,55,0.34))',
                }}
              />
            </div>

            {/* Continue Down CTA (lifted cleanly above mobile bottom bar so zero occlusion!) */}
            <div
              ref={finaleCtaRef}
              className="absolute inset-x-0 bottom-16 sm:bottom-6 z-30 flex justify-center px-4"
            >
              <button
                type="button"
                onClick={skipToHeroStudio}
                className="saber-hover-btn inline-flex items-center gap-2.5 bg-[#08080c]/90 border border-[#d4af37]/60 hover:bg-[#ff1a24] hover:border-[#ff1a24] text-[#faebb2] hover:text-white px-6 py-2.5 u-font-oswald text-xs tracking-[0.26em] font-bold shadow-[0_10px_30px_rgba(0,0,0,0.8)] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#ff3340]" />
                <span>{cfg.act4.continueCta[locale]}</span>
                <ChevronsDown className="w-4 h-4 animate-bounce" />
              </button>
            </div>
          </div>

          {/* ================================================================
              ACT 3 (LAYERED ABOVE ACT 4 SO DIAGONAL SABER SLICE PEELS IT OPEN!):
              2.5D ROTATING ARCHIPELAGO JOURNEY MAP ("Save the Date")
             ================================================================ */}
          <div
            ref={mapLayerRef}
            className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
          >
            <div
              ref={mapCardRef}
              className="relative w-full h-full bg-[#09090d] border-2 border-[#d4af37]/65 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.9)] tbhx-obsidian-grid"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 48%, #161215 0%, #09090d 74%, #050507 100%)',
              }}
            >
              {/* Nautical Constellation & Archipelago Map SVG (meet keeps Tarakan, Heart & Compass 100% visible on desktop AND 390px mobile!) */}
              <svg
                viewBox="0 0 900 1000"
                preserveAspectRatio="xMidYMid meet"
                className="absolute inset-0 w-full h-full"
              >
                <defs>
                  <filter id="mapSaberGlow" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="5" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Tactical Nautical Grid & Rhumb Lines from Compass Center (650, 785) */}
                {[120, 240, 360, 480, 600, 720, 840].map((pos) => (
                  <g key={pos} opacity="0.14">
                    <line x1={pos} y1="0" x2={pos} y2="1000" stroke="#d4af37" strokeWidth="1" />
                    <line x1="0" y1={pos} x2="900" y2={pos} stroke="#d4af37" strokeWidth="1" />
                  </g>
                ))}
                {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <line
                      key={deg}
                      x1="650"
                      y1="785"
                      x2={650 + Math.cos(rad) * 1100}
                      y2={785 - Math.sin(rad) * 1100}
                      stroke="#d4af37"
                      strokeWidth="0.9"
                      opacity="0.18"
                    />
                  );
                })}

                {/* Stylized West Coastline (Origin) */}
                <path
                  d="M0 140 Q95 190 74 285 Q128 355 92 465 Q148 555 104 665 Q152 760 116 865 L150 1000 L0 1000 Z"
                  fill="#171315"
                  stroke="#d4af37"
                  strokeWidth="2.5"
                />
                <path
                  d="M0 164 Q76 205 58 292 Q108 362 74 468 Q126 558 84 665 Q130 755 98 860 L122 1000"
                  fill="none"
                  stroke="#ff1a24"
                  strokeWidth="1.2"
                  opacity="0.5"
                />

                {/* Stylized East Archipelago Coastline (Tarakan Harbor safely inside desktop scrubber & 390px mobile!) */}
                <path
                  d="M900 110 Q745 180 785 285 Q698 360 735 455 Q685 525 745 615 Q795 685 900 725 Z"
                  fill="#1a1214"
                  stroke="#d4af37"
                  strokeWidth="2.5"
                />
                <text
                  x="618"
                  y="495"
                  fill="#faebb2"
                  fontSize="20"
                  fontWeight="700"
                  fontFamily="Oswald, sans-serif"
                  letterSpacing="4"
                >
                  {cfg.act3.destinationLabel}
                </text>

                {/* Base faint dashed guide line */}
                <path
                  d="M 125 795 C 205 660, 290 705, 390 605 C 485 510, 560 485, 650 420"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="2.2"
                  strokeDasharray="6 10"
                  opacity="0.3"
                />

                {/* ANIMATED GLOWING RED SABER DASHED VOYAGE ROUTE */}
                <path
                  ref={routePathRef}
                  d="M 125 795 C 205 660, 290 705, 390 605 C 485 510, 560 485, 650 420"
                  fill="none"
                  stroke="#ff1a24"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  filter="url(#mapSaberGlow)"
                />

                {/* SAILING MINIATURE GOLD & RED SABER PINISI SHIP (Locked to exact Bezier curve!) */}
                <g ref={mapShipRef}>
                  <g transform="translate(-32, -46) scale(0.82)">
                    <path d="M6 52 L68 52 L78 40 L64 62 L14 62 Z" fill="#2a1b12" stroke="#faebb2" strokeWidth="2" />
                    <polygon points="22,10 42,18 44,50 14,50" fill="#7c0a14" stroke="#d4af37" strokeWidth="2" />
                    <polygon points="48,4 72,44 48,48" fill="#faebb2" stroke="#d4af37" strokeWidth="1.5" />
                    <line x1="46" y1="2" x2="46" y2="52" stroke="#d4af37" strokeWidth="2.5" />
                  </g>
                </g>

                {/* GLOWING RED SABER HEART + BEACON AT TARAKAN DESTINATION */}
                <g ref={mapHeartRef} transform="translate(658, 352)">
                  <circle cx="0" cy="0" r="40" fill="#ff1a24" opacity="0.24" filter="url(#mapSaberGlow)" />
                  <path
                    d="M0 20 C-4 15 -26 2 -26 -13 C-26 -24 -17 -30 -8 -30 C-2 -30 0 -24 0 -24 C0 -24 2 -30 8 -30 C17 -30 26 -24 26 -13 C26 2 4 15 0 20 Z"
                    fill="#ff1a24"
                    stroke="#ffe4e6"
                    strokeWidth="2.2"
                    filter="url(#mapSaberGlow)"
                  />
                </g>

                {/* SPINNING ORNATE METALLIC GOLD & RED SABER COMPASS ROSE (100% inside mobile & desktop!) */}
                <g ref={compassRef} transform="translate(650, 785)">
                  <circle cx="0" cy="0" r="102" fill="#08080c" fillOpacity="0.85" stroke="#d4af37" strokeWidth="2.5" />
                  <circle cx="0" cy="0" r="88" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="4 4" />
                  <polygon points="0,-96 16,-16 96,0 16,16 0,96 -16,16 -96,0 -16,-16" fill="#d4af37" stroke="#060608" strokeWidth="1.5" />
                  <polygon points="0,-64 11,-11 64,0 11,11 0,64 -11,11 -64,0 -11,-11" fill="#ff1a24" transform="rotate(45)" />
                  <circle cx="0" cy="0" r="14" fill="#060608" stroke="#faebb2" strokeWidth="2" />
                </g>
              </svg>

              {/* "Save the Date" Calligraphy Header */}
              <div
                ref={mapTitleRef}
                className="relative z-20 pt-[10vh] sm:pt-[9vh] text-center px-6"
              >
                <div className="inline-flex flex-col items-center">
                  <div className="flex items-baseline gap-3">
                    <span className="u-font-script text-7xl sm:text-9xl text-gold-metallic leading-none drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]">
                      {cfg.act3.headlineTop}
                    </span>
                    <span className="u-font-editorial italic text-2xl sm:text-3xl text-[#ff3340]">
                      {cfg.act3.headlineMid}
                    </span>
                  </div>
                  <span className="-mt-4 sm:-mt-6 ml-14 u-font-script text-7xl sm:text-9xl text-gold-metallic leading-none drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]">
                    {cfg.act3.headlineBottom}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* MATHEMATICALLY LOCKED DIAGONAL RED SABER LASER BLADE (Rides exact Wipe 2 peel edge!) */}
          <svg
            ref={saberLaserSvgRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 w-full h-full z-50 overflow-visible"
          >
            <defs>
              <filter id="wipeSaberBloom" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="10" result="b1" />
                <feGaussianBlur stdDeviation="3" result="b2" />
                <feMerge>
                  <feMergeNode in="b1" />
                  <feMergeNode in="b2" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <line
              ref={saberLaserOuterRef}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="0%"
              stroke="#ff1a24"
              strokeWidth="12"
              strokeLinecap="round"
              filter="url(#wipeSaberBloom)"
            />
            <line
              ref={saberLaserCoreRef}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="0%"
              stroke="#ffe4e6"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* ================================================================
            MORPH CONTROLS HUD (ALWAYS ACCESSIBLE INSIDE STICKY STAGE)
           ================================================================ */}
        {/* Right-Side Vertical 4-Act Scrubber */}
        <aside
          aria-label="Morph Scene Navigation"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-2"
        >
          <div className="bg-[#08080c]/88 backdrop-blur-md border border-[#d4af37]/40 px-2.5 py-3 flex flex-col gap-2 shadow-[0_14px_35px_rgba(0,0,0,0.75)]">
            <span className="u-font-oswald text-[10px] tracking-[0.26em] text-[#d4af37] text-right border-b border-[#d4af37]/25 pb-1.5">
              MORPH {progressPct}%
            </span>
            {cfg.acts.map((act, idx) => {
              const isCurrent = idx === activeActIdx;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => jumpToRatio(act.scrollRatio)}
                  className={`group flex items-center justify-end gap-2 text-right transition-colors cursor-pointer ${
                    isCurrent ? 'text-[#faebb2]' : 'text-white/50 hover:text-[#faebb2]'
                  }`}
                >
                  <span className="u-font-oswald text-[10px] tracking-[0.2em] font-semibold">
                    {act.code} {act.label[locale]}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 transition-all ${
                      isCurrent
                        ? 'bg-[#ff1a24] shadow-[0_0_12px_#ff1a24] rotate-45 scale-110'
                        : 'bg-[#d4af37]/40 group-hover:bg-[#d4af37]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Bottom-Left Auto-Play Morph + Skip Controls */}
        <div className="absolute left-4 sm:left-6 bottom-4 sm:bottom-6 z-50 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAutoPlay}
            className={`saber-hover-btn inline-flex items-center gap-2 px-3.5 py-2 border u-font-oswald text-[11px] tracking-[0.22em] font-bold cursor-pointer ${
              autoPlaying
                ? 'bg-[#ff1a24] border-[#ffe4e6]/50 text-white shadow-[0_0_18px_rgba(255,26,36,0.8)]'
                : 'bg-[#08080c]/90 border-[#d4af37]/50 text-[#faebb2] hover:border-[#ff1a24]'
            }`}
          >
            {autoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoPlaying ? 'PAUSE MORPH' : 'AUTO-PLAY MORPH'}</span>
          </button>

          <button
            type="button"
            onClick={skipToHeroStudio}
            className="bg-[#08080c]/85 hover:bg-[#d4af37] hover:text-black border border-[#d4af37]/35 text-[#faebb2]/80 px-3 py-2 u-font-oswald text-[11px] tracking-[0.2em] transition-colors cursor-pointer"
          >
            SKIP ↓
          </button>
        </div>

        {/* Thin Bottom Live Scroll Progress Laser Line */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#d4af37]/15 z-50">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #d4af37 0%, #ff1a24 80%, #ffe4e6 100%)',
              boxShadow: '0 0 12px rgba(255,26,36,0.9)',
            }}
          />
        </div>
      </div>
    </section>
  );
}

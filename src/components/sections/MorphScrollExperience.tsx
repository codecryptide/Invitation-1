import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, ChevronsDown } from 'lucide-react';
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
  { x: 7, y: 8, s: 2.2 }, { x: 16, y: 14, s: 1.5 }, { x: 24, y: 7, s: 2.6 },
  { x: 33, y: 12, s: 1.4 }, { x: 42, y: 6, s: 2.0 }, { x: 54, y: 10, s: 2.4 },
  { x: 63, y: 6, s: 1.5 }, { x: 72, y: 13, s: 2.3 }, { x: 82, y: 8, s: 1.8 },
  { x: 91, y: 16, s: 2.4 }, { x: 11, y: 24, s: 1.6 }, { x: 22, y: 22, s: 2.1 },
  { x: 37, y: 27, s: 1.4 }, { x: 67, y: 24, s: 2.0 }, { x: 79, y: 25, s: 2.2 },
  { x: 89, y: 31, s: 1.5 }, { x: 14, y: 36, s: 1.8 }, { x: 76, y: 36, s: 1.6 },
  { x: 49, y: 19, s: 1.4 }, { x: 29, y: 34, s: 1.8 }, { x: 60, y: 32, s: 2.1 },
  { x: 85, y: 40, s: 1.5 }, { x: 20, y: 42, s: 1.4 },
];

/**
 * Exact 5-Act Watercolor Maritime Morph Scrollable Experience matching the attached reference video:
 * 1. Macro Pink-Turquoise-Cream-Gold Tenun Sail ("Kabar dari laut") -> Zoom-out to Pinisi Ship + Pastel Sunset + Waves + Seagull + "kami akan Menikah"
 * 2. Full-screen Mint-Turquoise & Soft-Lavender Watercolor Wave Wipe
 * 3. Billowing Cream Canvas Sail + Wooden Mast & Ropes + 2 Seagulls + Maroon "Bara & Setiani"
 * 4. 2.5D Rotating Vintage Parchment Map ("Save the Date") + Sailing Pinisi along Maroon Dashed Path + Spinning Compass + Heart
 * 5. Soft Sunlit Diagonal Page-Peel Wipe -> Starry Indigo Night Sky + Lighthouse Beam + Wooden Pier Lanterns + Nusantara Couple PNG + "SABTU · 17 Juli 2027 · Pantai TARAKAN"
 */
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

  // Wipe 1 ref
  const waveWipeRef = useRef<HTMLDivElement>(null);

  // Act 2 refs
  const act2Ref = useRef<HTMLDivElement>(null);
  const bird2TopRef = useRef<SVGSVGElement>(null);
  const bird2BotRef = useRef<SVGSVGElement>(null);
  const nameGroomRef = useRef<HTMLSpanElement>(null);
  const nameAmpRef = useRef<HTMLSpanElement>(null);
  const nameBrideRef = useRef<HTMLSpanElement>(null);
  const act2TagRef = useRef<HTMLParagraphElement>(null);

  // Act 3 refs
  const mapLayerRef = useRef<HTMLDivElement>(null);
  const mapCardRef = useRef<HTMLDivElement>(null);
  const mapTitleRef = useRef<HTMLDivElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);
  const mapShipRef = useRef<SVGGElement>(null);
  const compassRef = useRef<SVGGElement>(null);
  const mapHeartRef = useRef<SVGGElement>(null);
  const peelFoldOuterRef = useRef<SVGLineElement>(null);
  const peelFoldCoreRef = useRef<SVGLineElement>(null);
  const peelFoldSvgRef = useRef<SVGSVGElement>(null);

  // Act 4 refs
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

  // Gentle 2.5D mouse depth tilt on desktop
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
      cur.x += (target.x - cur.x) * 0.055;
      cur.y += (target.y - cur.y) * 0.055;
      if (stage25dRef.current) {
        stage25dRef.current.style.transform = `rotateY(${(cur.x * 2.1).toFixed(2)}deg) rotateX(${(-cur.y * 1.5).toFixed(2)}deg)`;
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

  // Master GSAP ScrollTrigger Morph Timeline (0 -> 100)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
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
        const tiltDeg = Math.max(-14, Math.min(14, ((angleRad * 180) / Math.PI) * 0.25));
        mapShipRef.current.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${tiltDeg.toFixed(1)})`
        );
      };

      const updateDiagonalPeel = () => {
        if (!mapLayerRef.current) return;
        const v = peelProxy.p;
        if (v <= 0.1) {
          mapLayerRef.current.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
          if (peelFoldSvgRef.current) peelFoldSvgRef.current.style.opacity = '0';
          return;
        }
        if (v >= 99.9) {
          mapLayerRef.current.style.clipPath = 'polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%)';
          if (peelFoldSvgRef.current) peelFoldSvgRef.current.style.opacity = '0';
          return;
        }
        const d = v * 2;
        const topX = Math.min(100, d);
        const rightY = Math.max(0, d - 100);
        const leftY = Math.min(100, d);
        const bottomX = Math.max(0, d - 100);

        mapLayerRef.current.style.clipPath = `polygon(${topX}% ${rightY}%, 100% ${rightY}%, 100% 100%, ${bottomX}% 100%, ${bottomX}% ${leftY}%)`;

        // Soft warm luminous page-fold light edge matching 00:19.5 of the video!
        if (peelFoldSvgRef.current && peelFoldOuterRef.current && peelFoldCoreRef.current) {
          peelFoldSvgRef.current.style.opacity = String(
            Math.min(1, Math.sin((v / 100) * Math.PI) * 1.35)
          );
          const x1 = `${topX}%`;
          const y1 = `${rightY}%`;
          const x2 = `${bottomX}%`;
          const y2 = `${leftY}%`;
          peelFoldOuterRef.current.setAttribute('x1', x1);
          peelFoldOuterRef.current.setAttribute('y1', y1);
          peelFoldOuterRef.current.setAttribute('x2', x2);
          peelFoldOuterRef.current.setAttribute('y2', y2);
          peelFoldCoreRef.current.setAttribute('x1', x1);
          peelFoldCoreRef.current.setAttribute('y1', y1);
          peelFoldCoreRef.current.setAttribute('x2', x2);
          peelFoldCoreRef.current.setAttribute('y2', y2);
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
        rotateX: 14,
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

      // === ACT 1 (0 -> 21): Macro Woven Tenun Zoom-Out -> Pinisi Ship & "kami akan Menikah" ===
      tl.to(openingTitleRef.current, { opacity: 0, y: -28, scale: 0.94, duration: 5.2 }, 0.5)
        .to(macroBackdropRef.current, { scale: 0.36, opacity: 0, duration: 8.5, ease: 'power2.inOut' }, 0)
        .to(vesselGroupRef.current, { scale: 1, yPercent: 0, duration: 11, ease: 'power2.out' }, 0)
        .to(waveBackRef.current, { xPercent: -6, duration: 20 }, 0)
        .to(waveFrontRef.current, { xPercent: 7, duration: 20 }, 0)
        .to(bird1Ref.current, { xPercent: 68, yPercent: 18, opacity: 1, duration: 11 }, 8.5)
        .to(announcePreRef.current, { opacity: 1, y: 0, duration: 3.2, ease: 'power2.out' }, 10.5)
        .to(announceMainRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 4.8, ease: 'power1.inOut' }, 12);

      // === WIPE 1 (20 -> 29.5): Full-Screen Watercolor Mint & Lavender Wave Surge ===
      tl.to(waveWipeRef.current, { yPercent: -8, duration: 4.5, ease: 'power2.inOut' }, 20)
        .set(act1Ref.current, { opacity: 0 }, 24.5)
        .set(act2Ref.current, { opacity: 1 }, 24.5)
        .to(waveWipeRef.current, { yPercent: 115, duration: 4.8, ease: 'power2.inOut' }, 25);

      // === ACT 2 (26 -> 47): Cream Billowing Sail + 2 Seagulls + Maroon "Bara & Setiani" ===
      tl.to(bird2TopRef.current, { xPercent: 52, yPercent: -14, opacity: 1, duration: 19 }, 27)
        .to(bird2BotRef.current, { xPercent: -50, yPercent: -8, opacity: 0.95, duration: 19 }, 28)
        .to(nameGroomRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 5.5, ease: 'power1.inOut' }, 29.5)
        .to(nameAmpRef.current, { opacity: 1, scale: 1, duration: 3, ease: 'back.out(1.7)' }, 34)
        .to(nameBrideRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 6, ease: 'power1.inOut' }, 36.5)
        .to(act2TagRef.current, { opacity: 1, y: 0, duration: 3.5 }, 41);

      // === ACT 3 (45 -> 73): 2.5D Rotating Vintage Parchment Map ("Save the Date") ===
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
        .to(routePathRef.current, { strokeDashoffset: 0, duration: 14, ease: 'power1.inOut' }, 55)
        .to(routeProxy, { p: 1, duration: 14, ease: 'power1.inOut', onUpdate: updateShipAlongRoute }, 55)
        .to(compassRef.current, { rotation: 165, transformOrigin: 'center center', duration: 22 }, 51)
        .to(mapHeartRef.current, { scale: 1, opacity: 1, duration: 3.5, ease: 'back.out(2.2)' }, 68.5);

      // === WIPE 2 (73 -> 81): Luminous Diagonal Page-Peel Fold into Starlit Pier ===
      tl.set(act4Ref.current, { opacity: 1 }, 72.5)
        .to(peelProxy, { p: 100, duration: 8.5, ease: 'power2.inOut', onUpdate: updateDiagonalPeel }, 73)
        .set(mapLayerRef.current, { opacity: 0 }, 81.6);

      // === ACT 4 (76 -> 100): Starlit Indigo Night Pier Finale ("SABTU · 17 Juli 2027 · Pantai TARAKAN") ===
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

  const skipToDetails = () => {
    stopAutoPlay();
    const el = document.getElementById('fv');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isDarkAct = activeActIdx === 3;

  return (
    <section
      id="morph"
      ref={trackRef}
      style={{ height: `${cfg.trackHeightVh}vh` }}
      className="relative w-full bg-[#faf5eb]"
      aria-label="Kabar Dari Laut — Scrollable Wedding Morph Journey"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden stage-25d bg-[#faf5eb] select-none">
        <div ref={stage25dRef} className="plane-25d relative w-full h-full">
          {/* ================================================================
              ACT 1: WOVEN TENUN SAIL ZOOM-OUT -> PINISI SHIP + PASTEL SUNSET SKY + WAVES
             ================================================================ */}
          <div
            ref={act1Ref}
            className="absolute inset-0 overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #d7c3da 0%, #eccac4 36%, #f8ddca 64%, #fcf2e0 84%, #eef7f4 100%)',
            }}
          >
            {/* Soft Watercolor Fluffy Clouds & Distant Tiny Birds in Pastel Sky */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 500"
              preserveAspectRatio="xMidYMin slice"
              className="pointer-events-none absolute inset-x-0 top-0 w-full h-[55%] opacity-85"
            >
              <g fill="#ffffff" fillOpacity="0.65">
                <ellipse cx="260" cy="145" rx="95" ry="28" />
                <ellipse cx="310" cy="135" rx="68" ry="26" />
                <ellipse cx="220" cy="150" rx="56" ry="20" />
                <ellipse cx="1090" cy="195" rx="115" ry="30" />
                <ellipse cx="1155" cy="182" rx="76" ry="26" />
              </g>
              {/* Tiny distant horizon birds on left matching 00:07 */}
              <g stroke="#7a5e5c" strokeWidth="2.2" fill="none" opacity="0.6">
                <path d="M180 280 Q190 272 200 280 Q210 272 220 280" />
                <path d="M235 305 Q243 299 251 305 Q259 299 267 305" />
                <path d="M145 318 Q152 312 159 318 Q166 312 173 318" />
              </g>
            </svg>

            {/* Flying Seagull Act 1 (White Wings & Slate Gray Tips matching video) */}
            <svg
              ref={bird1Ref}
              aria-hidden="true"
              viewBox="0 0 150 75"
              className="pointer-events-none absolute top-[10%] left-[12%] w-24 sm:w-36 h-auto z-20 drop-shadow-[0_4px_10px_rgba(92,72,76,0.18)]"
            >
              <path
                d="M10 24 Q38 2 72 32 Q104 6 140 20 Q108 26 78 44 Q68 50 58 44 Q34 26 10 24 Z"
                fill="#ffffff"
                stroke="#6b6369"
                strokeWidth="2.2"
              />
              <path d="M10 24 Q24 14 40 20 L30 28 Z M140 20 Q124 12 108 22 L118 28 Z" fill="#5e5961" />
              <path d="M58 42 L78 42 L70 50 Z" fill="#d99a54" />
            </svg>

            {/* "kami akan Menikah" Deep Maroon Calligraphy Reveal */}
            <div className="pointer-events-none absolute inset-x-0 top-[15%] sm:top-[14%] z-20 text-center px-5">
              <p
                ref={announcePreRef}
                className="u-font-serif italic text-2xl sm:text-3xl tracking-[0.06em] text-[#7b1831]"
              >
                {cfg.act1.announcePre[locale]}
              </p>
              <h2
                ref={announceMainRef}
                className="u-font-script text-6xl sm:text-8xl md:text-[108px] leading-[1.06] text-[#7b1831] drop-shadow-[0_3px_14px_rgba(255,250,240,0.85)] mt-0.5"
              >
                {cfg.act1.announceMain[locale]}
              </h2>
            </div>

            {/* ZOOM-OUT PINISI SHIP + WOVEN PINK-TURQUOISE-CREAM-GOLD SAIL */}
            <div
              ref={vesselGroupRef}
              className="absolute inset-0 flex items-end justify-center pb-[12vh] sm:pb-[10vh] z-10"
            >
              <svg
                viewBox="0 0 960 660"
                className="w-[106vw] sm:w-[82vw] max-w-[920px] h-auto overflow-visible drop-shadow-[0_14px_24px_rgba(74,56,48,0.22)]"
              >
                <defs>
                  {/* EXACT VIDEO TENUN PLAID PATTERN: Coral Pink + Seafoam Turquoise + Warm Cream + Gold Thread */}
                  <pattern
                    id="videoTenunSail"
                    width="58"
                    height="58"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="58" height="58" fill="#f7f0e2" />
                    <rect x="0" y="0" width="22" height="58" fill="#ea8a92" />
                    <rect x="34" y="0" width="16" height="58" fill="#46bdb6" />
                    <rect x="0" y="14" width="58" height="16" fill="#46bdb6" opacity="0.62" />
                    <rect x="0" y="40" width="58" height="10" fill="#ea8a92" opacity="0.58" />
                    {/* Woven Gold Thread Lines & Traditional Motif */}
                    <line x1="22" y1="0" x2="22" y2="58" stroke="#c99c4d" strokeWidth="2" />
                    <line x1="25" y1="0" x2="25" y2="58" stroke="#f2d48f" strokeWidth="1" />
                    <line x1="34" y1="0" x2="34" y2="58" stroke="#c99c4d" strokeWidth="1.8" />
                    <line x1="50" y1="0" x2="50" y2="58" stroke="#c99c4d" strokeWidth="1.8" />
                    <line x1="0" y1="14" x2="58" y2="14" stroke="#c99c4d" strokeWidth="1.5" />
                    <line x1="0" y1="30" x2="58" y2="30" stroke="#c99c4d" strokeWidth="1.5" />
                    <polygon points="11,17 17,22 11,27 5,22" fill="none" stroke="#f7f0e2" strokeWidth="1.1" />
                    <polygon points="42,41 47,45 42,49 37,45" fill="none" stroke="#f7f0e2" strokeWidth="1.1" />
                  </pattern>
                  <linearGradient id="clothPleatShade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6b4b3e" stopOpacity="0.28" />
                    <stop offset="28%" stopColor="#ffffff" stopOpacity="0.18" />
                    <stop offset="54%" stopColor="#6b4b3e" stopOpacity="0.16" />
                    <stop offset="78%" stopColor="#ffffff" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#6b4b3e" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="woodHull" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6f4628" />
                    <stop offset="50%" stopColor="#9d6b42" />
                    <stop offset="100%" stopColor="#5e3a20" />
                  </linearGradient>
                </defs>

                {/* Right Coastal Palm Trees & Wooden Stilt House (matching 00:05-00:08) */}
                <g transform="translate(650, 260)">
                  <path d="M120 265 Q105 162 72 82" stroke="#85654b" strokeWidth="12" fill="none" />
                  <path
                    d="M72 82 Q22 54 -10 92 M72 82 Q34 30 6 44 M72 82 Q84 22 128 38 M72 82 Q120 55 154 88 M72 82 Q96 92 122 132"
                    stroke="#708469"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path d="M190 265 Q182 186 164 116" stroke="#85654b" strokeWidth="9" fill="none" />
                  <path
                    d="M164 116 Q124 92 104 126 M164 116 Q150 72 194 80 M164 116 Q206 96 234 128"
                    stroke="#7c9174"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Wooden Coastal Stilt House */}
                  <polygon points="36,214 130,174 212,214" fill="#a28365" stroke="#664b35" strokeWidth="2.5" />
                  <rect x="54" y="214" width="138" height="52" fill="#bfa182" stroke="#664b35" strokeWidth="2" />
                  <rect x="82" y="226" width="24" height="24" fill="#6b503b" />
                  <rect x="136" y="226" width="24" height="24" fill="#6b503b" />
                </g>

                {/* PINISI MASTS & RIGGING */}
                <line x1="276" y1="108" x2="276" y2="490" stroke="#7c5334" strokeWidth="8" />
                <line x1="566" y1="84" x2="566" y2="495" stroke="#7c5334" strokeWidth="9" />
                <line x1="276" y1="114" x2="78" y2="435" stroke="#7c5334" strokeWidth="1.8" opacity="0.7" />
                <line x1="566" y1="90" x2="790" y2="430" stroke="#7c5334" strokeWidth="2" opacity="0.75" />
                <line x1="276" y1="120" x2="566" y2="95" stroke="#7c5334" strokeWidth="1.8" opacity="0.7" />

                {/* Colorful Festive Maritime Pennant Flags matching video! */}
                <g>
                  <polygon points="566,86 528,74 534,94" fill="#d94e5a" />
                  <polygon points="276,110 242,100 248,118" fill="#42b9b2" />
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const colors = ['#e8848c', '#f2cf7e', '#42b9b2', '#9b8ec7', '#e8848c', '#f7f0e2'];
                    return (
                      <polygon
                        key={i}
                        points={`${566 - i * 26},${106 + i * 28} ${546 - i * 26},${118 + i * 28} ${560 - i * 26},${126 + i * 28}`}
                        fill={colors[i % colors.length]}
                        stroke="#7a5a44"
                        strokeWidth="1"
                      />
                    );
                  })}
                </g>

                {/* Rear Tenun Sail */}
                <polygon
                  points="196,232 320,256 336,448 158,448"
                  fill="url(#videoTenunSail)"
                  stroke="#7c5334"
                  strokeWidth="2.5"
                />
                <polygon points="196,232 320,256 336,448 158,448" fill="url(#clothPleatShade)" />

                {/* Cream Canvas Upper & Forward Jib Sails */}
                <polygon points="276,120 330,248 192,226" fill="#f7f0e2" stroke="#8a6849" strokeWidth="2.2" />
                <polygon points="566,96 638,236 424,200" fill="#f9f3e6" stroke="#8a6849" strokeWidth="2.2" />
                <polygon points="572,188 785,420 598,426" fill="#f5ebda" stroke="#8a6849" strokeWidth="2.2" />

                {/* HERO CENTERPIECE WOVEN TENUN SAIL */}
                <path
                  d="M424 198 L618 238 Q634 345 648 456 L362 456 Q390 332 424 198 Z"
                  fill="url(#videoTenunSail)"
                  stroke="#7c5334"
                  strokeWidth="3"
                />
                <path
                  d="M424 198 L618 238 Q634 345 648 456 L362 456 Q390 332 424 198 Z"
                  fill="url(#clothPleatShade)"
                />
                <line x1="418" y1="196" x2="624" y2="239" stroke="#5e3a20" strokeWidth="6" strokeLinecap="round" />

                {/* Wooden Ornate Pinisi Hull */}
                <path
                  d="M115 430 L645 450 L795 405 L725 495 Q440 538 148 504 Z"
                  fill="url(#woodHull)"
                  stroke="#4a2c17"
                  strokeWidth="3"
                />
                <path d="M135 462 Q435 494 748 454" stroke="#f2d48f" strokeWidth="3" fill="none" />
                <path d="M150 480 Q440 510 726 474" stroke="#5e3a20" strokeWidth="2" fill="none" />
              </svg>
            </div>

            {/* 2.5D PARALLAX WATERCOLOR MINT-TURQUOISE & LAVENDER WAVES (matching 00:05–00:09!) */}
            <svg
              ref={waveBackRef}
              aria-hidden="true"
              viewBox="0 0 1600 280"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-[8%] bottom-[4vh] w-[116%] h-[24vh] z-10"
            >
              <path
                d="M0 150 Q120 30 260 115 T560 85 T880 120 T1220 75 T1600 125 L1600 280 L0 280 Z"
                fill="#c7bce8"
                stroke="#4a7772"
                strokeWidth="3"
              />
              <path
                d="M0 185 Q140 80 300 150 T640 120 T980 165 T1340 115 T1600 160 L1600 280 L0 280 Z"
                fill="#88e0cb"
                stroke="#436e69"
                strokeWidth="2.8"
              />
            </svg>

            <svg
              ref={waveFrontRef}
              aria-hidden="true"
              viewBox="0 0 1600 280"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-[8%] bottom-0 w-[116%] h-[22vh] z-20"
            >
              <path
                d="M0 115 Q140 12 310 105 T640 62 T980 115 T1320 52 T1600 110 L1600 280 L0 280 Z"
                fill="#5cc6bc"
                stroke="#3d6661"
                strokeWidth="3"
              />
              <path
                d="M0 155 Q160 68 340 145 T700 100 T1060 150 T1400 90 T1600 142 L1600 280 L0 280 Z"
                fill="#f6fbf9"
                stroke="#4a7772"
                strokeWidth="2.5"
              />
              <path
                d="M0 198 Q180 128 380 190 T760 152 T1140 196 T1600 175 L1600 280 L0 280 Z"
                fill="#a3e7d2"
                stroke="#4a7772"
                strokeWidth="2.2"
              />
            </svg>

            {/* FULL-BLEED MACRO WOVEN TENUN CURTAIN (Exact 00:00 opening fabric!) */}
            <div
              ref={macroBackdropRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-25 overflow-hidden"
            >
              <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <defs>
                  <pattern id="macroTenunFull" width="110" height="110" patternUnits="userSpaceOnUse">
                    <rect width="110" height="110" fill="#f7f0e2" />
                    <rect x="0" y="0" width="38" height="110" fill="#ec8b93" />
                    <rect x="60" y="0" width="32" height="110" fill="#44bbb4" />
                    <rect x="0" y="24" width="110" height="28" fill="#44bbb4" opacity="0.6" />
                    <rect x="0" y="72" width="110" height="20" fill="#ec8b93" opacity="0.56" />
                    {/* Authentic Gold Woven Threads */}
                    <line x1="38" y1="0" x2="38" y2="110" stroke="#c99c4d" strokeWidth="3.5" />
                    <line x1="43" y1="0" x2="43" y2="110" stroke="#f0d188" strokeWidth="1.5" />
                    <line x1="60" y1="0" x2="60" y2="110" stroke="#c99c4d" strokeWidth="3" />
                    <line x1="92" y1="0" x2="92" y2="110" stroke="#c99c4d" strokeWidth="3" />
                    <line x1="0" y1="24" x2="110" y2="24" stroke="#c99c4d" strokeWidth="2.4" />
                    <line x1="0" y1="52" x2="110" y2="52" stroke="#c99c4d" strokeWidth="2.4" />
                    <line x1="0" y1="72" x2="110" y2="72" stroke="#c99c4d" strokeWidth="2" />
                    <polygon points="19,29 29,38 19,47 9,38" fill="none" stroke="#f7f0e2" strokeWidth="1.8" />
                    <polygon points="76,75 85,82 76,89 67,82" fill="none" stroke="#f7f0e2" strokeWidth="1.8" />
                  </pattern>
                  <linearGradient id="tenunCurtainDrape" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5c3e32" stopOpacity="0.34" />
                    <stop offset="16%" stopColor="#ffffff" stopOpacity="0.16" />
                    <stop offset="34%" stopColor="#5c3e32" stopOpacity="0.26" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.18" />
                    <stop offset="66%" stopColor="#5c3e32" stopOpacity="0.24" />
                    <stop offset="84%" stopColor="#ffffff" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#5c3e32" stopOpacity="0.34" />
                  </linearGradient>
                </defs>
                <rect width="800" height="1000" fill="url(#macroTenunFull)" />
                <rect width="800" height="1000" fill="url(#tenunCurtainDrape)" />
              </svg>
            </div>

            {/* OPENING MACRO TITLE ("Kabar dari laut" exact 00:00 white-outlined maroon calligraphy!) */}
            <div
              ref={openingTitleRef}
              className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6"
            >
              {guestName && (
                <span className="mb-4 inline-block rounded-full bg-[#faf5eb]/92 border border-[#c99c4d] px-5 py-1.5 u-font-serif font-semibold text-sm tracking-[0.08em] text-[#7b1831] shadow-md">
                  Kepada Yth. {guestName}
                </span>
              )}
              <h1
                className="u-font-script text-6xl sm:text-8xl md:text-[116px] leading-tight text-[#7b1831]"
                style={{
                  WebkitTextStroke: '2px #fffaf0',
                  paintOrder: 'stroke fill',
                  textShadow: '0 6px 24px rgba(123, 24, 49, 0.28), 0 0 18px rgba(255, 250, 240, 0.95)',
                }}
              >
                {cfg.act1.openingTitle[locale]}
              </h1>
              <p className="mt-5 rounded-full bg-[#faf5eb]/90 border border-[#c99c4d]/70 px-6 py-2 u-font-body text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#7b1831] shadow-sm">
                {cfg.act1.scrollHint[locale]}
              </p>
            </div>
          </div>

          {/* ================================================================
              ACT 2: BILLOWING CREAM CANVAS SAIL + MAST + 2 SEAGULLS + MAROON "Bara & Setiani"
             ================================================================ */}
          <div
            ref={act2Ref}
            className="absolute inset-0 overflow-hidden"
            style={{
              background:
                'linear-gradient(155deg, #f8f1e3 0%, #f1e5ce 52%, #e6d5b8 84%, #69cbc2 100%)',
            }}
          >
            {/* Cream Canvas Sail Seams, Wooden Mast & Rope Rigging (exact 00:11-00:13 look!) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              {/* Soft Turquoise Sea Peek at Bottom Right */}
              <polygon points="1160,900 1440,700 1440,900" fill="#6ac9c1" opacity="0.85" />
              <line x1="1160" y1="900" x2="1440" y2="700" stroke="#7c5638" strokeWidth="4" />
              {/* Diagonal Canvas Sail Folds */}
              <path d="M180 0 Q580 390 1240 0" fill="none" stroke="#c7b08e" strokeWidth="2.5" opacity="0.7" />
              <path d="M140 170 Q680 560 1440 220" fill="none" stroke="#cfb896" strokeWidth="2" opacity="0.65" />
              <path d="M120 430 Q740 760 1440 500" fill="none" stroke="#c7b08e" strokeWidth="2.2" opacity="0.65" />
              {/* Left Wooden Mast & Braided Brown Rope Rigging */}
              <rect x="28" y="0" width="24" height="900" fill="#8b6242" stroke="#5c3d25" strokeWidth="2.5" />
              <line x1="76" y1="0" x2="114" y2="900" stroke="#785438" strokeWidth="3" />
              <line x1="106" y1="0" x2="154" y2="900" stroke="#966e4d" strokeWidth="2.4" />
              <line x1="138" y1="0" x2="180" y2="900" stroke="#785438" strokeWidth="1.8" opacity="0.7" />
            </svg>

            {/* Two Gliding White & Gray Seagulls */}
            <svg
              ref={bird2TopRef}
              aria-hidden="true"
              viewBox="0 0 150 75"
              className="pointer-events-none absolute top-[18%] left-[24%] w-28 sm:w-40 h-auto z-20 drop-shadow-[0_6px_12px_rgba(92,72,62,0.18)]"
            >
              <path
                d="M8 28 Q38 4 74 34 Q108 6 144 24 Q110 30 80 48 Q68 54 60 48 Q34 28 8 28 Z"
                fill="#ffffff"
                stroke="#6b6369"
                strokeWidth="2.2"
              />
              <path d="M8 28 Q22 18 38 24 L28 32 Z M144 24 Q128 16 112 26 L122 32 Z" fill="#5e5961" />
              <path d="M62 42 L82 42 L72 52 Z" fill="#d99a54" />
            </svg>

            <svg
              ref={bird2BotRef}
              aria-hidden="true"
              viewBox="0 0 150 75"
              className="pointer-events-none absolute bottom-[16%] right-[22%] w-24 sm:w-36 h-auto z-20 drop-shadow-[0_6px_12px_rgba(92,72,62,0.18)]"
            >
              <path
                d="M8 28 Q38 4 74 34 Q108 6 144 24 Q110 30 80 48 Q68 54 60 48 Q34 28 8 28 Z"
                fill="#ffffff"
                stroke="#6b6369"
                strokeWidth="2.2"
              />
              <path d="M8 28 Q22 18 38 24 L28 32 Z M144 24 Q128 16 112 26 L122 32 Z" fill="#5e5961" />
            </svg>

            {/* Centerpiece Deep Maroon Calligraphy "Bara & Setiani" */}
            <div className="relative z-20 w-full h-full flex flex-col items-center justify-center text-center px-6">
              <span
                ref={nameGroomRef}
                className="block u-font-script text-7xl sm:text-9xl md:text-[134px] leading-[0.98] text-[#7b1831] drop-shadow-[0_3px_12px_rgba(255,250,240,0.8)]"
              >
                {cfg.act2.groomName}
              </span>

              <span
                ref={nameAmpRef}
                className="block my-1 sm:my-2 u-font-serif italic text-5xl sm:text-6xl text-[#c99c4d]"
              >
                &amp;
              </span>

              <span
                ref={nameBrideRef}
                className="block u-font-script text-7xl sm:text-9xl md:text-[134px] leading-[1.02] text-[#7b1831] drop-shadow-[0_3px_12px_rgba(255,250,240,0.8)]"
              >
                {cfg.act2.brideName}
              </span>

              <p
                ref={act2TagRef}
                className="mt-6 u-font-serif italic text-base sm:text-xl tracking-[0.08em] text-[#6b4d42] border-y border-[#c99c4d]/55 py-2 px-6"
              >
                {cfg.act2.tagline[locale]}
              </p>
            </div>
          </div>

          {/* ================================================================
              WIPE 1: FULL-SCREEN WATERCOLOR MINT, TURQUOISE & LAVENDER WAVE CURTAIN (00:09.5)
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
                d="M0 140 Q180 10 360 125 T720 75 T1080 135 T1440 65 L1440 1000 L0 1000 Z"
                fill="#c8bce8"
                stroke="#43706a"
                strokeWidth="4"
              />
              <path
                d="M0 280 Q200 140 420 250 T840 200 T1220 270 T1440 210 L1440 1000 L0 1000 Z"
                fill="#8be1cc"
                stroke="#3c6762"
                strokeWidth="4"
              />
              <path
                d="M0 440 Q170 300 370 420 T780 360 T1160 430 T1440 380 L1440 1000 L0 1000 Z"
                fill="#56c3b9"
                stroke="#355d59"
                strokeWidth="3.5"
              />
              <path
                d="M0 620 Q220 490 460 605 T920 545 T1440 615 L1440 1000 L0 1000 Z"
                fill="#f4fbf9"
                stroke="#43706a"
                strokeWidth="3.5"
              />
              <path
                d="M0 780 Q200 690 420 770 T860 725 T1440 780 L1440 1000 L0 1000 Z"
                fill="#9ae4d0"
                stroke="#43706a"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/* ================================================================
              ACT 4 (UNDERNEATH ACT 3): STARLIT INDIGO NIGHT PIER FINALE
              Exact 00:20–00:25: Indigo-Violet Starry Sky + White Lighthouse Beam +
              Teal Reflective Sea + Wooden Pier + Warm Lanterns + Nusantara Couple PNG!
             ================================================================ */}
          <div
            ref={act4Ref}
            className="absolute inset-0 z-30 overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #211a44 0%, #372b6b 34%, #56458a 54%, #1f4f5c 70%, #153642 100%)',
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              <defs>
                <radialGradient id="lighthouseWarmHalo" cx="88%" cy="56%" r="28%">
                  <stop offset="0%" stopColor="#fffaf0" stopOpacity="0.98" />
                  <stop offset="35%" stopColor="#f5e6c8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#372b6b" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="lighthouseBeamSoft" x1="1" y1="0.5" x2="0" y2="0.5">
                  <stop offset="0%" stopColor="#fffdf5" stopOpacity="0.88" />
                  <stop offset="36%" stopColor="#f7ecd2" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="woodPierDeck" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b38862" />
                  <stop offset="100%" stopColor="#775336" />
                </linearGradient>
              </defs>

              {/* Soft Watercolor Starry Night Twinkles */}
              {STAR_COORDS.map((st, idx) => (
                <circle
                  key={idx}
                  cx={(st.x / 100) * 1440}
                  cy={(st.y / 100) * 900}
                  r={st.s}
                  fill="#fffaf0"
                  opacity={idx % 2 === 0 ? 0.92 : 0.6}
                />
              ))}

              {/* Sweeping White Lighthouse Glow & Volumetric Beam */}
              <circle cx="1267" cy="512" r="260" fill="url(#lighthouseWarmHalo)" />
              <polygon
                ref={lighthouseBeamRef}
                points="1267,512 180,315 180,505"
                fill="url(#lighthouseBeamSoft)"
              />

              {/* Reflective Night Sea */}
              <rect x="0" y="572" width="1440" height="328" fill="#1e4b58" />
              <line x1="0" y1="572" x2="1440" y2="572" stroke="#f7eed9" strokeWidth="1.5" opacity="0.45" />

              {/* Soft Pale Moonlight & Lantern Ripples on Water */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <line
                  key={i}
                  x1={1010 - i * 42}
                  y1={596 + i * 26}
                  x2={1330 - i * 24}
                  y2={596 + i * 26}
                  stroke="#fff5d6"
                  strokeWidth={2.6 - i * 0.25}
                  opacity={0.55 - i * 0.06}
                />
              ))}

              {/* Distant Pinisi Ship on Left Horizon (matching 00:21!) */}
              <g transform="translate(110, 505) scale(0.35)" opacity="0.88">
                <path d="M40 175 L340 175 L390 140 L350 205 L70 205 Z" fill="#6f4a2e" stroke="#f2d48f" strokeWidth="2.5" />
                <polygon points="150,40 245,70 250,170 130,170" fill="#e8b896" stroke="#855a3b" strokeWidth="2.5" />
                <polygon points="265,30 355,155 268,165" fill="#f7e3c6" stroke="#855a3b" strokeWidth="2.5" />
              </g>

              {/* Right Headland & Classic White Stone Lighthouse */}
              <path d="M1130 574 Q1240 526 1440 544 L1440 582 L1110 582 Z" fill="#1c2734" />
              <polygon points="1256,554 1278,554 1274,498 1260,498" fill="#f7f0e2" stroke="#5b5466" strokeWidth="2" />
              <rect x="1258" y="492" width="18" height="8" fill="#7b1831" />
              <circle cx="1267" cy="496" r="7" fill="#fffdf5" />

              {/* 2.5D PERSPECTIVE WARM WOODEN PIER */}
              <polygon
                points="585,610 855,610 1070,900 370,900"
                fill="url(#woodPierDeck)"
                stroke="#4e3522"
                strokeWidth="3"
              />
              {[638, 668, 704, 746, 796, 852].map((yPos, idx) => {
                const spread = 135 + idx * 38;
                return (
                  <line
                    key={yPos}
                    x1={720 - spread}
                    y1={yPos}
                    x2={720 + spread}
                    y2={yPos}
                    stroke="#5a3c26"
                    strokeOpacity="0.48"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Wooden Pier Posts & Glowing Golden Lanterns */}
              {[
                { x: 560, y: 650, s: 0.7 },
                { x: 880, y: 650, s: 0.7 },
                { x: 470, y: 760, s: 1 },
                { x: 970, y: 760, s: 1 },
              ].map((post, idx) => (
                <g key={idx}>
                  <rect
                    x={post.x - 8 * post.s}
                    y={post.y - 38 * post.s}
                    width={16 * post.s}
                    height={76 * post.s}
                    fill="#6c492f"
                    stroke="#3d2718"
                    strokeWidth="2"
                  />
                  <circle cx={post.x} cy={post.y - 44 * post.s} r={12 * post.s} fill="#ffdf8a" opacity="0.96" />
                  <circle cx={post.x} cy={post.y - 44 * post.s} r={30 * post.s} fill="#ffcf70" opacity="0.26" />
                </g>
              ))}
            </svg>

            {/* STAGGERED WHITE SERIF TYPOGRAPHY ("SABTU · 17 Juli 2027 · Pantai TARAKAN") */}
            <div className="relative z-20 pt-[10vh] sm:pt-[9vh] text-center px-5">
              <p
                ref={finaleDayRef}
                className="u-font-serif text-base sm:text-lg tracking-[0.42em] text-[#fffaf0]/90 font-semibold uppercase"
              >
                {cfg.act4.day[locale]}
              </p>

              <h2
                ref={finaleDateRef}
                className="mt-1 u-font-serif font-semibold text-4xl sm:text-6xl md:text-7xl tracking-[0.04em] text-[#fffaf0] drop-shadow-[0_4px_20px_rgba(24,18,52,0.7)]"
              >
                {cfg.act4.date[locale]}
              </h2>

              <div className="mx-auto my-3 w-36 h-[1.5px] bg-gradient-to-r from-transparent via-[#f2d48f] to-transparent" />

              <div ref={finaleVenueRef}>
                <p className="u-font-serif italic text-xl sm:text-2xl text-[#fffaf0]/90">
                  {cfg.act4.venuePre[locale]}
                </p>
                <p className="u-font-serif font-bold text-2xl sm:text-4xl tracking-[0.28em] text-[#fffaf0]">
                  {cfg.act4.venueMain}
                </p>
              </div>
            </div>

            {/* BARA & SETIANI NUSANTARA TRANSPARENT PNG COUPLE ON THE WOODEN PIER! */}
            <div
              ref={finaleCoupleRef}
              className="pointer-events-none absolute inset-x-0 bottom-[13vh] sm:bottom-[5vh] flex justify-center z-20"
            >
              <img
                src={assetUrl(activeHeroTheme.couplePng || cfg.act4.finaleCouplePng)}
                alt="Bara & Setiani di Dermaga Pantai Tarakan"
                className="h-[40svh] sm:h-[52svh] w-auto object-contain object-bottom"
                style={{
                  filter: 'drop-shadow(0 16px 26px rgba(15, 16, 36, 0.7))',
                }}
              />
            </div>

            {/* Continue Down CTA (cleanly above mobile bottom controls!) */}
            <div
              ref={finaleCtaRef}
              className="absolute inset-x-0 bottom-16 sm:bottom-6 z-30 flex justify-center px-4"
            >
              <button
                type="button"
                onClick={skipToDetails}
                className="maritime-btn inline-flex items-center gap-2.5 rounded-full bg-[#faf5eb]/95 hover:bg-[#7b1831] border border-[#c99c4d] text-[#7b1831] hover:text-[#faf5eb] px-6 py-2.5 u-font-body text-xs tracking-[0.18em] uppercase font-bold shadow-xl cursor-pointer"
              >
                <span>{cfg.act4.continueCta[locale]}</span>
                <ChevronsDown className="w-4 h-4 animate-bounce" />
              </button>
            </div>
          </div>

          {/* ================================================================
              ACT 3 (ABOVE ACT 4 FOR DIAGONAL PEEL):
              VINTAGE PARCHMENT NAUTICAL MAP ("Save the Date" + Ship + Compass + Heart)
             ================================================================ */}
          <div
            ref={mapLayerRef}
            className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
          >
            <div
              ref={mapCardRef}
              className="relative w-full h-full bg-[#f4ebd9] border-4 border-[#d6c29f] overflow-hidden shadow-[0_24px_65px_rgba(62,48,36,0.35)]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 48%, #fbf5e8 0%, #f1e5ce 68%, #e3d3b4 100%)',
              }}
            >
              <svg
                viewBox="0 0 900 1000"
                preserveAspectRatio="xMidYMid meet"
                className="absolute inset-0 w-full h-full"
              >
                {/* Vintage Nautical Grid & Compass Rhumb Lines */}
                {[120, 240, 360, 480, 600, 720, 840].map((pos) => (
                  <g key={pos} opacity="0.22">
                    <line x1={pos} y1="0" x2={pos} y2="1000" stroke="#8f775c" strokeWidth="1" />
                    <line x1="0" y1={pos} x2="900" y2={pos} stroke="#8f775c" strokeWidth="1" />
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
                      stroke="#9c8264"
                      strokeWidth="0.9"
                      opacity="0.26"
                    />
                  );
                })}

                {/* West Coastline with Soft Turquoise Shoal Outline */}
                <path
                  d="M0 130 Q106 185 84 285 Q140 355 104 468 Q162 558 116 668 Q166 762 128 868 L166 1000 L0 1000 Z"
                  fill="#8bd3c8"
                  opacity="0.45"
                />
                <path
                  d="M0 145 Q90 192 70 285 Q122 355 88 465 Q142 555 100 665 Q146 760 112 865 L144 1000 L0 1000 Z"
                  fill="#d2dac4"
                  stroke="#7b6852"
                  strokeWidth="2.2"
                />

                {/* East Archipelago Coastline (Tarakan Harbor) */}
                <path
                  d="M900 100 Q730 175 772 285 Q684 360 722 458 Q670 528 732 620 Q785 692 900 735 Z"
                  fill="#8bd3c8"
                  opacity="0.45"
                />
                <path
                  d="M900 116 Q750 184 788 286 Q702 362 738 456 Q690 526 748 614 Q798 684 900 722 Z"
                  fill="#d2dac4"
                  stroke="#7b6852"
                  strokeWidth="2.2"
                />
                <text
                  x="590"
                  y="495"
                  fill="#7b1831"
                  fontSize="20"
                  fontWeight="700"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  letterSpacing="3.5"
                >
                  {cfg.act3.destinationLabel}
                </text>

                {/* Faint Sepia Guide Line */}
                <path
                  d="M 125 795 C 205 660, 290 705, 390 605 C 485 510, 560 485, 650 420"
                  fill="none"
                  stroke="#9c8264"
                  strokeWidth="2"
                  strokeDasharray="6 10"
                  opacity="0.35"
                />

                {/* ANIMATED DEEP MAROON DASHED VOYAGE ROUTE (exact 00:16-00:18!) */}
                <path
                  ref={routePathRef}
                  d="M 125 795 C 205 660, 290 705, 390 605 C 485 510, 560 485, 650 420"
                  fill="none"
                  stroke="#8f1f3a"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray="10 10"
                />

                {/* MINIATURE WOODEN PINISI SHIP SAILING ALONG THE ROUTE */}
                <g ref={mapShipRef}>
                  <g transform="translate(-32, -46) scale(0.84)">
                    <path d="M6 52 L68 52 L78 40 L64 62 L14 62 Z" fill="#7c5233" stroke="#4a2e1a" strokeWidth="2" />
                    <polygon points="22,10 42,18 44,50 14,50" fill="#e8848c" stroke="#6b442a" strokeWidth="1.8" />
                    <polygon points="48,4 72,44 48,48" fill="#faf5eb" stroke="#6b442a" strokeWidth="1.8" />
                    <line x1="46" y1="2" x2="46" y2="52" stroke="#5e3a20" strokeWidth="2.5" />
                  </g>
                </g>

                {/* MAROON-CRIMSON HEART POPPING ABOVE SHIP AT DESTINATION! */}
                <g ref={mapHeartRef} transform="translate(658, 352)">
                  <path
                    d="M0 20 C-4 15 -26 2 -26 -13 C-26 -24 -17 -30 -8 -30 C-2 -30 0 -24 0 -24 C0 -24 2 -30 8 -30 C17 -30 26 -24 26 -13 C26 2 4 15 0 20 Z"
                    fill="#9e1b3c"
                    stroke="#fff8ef"
                    strokeWidth="2.2"
                  />
                </g>

                {/* SPINNING ANTIQUE COMPASS ROSE (Sepia, Gold & Dusty Rose) */}
                <g ref={compassRef} transform="translate(650, 785)">
                  <circle cx="0" cy="0" r="102" fill="#f7efdf" fillOpacity="0.88" stroke="#8c7155" strokeWidth="2.2" />
                  <circle cx="0" cy="0" r="88" fill="none" stroke="#c99c4d" strokeWidth="1.2" strokeDasharray="4 4" />
                  <polygon points="0,-96 16,-16 96,0 16,16 0,96 -16,16 -96,0 -16,-16" fill="#c99c4d" stroke="#5e4936" strokeWidth="1.4" />
                  <polygon points="0,-64 11,-11 64,0 11,11 0,64 -11,11 -64,0 -11,-11" fill="#8f1f3a" transform="rotate(45)" opacity="0.82" />
                  <circle cx="0" cy="0" r="13" fill="#f7efdf" stroke="#7b1831" strokeWidth="2" />
                </g>
              </svg>

              {/* "Save the Date" Deep Maroon Calligraphy Header */}
              <div
                ref={mapTitleRef}
                className="relative z-20 pt-[10vh] sm:pt-[9vh] text-center px-6"
              >
                <div className="inline-flex flex-col items-center">
                  <div className="flex items-baseline gap-3">
                    <span className="u-font-script text-7xl sm:text-9xl text-[#7b1831] leading-none drop-shadow-[0_2px_10px_rgba(255,250,240,0.8)]">
                      {cfg.act3.headlineTop}
                    </span>
                    <span className="u-font-serif italic text-2xl sm:text-3xl text-[#8f6a46]">
                      {cfg.act3.headlineMid}
                    </span>
                  </div>
                  <span className="-mt-4 sm:-mt-6 ml-14 u-font-script text-7xl sm:text-9xl text-[#7b1831] leading-none drop-shadow-[0_2px_10px_rgba(255,250,240,0.8)]">
                    {cfg.act3.headlineBottom}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SOFT LUMINOUS SUNLIT DIAGONAL PAGE-PEEL FOLD EDGE (Exact 00:19.5!) */}
          <svg
            ref={peelFoldSvgRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 w-full h-full z-50 overflow-visible"
          >
            <defs>
              <filter id="warmPeelBloom" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="10" result="b1" />
                <feMerge>
                  <feMergeNode in="b1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <line
              ref={peelFoldOuterRef}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="0%"
              stroke="#fff7e6"
              strokeWidth="14"
              strokeLinecap="round"
              filter="url(#warmPeelBloom)"
            />
            <line
              ref={peelFoldCoreRef}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="0%"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* ================================================================
            ROMANTIC MARITIME MORPH CONTROLS HUD
           ================================================================ */}
        {/* Right-Side 4-Act Progress Scrubber */}
        <aside
          aria-label="Morph Scene Navigation"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-50 flex-col items-end"
        >
          <div
            className={`rounded-2xl backdrop-blur-md border px-3 py-3.5 flex flex-col gap-2 shadow-lg transition-colors duration-300 ${
              isDarkAct
                ? 'bg-[#211a44]/82 border-[#f2d48f]/40 text-[#faf5eb]'
                : 'bg-[#faf5eb]/88 border-[#c99c4d]/50 text-[#2c2428]'
            }`}
          >
            <span className="u-font-serif font-semibold text-xs tracking-[0.14em] text-[#7b1831] bg-[#f7efdf] px-2 py-0.5 rounded-full text-center">
              {progressPct}%
            </span>
            {cfg.acts.map((act, idx) => {
              const isCurrent = idx === activeActIdx;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => jumpToRatio(act.scrollRatio)}
                  className={`group flex items-center justify-end gap-2 text-right transition-colors cursor-pointer ${
                    isCurrent
                      ? isDarkAct
                        ? 'text-[#f2d48f] font-semibold'
                        : 'text-[#7b1831] font-semibold'
                      : isDarkAct
                        ? 'text-white/65 hover:text-white'
                        : 'text-[#5c4e52]/75 hover:text-[#7b1831]'
                  }`}
                >
                  <span className="u-font-serif text-xs tracking-[0.06em]">
                    {act.label[locale]}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      isCurrent
                        ? 'bg-[#7b1831] ring-2 ring-[#f2d48f] scale-110'
                        : 'bg-[#42b9b2]/60 group-hover:bg-[#7b1831]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Bottom-Left Auto-Play & Skip Pill Controls */}
        <div className="absolute left-4 sm:left-6 bottom-4 sm:bottom-6 z-50 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAutoPlay}
            className={`maritime-btn inline-flex items-center gap-2 rounded-full px-4 py-2 border u-font-body text-[11px] tracking-[0.14em] uppercase font-bold cursor-pointer shadow-md ${
              autoPlaying
                ? 'bg-[#7b1831] border-[#f2d48f] text-[#faf5eb]'
                : 'bg-[#faf5eb]/92 border-[#c99c4d]/70 text-[#7b1831] hover:bg-[#7b1831] hover:text-[#faf5eb]'
            }`}
          >
            {autoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{autoPlaying ? 'JEDA' : 'PUTAR MORPH'}</span>
          </button>

          <button
            type="button"
            onClick={skipToDetails}
            className="rounded-full bg-[#faf5eb]/88 hover:bg-[#42b9b2] hover:text-white border border-[#c99c4d]/50 text-[#5c4e52] px-3.5 py-2 u-font-body text-[11px] tracking-[0.14em] uppercase font-semibold transition-colors cursor-pointer shadow-sm"
          >
            LEWATI ↓
          </button>
        </div>

        {/* Soft Woven Gold & Maroon Scroll Progress Line */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[4px] bg-[#c99c4d]/25 z-50">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #42b9b2 0%, #c99c4d 55%, #7b1831 100%)',
            }}
          />
        </div>
      </div>
    </section>
  );
}

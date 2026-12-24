import { useCallback, useEffect, useState } from 'react';
import { HeroThemeId, Locale, SpecialNoteItem, WEDDING_DATA } from './data/wedding';
import { weddingAudio } from './utils/ambientAudio';
import { Preloader } from './components/chrome/Preloader';
import { CustomCursor } from './components/chrome/CustomCursor';
import { HudHeaderDrawer } from './components/chrome/HudHeaderDrawer';
import { Footer } from './components/chrome/Footer';
import { MorphScrollExperience } from './components/sections/MorphScrollExperience';
import { HeroStage } from './components/sections/HeroStage';
import { PreweddingVideoBand } from './components/sections/PreweddingVideoBand';
import { ScheduleSection } from './components/sections/ScheduleSection';
import { StorySection } from './components/sections/StorySection';
import { CoupleFamilySection } from './components/sections/CoupleFamilySection';
import { MomentsRosterSection } from './components/sections/MomentsRosterSection';
import { RsvpWishesSection } from './components/sections/RsvpWishesSection';
import { AnimatedStrokeBg } from './components/ui/AnimatedStrokeBg';
import { AmbientParticles25D } from './components/ui/AmbientParticles25D';
import { SaberTickerRibbon } from './components/ui/SaberTickerRibbon';
import { TrustValueHud } from './components/ui/TrustValueHud';
import { StoryTimelineModal } from './components/modals/StoryTimelineModal';
import { CommentModal } from './components/modals/CommentModal';
import { GiftModal } from './components/modals/GiftModal';

const THEME_STORAGE_KEY = 'bara-setiani-hero-theme';

export default function App() {
  const [locale, setLocale] = useState<Locale>('id');
  const [activeThemeId, setActiveThemeId] = useState<HeroThemeId>(() => {
    try {
      const saved = sessionStorage.getItem(THEME_STORAGE_KEY) as HeroThemeId | null;
      if (saved && WEDDING_DATA.heroThemes.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'vis1';
  });

  const [guestName, setGuestName] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('morph');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [activeNote, setActiveNote] = useState<SpecialNoteItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to') || params.get('guest');
    if (to && to.trim()) {
      setGuestName(to.trim());
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const theme = WEDDING_DATA.heroThemes.find((t) => t.id === activeThemeId);
    if (!theme) return;

    document.body.className = `theme-${activeThemeId} bg-[#060608] text-[#f6f1e6]`;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme.metaThemeColor);
    }
    try {
      sessionStorage.setItem(THEME_STORAGE_KEY, activeThemeId);
    } catch {
      // ignore
    }
  }, [activeThemeId]);

  useEffect(() => {
    const ids = ['morph', 'fv', 'prewedding', 'schedule', 'story', 'couple', 'moments', 'rsvp'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-10px 0px -65%' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const handleEnterInvitation = useCallback(async (withMusic: boolean) => {
    if (withMusic) {
      await weddingAudio.play();
      setMusicPlaying(weddingAudio.getPlaying());
    }
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await weddingAudio.toggle();
    setMusicPlaying(playing);
  }, []);

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;
    const shareTitle = 'BARA × SETIANI | The Wedding Invitation';
    try {
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: WEDDING_DATA.couple.catchphrase[locale],
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        showToast(locale === 'id' ? 'Link undangan berhasil disalin!' : 'Invitation link copied!');
      }
    } catch {
      // user cancelled native share
    }
  }, [locale, showToast]);

  return (
    <div className="relative min-h-screen bg-[#060608] text-[#f6f1e6] selection:bg-[#ff1a24] selection:text-white">
      {/* 2.5D Floating Gold Dust & Red Saber Sparks Canvas */}
      <AmbientParticles25D />

      {/* Opening Curtain Preloader */}
      <Preloader locale={locale} guestName={guestName} onEnter={handleEnterInvitation} />

      {/* Desktop Gold × Red Saber Precision Cursor */}
      <CustomCursor />

      {/* Fixed HUD Chrome & Full-Screen Drawer */}
      <HudHeaderDrawer
        locale={locale}
        onChangeLocale={setLocale}
        activeSection={activeSection}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onCloseMenu={() => setMenuOpen(false)}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
        onOpenGift={() => setGiftModalOpen(true)}
        onOpenStoryModal={() => setStoryModalOpen(true)}
        onShare={handleShare}
      />

      <main className="relative z-10">
        {/* 0. 5-ACT SCROLL-SCRUBBED 2.5D MORPH JOURNEY (KABAR DARI LAUT -> TARAKAN PIER) */}
        <MorphScrollExperience
          locale={locale}
          activeThemeId={activeThemeId}
          guestName={guestName}
        />

        {/* TBHX Kinetic Ticker Ribbon */}
        <SaberTickerRibbon variant="gold" />

        {/* 1. 5-PLANE 2.5D HERO STUDIO + 4-THEME PNG VISUAL SELECTOR */}
        <HeroStage
          locale={locale}
          activeThemeId={activeThemeId}
          onSelectTheme={setActiveThemeId}
          guestName={guestName}
          onShare={handleShare}
        />

        {/* 2. PREWEDDING VIDEO BAND + FULLSCREEN FILM MODAL */}
        <PreweddingVideoBand locale={locale} onShare={handleShare} />

        {/* 3–6. OBSIDIAN ARCHITECTURAL GRID ZONE WITH SCROLL-SCRUBBED RED SABER + GOLD X-STROKES */}
        <div className="relative overflow-hidden tbhx-obsidian-grid">
          <AnimatedStrokeBg />
          <ScheduleSection locale={locale} />
          <TrustValueHud locale={locale} />
          <StorySection
            locale={locale}
            onOpenStoryTimeline={() => setStoryModalOpen(true)}
          />
          <CoupleFamilySection locale={locale} onOpenNote={setActiveNote} />
          <SaberTickerRibbon variant="saber" />
          <MomentsRosterSection locale={locale} />
        </div>

        {/* 7. RSVP & LIVE GUESTBOOK */}
        <RsvpWishesSection
          locale={locale}
          guestName={guestName}
          onOpenGift={() => setGiftModalOpen(true)}
        />
      </main>

      {/* 8. FOOTER + GUEST LINK GENERATOR */}
      <Footer locale={locale} onShare={handleShare} />

      {/* MODALS */}
      <StoryTimelineModal
        open={storyModalOpen}
        locale={locale}
        onClose={() => setStoryModalOpen(false)}
      />
      <CommentModal
        note={activeNote}
        locale={locale}
        onClose={() => setActiveNote(null)}
      />
      <GiftModal
        open={giftModalOpen}
        locale={locale}
        onClose={() => setGiftModalOpen(false)}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#08080c] border-2 border-[#ff1a24] text-[#faebb2] px-6 py-3 u-font-oswald text-xs tracking-[0.22em] shadow-[0_0_24px_rgba(255,26,36,0.55)]"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

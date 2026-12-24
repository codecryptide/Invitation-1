import { useState } from 'react';
import { ArrowUp, Link2, Check } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';

interface FooterProps {
  locale: Locale;
  onShare: () => void;
}

export function Footer({ locale, onShare }: FooterProps) {
  const [guestInput, setGuestInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const generatedLink = (() => {
    if (typeof window === 'undefined') return '';
    const url = new URL(window.location.href);
    url.hash = '';
    if (guestInput.trim()) {
      url.searchParams.set('to', guestInput.trim());
    } else {
      url.searchParams.delete('to');
    }
    return url.toString();
  })();

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      onShare();
    }
  };

  return (
    <footer id="footer" className="relative z-10 bg-[#040406] text-[#f6f1e6]">
      <div className="saber-beam" />
      <div className="h-2 w-full bg-[repeating-linear-gradient(-45deg,#d4af37,#d4af37_14px,#060608_14px,#060608_28px)] opacity-65" />

      <div className="max-w-5xl mx-auto px-5 sm:px-10 py-14 sm:py-16 text-center">
        <p className="u-font-oswald text-xs tracking-[0.34em] text-[#d4af37]">
          THANK YOU FOR CELEBRATING WITH US
        </p>

        <div className="mt-3 u-font-oswald font-bold text-4xl sm:text-6xl tracking-[0.14em]">
          <span className="text-gold-metallic">BARA</span>{' '}
          <span
            className="text-[#ff1a24]"
            style={{ textShadow: '0 0 20px rgba(255,26,36,0.85)' }}
          >
            ×
          </span>{' '}
          <span className="text-gold-metallic">SETIANI</span>
        </div>

        <p className="mt-2 u-font-oswald text-xs sm:text-sm tracking-[0.26em] text-[#faebb2]/65">
          {WEDDING_DATA.couple.displayDayCity[locale]}
        </p>

        <div className="mt-8">
          <span className="inline-block u-bg-skew bg-[#ff1a24] text-white px-6 py-1.5 u-font-oswald text-xs tracking-[0.28em] font-bold shadow-[0_0_18px_rgba(255,26,36,0.65)]">
            <span>{WEDDING_DATA.couple.hashtag}</span>
          </span>
        </div>

        {/* Built-in Personalized Guest Link Generator */}
        <div className="mt-8 max-w-xl mx-auto bg-[#0c0c12] border border-[#d4af37]/30 p-4 sm:p-5 text-left">
          <p className="u-font-oswald text-[11px] tracking-[0.24em] text-[#d4af37] mb-2">
            {locale === 'id'
              ? 'GENERATOR LINK NAMA TAMU (?to=Nama)'
              : 'PERSONAL GUEST LINK GENERATOR (?to=Name)'}
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={guestInput}
              onChange={(e) => setGuestInput(e.target.value)}
              placeholder={
                locale === 'id'
                  ? 'Ketik nama tamu, misal: Dimas & Partner'
                  : 'Type guest name, e.g. Dimas & Partner'
              }
              className="flex-1 bg-[#060608] border border-[#d4af37]/30 focus:border-[#ff1a24] px-3.5 py-2 text-xs text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className={`saber-hover-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 u-font-oswald text-xs tracking-[0.2em] font-bold cursor-pointer ${
                copiedLink
                  ? 'bg-[#d4af37] text-black'
                  : 'bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white'
              }`}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'COPIED!' : 'COPY LINK'}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#d4af37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f6f1e6]/55 u-font-roboto">
          <span>© 2027 BARA × SETIANI WEDDING INVITATION • BLACK × GOLD × RED SABER 2.5D</span>
          <a
            href="#morph"
            className="inline-flex items-center gap-2 u-font-oswald tracking-[0.22em] text-[#d4af37] hover:text-[#ff3340] transition-colors"
          >
            <span>REPLAY MORPH JOURNEY</span>
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

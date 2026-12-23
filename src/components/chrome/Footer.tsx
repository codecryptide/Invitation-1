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
    <footer id="footer" className="relative z-10 bg-black text-white border-t-4 border-[#ff211e]">
      {/* Decorative angled accent strip echoing footer_deco.png */}
      <div className="h-2 w-full bg-[repeating-linear-gradient(-45deg,#ff211e,#ff211e_16px,#000000_16px,#000000_32px)]" />

      <div className="max-w-5xl mx-auto px-5 sm:px-10 py-14 sm:py-16 text-center">
        <p className="u-font-oswald text-xs tracking-[0.34em] text-[#ff4040]">
          THANK YOU FOR CELEBRATING WITH US
        </p>

        <div className="mt-3 u-font-oswald font-bold text-4xl sm:text-6xl tracking-[0.14em]">
          BARA <span className="text-[#ff211e]">×</span> SETIANI
        </div>

        <p className="mt-2 u-font-oswald text-xs sm:text-sm tracking-[0.26em] text-white/65">
          {WEDDING_DATA.couple.displayDayCity[locale]}
        </p>

        {/* Skewed Red Pill matching tbhx.net `OFFICIAL SNS` footer pill */}
        <div className="mt-8">
          <span className="inline-block u-bg-skew bg-[#ff211e] text-white px-6 py-1.5 u-font-oswald text-xs tracking-[0.28em] font-bold">
            <span>{WEDDING_DATA.couple.hashtag}</span>
          </span>
        </div>

        {/* Built-in Personalized Guest Link Generator (?to=Nama+Tamu) */}
        <div className="mt-8 max-w-xl mx-auto bg-[#111114] border border-white/15 p-4 sm:p-5 text-left">
          <p className="u-font-oswald text-[11px] tracking-[0.24em] text-[#ff4040] mb-2">
            {locale === 'id'
              ? 'GENERATOR LINK NAMA TAMU (?to=Nama)'
              : 'PERSONAL GUEST LINK GENERATOR (?to=Name)'}
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={guestInput}
              onChange={(e) => setGuestInput(e.target.value)}
              placeholder={locale === 'id' ? 'Ketik nama tamu, misal: Dimas & Partner' : 'Type guest name, e.g. Dimas & Partner'}
              className="flex-1 bg-black border border-white/25 focus:border-[#ff211e] px-3.5 py-2 text-xs text-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 u-font-oswald text-xs tracking-[0.2em] font-bold transition-colors cursor-pointer ${
                copiedLink
                  ? 'bg-[#00fa9a] text-black'
                  : 'bg-[#ff211e] hover:bg-white hover:text-black text-white'
              }`}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'COPIED!' : 'COPY LINK'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 u-font-roboto">
          <span>© 2027 BARA × SETIANI WEDDING INVITATION • EDITORIAL EDITION</span>
          <a
            href="#fv"
            className="inline-flex items-center gap-2 u-font-oswald tracking-[0.22em] text-white/75 hover:text-[#ff4040] transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

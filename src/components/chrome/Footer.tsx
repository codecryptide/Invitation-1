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
    <footer id="footer" className="relative z-10 bg-[#faf5eb] text-[#2c2428]">
      <div className="tenun-border-strip w-full" />

      <div className="max-w-4xl mx-auto px-5 sm:px-10 py-14 sm:py-16 text-center">
        <p className="u-font-serif italic text-base text-[#42b9b2]">
          {locale === 'id' ? 'Terima kasih atas doa dan kehadirannya' : 'Thank you for celebrating with us'}
        </p>

        <div className="mt-2 u-font-script text-6xl sm:text-7xl text-[#7b1831]">
          Bara &amp; Setiani
        </div>

        <p className="mt-2 u-font-serif text-base text-[#5c4e52]">
          {WEDDING_DATA.couple.displayDayCity[locale]}
        </p>

        <div className="mt-5">
          <span className="inline-block rounded-full bg-[#42b9b2]/15 border border-[#42b9b2]/40 text-[#2a7f7c] px-5 py-1 text-xs font-bold tracking-wider">
            {WEDDING_DATA.couple.hashtag}
          </span>
        </div>

        {/* Built-in Personalized Guest Link Generator */}
        <div className="mt-8 max-w-xl mx-auto rounded-2xl bg-white border border-[#c99c4d]/45 p-4 sm:p-5 text-left shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7b1831] mb-2">
            {locale === 'id'
              ? 'Buat Link Undangan Personal (?to=Nama)'
              : 'Personal Guest Link Generator (?to=Name)'}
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
              className="flex-1 rounded-xl bg-[#faf5eb] border border-[#d6c29f] focus:border-[#42b9b2] px-3.5 py-2 text-xs text-[#2c2428] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className={`maritime-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                copiedLink
                  ? 'bg-[#42b9b2] text-white'
                  : 'bg-[#7b1831] text-[#faf5eb]'
              }`}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Tersalin!' : 'Salin Link'}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#c99c4d]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5c4e52]">
          <span>© 2027 Kabar dari Laut — Bara &amp; Setiani Wedding Invitation</span>
          <a
            href="#morph"
            className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#7b1831] hover:text-[#42b9b2] transition-colors"
          >
            <span>Putar Ulang dari Awal</span>
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

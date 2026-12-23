import { FormEvent, useEffect, useState } from 'react';
import { Send, CheckCircle2, Gift, Users, Heart } from 'lucide-react';
import { InitialWish, Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';
import { Tilt25D } from '../ui/Tilt25D';

interface RsvpWishesSectionProps {
  locale: Locale;
  guestName: string | null;
  onOpenGift: () => void;
}

const STORAGE_KEY = 'bara-setiani-wishes-v1';

export function RsvpWishesSection({ locale, guestName, onOpenGift }: RsvpWishesSectionProps) {
  const [wishes, setWishes] = useState<InitialWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as InitialWish[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return WEDDING_DATA.initialWishes;
  });

  const [name, setName] = useState(guestName || '');
  const [attendance, setAttendance] = useState<'attending' | 'declined'>('attending');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (guestName && !name) {
      setName(guestName);
    }
  }, [guestName, name]);

  const totalAttendingGuests = wishes
    .filter((w) => w.attendance === 'attending')
    .reduce((acc, item) => acc + item.guests, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const now = new Date();
    const dateStamp = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(
      now.getDate()
    ).padStart(2, '0')}`;

    const newWish: InitialWish = {
      id: `w-${Date.now()}`,
      name: name.trim(),
      attendance,
      guests: attendance === 'attending' ? guests : 0,
      message: message.trim(),
      createdAt: dateStamp,
    };

    const nextList = [newWish, ...wishes];
    setWishes(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore
    }

    setMessage('');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section
      id="rsvp"
      className="relative z-10 bg-[#050507] text-[#f6f1e6] py-20 sm:py-28 px-5 sm:px-10 tbhx-obsidian-grid"
    >
      <div className="absolute inset-x-0 top-0 saber-beam" />
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="RSVP & WISHES"
          subtitle={locale === 'id' ? 'KONFIRMASI KEHADIRAN & UCAPAN DOA' : 'CONFIRM ATTENDANCE & LEAVE YOUR BLESSINGS'}
          color="gold"
          actionLabel={locale === 'id' ? 'KIRIM TANDA KASIH' : 'WEDDING GIFT'}
          onAction={onOpenGift}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* LEFT 5 COLS: 2.5D TILT RSVP FORM */}
          <div className="lg:col-span-5">
            <Tilt25D maxTilt={3.5}>
              <div className="bg-[#0d0d13]/95 border border-[#d4af37]/35 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
                <h3 className="u-font-oswald font-bold text-2xl tracking-[0.08em] text-[#ff3340] mb-5">
                  {locale === 'id' ? 'KONFIRMASI KEHADIRAN' : 'ATTENDANCE FORM'}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block u-font-oswald text-xs tracking-[0.22em] text-[#d4af37] mb-1.5"
                    >
                      {locale === 'id' ? 'NAMA LENGKAP' : 'YOUR FULL NAME'}
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={locale === 'id' ? 'Contoh: Budi Santoso' : 'e.g. Alex Pratama'}
                      className="w-full bg-[#060608] border border-[#d4af37]/35 focus:border-[#ff1a24] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance('attending')}
                      className={`py-3 u-font-oswald text-xs tracking-[0.2em] border font-bold transition-all cursor-pointer ${
                        attendance === 'attending'
                          ? 'bg-[#ff1a24] border-[#ffe4e6]/40 text-white shadow-[0_0_16px_rgba(255,26,36,0.65)]'
                          : 'bg-[#060608] border-[#d4af37]/35 text-[#faebb2]/70 hover:border-[#faebb2]'
                      }`}
                    >
                      {locale === 'id' ? '✓ AKAN HADIR' : '✓ JOYFULLY ACCEPT'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('declined')}
                      className={`py-3 u-font-oswald text-xs tracking-[0.2em] border font-bold transition-all cursor-pointer ${
                        attendance === 'declined'
                          ? 'bg-[#d4af37] border-[#faebb2] text-black'
                          : 'bg-[#060608] border-[#d4af37]/35 text-[#faebb2]/70 hover:border-[#faebb2]'
                      }`}
                    >
                      {locale === 'id' ? '✕ BERHALANGAN' : '✕ REGRETFULLY DECLINE'}
                    </button>
                  </div>

                  {attendance === 'attending' && (
                    <div>
                      <label
                        htmlFor="rsvp-guests"
                        className="block u-font-oswald text-xs tracking-[0.22em] text-[#d4af37] mb-1.5"
                      >
                        {locale === 'id' ? 'JUMLAH TAMU' : 'NUMBER OF GUESTS'}
                      </label>
                      <select
                        id="rsvp-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-[#060608] border border-[#d4af37]/35 focus:border-[#ff1a24] px-4 py-3 text-sm text-white focus:outline-none"
                      >
                        {[1, 2, 3, 4].map((num) => (
                          <option key={num} value={num}>
                            {num} {locale === 'id' ? 'Orang' : num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="rsvp-message"
                      className="block u-font-oswald text-xs tracking-[0.22em] text-[#d4af37] mb-1.5"
                    >
                      {locale === 'id' ? 'UCAPAN & DOA UNTUK BARA & SETIANI' : 'WISHES FOR BARA & SETIANI'}
                    </label>
                    <textarea
                      id="rsvp-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        locale === 'id'
                          ? 'Tuliskan doa terbaik Anda untuk kedua mempelai...'
                          : 'Write your warmest wishes for the couple...'
                      }
                      className="w-full bg-[#060608] border border-[#d4af37]/35 focus:border-[#ff1a24] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="saber-hover-btn w-full inline-flex items-center justify-center gap-2.5 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white py-3.5 u-font-oswald text-sm tracking-[0.24em] font-bold shadow-[0_0_20px_rgba(255,26,36,0.5)] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{locale === 'id' ? 'KIRIM RSVP & UCAPAN' : 'SEND RSVP & WISH'}</span>
                  </button>

                  {submitted && (
                    <div className="flex items-center gap-2 bg-[#d4af37]/15 border border-[#d4af37]/55 px-4 py-3 text-xs text-[#faebb2] font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#d4af37]" />
                      <span>
                        {locale === 'id'
                          ? 'Terima kasih! Konfirmasi dan doa Anda sudah tersimpan.'
                          : 'Thank you! Your RSVP and blessing have been recorded.'}
                      </span>
                    </div>
                  )}
                </form>

                {/* Wedding Gift Shortcut Card */}
                <div className="mt-6 pt-6 border-t border-[#d4af37]/20 flex items-center justify-between gap-4">
                  <div>
                    <p className="u-font-oswald text-xs tracking-[0.22em] text-[#d4af37]">
                      DIGITAL ENVELOPE
                    </p>
                    <p className="text-xs text-[#f6f1e6]/70 mt-0.5">
                      {locale === 'id' ? 'Ingin mengirim tanda kasih?' : 'Wish to send a wedding gift?'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenGift}
                    className="saber-hover-btn inline-flex items-center gap-2 border border-[#d4af37] text-[#faebb2] hover:bg-[#d4af37] hover:text-black px-4 py-2 u-font-oswald text-xs tracking-[0.2em] font-bold cursor-pointer shrink-0"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    <span>{locale === 'id' ? 'BUKA GIFT' : 'OPEN GIFT'}</span>
                  </button>
                </div>
              </div>
            </Tilt25D>
          </div>

          {/* RIGHT 7 COLS: LIVE GUESTBOOK WALL */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-[#0d0d13] border border-[#d4af37]/30 px-5 py-3.5">
              <div className="flex items-center gap-2.5 u-font-oswald text-sm tracking-[0.18em] text-[#faebb2]">
                <Heart className="w-4 h-4 text-[#ff1a24] fill-[#ff1a24] drop-shadow-[0_0_8px_#ff1a24]" />
                <span>
                  {wishes.length} {locale === 'id' ? 'UCAPAN TERKIRIM' : 'WISHES RECEIVED'}
                </span>
              </div>
              <div className="flex items-center gap-2 u-font-oswald text-xs tracking-[0.2em] text-[#d4af37] font-bold">
                <Users className="w-4 h-4" />
                <span>
                  {totalAttendingGuests} {locale === 'id' ? 'TAMU TERKONFIRMASI' : 'CONFIRMED GUESTS'}
                </span>
              </div>
            </div>

            <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
              {wishes.map((w) => (
                <article
                  key={w.id}
                  className="bg-[#0d0d13] border border-[#d4af37]/20 border-l-4 border-l-[#ff1a24] p-5 transition-all hover:border-[#d4af37]/50 hover:bg-[#13131b]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <h4 className="u-font-oswald font-bold text-lg tracking-[0.08em] text-[#faebb2]">
                        {w.name}
                      </h4>
                      <span
                        className={`px-2 py-0.5 u-font-oswald text-[10px] tracking-[0.18em] font-bold ${
                          w.attendance === 'attending'
                            ? 'bg-[#ff1a24]/20 text-[#ff6670] border border-[#ff1a24]/40'
                            : 'bg-[#d4af37]/15 text-[#faebb2] border border-[#d4af37]/35'
                        }`}
                      >
                        {w.attendance === 'attending'
                          ? `${locale === 'id' ? 'HADIR' : 'ATTENDING'} (${w.guests})`
                          : locale === 'id'
                            ? 'DOA DARI JAUH'
                            : 'SENDING WISHES'}
                      </span>
                    </div>
                    <span className="u-font-oswald text-xs tracking-[0.2em] text-[#d4af37]/60">
                      {w.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-[#f6f1e6]/80 leading-relaxed">{w.message}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

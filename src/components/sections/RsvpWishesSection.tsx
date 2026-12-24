import { FormEvent, useEffect, useState } from 'react';
import { Send, CheckCircle2, Gift, Users, Heart } from 'lucide-react';
import { InitialWish, Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';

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
      // ignore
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
      className="relative z-10 scroll-mt-16 starlit-night-bg text-[#faf5eb] pt-24 sm:pt-28 pb-20 sm:pb-28 px-5 sm:px-10"
    >
      <div className="tenun-border-strip absolute inset-x-0 top-0" />
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          scriptEyebrow="Doa & Kehadiran"
          title={locale === 'id' ? 'RSVP & Ucapan' : 'RSVP & Wishes'}
          subtitle={
            locale === 'id'
              ? 'Kehadiran dan doa restu Anda adalah kebahagiaan terbesar bagi kami.'
              : 'Your presence and blessings are our greatest joy.'
          }
          theme="night"
          actionLabel={locale === 'id' ? 'Kirim Tanda Kasih' : 'Wedding Gift'}
          onAction={onOpenGift}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT 5 COLS: PARCHMENT RSVP FORM */}
          <div className="lg:col-span-5 rounded-3xl bg-[#faf5eb] text-[#2c2428] border-2 border-[#c99c4d]/70 p-6 sm:p-8 shadow-2xl">
            <h3 className="u-font-serif font-bold text-2xl text-[#7b1831] mb-5">
              {locale === 'id' ? 'Konfirmasi Kehadiran' : 'Confirm Attendance'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-bold uppercase tracking-wider text-[#5c4e52] mb-1.5">
                  {locale === 'id' ? 'Nama Lengkap' : 'Full Name'}
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={locale === 'id' ? 'Contoh: Budi Santoso' : 'e.g. Budi Santoso'}
                  className="w-full rounded-xl bg-white border border-[#d6c29f] focus:border-[#42b9b2] px-4 py-3 text-sm text-[#2c2428] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttendance('attending')}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    attendance === 'attending'
                      ? 'bg-[#42b9b2] border-[#42b9b2] text-white'
                      : 'bg-white border-[#d6c29f] text-[#5c4e52] hover:border-[#42b9b2]'
                  }`}
                >
                  {locale === 'id' ? '✓ Akan Hadir' : '✓ Attending'}
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('declined')}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    attendance === 'declined'
                      ? 'bg-[#7b1831] border-[#7b1831] text-white'
                      : 'bg-white border-[#d6c29f] text-[#5c4e52] hover:border-[#7b1831]'
                  }`}
                >
                  {locale === 'id' ? '✕ Berhalangan' : '✕ Unable to Attend'}
                </button>
              </div>

              {attendance === 'attending' && (
                <div>
                  <label htmlFor="rsvp-guests" className="block text-xs font-bold uppercase tracking-wider text-[#5c4e52] mb-1.5">
                    {locale === 'id' ? 'Jumlah Tamu' : 'Number of Guests'}
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full rounded-xl bg-white border border-[#d6c29f] focus:border-[#42b9b2] px-4 py-3 text-sm text-[#2c2428] focus:outline-none"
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
                <label htmlFor="rsvp-message" className="block text-xs font-bold uppercase tracking-wider text-[#5c4e52] mb-1.5">
                  {locale === 'id' ? 'Ucapan & Doa' : 'Wishes & Prayers'}
                </label>
                <textarea
                  id="rsvp-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    locale === 'id'
                      ? 'Tuliskan doa terbaik untuk Bara & Setiani...'
                      : 'Write your warmest blessing for Bara & Setiani...'
                  }
                  className="w-full rounded-xl bg-white border border-[#d6c29f] focus:border-[#42b9b2] px-4 py-3 text-sm text-[#2c2428] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="maritime-btn w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7b1831] text-[#faf5eb] py-3.5 text-xs tracking-[0.14em] uppercase font-bold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{locale === 'id' ? 'Kirim Ucapan & RSVP' : 'Send RSVP & Wish'}</span>
              </button>

              {submitted && (
                <div className="flex items-center gap-2 rounded-xl bg-[#42b9b2]/15 border border-[#42b9b2]/45 px-4 py-3 text-xs text-[#2a7f7c] font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {locale === 'id'
                      ? 'Terima kasih! Doa dan konfirmasi Anda telah tersimpan.'
                      : 'Thank you! Your RSVP and blessing have been saved.'}
                  </span>
                </div>
              )}
            </form>

            <div className="mt-6 pt-5 border-t border-[#e2d3b8] flex items-center justify-between gap-4">
              <div>
                <p className="u-font-serif font-bold text-base text-[#7b1831]">Tanda Kasih</p>
                <p className="text-xs text-[#5c4e52]">
                  {locale === 'id' ? 'Amplop digital & alamat kado' : 'Digital gift & address'}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenGift}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#7b1831] text-[#7b1831] hover:bg-[#7b1831] hover:text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Buka</span>
              </button>
            </div>
          </div>

          {/* RIGHT 7 COLS: LIVE WISHES WALL */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 rounded-2xl bg-white/10 border border-[#f2d48f]/30 px-5 py-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#faf5eb]">
                <Heart className="w-4 h-4 text-[#e8848c] fill-[#e8848c]" />
                <span>
                  {wishes.length} {locale === 'id' ? 'Ucapan Terkirim' : 'Wishes Received'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#88ddd2]">
                <Users className="w-4 h-4" />
                <span>
                  {totalAttendingGuests} {locale === 'id' ? 'Tamu Terkonfirmasi' : 'Confirmed Guests'}
                </span>
              </div>
            </div>

            <div className="space-y-3.5 max-h-[540px] overflow-y-auto pr-1">
              {wishes.map((w) => (
                <article
                  key={w.id}
                  className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <h4 className="u-font-serif font-bold text-xl text-[#f2d48f]">{w.name}</h4>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          w.attendance === 'attending'
                            ? 'bg-[#42b9b2]/25 text-[#88ddd2]'
                            : 'bg-[#e8848c]/25 text-[#f5b7be]'
                        }`}
                      >
                        {w.attendance === 'attending'
                          ? `${locale === 'id' ? 'Hadir' : 'Attending'} (${w.guests})`
                          : locale === 'id'
                            ? 'Doa dari Jauh'
                            : 'Sending Wishes'}
                      </span>
                    </div>
                    <span className="text-xs text-[#faf5eb]/55">{w.createdAt}</span>
                  </div>
                  <p className="text-sm text-[#faf5eb]/90 leading-relaxed">{w.message}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

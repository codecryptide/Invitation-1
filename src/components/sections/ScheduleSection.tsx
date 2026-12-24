import { useEffect, useState } from 'react';
import { MapPin, CalendarPlus, Clock, Sparkles } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';
import { Tilt25D } from '../ui/Tilt25D';

interface ScheduleSectionProps {
  locale: Locale;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): CountdownState {
  const target = new Date(WEDDING_DATA.couple.weddingDateISO).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function ScheduleSection({ locale }: ScheduleSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getTimeLeft);

  useEffect(() => {
    const t = window.setInterval(() => setCountdown(getTimeLeft()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const units = [
    { value: countdown.days, label: locale === 'id' ? 'Hari' : 'Days' },
    { value: countdown.hours, label: locale === 'id' ? 'Jam' : 'Hours' },
    { value: countdown.minutes, label: locale === 'id' ? 'Menit' : 'Minutes' },
    { value: countdown.seconds, label: locale === 'id' ? 'Detik' : 'Seconds' },
  ];

  return (
    <section
      id="schedule"
      className="relative z-10 scroll-mt-16 pt-24 sm:pt-28 pb-20 sm:pb-28 px-5 sm:px-10 max-w-5xl mx-auto"
    >
      <SectionHeader
        scriptEyebrow="Save the Date"
        title={locale === 'id' ? 'Rangkaian Acara' : 'Wedding Schedule'}
        subtitle={WEDDING_DATA.couple.displayDayCity[locale]}
        actionLabel={locale === 'id' ? 'Simpan ke Kalender' : 'Save to Calendar'}
        actionHref={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
          'Pernikahan Bara & Setiani'
        )}&dates=20270717T000000Z/20270717T070000Z&location=${encodeURIComponent(
          'Pantai Tarakan, Kalimantan Utara'
        )}`}
      />

      {/* Countdown Cards (Parchment + Woven Tenun Top Trim) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {units.map((u) => (
          <Tilt25D key={u.label} maxTilt={6}>
            <div className="rounded-2xl overflow-hidden bg-white/90 border border-[#c99c4d]/45 shadow-[0_12px_30px_rgba(92,70,56,0.1)] text-center">
              <div className="tenun-border-strip w-full" />
              <div className="py-5 px-4">
                <div className="u-font-serif font-bold text-4xl sm:text-5xl text-[#7b1831] leading-none">
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="mt-1.5 u-font-body text-xs tracking-[0.18em] uppercase text-[#42b9b2] font-bold">
                  {u.label}
                </div>
              </div>
            </div>
          </Tilt25D>
        ))}
      </div>

      {/* Event Cards */}
      <div className="space-y-4">
        {WEDDING_DATA.events.map((ev) => {
          const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
            `${ev.title[locale]} — Bara & Setiani`
          )}&dates=${ev.calendarStart}/${ev.calendarEnd}&location=${encodeURIComponent(
            `${ev.venueName}, ${ev.venueAddress}`
          )}`;

          return (
            <Tilt25D key={ev.id} maxTilt={3}>
              <article className="rounded-2xl overflow-hidden bg-white/90 border border-[#c99c4d]/45 hover:border-[#42b9b2] px-6 sm:px-9 py-6 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors shadow-[0_14px_35px_rgba(92,70,56,0.09)]">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="rounded-full bg-[#42b9b2]/15 text-[#2a7f7c] border border-[#42b9b2]/35 px-3.5 py-0.5 text-xs font-bold">
                      {ev.dateCode}
                    </span>
                    <span className="u-font-serif italic text-sm text-[#c99c4d] font-semibold">
                      Sesi {ev.number}
                    </span>
                  </div>

                  <h3 className="u-font-serif font-bold text-2xl sm:text-3xl text-[#7b1831]">
                    {ev.title[locale]}
                  </h3>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#5c4e52]">
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#42b9b2] shrink-0" />
                      <span className="font-semibold text-[#2c2428]">{ev.time[locale]}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#e8848c] shrink-0" />
                      <span>
                        <strong className="text-[#2c2428]">{ev.venueName}</strong> — {ev.venueAddress}
                      </span>
                    </p>
                    <p className="flex items-center gap-2 sm:col-span-2 text-xs sm:text-sm text-[#5c4e52]">
                      <Sparkles className="w-4 h-4 text-[#c99c4d] shrink-0" />
                      <span>Dress Code: {ev.dressCode[locale]}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="maritime-btn inline-flex items-center gap-2 rounded-full bg-[#7b1831] text-[#faf5eb] px-5 py-2.5 text-xs tracking-[0.12em] uppercase font-bold"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={gcal}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#c99c4d] bg-[#faf5eb] hover:bg-[#42b9b2] hover:text-white hover:border-[#42b9b2] text-[#7b1831] px-4 py-2.5 text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Kalender</span>
                  </a>
                </div>
              </article>
            </Tilt25D>
          );
        })}
      </div>
    </section>
  );
}

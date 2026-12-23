import { useEffect, useState } from 'react';
import { MapPin, CalendarPlus, Clock, Sparkles, ArrowRight } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { SectionHeader } from '../ui/SectionHeader';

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
    { value: countdown.days, label: locale === 'id' ? 'HARI' : 'DAYS' },
    { value: countdown.hours, label: locale === 'id' ? 'JAM' : 'HOURS' },
    { value: countdown.minutes, label: locale === 'id' ? 'MENIT' : 'MINS' },
    { value: countdown.seconds, label: locale === 'id' ? 'DETIK' : 'SECS' },
  ];

  return (
    <section id="schedule" className="relative z-10 pt-24 sm:pt-28 pb-20 sm:pb-28 px-5 sm:pl-24 sm:pr-10 lg:px-10 max-w-6xl mx-auto">
      <SectionHeader
        title="SCHEDULE"
        subtitle={locale === 'id' ? 'RANGKAIAN HARI BAHAGIA' : 'WEDDING CELEBRATION RUNDOWN'}
        color="red"
        actionLabel={locale === 'id' ? 'SIMPAN TANGGAL' : 'SAVE THE DATE'}
        actionHref={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
          'The Wedding of Bara & Setiani'
        )}&dates=20271018T010000Z/20271018T080000Z`}
      />

      {/* Countdown Strip (TBHX bold condensed numerals) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {units.map((u) => (
          <div
            key={u.label}
            className="bg-black text-white border-t-4 border-[#ff211e] py-5 px-4 text-center shadow-lg"
          >
            <div className="u-font-oswald font-bold text-4xl sm:text-6xl tracking-[0.06em] text-white leading-none">
              {String(u.value).padStart(2, '0')}
            </div>
            <div className="mt-2 u-font-oswald text-xs tracking-[0.28em] text-[#ff4040] font-semibold">
              {u.label}
            </div>
          </div>
        ))}
      </div>

      {/* Black Editorial Event Container (exact #news.p-news structure with 4px red dividers!) */}
      <div className="bg-black text-white shadow-[0_24px_55px_rgba(0,0,0,0.22)]">
        {WEDDING_DATA.events.map((ev) => {
          const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
            `${ev.title[locale]} — Bara & Setiani`
          )}&dates=${ev.calendarStart}/${ev.calendarEnd}&location=${encodeURIComponent(
            `${ev.venueName}, ${ev.venueAddress}`
          )}`;

          return (
            <article
              key={ev.id}
              className="group border-t-4 border-[#ff4040] px-6 sm:px-10 py-7 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors hover:bg-[#111]"
            >
              <div className="flex-1">
                {/* Skewed Red Date Badge */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="u-bg-skew bg-[#ff4040] text-white px-4 py-1 u-font-oswald font-bold text-xs sm:text-sm tracking-[0.18em]">
                    <span>{ev.dateCode}</span>
                  </span>
                  <span className="u-font-oswald text-xs tracking-[0.25em] text-white/60">
                    SESSION {ev.number}
                  </span>
                </div>

                <h3 className="u-font-oswald font-bold text-2xl sm:text-3xl tracking-[0.06em] text-white">
                  {ev.title[locale]}
                </h3>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/80">
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#ff4040] shrink-0" />
                    <span className="font-semibold text-white">{ev.time[locale]}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#ff4040] shrink-0" />
                    <span>
                      <strong className="text-white">{ev.venueName}</strong> — {ev.venueAddress}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 sm:col-span-2 text-xs sm:text-sm text-white/70">
                    <Sparkles className="w-4 h-4 text-[#fdd35c] shrink-0" />
                    <span>Dress Code: {ev.dressCode[locale]}</span>
                  </p>
                </div>
              </div>

              {/* Action Buttons + TBHX Sliding Arrow */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={ev.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#ff211e] hover:bg-white hover:text-black text-white px-4 py-2.5 u-font-oswald text-xs tracking-[0.2em] font-semibold transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>GOOGLE MAPS</span>
                </a>
                <a
                  href={gcal}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 hover:border-[#ff4040] hover:text-[#ff4040] text-white px-4 py-2.5 u-font-oswald text-xs tracking-[0.2em] transition-colors"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>CALENDAR</span>
                </a>
                <span
                  aria-hidden="true"
                  className="hidden xl:inline-flex items-center text-[#ff4040] transition-transform duration-300 group-hover:translate-x-[15px]"
                >
                  <ArrowRight className="w-6 h-6" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

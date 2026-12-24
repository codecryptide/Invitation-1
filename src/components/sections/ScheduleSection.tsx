import { useEffect, useState } from 'react';
import { MapPin, CalendarPlus, Clock, Sparkles, ArrowRight } from 'lucide-react';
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
    { value: countdown.days, label: locale === 'id' ? 'HARI' : 'DAYS' },
    { value: countdown.hours, label: locale === 'id' ? 'JAM' : 'HOURS' },
    { value: countdown.minutes, label: locale === 'id' ? 'MENIT' : 'MINS' },
    { value: countdown.seconds, label: locale === 'id' ? 'DETIK' : 'SECS' },
  ];

  return (
    <section
      id="schedule"
      className="relative z-10 pt-24 sm:pt-28 pb-16 sm:pb-24 px-5 sm:pl-24 sm:pr-10 lg:px-10 max-w-6xl mx-auto"
    >
      <SectionHeader
        title="SCHEDULE"
        subtitle={locale === 'id' ? 'RANGKAIAN HARI BAHAGIA' : 'WEDDING CELEBRATION RUNDOWN'}
        color="gold"
        actionLabel={locale === 'id' ? 'SIMPAN TANGGAL' : 'SAVE THE DATE'}
        actionHref={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
          'The Wedding of Bara & Setiani'
        )}&dates=20270717T000000Z/20270717T070000Z&location=${encodeURIComponent(
          'Pantai Tarakan, Kalimantan Utara'
        )}`}
      />

      {/* 2.5D Tilt Countdown Blocks */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {units.map((u) => (
          <Tilt25D key={u.label} maxTilt={9}>
            <div className="relative bg-[#0d0d13]/95 border border-[#d4af37]/35 py-6 px-4 text-center shadow-[0_18px_40px_rgba(0,0,0,0.6)] overflow-hidden">
              <div className="absolute inset-x-0 top-0 saber-beam-solid" />
              <div className="u-font-oswald font-bold text-4xl sm:text-6xl tracking-[0.06em] text-gold-metallic leading-none">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="mt-2 u-font-oswald text-xs tracking-[0.3em] text-[#ff3340] font-bold">
                {u.label}
              </div>
            </div>
          </Tilt25D>
        ))}
      </div>

      {/* Obsidian × Gold × Red Saber 2.5D Event Feed (exact TBHX #news rhythm upgraded) */}
      <div className="space-y-4">
        {WEDDING_DATA.events.map((ev) => {
          const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
            `${ev.title[locale]} — Bara & Setiani`
          )}&dates=${ev.calendarStart}/${ev.calendarEnd}&location=${encodeURIComponent(
            `${ev.venueName}, ${ev.venueAddress}`
          )}`;

          return (
            <Tilt25D key={ev.id} maxTilt={3.2}>
              <article className="group relative bg-[#0c0c12]/95 border border-[#d4af37]/30 hover:border-[#ff1a24]/80 px-6 sm:px-10 py-7 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                {/* Left Red Saber Vertical Ignition Strip */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[#d4af37]/60 group-hover:bg-[#ff1a24] group-hover:shadow-[0_0_16px_#ff1a24] transition-all"
                />

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="u-bg-skew bg-[#ff1a24] text-white px-4 py-1 u-font-oswald font-bold text-xs sm:text-sm tracking-[0.18em] shadow-[0_0_14px_rgba(255,26,36,0.55)]">
                      <span>{ev.dateCode}</span>
                    </span>
                    <span className="u-font-oswald text-xs tracking-[0.26em] text-[#d4af37]">
                      SESSION {ev.number}
                    </span>
                  </div>

                  <h3 className="u-font-oswald font-bold text-2xl sm:text-3xl tracking-[0.06em] text-[#faebb2] group-hover:text-white transition-colors">
                    {ev.title[locale]}
                  </h3>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#f6f1e6]/80">
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#ff3340] shrink-0" />
                      <span className="font-semibold text-white">{ev.time[locale]}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <span>
                        <strong className="text-[#faebb2]">{ev.venueName}</strong> — {ev.venueAddress}
                      </span>
                    </p>
                    <p className="flex items-center gap-2 sm:col-span-2 text-xs sm:text-sm text-[#f6f1e6]/65">
                      <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <span>Dress Code: {ev.dressCode[locale]}</span>
                    </p>
                  </div>
                </div>

                {/* Action Buttons + Glowing Sliding Red Saber Arrow */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="saber-hover-btn inline-flex items-center gap-2 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white px-4 py-2.5 u-font-oswald text-xs tracking-[0.2em] font-bold"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>GOOGLE MAPS</span>
                  </a>
                  <a
                    href={gcal}
                    target="_blank"
                    rel="noreferrer"
                    className="saber-hover-btn inline-flex items-center gap-2 border border-[#d4af37]/45 hover:border-[#ff1a24] text-[#faebb2] hover:text-white bg-black/60 px-4 py-2.5 u-font-oswald text-xs tracking-[0.2em]"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>CALENDAR</span>
                  </a>
                  <span
                    aria-hidden="true"
                    className="hidden xl:inline-flex items-center text-[#ff3340] transition-transform duration-300 group-hover:translate-x-[16px]"
                  >
                    <ArrowRight className="w-6 h-6 drop-shadow-[0_0_10px_rgba(255,26,36,0.85)]" />
                  </span>
                </div>
              </article>
            </Tilt25D>
          );
        })}
      </div>
    </section>
  );
}

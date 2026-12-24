import { MessageSquareQuote, Instagram } from 'lucide-react';
import { Locale, SpecialNoteItem, WEDDING_DATA } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';
import { SectionHeader } from '../ui/SectionHeader';
import { Tilt25D } from '../ui/Tilt25D';

interface CoupleFamilySectionProps {
  locale: Locale;
  onOpenNote: (note: SpecialNoteItem) => void;
}

export function CoupleFamilySection({ locale, onOpenNote }: CoupleFamilySectionProps) {
  return (
    <section id="couple" className="relative z-10 scroll-mt-16 pt-24 sm:pt-28 pb-20 sm:pb-28 px-5 sm:px-10 max-w-5xl mx-auto">
      <SectionHeader
        scriptEyebrow="Bara & Setiani"
        title={locale === 'id' ? 'Mempelai & Keluarga' : 'Bride, Groom & Families'}
        subtitle={
          locale === 'id'
            ? 'Dua keluarga besar yang dipersatukan dalam doa dan kasih.'
            : 'Two families united in warmth, gratitude, and prayer.'
        }
      />

      {/* Arched Watercolor Portrait Cards for Groom & Bride */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-14">
        {WEDDING_DATA.brideAndGroom.map((person, idx) => {
          const isGroom = idx === 0;
          return (
            <Tilt25D key={person.id} maxTilt={5}>
              <div className="rounded-3xl overflow-hidden bg-white/92 border-2 border-[#c99c4d]/45 shadow-[0_18px_45px_rgba(92,70,56,0.12)] flex flex-col justify-between h-full">
                {/* Soft Watercolor Arch Backdrop for Transparent PNG Cutout */}
                <div
                  className="relative pt-6 px-6 flex justify-center items-end h-72 sm:h-80 overflow-hidden"
                  style={{
                    background: isGroom
                      ? 'linear-gradient(180deg, #d7f0eb 0%, #f5eddc 100%)'
                      : 'linear-gradient(180deg, #f7d9de 0%, #f5eddc 100%)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-6 bottom-0 rounded-t-full border-2 border-[#c99c4d]/40 bg-white/35"
                  />
                  <img
                    src={assetUrl(person.portraitPng)}
                    alt={person.fullName}
                    className="relative z-10 h-[94%] w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(62,48,40,0.2)]"
                  />
                </div>

                <div className="p-6 text-center">
                  <span className="inline-block rounded-full bg-[#42b9b2]/15 text-[#2a7f7c] px-3.5 py-0.5 text-xs font-bold tracking-wider uppercase">
                    {person.role[locale]}
                  </span>
                  <h3 className="mt-2 u-font-serif font-bold text-3xl text-[#7b1831]">
                    {person.fullName}
                  </h3>
                  <p className="mt-2 text-sm text-[#5c4e52] leading-relaxed">
                    {person.parentsLine[locale]}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#c99c4d]/25 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5c4e52]">
                      <Instagram className="w-3.5 h-3.5 text-[#7b1831]" />
                      <span>{person.instagram}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenNote({
                          id: person.id,
                          tag: person.role,
                          name: person.fullName,
                          relation: person.noteTitle,
                          portraitPng: person.portraitPng,
                          accentColor: person.accentColor,
                          message: person.noteBody,
                        })
                      }
                      className="maritime-btn inline-flex items-center gap-1.5 rounded-full bg-[#7b1831] text-[#faf5eb] px-4 py-1.5 text-xs font-bold cursor-pointer"
                    >
                      <MessageSquareQuote className="w-3.5 h-3.5" />
                      <span>{locale === 'id' ? 'Baca Pesan' : 'Read Note'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </Tilt25D>
          );
        })}
      </div>

      {/* Families & Special Notes Card */}
      <div className="rounded-3xl bg-white/90 border border-[#c99c4d]/45 p-6 sm:p-10 shadow-[0_14px_38px_rgba(92,70,56,0.09)] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <h3 className="u-font-serif font-bold text-3xl text-[#7b1831] border-b border-[#c99c4d]/40 pb-2 mb-5">
            {locale === 'id' ? 'Keluarga & Informasi' : 'Families & Credits'}
          </h3>

          <dl className="space-y-4">
            {WEDDING_DATA.weddingCredits.map((row) => (
              <div
                key={row.role.en}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-[#e8dcc7] pb-3"
              >
                <dt className="sm:w-52 shrink-0 text-xs font-bold tracking-[0.12em] uppercase text-[#42b9b2]">
                  {row.role[locale]}
                </dt>
                <dd className="u-font-serif font-semibold text-lg text-[#2c2428]">{row.names}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <h3 className="u-font-serif font-bold text-3xl text-[#7b1831] border-b border-[#c99c4d]/40 pb-2 mb-5">
            {locale === 'id' ? 'Kata Sambutan' : 'Warm Notes'}
          </h3>
          <ul className="space-y-3.5">
            {WEDDING_DATA.specialNotes.map((note) => (
              <li
                key={note.id}
                className="flex items-center justify-between gap-3 border-b border-[#e8dcc7] pb-3"
              >
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#e8848c]">
                    {note.tag[locale]}
                  </span>
                  <span className="u-font-serif font-bold text-lg text-[#2c2428]">{note.name}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenNote(note)}
                  aria-label={`Baca pesan dari ${note.name}`}
                  className="w-10 h-10 rounded-full bg-[#faf5eb] border border-[#c99c4d] hover:bg-[#7b1831] hover:border-[#7b1831] text-[#7b1831] hover:text-white flex items-center justify-center transition-all shrink-0 cursor-pointer"
                >
                  <MessageSquareQuote className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

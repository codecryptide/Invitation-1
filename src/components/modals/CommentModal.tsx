import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Locale, SpecialNoteItem } from '../../data/wedding';
import { assetUrl } from '../../utils/assetUrl';

interface CommentModalProps {
  note: SpecialNoteItem | null;
  locale: Locale;
  onClose: () => void;
}

export function CommentModal({ note, locale, onClose }: CommentModalProps) {
  useEffect(() => {
    if (!note) return;
    document.body.classList.add('scroll-locked');
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onEsc);
    };
  }, [note, onClose]);

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          key="comment-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Message from ${note.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed inset-0 bg-black/92 flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#0d0d13] border-2 border-[#d4af37]/55 text-[#f6f1e6] grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-[0_0_50px_rgba(255,26,36,0.28)]"
          >
            <div className="absolute inset-x-0 top-0 saber-beam-solid z-20" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close note modal"
              className="absolute top-3 right-3 z-30 w-9 h-9 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Portrait Left */}
            <div
              className="md:col-span-5 relative h-64 md:h-auto min-h-[260px] flex items-end justify-center overflow-hidden"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(255,26,36,0.36) 0%, rgba(212,175,55,0.16) 45%, #07070a 86%)',
              }}
            >
              <img
                src={assetUrl(note.portraitPng)}
                alt={note.name}
                className="h-[92%] w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.8)]"
              />
            </div>

            {/* Comment Content Right */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <span className="u-font-oswald text-xs tracking-[0.28em] text-[#ff3340] font-bold">
                {note.tag[locale]} • {note.relation[locale]}
              </span>
              <h3 className="mt-1 u-font-oswald font-bold text-3xl sm:text-4xl tracking-[0.06em] text-gold-metallic">
                {note.name}
              </h3>
              <div className="w-16 saber-beam-solid my-4" />
              <p className="text-sm sm:text-base text-[#f6f1e6]/85 leading-[1.85]">
                “{note.message[locale]}”
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

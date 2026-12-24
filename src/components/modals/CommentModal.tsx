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
          aria-label={`Pesan dari ${note.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed inset-0 bg-[#1a1533]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl bg-[#faf5eb] border-2 border-[#c99c4d] text-[#2c2428] grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close note modal"
              className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-[#7b1831] hover:bg-[#42b9b2] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              className="md:col-span-5 relative h-60 md:h-auto min-h-[240px] flex items-end justify-center overflow-hidden"
              style={{
                background: `linear-gradient(180deg, ${note.accentColor}44 0%, #f3e9d6 100%)`,
              }}
            >
              <img
                src={assetUrl(note.portraitPng)}
                alt={note.name}
                className="h-[92%] w-auto object-contain object-bottom"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#42b9b2]">
                {note.tag[locale]} • {note.relation[locale]}
              </span>
              <h3 className="mt-1 u-font-serif font-bold text-3xl text-[#7b1831]">{note.name}</h3>
              <div className="w-16 h-[2px] bg-[#c99c4d] my-4" />
              <p className="u-font-serif italic text-lg text-[#453a3d] leading-relaxed">
                “{note.message[locale]}”
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

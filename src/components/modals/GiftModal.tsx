import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Gift, MapPin } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';
import { Tilt25D } from '../ui/Tilt25D';

interface GiftModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function GiftModal({ open, locale, onClose }: GiftModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('scroll-locked');
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\s+/g, ''));
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // clipboard fallback
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="gift-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Gift"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed inset-0 bg-black/92 flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#0c0c12] border-2 border-[#d4af37]/55 text-[#f6f1e6] overflow-hidden shadow-[0_0_50px_rgba(255,26,36,0.28)] my-auto"
          >
            <div className="saber-beam-solid" />
            <div className="flex items-center justify-between px-6 py-4 bg-[#060608] border-b border-[#d4af37]/25">
              <div className="flex items-center gap-2.5 u-font-oswald text-lg tracking-[0.16em] text-gold-metallic font-bold">
                <Gift className="w-5 h-5 text-[#ff1a24]" />
                <span>{locale === 'id' ? 'WEDDING GIFT / TANDA KASIH' : 'WEDDING GIFT'}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gift modal"
                className="w-9 h-9 bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm text-[#f6f1e6]/80 leading-relaxed">
                {WEDDING_DATA.gift.subtitle[locale]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WEDDING_DATA.gift.accounts.map((acc, idx) => {
                  const isCopied = copiedId === acc.id;
                  return (
                    <Tilt25D key={acc.id} maxTilt={6}>
                      <div
                        className="bg-[#060608] border border-[#d4af37]/35 border-t-4 p-5 flex flex-col justify-between gap-4 h-full"
                        style={{ borderTopColor: idx === 0 ? '#ff1a24' : '#d4af37' }}
                      >
                        <div>
                          <span className="u-font-oswald text-xs tracking-[0.26em] text-[#d4af37]">
                            {acc.bankName}
                          </span>
                          <p className="mt-1.5 u-font-oswald text-2xl font-bold tracking-[0.1em] text-[#faebb2]">
                            {acc.accountNumber}
                          </p>
                          <p className="mt-1 text-xs text-[#f6f1e6]/75">a.n. {acc.accountHolder}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(acc.id, acc.accountNumber)}
                          className={`saber-hover-btn inline-flex items-center justify-center gap-2 py-2.5 px-3 u-font-oswald text-xs tracking-[0.2em] font-bold cursor-pointer ${
                            isCopied
                              ? 'bg-[#d4af37] text-black'
                              : 'bg-[#ff1a24] hover:bg-[#d4af37] hover:text-black text-white'
                          }`}
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>
                            {isCopied
                              ? locale === 'id'
                                ? 'TERSALIN!'
                                : 'COPIED!'
                              : locale === 'id'
                                ? 'SALIN REKENING'
                                : 'COPY ACCOUNT'}
                          </span>
                        </button>
                      </div>
                    </Tilt25D>
                  );
                })}
              </div>

              <div className="bg-[#08080c] border border-[#d4af37]/30 p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#ff3340] shrink-0 mt-0.5" />
                <div>
                  <span className="u-font-oswald text-xs tracking-[0.24em] text-[#d4af37]">
                    {locale === 'id' ? 'ALAMAT PENGIRIMAN KADO' : 'GIFT SHIPPING ADDRESS'}
                  </span>
                  <p className="text-sm font-bold text-[#faebb2] mt-1">
                    {WEDDING_DATA.gift.shippingAddress.recipient}
                  </p>
                  <p className="text-xs text-[#f6f1e6]/75 mt-0.5">
                    {WEDDING_DATA.gift.shippingAddress.address}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

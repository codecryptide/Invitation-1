import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Gift, MapPin } from 'lucide-react';
import { Locale, WEDDING_DATA } from '../../data/wedding';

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
            className="w-full max-w-2xl bg-[#111114] border-2 border-[#ff211e] text-white overflow-hidden shadow-2xl my-auto"
          >
            <div className="flex items-center justify-between px-6 py-4 bg-black border-b border-white/15">
              <div className="flex items-center gap-2.5 u-font-oswald text-lg tracking-[0.16em]">
                <Gift className="w-5 h-5 text-[#ff211e]" />
                <span>{locale === 'id' ? 'WEDDING GIFT / TANDA KASIH' : 'WEDDING GIFT'}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gift modal"
                className="w-9 h-9 bg-[#ff211e] hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm text-white/80 leading-relaxed">
                {WEDDING_DATA.gift.subtitle[locale]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WEDDING_DATA.gift.accounts.map((acc) => {
                  const isCopied = copiedId === acc.id;
                  return (
                    <div
                      key={acc.id}
                      className="bg-black border-t-4 p-5 flex flex-col justify-between gap-4"
                      style={{ borderColor: acc.accent }}
                    >
                      <div>
                        <span className="u-font-oswald text-xs tracking-[0.26em] text-white/60">
                          {acc.bankName}
                        </span>
                        <p className="mt-1.5 u-font-oswald text-2xl font-bold tracking-[0.1em] text-white">
                          {acc.accountNumber}
                        </p>
                        <p className="mt-1 text-xs text-white/75">a.n. {acc.accountHolder}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(acc.id, acc.accountNumber)}
                        className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 u-font-oswald text-xs tracking-[0.2em] font-bold transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-[#00fa9a] text-black'
                            : 'bg-[#ff211e] hover:bg-white hover:text-black text-white'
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
                  );
                })}
              </div>

              {/* Gift Delivery Address */}
              <div className="bg-white/5 border border-white/15 p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#ff4040] shrink-0 mt-0.5" />
                <div>
                  <span className="u-font-oswald text-xs tracking-[0.24em] text-[#ff4040]">
                    {locale === 'id' ? 'ALAMAT PENGIRIMAN KADO' : 'GIFT SHIPPING ADDRESS'}
                  </span>
                  <p className="text-sm font-bold text-white mt-1">
                    {WEDDING_DATA.gift.shippingAddress.recipient}
                  </p>
                  <p className="text-xs text-white/75 mt-0.5">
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

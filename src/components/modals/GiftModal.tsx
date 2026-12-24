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
          aria-label="Tanda Kasih"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 'var(--z-modal)' as unknown as number }}
          className="fixed inset-0 bg-[#1a1533]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#faf5eb] border-2 border-[#c99c4d] text-[#2c2428] overflow-hidden shadow-2xl my-auto"
          >
            <div className="tenun-border-strip w-full" />
            <div className="flex items-center justify-between px-6 py-4 bg-white/80 border-b border-[#c99c4d]/30">
              <div className="flex items-center gap-2 u-font-serif font-bold text-2xl text-[#7b1831]">
                <Gift className="w-5 h-5 text-[#42b9b2]" />
                <span>{locale === 'id' ? 'Tanda Kasih / Wedding Gift' : 'Wedding Gift'}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gift modal"
                className="w-9 h-9 rounded-full bg-[#7b1831] hover:bg-[#42b9b2] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm text-[#5c4e52] leading-relaxed">
                {WEDDING_DATA.gift.subtitle[locale]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WEDDING_DATA.gift.accounts.map((acc) => {
                  const isCopied = copiedId === acc.id;
                  return (
                    <div
                      key={acc.id}
                      className="rounded-2xl bg-white border border-[#c99c4d]/45 border-t-4 p-5 flex flex-col justify-between gap-4 shadow-sm"
                      style={{ borderTopColor: acc.accent }}
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#42b9b2]">
                          {acc.bankName}
                        </span>
                        <p className="mt-1.5 u-font-serif text-2xl font-bold text-[#7b1831]">
                          {acc.accountNumber}
                        </p>
                        <p className="mt-1 text-xs text-[#5c4e52]">a.n. {acc.accountHolder}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(acc.id, acc.accountNumber)}
                        className={`maritime-btn inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-3 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                          isCopied
                            ? 'bg-[#42b9b2] text-white'
                            : 'bg-[#7b1831] text-[#faf5eb]'
                        }`}
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>
                          {isCopied
                            ? locale === 'id'
                              ? 'Tersalin!'
                              : 'Copied!'
                            : locale === 'id'
                              ? 'Salin Rekening'
                              : 'Copy Account'}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white/80 border border-[#c99c4d]/35 p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#7b1831] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#42b9b2]">
                    {locale === 'id' ? 'Alamat Pengiriman Kado' : 'Gift Shipping Address'}
                  </span>
                  <p className="text-sm font-bold text-[#2c2428] mt-1">
                    {WEDDING_DATA.gift.shippingAddress.recipient}
                  </p>
                  <p className="text-xs text-[#5c4e52] mt-0.5">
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

'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';

const BREVO_URL =
  'https://5ec71660.sibforms.com/serve/MUIFAHZs1bRnszL5gJRxedS-FK4Uv3K4yaUhEoZcAN7NrlHFPFPToYMweVddJy7VjjW8x9Le-eebE3eGgBm42TRLkd0emJWF6ksHBy79Uf9A8_yIKQb6AOJ_A3JELt8zg8GtAfrdWIp-Y02hzw7Kv9XYRyVRQVHIAjzoz-QRP5T4KkgN0WS-qpM2Lo-wkmuyhoXG6w9oD9aInZpO';

export default function NewsletterPopup() {
  const t = useTranslations('newsletter');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsVisible(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  const handleClose = () => setIsVisible(false);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="newsletter-title"
          className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[60] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[22rem]"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#12333C]/10 bg-[#F6F1E6] p-5 shadow-[0_24px_60px_-24px_rgba(18,51,60,0.55)] sm:p-6">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-[#D9A94C]"
            />

            <button
              onClick={handleClose}
              aria-label={t('closeButton')}
              className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full text-[#12333C]/50 transition-colors hover:bg-[#12333C]/5 hover:text-[#12333C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12333C]"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <p className="pr-9 text-[10px] uppercase leading-relaxed tracking-[0.28em] text-[#8A6A1F]">
              Design Medicine · Newsletter
            </p>

            <h3
              id="newsletter-title"
              className="mt-3 pr-6 font-serif text-xl leading-snug text-[#12333C] sm:text-2xl"
            >
              {t('title')}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#3C4A4F]">
              {t('description')}
            </p>

            <button
              onClick={() =>
                window.open(BREVO_URL, '_blank', 'noopener,noreferrer')
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9A94C] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#12333C] transition-transform duration-300 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12333C]"
            >
              {t('subscribeButton')}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

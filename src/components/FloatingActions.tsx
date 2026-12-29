import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';
import { buildGeneralWhatsAppUrl } from '../utils/storage';

interface FloatingActionsProps {
  lang: Language;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ lang }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const t = TRANSLATIONS[lang].floating;
  const isRtl = lang === 'ar';

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = buildGeneralWhatsAppUrl(
    isRtl
      ? 'السلام عليكم استوديو AZORA، أود الاستفسار عن تصميم وتطوير موقع إلكتروني لنشاطي.'
      : 'Hello AZORA Digital Studio, I would like to inquire about designing and building a website.'
  );

  return (
    <div
      aria-label={isRtl ? 'إجراءات سريعة' : 'Quick actions'}
      className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-30 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {/* Back to Top Button (Appears after scrolling) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.backToTop}
          title={t.backToTop}
          className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171A22]/95 hover:bg-[#1D212B] text-[#F8FAFC] border border-white/15 hover:border-[#3B82F6]/50 shadow-lg backdrop-blur-md transition-all duration-150 active:scale-95"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      {/* Floating WhatsApp Button — Compact 48x48 on mobile to never obscure content, labeled pill on sm+ */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsappLabel}
        title={t.whatsappLabel}
        className="pointer-events-auto inline-flex items-center justify-center gap-2 min-w-[48px] min-h-[48px] sm:px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white border border-[#60A5FA]/30 shadow-[0_10px_28px_-6px_rgba(37,99,235,0.55)] transition-all duration-150 active:scale-95"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          {t.whatsappLabel}
        </span>
      </a>
    </div>
  );
};

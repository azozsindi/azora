import React from 'react';
import { X, Lock, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';

interface AdminViewProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Strictly locked placeholder view.
 * Admin access remains disabled and hidden from visitors until
 * the final server-side / cloud authentication approach is approved.
 * Zero hardcoded passwords, zero client data exposed.
 */
export const AdminView: React.FC<AdminViewProps> = ({
  lang,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[lang].admin;
  const isRtl = lang === 'ar';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="locked-admin-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div className="bg-[#171A22] border border-white/12 rounded-2xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl text-center">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق' : 'Close'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#CBD5E1] hover:text-white hover:bg-white/10 rounded-xl border border-white/12 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-[#0B0D12] border border-[#3B82F6]/35 mx-auto flex items-center justify-center text-[#60A5FA]">
          <Lock className="w-7 h-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h3 id="locked-admin-title" className="text-xl font-bold text-[#F8FAFC]">
            {t.authRequired}
          </h3>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            {t.authNotice}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#94A3B8] pt-2">
          <ShieldCheck className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
          <span>
            {isRtl
              ? 'لا يتم عرض أي بيانات عملاء قبل تفعيل المصادقة السحابية.'
              : 'No client records are exposed before cloud authentication is enabled.'}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] px-5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors"
        >
          {isRtl ? 'العودة إلى الموقع' : 'Return to Website'}
        </button>
      </div>
    </div>
  );
};

import React, { useEffect } from 'react';
import { X, Shield, FileText } from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../config/studio';

interface LegalModalsProps {
  lang: Language;
  isOpen: boolean;
  type: 'privacy' | 'terms';
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({
  lang,
  isOpen,
  type,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isRtl = lang === 'ar';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="bg-[#171A22] border border-white/12 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#171A22]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-2.5 min-w-0">
            {type === 'privacy' ? (
              <Shield className="w-5 h-5 text-[#60A5FA] shrink-0" aria-hidden="true" />
            ) : (
              <FileText className="w-5 h-5 text-[#60A5FA] shrink-0" aria-hidden="true" />
            )}
            <h3
              id="legal-modal-title"
              className="text-base font-bold text-[#F8FAFC] tracking-tight truncate"
            >
              {type === 'privacy'
                ? isRtl
                  ? 'سياسة الخصوصية — استوديو آزورا الرقمي'
                  : 'Privacy Policy — AZORA Digital Studio'
                : isRtl
                ? 'شروط وأحكام الخدمة — استوديو آزورا الرقمي'
                : 'Terms of Service — AZORA Digital Studio'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق' : 'Close'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#CBD5E1] hover:text-white hover:bg-white/10 rounded-xl border border-white/12 transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 text-sm text-[#CBD5E1] leading-relaxed text-start">
          {type === 'privacy' ? (
            isRtl ? (
              <>
                <p className="text-[#F8FAFC] font-medium">
                  نلتزم في استوديو AZORA بحماية خصوصية بيانات عملائنا وزوار موقعنا وفق الأنظمة المعمول بها في المملكة العربية السعودية.
                </p>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">1. جمع البيانات</h4>
                  <p>
                    نجمع فقط البيانات التي تزودنا بها طواعية عبر نموذج طلب المشروع (مثل: الاسم، اسم النشاط التجاري، رقم الواتساب، والبريد الإلكتروني)، وذلك لغرض التواصل معك وتقديم عروض الأسعار ودراسة احتياج مشروعك.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">2. سرية المعلومات والملكية</h4>
                  <p>
                    لا نبيع أو نشارك أو نؤجر أي بيانات شخصية أو تجارية لأي طرف ثالث. معلومات فكرتك ومشروعك تعتبر سرية بالكامل.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">3. التخزين المحلي</h4>
                  <p>
                    يستخدم الموقع تخزيناً محلياً خفيفاً فقط لحفظ تفضيلات اللغة وحالة عرض مقدمة الموقع، دون أي تتبع إعلاني خارجي.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">4. التواصل</h4>
                  <p>
                    لأي استفسار بشأن سياسة الخصوصية، يمكنك مراسلتنا مباشرة عبر البريد الإلكتروني:{' '}
                    <a
                      href={`mailto:${STUDIO_CONFIG.contact.email}`}
                      className="text-[#60A5FA] hover:underline font-mono"
                    >
                      {STUDIO_CONFIG.contact.email}
                    </a>
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="text-[#F8FAFC] font-medium">
                  AZORA Digital Studio is dedicated to protecting client privacy in accordance with applicable regulations in Saudi Arabia.
                </p>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">1. Data Collection</h4>
                  <p>
                    We collect only the details you voluntarily provide via our project inquiry form solely to review your requirements and prepare your proposal.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">2. Confidentiality</h4>
                  <p>
                    We never sell, rent, or distribute your personal or business information to third parties.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#F8FAFC]">3. Contact</h4>
                  <p>
                    For privacy questions, email us at{' '}
                    <a
                      href={`mailto:${STUDIO_CONFIG.contact.email}`}
                      className="text-[#60A5FA] hover:underline font-mono"
                    >
                      {STUDIO_CONFIG.contact.email}
                    </a>
                  </p>
                </div>
              </>
            )
          ) : isRtl ? (
            <>
              <p className="text-[#F8FAFC] font-medium">
                تحدد هذه الوثيقة الشروط المنظمة لخدمات التصميم والتطوير البرمجي المقدمة من استوديو AZORA الرقمي:
              </p>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">1. نطاق العمل والاتفاق</h4>
                <p>
                  يتم اعتماد نطاق العمل وقائمة المخرجات بدقة قبل بدء التنفيذ. أي تعديلات جوهرية خارج النطاق المتفق عليه تتطلب اتفاقاً مستقلاً.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">2. الدومين والاستضافات الخارجية</h4>
                <p>
                  يتم تسجيل اسم النطاق (الدومين) وأي اشتراكات خوادم مدفوعة باسم العميل مباشرة لضمان ملكيته التامة، وتكون رسوم التجديد السنوية على عاتق العميل.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">3. حقوق الملكية الفكرية</h4>
                <p>
                  بعد سداد كامل مستحقات المشروع، تنتقل ملكية الكود النهائي والتصميم المخصص للعميل بالكامل، مع احتفاظ الاستوديو بحق عرض النموذج ضمن سجل أعماله ما لم يُتفق خطياً على غير ذلك.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">4. شفافية الأداء ومحركات البحث</h4>
                <p>
                  نلتزم بتطبيق المعايير التقنية القياسية لتهيئة محركات البحث والأداء السريع، ولكننا نوضح بشفافية عدم ضمان ترتيب محدد في نتائج بحث جوجل.
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="text-[#F8FAFC] font-medium">
                These terms govern web design and development services provided by AZORA Digital Studio:
              </p>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">1. Scope of Work</h4>
                <p>
                  All deliverables and milestones are confirmed before work begins. Out-of-scope additions require separate approval.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">2. Domain & Hosting Ownership</h4>
                <p>
                  Domains and external hosting accounts are registered directly in the client&apos;s name for full ownership.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">3. Intellectual Property Handover</h4>
                <p>
                  Upon full payment, custom source code and assets are delivered to the client.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#F8FAFC]">4. SEO Transparency</h4>
                <p>
                  We apply clean technical SEO standards without making artificial guarantees regarding search engine rankings.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors"
          >
            {isRtl ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

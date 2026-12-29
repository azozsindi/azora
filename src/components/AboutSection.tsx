import React from 'react';
import { CheckCircle2, Quote } from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].about;
  const isRtl = lang === 'ar';

  return (
    <section
      id="about"
      className="py-24 sm:py-32 lg:py-36 bg-[#0B0D12] relative border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Founder Profile & Principles Card */}
          <div className="lg:col-span-5">
            <div className="azora-card rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-12 -end-12 w-44 h-44 bg-[#3B82F6]/12 rounded-full blur-[70px] pointer-events-none"
              />

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#0B0D12] border border-[#3B82F6]/35 flex items-center justify-center font-mono font-bold text-2xl text-[#60A5FA] shrink-0">
                  AZ
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight">
                    {t.founderName}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] mt-0.5">
                    {t.founderRole}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    {isRtl
                      ? STUDIO_CONFIG.contact.locationAr
                      : STUDIO_CONFIG.contact.locationEn}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="text-xs font-semibold text-[#F8FAFC]">
                  {t.valuesHeading}
                </div>
                <ul className="space-y-2.5">
                  {t.values.map((val, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Editorial Narrative & Quote */}
          <div className="lg:col-span-7 space-y-6 text-start">
            <p className="text-xs sm:text-sm font-semibold text-[#60A5FA] tracking-wide">
              {t.badge}
            </p>

            <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight text-balance">
              {t.title}
            </h2>

            {/* Clean Hairline Quote Block (No thick left accent border) */}
            <figure className="p-6 rounded-2xl bg-[#171A22] border border-white/10 space-y-3">
              <Quote className="w-6 h-6 text-[#60A5FA]/80" aria-hidden="true" />
              <blockquote className="text-base sm:text-lg text-[#F8FAFC] font-medium leading-relaxed">
                {t.quote}
              </blockquote>
              <figcaption className="text-xs font-semibold text-[#CBD5E1] pt-1">
                — {t.founderName}
              </figcaption>
            </figure>

            <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              <p>
                {isRtl
                  ? 'انطلق استوديو AZORA بهدف سد الفجوة بين التصاميم المكررة وبين الحلول المبالغ في تعقيدها وتكاليفها. نعمل مع أصحاب المشاريع الصغيرة والمتوسطة، والورش، والمتاجر، والعيادات في السعودية لنقدم لهم واجهات ويب أصيلة تمثل هويتهم بكل احترافية.'
                  : 'AZORA Digital Studio was founded to bridge the gap between generic templates and overly complex enterprise agencies. We partner directly with business owners, workshops, retail stores, and service providers across Saudi Arabia to craft authentic digital platforms.'}
              </p>
              <p>
                {isRtl
                  ? 'لا نعتمد على وعود وهمية أو أرقام مختلقة؛ بل نعتمد على كود نظيف وتجربة استخدام سريعة ومباشرة تخدم أهداف نشاطك الفعلي وتسهم في تسهيل وصول عملائك إليك.'
                  : 'We avoid exaggerated vanity metrics and artificial guarantees. Instead, we deliver clean architecture, instant touch responsiveness, and direct conversion pathways tailored to your business.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

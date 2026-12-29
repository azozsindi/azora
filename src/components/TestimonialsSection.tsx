import React from 'react';
import { Quote } from 'lucide-react';
import { Language } from '../types';
import { TESTIMONIALS_DATA } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].testimonials;
  const isRtl = lang === 'ar';

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 lg:py-36 bg-[#11141B] relative border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-20 space-y-4">
          <p className="text-xs sm:text-sm font-semibold text-[#60A5FA] tracking-wide">
            {t.badge}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight text-balance">
            {t.title}
          </h2>
          <p className="text-base text-[#CBD5E1] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Clean, Uncrowded 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {TESTIMONIALS_DATA.map((item) => (
            <figure
              key={item.id}
              className="azora-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 h-full"
            >
              <div className="space-y-4">
                <Quote
                  className="w-7 h-7 text-[#60A5FA]/70"
                  aria-hidden="true"
                />
                <blockquote className="text-sm sm:text-[15px] text-[#F8FAFC]/95 leading-relaxed">
                  {isRtl ? item.quoteAr : item.quoteEn}
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-white/8 space-y-1">
                <div className="text-sm font-bold text-[#F8FAFC]">
                  {isRtl ? item.authorAr : item.authorEn}
                </div>
                <div className="text-xs text-[#CBD5E1] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span>{isRtl ? item.roleAr : item.roleEn}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="text-[#94A3B8]">
                    {isRtl ? item.projectAr : item.projectEn}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

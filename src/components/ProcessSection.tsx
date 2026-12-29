import React from 'react';
import { Compass, Palette, Code, Rocket, Clock } from 'lucide-react';
import { Language } from '../types';
import { PROCESS_STEPS } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';

interface ProcessSectionProps {
  lang: Language;
}

const STEP_ICONS = [Compass, Palette, Code, Rocket];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].process;
  const isRtl = lang === 'ar';

  return (
    <section
      id="process"
      className="py-24 sm:py-32 lg:py-36 bg-[#11141B] relative border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 sm:mb-20 gap-6">
          <div className="max-w-2xl space-y-4">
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

          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CBD5E1] bg-[#171A22] border border-white/10 px-4 py-3 rounded-xl max-w-md">
            <Clock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.timeDisclaimer}</span>
          </div>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          {PROCESS_STEPS.map((item, index) => {
            const Icon = STEP_ICONS[index];
            const title = isRtl ? item.titleAr : item.titleEn;
            const desc = isRtl ? item.descAr : item.descEn;

            return (
              <article
                key={item.step}
                className="azora-card rounded-2xl p-6 flex flex-col justify-between gap-4 h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#0B0D12] border border-white/12 flex items-center justify-center text-[#60A5FA]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-2xl font-bold font-mono text-[#94A3B8] tabular-nums">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F8FAFC] tracking-tight leading-snug">
                    {title}
                  </h3>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

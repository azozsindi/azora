import React from 'react';
import { Palette, Gauge, FileCheck2, KeyRound } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';

interface WhyUsSectionProps {
  lang: Language;
}

const ICONS = [Palette, Gauge, FileCheck2, KeyRound];

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].whyUs;

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#0B0D12] relative border-t border-white/8">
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

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          {t.points.map((point, index) => {
            const Icon = ICONS[index % ICONS.length];

            return (
              <article
                key={index}
                className="azora-card rounded-2xl p-6 flex flex-col justify-between gap-6 h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#0B0D12] border border-white/12 flex items-center justify-center text-[#60A5FA]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#94A3B8] tabular-nums">
                      0{index + 1}.
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F8FAFC] tracking-tight leading-snug">
                    {point.title}
                  </h3>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {point.desc}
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

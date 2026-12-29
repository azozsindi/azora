import React, { useState } from 'react';
import {
  LayoutTemplate,
  Building2,
  Code2,
  Database,
  Globe2,
  CalendarCheck2,
  ShieldCheck,
  MessageCircle,
  Check,
  ChevronDown,
} from 'lucide-react';
import { Language } from '../types';
import { SERVICES_DATA } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';
import { buildServiceWhatsAppUrl } from '../utils/storage';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutTemplate,
  Building2,
  Code2,
  Database,
  Globe2,
  CalendarCheck2,
  ShieldCheck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onSelectService,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const t = TRANSLATIONS[lang].services;
  const isRtl = lang === 'ar';

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-24 sm:py-32 lg:py-36 bg-[#0B0D12] relative border-t border-white/8">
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

        {/* Uniform-Height Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {SERVICES_DATA.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Code2;
            const isExpanded = expandedId === service.id;
            const title = isRtl ? service.titleAr : service.titleEn;
            const shortDesc = isRtl ? service.shortDescAr : service.shortDescEn;
            const fullDesc = isRtl ? service.fullDescAr : service.fullDescEn;
            const deliverables = isRtl ? service.deliverablesAr : service.deliverablesEn;
            const waUrl = buildServiceWhatsAppUrl(title, lang);

            return (
              <article
                key={service.id}
                className="azora-card-interactive rounded-2xl p-6 flex flex-col justify-between h-full group"
              >
                <div className="space-y-4">
                  {/* Top Row: Consistent Icon + Editorial Index */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0B0D12] border border-white/12 flex items-center justify-center text-[#60A5FA] group-hover:border-[#3B82F6]/45 transition-colors shrink-0">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#94A3B8] tabular-nums">
                      {service.number}.
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] tracking-tight leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {isExpanded ? fullDesc : shortDesc}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div className="pt-4 border-t border-white/8 space-y-2">
                    <div className="text-xs font-semibold text-[#F8FAFC]/90">
                      {t.deliverablesHeading}
                    </div>
                    <ul className="space-y-2">
                      {deliverables.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[#CBD5E1] leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Action Area (44px+ touch targets) */}
                <div className="pt-6 mt-6 border-t border-white/8 space-y-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all duration-150 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.cta}</span>
                  </a>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleExpand(service.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors rounded-lg"
                    >
                      <span>
                        {isExpanded
                          ? isRtl
                            ? 'عرض مختصر'
                            : 'Show less'
                          : isRtl
                          ? 'تفاصيل أكثر'
                          : 'More details'}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectService(title)}
                      className="inline-flex items-center min-h-[44px] px-2 text-xs font-medium text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline transition-colors rounded-lg"
                    >
                      {t.ctaForm}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

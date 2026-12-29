import React from 'react';
import { Check, MessageCircle, ShieldAlert, Award } from 'lucide-react';
import { Language } from '../types';
import { PRICING_PACKAGES, PRICING_COMPARISON } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';
import { buildPackageWhatsAppUrl } from '../utils/storage';

interface PricingSectionProps {
  lang: Language;
  onSelectPackage: (packageName: string) => void;
  onRequestCustomQuote: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  lang,
  onSelectPackage,
  onRequestCustomQuote,
}) => {
  const t = TRANSLATIONS[lang].pricing;
  const isRtl = lang === 'ar';

  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 lg:py-36 bg-[#0B0D12] relative border-t border-white/8"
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

        {/* 3 Pricing Package Cards (Featured Tier Highlighted in AZORA Primary Blue) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16 sm:mb-20">
          {PRICING_PACKAGES.map((pkg) => {
            const name = isRtl ? pkg.nameAr : pkg.nameEn;
            const tierBadge = isRtl ? pkg.tierBadgeAr : pkg.tierBadgeEn;
            const desc = isRtl ? pkg.descriptionAr : pkg.descriptionEn;
            const features = isRtl ? pkg.featuresAr : pkg.featuresEn;
            const prefix = isRtl ? pkg.pricePrefixAr : pkg.pricePrefixEn;
            const disclaimer = isRtl ? pkg.disclaimerAr : pkg.disclaimerEn;
            const isFeatured = Boolean(pkg.popular);
            const waUrl = buildPackageWhatsAppUrl(name, pkg.price, prefix, lang);

            return (
              <article
                key={pkg.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-200 ${
                  isFeatured
                    ? 'bg-[#191D27] border-2 border-[#3B82F6]/80 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.28)] lg:-translate-y-1'
                    : 'bg-[#171A22] border border-white/10 hover:border-white/22 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55)]'
                }`}
              >
                <div className="space-y-6">
                  {/* Tier Lead-in Line */}
                  <div className="space-y-2">
                    {tierBadge && (
                      <div
                        className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wide ${
                          isFeatured
                            ? 'px-3 py-1 rounded-lg bg-[#2563EB] text-[#F8FAFC] shadow-sm'
                            : 'text-[#CBD5E1]'
                        }`}
                      >
                        {isFeatured && (
                          <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{tierBadge}</span>
                      </div>
                    )}

                    <h3 className="text-xl font-bold text-[#F8FAFC] tracking-tight leading-snug">
                      {name}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {desc}
                    </p>
                  </div>

                  {/* Price Block with Tabular Numerals */}
                  <div className="pt-4 border-t border-white/10 flex items-baseline gap-2">
                    {prefix && (
                      <span className="text-xs font-medium text-[#CBD5E1]">
                        {prefix}
                      </span>
                    )}
                    <span
                      className={`text-4xl font-bold tracking-tight tabular-nums font-mono ${
                        isFeatured ? 'text-[#60A5FA]' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {pkg.price.toLocaleString('en-US')}
                    </span>
                    <span className="text-sm font-semibold text-[#CBD5E1]">
                      {t.currency}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F8FAFC]/90">
                      {isRtl ? 'محتويات الباقة:' : 'Package Inclusions:'}
                    </div>
                    <ul className="space-y-2.5">
                      {features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8FAFC]/95"
                        >
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5 text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Disclaimer + Direct WhatsApp Selection CTA */}
                <div className="pt-6 mt-6 border-t border-white/10 space-y-4">
                  {disclaimer && (
                    <div className="flex items-start gap-2 text-xs text-[#CBD5E1] leading-relaxed">
                      <ShieldAlert
                        className="w-4 h-4 shrink-0 text-[#60A5FA] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{disclaimer}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full min-h-[48px] px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-150 inline-flex items-center justify-center gap-2 active:scale-[0.98] ${
                        isFeatured
                          ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.5)]'
                          : 'bg-[#0B0D12] hover:bg-white/10 text-[#F8FAFC] border border-white/15'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.cta}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectPackage(name)}
                      className="w-full min-h-[44px] px-3 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors rounded-lg"
                    >
                      {t.ctaForm}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clear Feature Comparison Table */}
        <div className="bg-[#11141B] border border-white/10 rounded-2xl overflow-hidden mb-10">
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-[#F8FAFC]">
              {t.comparisonTitle}
            </h3>
            <span className="text-xs text-[#CBD5E1]">
              {isRtl ? 'اسحب أفقياً على الجوال لعرض كافة الأعمدة' : 'Scroll horizontally on small screens'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-start border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#0B0D12]/60 text-xs sm:text-sm">
                  <th
                    scope="col"
                    className="py-4 px-5 font-semibold text-[#CBD5E1] text-start w-1/4"
                  >
                    {t.comparisonFeature}
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 font-semibold text-[#F8FAFC] text-start w-1/4"
                  >
                    <div>{isRtl ? 'موقع البداية' : 'Starter'}</div>
                    <div className="font-mono text-xs text-[#CBD5E1] tabular-nums mt-0.5">
                      699 {t.currency}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 font-bold text-[#60A5FA] bg-[#3B82F6]/[0.07] text-start w-1/4"
                  >
                    <div>{isRtl ? 'الباقة الذهبية' : 'Golden Package'}</div>
                    <div className="font-mono text-xs text-[#F8FAFC] tabular-nums mt-0.5">
                      1,299 {t.currency}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 font-semibold text-[#F8FAFC] text-start w-1/4"
                  >
                    <div>{isRtl ? 'الأعمال المتكامل' : 'Integrated'}</div>
                    <div className="font-mono text-xs text-[#CBD5E1] tabular-nums mt-0.5">
                      {isRtl ? 'من 2,499' : 'From 2,499'} {t.currency}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-xs sm:text-sm">
                {PRICING_COMPARISON.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <th
                      scope="row"
                      className="py-3.5 px-5 font-medium text-[#F8FAFC] text-start"
                    >
                      {isRtl ? row.labelAr : row.labelEn}
                    </th>
                    <td className="py-3.5 px-5 text-[#CBD5E1]">
                      {isRtl ? row.starterAr : row.starterEn}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-[#F8FAFC] bg-[#3B82F6]/[0.05]">
                      {isRtl ? row.proAr : row.proEn}
                    </td>
                    <td className="py-3.5 px-5 text-[#CBD5E1]">
                      {isRtl ? row.integratedAr : row.integratedEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Custom Quote & Transparency Banner */}
        <div className="bg-[#171A22] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-start">
            <h4 className="text-lg font-bold text-[#F8FAFC] tracking-tight">
              {t.customQuote}
            </h4>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              {t.customQuoteDesc}
            </p>
            <p className="text-xs text-[#94A3B8] pt-1 leading-relaxed">
              {t.clarityNotes}
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestCustomQuote}
            className="w-full md:w-auto inline-flex items-center justify-center min-h-[48px] px-6 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            {t.customQuote}
          </button>
        </div>
      </div>
    </section>
  );
};

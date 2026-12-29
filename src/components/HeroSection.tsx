import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Eye,
  Layers,
  Briefcase,
  Headphones,
  Smartphone,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';
import { buildGeneralWhatsAppUrl } from '../utils/storage';

interface HeroSectionProps {
  lang: Language;
  onStartProject: () => void;
  onExploreWork: () => void;
}

const TRUST_ICONS = [Layers, Briefcase, Headphones];

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onExploreWork,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const t = TRANSLATIONS[lang].hero;
  const isRtl = lang === 'ar';

  const heroWhatsAppUrl = buildGeneralWhatsAppUrl(
    isRtl
      ? 'السلام عليكم استوديو AZORA، أرغب في بدء مشروع موقع إلكتروني جديد لنشاطي التجاري.'
      : 'Hello AZORA Digital Studio, I would like to start a new custom website project for my business.'
  );

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-32 overflow-x-clip"
    >
      {/* Subtle ambient blue glow */}
      <div
        aria-hidden="true"
        className="absolute top-16 -end-32 w-[420px] h-[420px] bg-[#3B82F6]/10 rounded-full blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-8 -start-32 w-[360px] h-[360px] bg-[#1E3A8A]/25 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Column 1: Value Proposition, Dual CTAs & Trust Strip */}
          <div className="lg:col-span-7 space-y-6 text-start min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-[#60A5FA] tracking-wide">
              {t.eyebrow}
            </p>

            <h1 className="text-[2rem] sm:text-4xl lg:text-[3rem] font-bold text-[#F8FAFC] tracking-tight leading-[1.22] text-balance">
              {t.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t.supporting}
            </p>

            {/* Primary & Secondary CTAs (48px min height touch targets) */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all duration-150 shadow-[0_12px_28px_-10px_rgba(37,99,235,0.5)] text-center"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.ctaPrimary}</span>
                {isRtl ? (
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
              </a>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold text-[#F8FAFC] hover:text-white bg-[#171A22] hover:bg-[#1D212B] border border-white/14 hover:border-white/25 rounded-xl transition-colors text-center"
              >
                <Eye className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span>{t.ctaSecondary}</span>
              </button>
            </div>

            {/* Concise Trust Strip: Services / Portfolio / Support */}
            <div className="pt-6 mt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {t.trustStrip.map((item, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#171A22] border border-white/10 flex items-center justify-center text-[#60A5FA] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#F8FAFC] leading-snug">
                        {item.label}
                      </div>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Interactive UI / Source Preview Panel */}
          <div className="lg:col-span-5 relative min-w-0">
            <div
              aria-hidden="true"
              className="absolute -inset-1 bg-gradient-to-tr from-[#3B82F6]/18 via-transparent to-[#1E3A8A]/18 rounded-2xl blur-lg pointer-events-none"
            />

            <div className="relative bg-[#11141B] border border-white/12 rounded-2xl shadow-[0_16px_40px_-16px_rgba(0,0,0,0.75)] overflow-hidden">
              {/* Preview Top Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0B0D12] border-b border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
                  <span className="text-xs font-mono text-[#CBD5E1] ms-2 truncate" dir="ltr">
                    azora.studio
                  </span>
                </div>

                {/* Segmented Tab Switcher */}
                <div
                  role="tablist"
                  aria-label={isRtl ? 'وضع المعاينة' : 'Preview mode'}
                  className="flex items-center gap-1 bg-[#171A22] p-1 rounded-lg border border-white/10 shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'preview'}
                    onClick={() => setActiveTab('preview')}
                    className={`min-h-[44px] px-3.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      activeTab === 'preview'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {isRtl ? 'الواجهة' : 'UI'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'code'}
                    onClick={() => setActiveTab('code')}
                    className={`min-h-[44px] px-3.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      activeTab === 'code'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {isRtl ? 'الكود' : 'Code'}
                  </button>
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-5 min-h-[340px] flex flex-col justify-between gap-4">
                {activeTab === 'preview' ? (
                  <div className="space-y-4">
                    {/* Studio Brand Strip */}
                    <div className="bg-[#171A22] border border-white/8 rounded-xl p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 border border-[#3B82F6]/35 flex items-center justify-center font-mono font-bold text-base text-[#60A5FA] shrink-0">
                          AZ
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                            {isRtl ? 'بناء موقع مخصص من الصفر' : 'Custom Built From Scratch'}
                          </div>
                          <div className="text-xs text-[#CBD5E1] truncate">
                            {isRtl ? 'هوية مستقلة وتجربة سريعة' : 'Independent identity & fast UX'}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#60A5FA] shrink-0">
                        {isRtl ? 'جاهز للإطلاق' : 'Launch Ready'}
                      </span>
                    </div>

                    {/* Showcase Highlights */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#171A22] border border-white/8 rounded-xl p-4 space-y-2">
                        <div className="text-xs font-semibold text-[#F8FAFC] flex items-center justify-between gap-1">
                          <span className="truncate">{isRtl ? 'خدمات السيارات' : 'Automotive'}</span>
                          <span className="text-[#60A5FA] font-mono shrink-0">DR.FIX</span>
                        </div>
                        <p className="text-xs text-[#CBD5E1] leading-relaxed">
                          {isRtl ? 'حجز فوري وربط مباشر عبر واتساب' : 'Instant booking & WhatsApp sync'}
                        </p>
                      </div>

                      <div className="bg-[#171A22] border border-white/8 rounded-xl p-4 space-y-2">
                        <div className="text-xs font-semibold text-[#F8FAFC] flex items-center justify-between gap-1">
                          <span className="truncate">{isRtl ? 'رحلات بحرية' : 'Marine'}</span>
                          <span className="text-[#F8FAFC]/85 font-mono shrink-0">RIWA</span>
                        </div>
                        <p className="text-xs text-[#CBD5E1] leading-relaxed">
                          {isRtl ? 'تنظيم الباقات ومواعيد الرحلات' : 'Packages & departure schedules'}
                        </p>
                      </div>
                    </div>

                    {/* Mobile & Bilingual Strip */}
                    <div className="bg-[#0B0D12] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#171A22] border border-white/10 flex items-center justify-center text-[#60A5FA] shrink-0">
                          <Smartphone className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-[#F8FAFC] truncate">
                            {isRtl ? 'متوافق مع الجوال (RTL & LTR)' : 'Mobile-First (RTL & LTR)'}
                          </div>
                          <div className="text-xs text-[#CBD5E1] truncate">
                            {isRtl ? 'أداء محسّن وتصفح سلس' : 'Optimized speed & accessibility'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    dir="ltr"
                    className="font-mono text-xs text-left space-y-1.5 bg-[#0B0D12] p-4 rounded-xl border border-white/10 overflow-x-auto text-[#F8FAFC]"
                  >
                    <div className="text-[#94A3B8]">// AZORA Project Specification</div>
                    <div>
                      <span className="text-[#60A5FA]">const </span>
                      <span className="text-white">project</span>
                      <span> = &#123;</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-[#CBD5E1]">brand: </span>
                      <span className="text-[#F8FAFC]">&quot;Your Business&quot;</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-[#CBD5E1]">languages: </span>
                      <span className="text-[#F8FAFC]">[&quot;ar-RTL&quot;, &quot;en-LTR&quot;]</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-[#CBD5E1]">responsive: </span>
                      <span className="text-[#60A5FA]">true</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-[#CBD5E1]">httpsDomain: </span>
                      <span className="text-[#60A5FA]">true</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-[#CBD5E1]">whatsappSync: </span>
                      <span className="text-[#60A5FA]">true</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-[#CBD5E1]">ownership: </span>
                      <span className="text-[#F8FAFC]">&quot;100% Client&quot;</span>
                    </div>
                    <div>&#125;;</div>
                  </div>
                )}

                <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs text-[#CBD5E1]">
                  <span>{isRtl ? 'استوديو آزورا الرقمي' : 'AZORA DIGITAL STUDIO'}</span>
                  <span>{isRtl ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

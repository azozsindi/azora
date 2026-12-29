import React from 'react';
import {
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG, SERVICES_DATA } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';
import { buildGeneralWhatsAppUrl } from '../utils/storage';
import { Logo } from './Logo';

interface FooterProps {
  lang: Language;
  onStartProject: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onStartProject,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const currentYear = new Date().getFullYear();

  const finalWhatsAppUrl = buildGeneralWhatsAppUrl(
    isRtl
      ? 'السلام عليكم استوديو AZORA، أرغب في بدء مشروع موقع إلكتروني جديد لنشاطي التجاري.'
      : 'Hello AZORA Digital Studio, I would like to start a new custom website project.'
  );

  return (
    <footer className="bg-[#0B0D12] text-[#F8FAFC] border-t border-white/10 relative overflow-x-clip">
      {/* Strong Pre-Footer Final CTA Section */}
      <div className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-white/8 bg-gradient-to-b from-[#11141B] to-[#0B0D12]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/50 to-transparent"
        />
        <div className="max-w-4xl mx-auto text-center space-y-7">
          <p className="text-xs sm:text-sm font-semibold text-[#60A5FA] tracking-wide">
            {isRtl ? 'استوديو آزورا الرقمي' : 'AZORA DIGITAL STUDIO'}
          </p>

          <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F8FAFC] leading-tight text-balance">
            {t.ctaSection.title}
          </h2>

          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {t.ctaSection.subtitle}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={finalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all shadow-[0_12px_28px_-10px_rgba(37,99,235,0.5)]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.ctaSection.primaryBtn}</span>
              {isRtl ? (
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </a>

            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 text-sm sm:text-base font-semibold text-[#F8FAFC] hover:text-white bg-[#171A22] hover:bg-[#1D212B] border border-white/14 rounded-xl transition-colors"
            >
              <span>{t.ctaSection.secondaryBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap (Extra bottom padding so floating action buttons never obscure links on mobile) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              <Logo
                size={64}
                ariaLabel={
                  isRtl ? 'شعار استوديو آزورا الرقمي' : 'AZORA Digital Studio Logo'
                }
              />
              <div className="flex flex-col">
                <span
                  dir="ltr"
                  className="font-mono text-2xl font-bold tracking-tight text-white leading-none"
                >
                  AZORA
                </span>
                <span className="text-[11px] font-mono text-[#94A3B8] tracking-wider mt-1">
                  DIGITAL STUDIO
                </span>
              </div>
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>

            <p className="text-xs text-[#94A3B8]">
              {isRtl
                ? 'المؤسس والمطوّر: عبدالعزيز سندي'
                : 'Founder & Developer: Abdulaziz Sindi'}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-0.5 text-sm text-[#CBD5E1]">
              {[
                { href: '#services', label: t.nav.services },
                { href: '#portfolio', label: t.nav.portfolio },
                { href: '#pricing', label: t.nav.pricing },
                { href: '#testimonials', label: t.nav.testimonials },
                { href: '#process', label: t.nav.process },
                { href: '#about', label: t.nav.about },
                { href: '#faq', label: t.nav.faq },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-0.5 text-sm text-[#CBD5E1]">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
                  >
                    {isRtl ? srv.titleAr : srv.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span>
                  {isRtl
                    ? STUDIO_CONFIG.contact.locationAr
                    : STUDIO_CONFIG.contact.locationEn}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span>
                  {isRtl
                    ? STUDIO_CONFIG.contact.workingHoursAr
                    : STUDIO_CONFIG.contact.workingHoursEn}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${STUDIO_CONFIG.contact.email}`}
                  className="font-mono text-xs sm:text-sm hover:text-white transition-colors inline-flex items-center min-h-[44px]"
                  dir="ltr"
                >
                  {STUDIO_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs sm:text-sm hover:text-white transition-colors inline-flex items-center min-h-[44px]"
                  dir="ltr"
                >
                  {STUDIO_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright & Legal Bar (No Admin Portal link exposed to visitors) */}
        <div className="pt-8 mt-12 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#CBD5E1]">
          <div>
            © {currentYear} {STUDIO_CONFIG.name}. {t.footer.rightsReserved}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="min-h-[44px] px-2 hover:text-white transition-colors"
            >
              {t.footer.privacyPolicy}
            </button>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="min-h-[44px] px-2 hover:text-white transition-colors"
            >
              {t.footer.termsOfService}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

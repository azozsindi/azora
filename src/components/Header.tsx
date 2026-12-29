import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowLeft, ArrowRight, Globe, MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';
import { buildGeneralWhatsAppUrl } from '../utils/storage';
import { Logo } from './Logo';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenInquiry: (initialPackage?: string, initialService?: string) => void;
  onBackToGateway: () => void;
}

const SECTION_IDS = [
  'services',
  'portfolio',
  'pricing',
  'testimonials',
  'about',
  'faq',
  'contact',
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  onOpenInquiry,
  onBackToGateway,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollOffset = window.scrollY + 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const toggleLanguage = () => {
    onLanguageChange(lang === 'ar' ? 'en' : 'ar');
  };

  const desktopLinks = [
    { id: 'services', href: '#services', label: t.services },
    { id: 'portfolio', href: '#portfolio', label: t.portfolio },
    { id: 'pricing', href: '#pricing', label: t.pricing },
    { id: 'testimonials', href: '#testimonials', label: t.testimonials },
    { id: 'faq', href: '#faq', label: t.faq },
  ];

  const mobileLinks = [
    ...desktopLinks,
    { id: 'about', href: '#about', label: t.about },
    { id: 'contact', href: '#contact', label: t.contact },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = buildGeneralWhatsAppUrl(
    isRtl
      ? 'السلام عليكم استوديو AZORA، أرغب في بدء مشروع موقع إلكتروني جديد لنشاطي التجاري.'
      : 'Hello AZORA Digital Studio, I would like to start a new custom website project.'
  );

  return (
    <>
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:px-4 focus:py-3 focus:bg-[#2563EB] focus:text-white focus:rounded-xl focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#0B0D12]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65)]'
            : 'bg-[#0B0D12]/55 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] gap-2 sm:gap-4 lg:gap-8">
            {/* Zone 1: Clean Single-Line Brand Mark & Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center gap-2 sm:gap-2.5 min-h-[44px] text-lg sm:text-2xl font-bold tracking-tight text-[#F8FAFC] hover:text-white whitespace-nowrap shrink-0 rounded-lg px-0.5 sm:px-1"
              aria-label={
                isRtl
                  ? 'AZORA DIGITAL STUDIO — الرئيسية'
                  : 'AZORA DIGITAL STUDIO — Home'
              }
            >
              <Logo
                size={46}
                ariaLabel={
                  isRtl ? 'شعار استوديو آزورا الرقمي' : 'AZORA Digital Studio Logo'
                }
              />
              <span dir="ltr" className="font-mono tracking-tight">
                AZORA
              </span>
            </a>

            {/* Zone 2: Desktop Navigation with Active Section Indicator */}
            <nav
              aria-label={isRtl ? 'التنقل الرئيسي' : 'Main Navigation'}
              className="hidden lg:flex items-center gap-6 text-sm font-medium"
            >
              {desktopLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`relative inline-flex items-center min-h-[44px] px-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1.5 inset-x-0 h-0.5 rounded-full bg-[#3B82F6] transition-transform duration-200 origin-center ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Back to Links, Language Switcher, Primary CTA, Mobile Toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                data-back-to-links="true"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBackToGateway();
                }}
                aria-label={t.backToLinksAria}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold text-[#F8FAFC] hover:text-white bg-[#171A22] hover:bg-[#1D212B] rounded-xl border border-[#3B82F6]/45 hover:border-[#3B82F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isRtl ? (
                  <ArrowRight className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowLeft className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                )}
                <span>{t.backToLinks}</span>
              </button>

              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[44px] px-2 sm:px-3 text-xs sm:text-sm font-medium text-[#CBD5E1] hover:text-white hover:bg-white/5 rounded-xl border border-white/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={lang === 'ar' ? 'Switch language to English' : 'التحويل إلى اللغة العربية'}
              >
                <Globe className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all duration-150 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.45)] whitespace-nowrap shrink-0"
              >
                <span>{t.startProject}</span>
                {isRtl ? (
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
              </button>

              {/* Mobile Menu Trigger (44x44px min touch target) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#F8FAFC] hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/12 transition-colors"
                aria-label={
                  mobileMenuOpen
                    ? isRtl
                      ? 'إغلاق القائمة'
                      : 'Close menu'
                    : isRtl
                    ? 'فتح القائمة'
                    : 'Open menu'
                }
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-[#11141B] border-t border-white/10 px-4 pt-4 pb-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/8">
              <span className="text-xs font-semibold text-[#CBD5E1]">
                {isRtl ? 'التنقل في الموقع' : 'Site Navigation'}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-xs font-semibold text-[#F8FAFC] bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{isRtl ? 'إغلاق' : 'Close'}</span>
              </button>
            </div>

            <nav aria-label={isRtl ? 'قائمة الجوال' : 'Mobile Navigation'} className="flex flex-col gap-1">
              {mobileLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex items-center justify-between min-h-[48px] px-4 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/15 text-white border border-[#3B82F6]/35 font-semibold'
                        : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isRtl ? (
                      <ArrowLeft className="w-4 h-4 opacity-60" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-4 mt-4 border-t border-white/10 grid grid-cols-1 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{TRANSLATIONS[lang].hero.ctaPrimary}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 text-sm font-semibold text-[#F8FAFC] bg-[#171A22] hover:bg-[#1D212B] border border-white/12 rounded-xl transition-colors"
              >
                <span>{t.startProject}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay when mobile menu is open */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}
    </>
  );
};

import React, { useState, useEffect, useCallback } from 'react';
import { Language, PortfolioItem } from './types';
import { Header } from './components/Header';
import { WelcomeGateway } from './components/WelcomeGateway';
import { LoadingIntro } from './components/LoadingIntro';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { AboutSection } from './components/AboutSection';
import { ProjectInquiryForm } from './components/ProjectInquiryForm';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { LegalModals } from './components/LegalModals';
import { getPortfolioItems } from './utils/storage';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('ar');

  // Always show Linktree-style WelcomeGateway on every page load (no sessionStorage blocking)
  const [showGateway, setShowGateway] = useState<boolean>(() => typeof window !== 'undefined');
  const [gatewayAnimateEnter, setGatewayAnimateEnter] = useState<boolean>(false);

  // Intro triggers every time the user enters the site (unless prefers-reduced-motion is active)
  const [showIntro, setShowIntro] = useState<boolean>(false);

  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>();
  const [preselectedService, setPreselectedService] = useState<string | undefined>();

  const [legalModal, setLegalModal] = useState<{
    isOpen: boolean;
    type: 'privacy' | 'terms';
  }>({
    isOpen: false,
    type: 'privacy',
  });

  const [portfolioItems] = useState<PortfolioItem[]>(() => getPortfolioItems());

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'AZORA DIGITAL STUDIO | استوديو آزورا الرقمي لتصميم وتطوير المواقع'
        : 'AZORA DIGITAL STUDIO | Custom Web Design & Development';
  }, [lang]);

  const handleEnterSite = useCallback(() => {
    setShowGateway(false);
    if (!prefersReducedMotion()) {
      setShowIntro(true);
    }
  }, []);

  const handleReturnToGateway = useCallback(() => {
    setShowIntro(false);
    setGatewayAnimateEnter(true);
    setShowGateway(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const scrollToInquiry = (pkgName?: string, srvName?: string) => {
    if (pkgName) setPreselectedPackage(pkgName);
    if (srvName) setPreselectedService(srvName);
    const elem = document.getElementById('contact');
    if (elem) {
      elem.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const elem = document.getElementById('portfolio');
    if (elem) {
      elem.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F8FAFC] selection:bg-[#2563EB] selection:text-white overflow-x-clip">
      {/* Linktree-Style Welcome Gateway (z-[90], always visible on load and via Back to Links) */}
      {showGateway && (
        <WelcomeGateway
          lang={lang}
          onLanguageChange={setLang}
          onEnterSite={handleEnterSite}
          animateEnter={gatewayAnimateEnter}
        />
      )}

      {/* Self-Building Website Intro (z-[100], triggers on every site entry unless reduced-motion) */}
      {showIntro && (
        <LoadingIntro onComplete={handleIntroComplete} lang={lang} />
      )}

      {/* Lightweight Frosted Sticky Header with Scroll Spy */}
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenInquiry={() => scrollToInquiry()}
        onBackToGateway={handleReturnToGateway}
      />

      {/* Main Content Flow */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <HeroSection
          lang={lang}
          onStartProject={() => scrollToInquiry()}
          onExploreWork={scrollToPortfolio}
        />

        {/* 2. Services Section */}
        <ServicesSection
          lang={lang}
          onSelectService={(srvTitle) => scrollToInquiry(undefined, srvTitle)}
        />

        {/* 3. Unified Portfolio Section (16 Projects: 4 Completed + 12 In Development) */}
        <PortfolioSection
          lang={lang}
          portfolioItems={portfolioItems}
          onStartUniqueProject={() =>
            scrollToInquiry(
              undefined,
              lang === 'ar'
                ? 'بناء موقع مخصص حسب هوية واحتياجات النشاط'
                : 'Custom website tailored to business requirements'
            )
          }
        />

        {/* 4. Why AZORA Section */}
        <WhyUsSection lang={lang} />

        {/* 5. Process Section */}
        <ProcessSection lang={lang} />

        {/* 6. Pricing & Comparison Section */}
        <PricingSection
          lang={lang}
          onSelectPackage={(pkgName) => scrollToInquiry(pkgName)}
          onRequestCustomQuote={() =>
            scrollToInquiry(
              lang === 'ar' ? 'عرض سعر مخصص' : 'Custom Bespoke Quote'
            )
          }
        />

        {/* 7. Client Impressions / Testimonials Section */}
        <TestimonialsSection lang={lang} />

        {/* 8. About AZORA & Founder Section */}
        <AboutSection lang={lang} />

        {/* 9. FAQ Section */}
        <FAQSection lang={lang} />

        {/* 10. Project Inquiry Form */}
        <ProjectInquiryForm
          lang={lang}
          preselectedPackage={preselectedPackage}
          preselectedService={preselectedService}
          onOpenPrivacy={() => setLegalModal({ isOpen: true, type: 'privacy' })}
        />
      </main>

      {/* 11. Strong Final CTA + Quiet Footer */}
      <Footer
        lang={lang}
        onStartProject={() => scrollToInquiry()}
        onOpenPrivacy={() => setLegalModal({ isOpen: true, type: 'privacy' })}
        onOpenTerms={() => setLegalModal({ isOpen: true, type: 'terms' })}
      />

      {/* Floating WhatsApp & Back-to-Top Actions */}
      <FloatingActions lang={lang} />

      {/* Legal Modals (Privacy & Terms) */}
      <LegalModals
        lang={lang}
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={() => setLegalModal({ isOpen: false, type: 'privacy' })}
      />
    </div>
  );
}

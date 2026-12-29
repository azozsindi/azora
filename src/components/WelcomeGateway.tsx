import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  ExternalLink,
  Compass,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';
import { Logo } from './Logo';
import { FallingCodeCanvas } from './FallingCodeCanvas';

type SocialPlatformId =
  | 'snapchat'
  | 'whatsapp'
  | 'facebook'
  | 'tiktok'
  | 'instagram'
  | 'x';

interface SocialLinkItem {
  id: SocialPlatformId;
  href: string;
}

const GATEWAY_SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { id: 'snapchat', href: 'https://www.snapchat.com/t/maZwPjBk' },
  { id: 'whatsapp', href: 'https://wsend.co/966547002821' },
  { id: 'facebook', href: 'https://www.facebook.com/azoz.sindi.5' },
  { id: 'tiktok', href: 'https://www.tiktok.com/@azozsindi23' },
  { id: 'instagram', href: 'https://www.instagram.com/azoz.sindi' },
  { id: 'x', href: 'https://x.com/Psycho_ozx' },
] as const;

const SocialPlatformIcon: React.FC<{ platform: SocialPlatformId }> = ({ platform }) => {
  switch (platform) {
    case 'snapchat':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#60A5FA]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.206 2.024c-2.61.044-4.748 1.547-5.595 3.937-.335.946-.404 1.98-.328 3.09-.003.112-.026.205-.093.26-.137.113-.393.133-.682.103-.313-.033-.638-.092-.927-.092-.535 0-.968.257-1.08.732-.122.517.246 1.07.988 1.38.49.204 1.158.374 1.49.687.177.167.213.385.118.672-.482 1.454-1.694 2.755-3.44 3.314-.403.128-.66.433-.636.798.027.416.364.756.925.887.64.15 1.383.255 1.897.434.236.082.346.238.43.553.118.442.26.982.976 1.067.448.053.97-.085 1.6-.085.565 0 1.16.122 1.797.46.79.42 1.594.822 2.658.822 1.06 0 1.868-.402 2.66-.822.636-.338 1.23-.46 1.795-.46.63 0 1.152.138 1.6.085.716-.085.858-.625.976-1.067.084-.315.194-.47.43-.553.514-.179 1.257-.284 1.897-.434.56-.131.898-.47.925-.887.024-.365-.233-.67-.636-.798-1.746-.559-2.958-1.86-3.44-3.314-.095-.287-.06-.505.118-.672.332-.313 1-.483 1.49-.687.742-.31 1.11-.863.988-1.38-.112-.475-.545-.732-1.08-.732-.29 0-.614.059-.927.092-.29.03-.545.01-.682-.103-.067-.055-.09-.148-.093-.26.076-1.11.007-2.144-.328-3.09-.847-2.39-2.985-3.893-5.595-3.937h-.412Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#60A5FA]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.33 5L2 22l5.14-1.35A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm0 18.18c-1.52 0-3-.4-4.3-1.17l-.31-.18-3.05.8.81-2.97-.2-.31A8.16 8.16 0 0 1 3.85 12c0-4.51 3.67-8.18 8.18-8.18 4.52 0 8.18 3.67 8.18 8.18 0 4.51-3.66 8.18-8.18 8.18Zm4.49-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.29Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#60A5FA]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#60A5FA]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V8.96a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.25 6.34 6.34 0 0 0 9.49 21.6a6.34 6.34 0 0 0 6.34-6.34V8.73a8.16 8.16 0 0 0 4.76 1.52V6.81a4.85 4.85 0 0 1-1-.12Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#60A5FA]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
        </svg>
      );
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#60A5FA]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
};

interface WelcomeGatewayProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onEnterSite: () => void;
  animateEnter?: boolean;
}

export const WelcomeGateway: React.FC<WelcomeGatewayProps> = ({
  lang,
  onLanguageChange,
  onEnterSite,
  animateEnter = false,
}) => {
  const [isEntered, setIsEntered] = useState<boolean>(() => {
    if (!animateEnter || typeof window === 'undefined') return true;
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });
  const [isExiting, setIsExiting] = useState(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const enterRafRef = useRef<number | null>(null);
  const prevOverflowRef = useRef<string>('');
  const scrollLockedRef = useRef(false);

  const t = TRANSLATIONS[lang].gateway;
  const isRtl = lang === 'ar';

  const restoreBodyScroll = useCallback(() => {
    if (scrollLockedRef.current && typeof document !== 'undefined') {
      document.body.style.overflow = prevOverflowRef.current;
      scrollLockedRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    scrollLockedRef.current = true;

    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      restoreBodyScroll();
    };
  }, [restoreBodyScroll]);

  useEffect(() => {
    if (isEntered || typeof window === 'undefined') return;
    enterRafRef.current = window.requestAnimationFrame(() => {
      enterRafRef.current = null;
      setIsEntered(true);
    });
    return () => {
      if (enterRafRef.current !== null) {
        window.cancelAnimationFrame(enterRafRef.current);
        enterRafRef.current = null;
      }
    };
  }, [isEntered]);

  const handleEnter = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;

    let reducedMotion = false;
    try {
      reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      reducedMotion = false;
    }

    const completeExit = () => {
      restoreBodyScroll();
      onEnterSite();
    };

    if (reducedMotion) {
      completeExit();
      return;
    }

    setIsExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      completeExit();
    }, 400);
  }, [onEnterSite, restoreBodyScroll]);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const isVisible = isEntered && !isExiting;

  return (
    <div
      data-welcome-gateway="true"
      aria-label={isRtl ? 'بوابة الدخول إلى استوديو آزورا الرقمي' : 'AZORA Digital Studio Welcome Screen'}
      className={`fixed inset-0 z-[90] bg-[#0B0D12] text-[#F8FAFC] overflow-y-auto overscroll-contain overflow-x-clip transition-[opacity,transform] duration-[400ms] ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      {/* Animated Falling Code Canvas + Pure CSS Blue Ambient Glow & Readability Scrim */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
        <FallingCodeCanvas />
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[360px] sm:w-[540px] h-[280px] sm:h-[340px] bg-[#2563EB]/16 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[300px] sm:w-[440px] h-[220px] bg-[#1E3A8A]/18 rounded-full blur-[110px]" />
        {/* Soft top/bottom fade & center readability scrim keeping falling code visible around edges and WCAG AA behind buttons */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D12]/50 via-transparent to-[#0B0D12]/65" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 280px 480px at 50% 48%, rgba(11, 13, 18, 0.80) 0%, rgba(11, 13, 18, 0.36) 62%, rgba(11, 13, 18, 0) 100%)',
          }}
        />
      </div>

      {/* Mobile-First Centered Scrollable Column (max-w-[440px]) */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto min-h-full px-5 py-7 sm:py-10 flex flex-col justify-between items-center gap-6">
        {/* Top Brand Identity Block */}
        <div className="w-full flex flex-col items-center text-center space-y-4 pt-1">
          {/* Prominent Geometric AA SVG Logo (124px) with Subtle Halo Ring */}
          <div className="p-2.5 rounded-[34px] bg-[#11141B]/70 border border-[#3B82F6]/35 shadow-[0_24px_60px_-16px_rgba(37,99,235,0.45)]">
            <Logo
              size={124}
              ariaLabel={
                isRtl ? 'شعار استوديو آزورا الرقمي' : 'AZORA Digital Studio Logo'
              }
            />
          </div>

          <div className="space-y-1.5">
            <p
              dir="ltr"
              className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]"
            >
              AZORA
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#60A5FA] tracking-wide">
              {t.studioName}
            </p>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed max-w-xs mx-auto pt-0.5">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Full-Width Linktree Buttons: Enter Website + 6 Official Social Media Accounts */}
        <nav
          aria-label={t.socialLinksAria}
          className="w-full flex flex-col gap-3"
        >
          {/* Primary Filled Blue Button: Enter the Website (triggers Self-Building Intro) */}
          <button
            type="button"
            data-gateway-action="enter"
            onClick={handleEnter}
            aria-label={t.enterWebsite}
            className="w-full min-h-[60px] px-5 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.985] text-[#F8FAFC] font-semibold text-base border border-[#3B82F6]/50 shadow-[0_14px_30px_-10px_rgba(37,99,235,0.55)] transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D12]"
          >
            <span className="inline-flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5 text-[#F8FAFC]" aria-hidden="true" />
              </span>
              <span className="truncate">{t.enterWebsite}</span>
            </span>
            <ArrowIcon className="w-5 h-5 shrink-0 text-[#F8FAFC]" aria-hidden="true" />
          </button>

          {/* 6 Official Linktree Social Media Accounts in Exact Order */}
          {GATEWAY_SOCIAL_LINKS.map((item) => {
            const label = t[item.id];
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-gateway-action={item.id}
                aria-label={`${label} — ${t.opensNewTab}`}
                className="w-full min-h-[58px] px-5 py-3.5 rounded-2xl bg-[#171A22] hover:bg-[#1D212B] active:scale-[0.985] text-[#F8FAFC] font-semibold text-base border border-white/12 hover:border-[#3B82F6]/55 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65)] transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D12]"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[#0B0D12] border border-white/10 flex items-center justify-center shrink-0">
                    <SocialPlatformIcon platform={item.id} />
                  </span>
                  <span className="truncate">{label}</span>
                </span>
                <ExternalLink className="w-4 h-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
              </a>
            );
          })}
        </nav>

        {/* Bottom Copyright & Compact Language Switcher */}
        <div className="w-full pt-4 pb-1 border-t border-white/8 flex items-center justify-between gap-3">
          <p className="text-xs text-[#94A3B8]" dir="ltr">
            {t.copyright}
          </p>

          <button
            type="button"
            onClick={() => onLanguageChange(lang === 'ar' ? 'en' : 'ar')}
            aria-label={t.switchLangAria}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] bg-[#171A22] hover:bg-[#1D212B] border border-white/12 hover:border-[#3B82F6]/50 rounded-xl transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D12]"
          >
            <Globe className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
            <span>{t.switchLangLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};


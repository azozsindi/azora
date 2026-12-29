import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../config/translations';
import { Logo } from './Logo';

interface LoadingIntroProps {
  onComplete: () => void;
  lang: Language;
}

type IntroStage = 0 | 1 | 2 | 3 | 4;

interface CodeToken {
  text: string;
  className: string;
}

const CODE_TOKENS: readonly CodeToken[] = [
  { text: 'const', className: 'text-[#60A5FA]' },
  { text: ' azora ', className: 'text-[#F8FAFC]' },
  { text: '=', className: 'text-[#94A3B8]' },
  { text: ' ', className: 'text-[#F8FAFC]' },
  { text: 'buildWebsite', className: 'text-[#3B82F6] font-semibold' },
  { text: '({ ', className: 'text-[#94A3B8]' },
  { text: 'brand', className: 'text-[#CBD5E1]' },
  { text: ': ', className: 'text-[#94A3B8]' },
  { text: '"AZORA"', className: 'text-[#93C5FD]' },
  { text: ' });', className: 'text-[#94A3B8]' },
];

const FULL_CODE_LINE = CODE_TOKENS.map((t) => t.text).join('');

function renderTypedCode(charCount: number): React.ReactNode {
  let remaining = charCount;
  return CODE_TOKENS.map((token, idx) => {
    if (remaining <= 0) return null;
    const slice = token.text.slice(0, remaining);
    remaining -= slice.length;
    return (
      <span key={idx} className={token.className}>
        {slice}
      </span>
    );
  });
}

export const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete, lang }) => {
  const [stage, setStage] = useState<IntroStage>(0);
  const [typedCount, setTypedCount] = useState<number>(0);

  const finishedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const typingIntervalRef = useRef<number | null>(null);
  const prevBodyOverflowRef = useRef<string>('');
  const scrollLockedRef = useRef(false);

  const t = TRANSLATIONS[lang]?.nav;
  const skipLabel = t?.skipIntro || (lang === 'ar' ? 'تخطي' : 'Skip');
  const tagline =
    t?.introTagline ||
    (lang === 'ar' ? 'كذا نبني موقعك' : "That's how we build your website");

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (typingIntervalRef.current !== null) {
      window.clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }
  }, []);

  const restoreBodyScroll = useCallback(() => {
    if (scrollLockedRef.current && typeof document !== 'undefined') {
      document.body.style.overflow = prevBodyOverflowRef.current;
      scrollLockedRef.current = false;
    }
  }, []);

  const finishImmediately = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllTimers();
    restoreBodyScroll();
    onComplete();
  }, [clearAllTimers, restoreBodyScroll, onComplete]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect prefers-reduced-motion: skip animation completely
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finishImmediately();
        return;
      }
    } catch {
      // ignore matchMedia errors
    }

    // Lock body scroll only while the intro overlay is displayed
    prevBodyOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    scrollLockedRef.current = true;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishImmediately();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const schedule = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(fn, delayMs);
      timersRef.current.push(id);
    };

    // Stage 0 (0–600ms): Nearly empty secondary-black canvas
    // Stage 1 (600–2400ms): Code line typed character-by-character (~36ms/char for 47 chars ≈ 1692ms)
    schedule(() => {
      if (finishedRef.current) return;
      setStage(1);
      let current = 0;
      typingIntervalRef.current = window.setInterval(() => {
        current += 1;
        setTypedCount(current);
        if (current >= FULL_CODE_LINE.length && typingIntervalRef.current !== null) {
          window.clearInterval(typingIntervalRef.current);
          typingIntervalRef.current = null;
        }
      }, 36);
    }, 600);

    // Stage 2 (2400–4400ms): Website assembles piece-by-piece with 300ms stagger & 600ms transitions
    schedule(() => {
      if (finishedRef.current) return;
      if (typingIntervalRef.current !== null) {
        window.clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
      }
      setTypedCount(FULL_CODE_LINE.length);
      setStage(2);
    }, 2400);

    // Stage 3 (4400–5600ms): Closing tagline stays visible clearly for 1.2s
    schedule(() => {
      if (finishedRef.current) return;
      setStage(3);
    }, 4400);

    // Stage 4 (5600–6100ms): Smooth 500ms opacity fade-out, then unmount and save sessionStorage
    schedule(() => {
      if (finishedRef.current) return;
      setStage(4);
    }, 5600);

    schedule(() => {
      finishImmediately();
    }, 6100);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearAllTimers();
      restoreBodyScroll();
    };
  }, [clearAllTimers, finishImmediately, restoreBodyScroll]);

  const isAssembling = stage >= 2;
  const isTaglineVisible = stage >= 3;
  const isFadingOut = stage === 4;

  const pieceBase =
    'transition-[opacity,transform] duration-[600ms] ease-out will-change-transform';
  const pieceState = (visible: boolean) =>
    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4';

  return (
    <div
      data-intro-overlay="true"
      data-intro-stage={stage}
      onClick={finishImmediately}
      className={`fixed inset-0 z-[100] bg-[#0B0D12] text-[#F8FAFC] transition-opacity duration-[500ms] ease-out overflow-hidden select-none cursor-pointer ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Accessible Skip Button — visible immediately in top corner, outside aria-hidden visual layer */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finishImmediately();
        }}
        className="absolute top-4 end-4 sm:top-6 sm:end-6 z-20 inline-flex items-center gap-2 min-h-[44px] px-4 text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-[#171A22]/90 hover:bg-[#1D212B] border border-white/15 hover:border-[#3B82F6]/60 rounded-xl transition-colors cursor-pointer"
        aria-label={skipLabel}
      >
        <span>{skipLabel}</span>
        <kbd
          aria-hidden="true"
          className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-[#94A3B8] bg-[#0B0D12] rounded border border-white/12"
        >
          Esc
        </kbd>
      </button>

      {/* Purely Visual Self-Building Stage (aria-hidden so screen readers & SEO read real content underneath) */}
      <div
        aria-hidden="true"
        className="relative w-full h-full flex flex-col items-center justify-center px-4 sm:px-6 py-16"
      >
        {/* Subtle Primary Blue ambient glow */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[540px] h-[240px] sm:h-[320px] bg-[#2563EB]/12 rounded-full blur-[110px] pointer-events-none transition-opacity duration-500 ${
            stage >= 1 ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="relative z-10 w-full max-w-[540px] flex flex-col items-center gap-5 sm:gap-6">
          {/* Stage 1: Single Monospace Code Line (Always LTR, Blue & Soft White syntax only) */}
          <div
            dir="ltr"
            className={`w-full rounded-xl bg-[#11141B] border border-white/10 px-3 py-2.5 sm:px-4 sm:py-3 font-mono text-[10.5px] min-[400px]:text-xs sm:text-sm text-left overflow-hidden whitespace-nowrap shadow-[0_12px_32px_-12px_rgba(0,0,0,0.65)] transition-[opacity,transform] duration-300 ease-out ${
              stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <span className="text-[#94A3B8] me-2 select-none">&gt;</span>
            {renderTypedCode(typedCount)}
            <span className="inline-block w-[2px] h-[1.05em] bg-[#3B82F6] align-middle ms-0.5 azora-caret" />
          </div>

          {/* Stage 2: Website Assembling Piece-by-Piece (300ms stagger, 600ms opacity/translateY) */}
          <div
            className={`w-full rounded-2xl bg-[#11141B]/95 border border-white/10 p-4 sm:p-5 space-y-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-[opacity,transform] duration-[500ms] ease-out will-change-transform ${
              isAssembling
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            {/* Piece 1 (+0ms): Mini Header Bar */}
            <div
              style={{ transitionDelay: isAssembling ? '0ms' : '0ms' }}
              className={`flex items-center justify-between gap-3 pb-3 border-b border-white/8 ${pieceBase} ${pieceState(
                isAssembling
              )}`}
            >
              <div className="flex items-center gap-2">
                <Logo size={26} decorative />
                <span
                  dir="ltr"
                  className="font-mono text-xs font-bold tracking-tight text-[#F8FAFC]"
                >
                  AZORA
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-1.5 rounded-full bg-white/15" />
                <span className="w-8 h-1.5 rounded-full bg-white/15" />
                <span className="w-10 h-4 rounded-md bg-[#2563EB]/90" />
              </div>
            </div>

            {/* Piece 2 (+300ms): Two Hero Headline Lines */}
            <div
              style={{ transitionDelay: isAssembling ? '300ms' : '0ms' }}
              className={`space-y-2 pt-1 ${pieceBase} ${pieceState(isAssembling)}`}
            >
              <div className="h-3 sm:h-3.5 w-4/5 rounded-md bg-[#F8FAFC]/90" />
              <div className="h-2.5 sm:h-3 w-3/5 rounded-md bg-[#60A5FA]/65" />
            </div>

            {/* Piece 3 (+600ms): Primary Blue CTA Button */}
            <div
              style={{ transitionDelay: isAssembling ? '600ms' : '0ms' }}
              className={`flex items-center gap-2.5 ${pieceBase} ${pieceState(isAssembling)}`}
            >
              <div className="h-7 sm:h-8 w-28 sm:w-32 rounded-lg bg-[#2563EB] shadow-[0_8px_20px_-6px_rgba(37,99,235,0.65)] flex items-center justify-center">
                <span className="w-14 h-1.5 rounded-full bg-[#F8FAFC]/95" />
              </div>
              <div className="h-7 sm:h-8 w-20 sm:w-24 rounded-lg bg-[#171A22] border border-white/12 flex items-center justify-center">
                <span className="w-10 h-1.5 rounded-full bg-[#CBD5E1]/60" />
              </div>
            </div>

            {/* Pieces 4, 5, 6 (+900ms, +1200ms, +1500ms): 3 Assembling Cards */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-1">
              {[0, 1, 2].map((cardIdx) => (
                <div
                  key={cardIdx}
                  style={{
                    transitionDelay: isAssembling ? `${900 + cardIdx * 300}ms` : '0ms',
                  }}
                  className={`rounded-xl bg-[#171A22] border border-white/10 p-2.5 sm:p-3 space-y-2 ${pieceBase} ${pieceState(
                    isAssembling
                  )}`}
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-[#2563EB]/20 border border-[#3B82F6]/45" />
                  <div className="h-2 w-4/5 rounded bg-[#F8FAFC]/80" />
                  <div className="h-1.5 w-3/5 rounded bg-[#94A3B8]/50" />
                </div>
              ))}
            </div>
          </div>

          {/* Stage 3 (4.4–5.6s): Closing Tagline */}
          <div
            className={`min-h-[2.5rem] flex items-center justify-center text-center transition-[opacity,transform] duration-[550ms] ease-out will-change-transform ${
              isTaglineVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3'
            }`}
          >
            <p className="text-lg sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {tagline}
              <span className="text-[#3B82F6] ms-1">.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { FAQ_DATA } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';

interface FAQSectionProps {
  lang: Language;
}

const INITIAL_VISIBLE_COUNT = 6;

export const FAQSection: React.FC<FAQSectionProps> = ({ lang }) => {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_DATA[0].id]);
  const [showAll, setShowAll] = useState(false);
  const t = TRANSLATIONS[lang].faq;
  const isRtl = lang === 'ar';

  const visibleFaqs = showAll ? FAQ_DATA : FAQ_DATA.slice(0, INITIAL_VISIBLE_COUNT);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 lg:py-36 bg-[#11141B] relative border-t border-white/8"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20 space-y-4">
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

        {/* Accessible Accordion List */}
        <div className="space-y-3">
          {visibleFaqs.map((item) => {
            const isOpen = openIds.includes(item.id);
            const question = isRtl ? item.questionAr : item.questionEn;
            const answer = isRtl ? item.answerAr : item.answerEn;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`bg-[#171A22] rounded-2xl border transition-colors duration-150 overflow-hidden ${
                  isOpen
                    ? 'border-[#3B82F6]/45'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between text-start gap-4 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#F8FAFC] leading-snug">
                    {question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-lg bg-[#0B0D12] border border-white/12 flex items-center justify-center shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#60A5FA]' : 'text-[#CBD5E1]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-5 pt-3 text-sm text-[#CBD5E1] leading-relaxed border-t border-white/8"
                  >
                    <p>{answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Expand/Collapse Toggle keeping all 10 Q&As intact while keeping initial view concise */}
        {FAQ_DATA.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 text-sm font-semibold text-[#F8FAFC] bg-[#171A22] hover:bg-[#1D212B] border border-white/12 rounded-xl transition-colors"
            >
              <span>
                {showAll
                  ? t.showLess
                  : `${t.showMore} (${FAQ_DATA.length})`}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  showAll ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

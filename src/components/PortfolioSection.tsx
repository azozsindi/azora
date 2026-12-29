import React, { useState, useEffect } from 'react';
import {
  Eye,
  Wrench,
  Compass,
  Glasses,
  Car,
  X,
  Check,
  ArrowLeft,
  ArrowRight,
  Monitor,
  Smartphone,
  QrCode,
  BarChart3,
  Users,
  UtensilsCrossed,
  KanbanSquare,
  Stamp,
  Ticket,
  AudioWaveform,
  FileSignature,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import {
  Language,
  PortfolioItem,
  UpcomingSystem,
  UnifiedPortfolioFilter,
} from '../types';
import { UPCOMING_SYSTEMS_DATA } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';
import { buildSimilarSystemWhatsAppUrl } from '../utils/storage';

interface PortfolioSectionProps {
  lang: Language;
  portfolioItems: PortfolioItem[];
  onStartUniqueProject: () => void;
}

const SYSTEM_ICONS: Record<string, React.ElementType> = {
  QrCode,
  BarChart3,
  Users,
  UtensilsCrossed,
  KanbanSquare,
  Wrench,
  Stamp,
  Car,
  Glasses,
  Ticket,
  AudioWaveform,
  FileSignature,
};

const INITIAL_VISIBLE_COUNT = 6;

function mapCompletedCategory(
  category: PortfolioItem['category']
): Exclude<UnifiedPortfolioFilter, 'all'> {
  switch (category) {
    case 'automotive':
      return 'automotive';
    case 'ecommerce':
      return 'food_retail';
    case 'booking':
    case 'business':
    case 'webapp':
    default:
      return 'business_ops';
  }
}

type UnifiedProjectEntry =
  | {
      kind: 'completed';
      id: string;
      filterCategory: Exclude<UnifiedPortfolioFilter, 'all'>;
      data: PortfolioItem;
    }
  | {
      kind: 'upcoming';
      id: string;
      filterCategory: Exclude<UnifiedPortfolioFilter, 'all'>;
      data: UpcomingSystem;
    };

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  portfolioItems,
  onStartUniqueProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<UnifiedPortfolioFilter>('all');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const t = TRANSLATIONS[lang].portfolio;
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const publishedCompleted = portfolioItems.filter((item) => item.published);

  // Unified 16-project collection
  const unifiedProjects: UnifiedProjectEntry[] = [
    ...publishedCompleted.map((item) => ({
      kind: 'completed' as const,
      id: item.id,
      filterCategory: mapCompletedCategory(item.category),
      data: item,
    })),
    ...UPCOMING_SYSTEMS_DATA.map((sys) => ({
      kind: 'upcoming' as const,
      id: sys.id,
      filterCategory: sys.category,
      data: sys,
    })),
  ];

  // Unified domain filter tabs summing consistently to 16 (2 + 5 + 6 + 3 = 16)
  const filterCategories: Array<{
    key: UnifiedPortfolioFilter;
    label: string;
    count: number;
  }> = [
    {
      key: 'all',
      label: t.filters.all,
      count: unifiedProjects.length,
    },
    {
      key: 'automotive',
      label: t.filters.automotive,
      count: unifiedProjects.filter((p) => p.filterCategory === 'automotive').length,
    },
    {
      key: 'food_retail',
      label: t.filters.food_retail,
      count: unifiedProjects.filter((p) => p.filterCategory === 'food_retail').length,
    },
    {
      key: 'business_ops',
      label: t.filters.business_ops,
      count: unifiedProjects.filter((p) => p.filterCategory === 'business_ops').length,
    },
    {
      key: 'ai',
      label: t.filters.ai,
      count: unifiedProjects.filter((p) => p.filterCategory === 'ai').length,
    },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? unifiedProjects
      : unifiedProjects.filter((item) => item.filterCategory === activeFilter);

  const hasMoreProjects = filteredProjects.length > INITIAL_VISIBLE_COUNT;
  const visibleProjects =
    showAll || !hasMoreProjects
      ? filteredProjects
      : filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);

  const handleFilterSelect = (filterKey: UnifiedPortfolioFilter) => {
    setActiveFilter(filterKey);
    setShowAll(false);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-24 sm:py-32 lg:py-36 bg-[#11141B] relative border-t border-white/8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#60A5FA] tracking-wide">
              {t.badge}
            </p>
            <h2
              id="portfolio-heading"
              className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight text-balance"
            >
              {t.title}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-md leading-relaxed">
            {t.clarification}
          </p>
        </div>

        {/* Unified Category Filter Controls (44px+ touch targets, total = 16) */}
        <div
          role="group"
          aria-label={isRtl ? 'تصفية المشاريع حسب التصنيف' : 'Filter projects by category'}
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 sm:mb-12 scrollbar-none"
        >
          {filterCategories.map((cat) => {
            const isActive = activeFilter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleFilterSelect(cat.key)}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 text-sm font-semibold rounded-xl whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'bg-[#171A22] text-[#CBD5E1] hover:text-white hover:bg-[#1D212B] border border-white/10'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-white/90' : 'text-[#94A3B8]'
                  }`}
                >
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Unified 16-Project Portfolio Grid (Displays first 6 initially with progressive expand) */}
        {filteredProjects.length === 0 ? (
          <div className="azora-card rounded-2xl p-10 text-center space-y-4">
            <p className="text-sm text-[#CBD5E1]">{t.emptyCategory}</p>
            <button
              type="button"
              onClick={() => handleFilterSelect('all')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors"
            >
              {t.showAllProjects}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {visibleProjects.map((entry) => {
              if (entry.kind === 'completed') {
                const project = entry.data;
                const title = isRtl ? project.titleAr : project.titleEn;
                const desc = isRtl ? project.descriptionAr : project.descriptionEn;
                const categoryLabel = isRtl
                  ? project.categoryLabelAr
                  : project.categoryLabelEn;
                const imageAlt =
                  (isRtl ? project.imageAltAr : project.imageAltEn) || title;
                const features = (isRtl ? project.featuresAr : project.featuresEn).slice(
                  0,
                  3
                );
                const showFallback = !project.imageUrl || failedImages[project.id];

                return (
                  <article
                    key={project.id}
                    data-portfolio-card={project.id}
                    className="azora-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between h-full group"
                  >
                    <div>
                      {/* Fixed-Height 4:3/Unified Showcase Header */}
                      <div className="relative w-full h-48 bg-[#0B0D12] border-b border-white/8 overflow-hidden">
                        {!showFallback ? (
                          <img
                            src={project.imageUrl}
                            alt={imageAlt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(project.id)}
                            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#171A22] to-[#0B0D12] text-center">
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                              style={{ backgroundColor: project.accentColor }}
                            >
                              {project.mockupType === 'automotive' && (
                                <Wrench className="w-6 h-6" />
                              )}
                              {project.mockupType === 'marine' && (
                                <Compass className="w-6 h-6" />
                              )}
                              {project.mockupType === 'optics' && (
                                <Glasses className="w-6 h-6" />
                              )}
                              {project.mockupType === 'tuning' && (
                                <Car className="w-6 h-6" />
                              )}
                            </div>
                            <span className="text-sm font-semibold text-[#F8FAFC]">
                              {title}
                            </span>
                          </div>
                        )}

                        {/* Subtle Scrim for Contrast */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/25 to-transparent pointer-events-none"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="p-5 sm:p-6 space-y-4 min-w-0">
                        <div className="space-y-1.5 min-w-0">
                          <div className="text-xs font-semibold text-[#60A5FA]">
                            {categoryLabel}
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] tracking-tight leading-snug break-words">
                            {title}
                          </h3>
                          <p className="text-sm text-[#CBD5E1] leading-relaxed">
                            {desc}
                          </p>
                        </div>

                        {/* Top Implemented Features */}
                        <div className="pt-4 border-t border-white/8 space-y-2">
                          <div className="text-xs font-semibold text-[#F8FAFC]/90">
                            {t.featuresLabel}
                          </div>
                          <ul className="space-y-2">
                            {features.map((feat, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#CBD5E1] leading-snug"
                              >
                                <Check
                                  className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 break-words">{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Clean Tech Stack Line */}
                        <div className="pt-3 border-t border-white/8 text-xs text-[#94A3B8] font-mono flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-[#CBD5E1] font-sans font-medium">
                            {t.technologiesUsed}:
                          </span>
                          {project.technologies.map((tech, idx) => (
                            <React.Fragment key={idx}>
                              <span className="text-[#F8FAFC]/90">{tech}</span>
                              {idx < project.technologies.length - 1 && (
                                <span aria-hidden="true" className="text-white/25">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Completed Work Actions (44px+ Touch Targets) */}
                    <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-white/8 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewDevice('desktop');
                          setSelectedProject(project);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 text-sm font-semibold text-[#F8FAFC] hover:text-white bg-[#0B0D12] hover:bg-white/10 rounded-xl transition-colors border border-white/12"
                      >
                        <Eye className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                        <span>{t.viewDetails}</span>
                      </button>

                      <button
                        type="button"
                        onClick={onStartUniqueProject}
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all text-center"
                      >
                        <span>{t.ctaCreateUnique}</span>
                        {isRtl ? (
                          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              }

              // Digital System Project Card (Same Unified Grid & Framing)
              const sys = entry.data;
              const Icon = SYSTEM_ICONS[sys.iconName] || QrCode;
              const name = isRtl ? sys.nameAr : sys.nameEn;
              const summary = isRtl ? sys.summaryAr : sys.summaryEn;
              const features = isRtl ? sys.featuresAr : sys.featuresEn;
              const categoryLabel = t.filters[sys.category];
              const waUrl = buildSimilarSystemWhatsAppUrl(name, lang);

              return (
                <article
                  key={sys.id}
                  data-portfolio-card={sys.id}
                  className="azora-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between h-full group"
                >
                  <div>
                    {/* Unified-Height Abstract Architectural Header (Replaces fake photos) */}
                    <div className="relative h-48 bg-[#0B0D12] border-b border-white/8 px-5 sm:px-6 flex flex-col items-center justify-center overflow-hidden">
                      {/* Subtle geometric blueprint SVG pattern */}
                      <svg
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <pattern
                            id={`grid-${sys.id}`}
                            width="24"
                            height="24"
                            patternUnits="userSpaceOnUse"
                          >
                            <path
                              d="M 24 0 L 0 0 0 24"
                              fill="none"
                              stroke="rgba(255,255,255,0.16)"
                              strokeWidth="0.75"
                            />
                          </pattern>
                        </defs>
                        <rect
                          width="100%"
                          height="100%"
                          fill={`url(#grid-${sys.id})`}
                        />
                      </svg>

                      {/* Subtle blue ambient glow */}
                      <div
                        aria-hidden="true"
                        className="absolute -top-10 -end-10 w-40 h-40 rounded-full blur-[56px] opacity-15 pointer-events-none bg-[#3B82F6]"
                      />

                      {/* Centered Unified Icon Medallion */}
                      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-[#171A22] border border-white/14 group-hover:border-[#3B82F6]/45 flex items-center justify-center text-[#60A5FA] shadow-md transition-colors shrink-0">
                          <Icon className="w-7 h-7" aria-hidden="true" />
                        </div>
                        <span className="text-[11px] font-mono tracking-wider text-[#94A3B8]">
                          <span dir="ltr">AZORA</span> · {categoryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 space-y-4 min-w-0">
                      <div className="space-y-1.5 min-w-0">
                        <div className="text-xs font-semibold text-[#60A5FA]">
                          {categoryLabel}
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] tracking-tight leading-snug break-words">
                          {name}
                        </h3>
                        <p className="text-sm text-[#CBD5E1] leading-relaxed">
                          {summary}
                        </p>
                      </div>

                      {/* Top 3 Features */}
                      <div className="pt-4 border-t border-white/8 space-y-2">
                        <div className="text-xs font-semibold text-[#F8FAFC]/90">
                          {t.featuresLabel}
                        </div>
                        <ul className="space-y-2">
                          {features.map((feat, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-[#CBD5E1] leading-snug"
                            >
                              <Check
                                className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span className="min-w-0 break-words">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Direct WhatsApp CTA Footer */}
                  <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-white/8">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all duration-150 shadow-sm text-center"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.requestSimilarCta}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Progressive Expand / Collapse Toggle (Only shown when filter has > 6 items) */}
        {hasMoreProjects && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 text-sm sm:text-base font-semibold text-white bg-[#171A22] hover:bg-[#2563EB] border border-[#3B82F6]/45 hover:border-[#2563EB] rounded-xl transition-all duration-150 shadow-sm active:scale-[0.98]"
            >
              <span>
                {showAll
                  ? t.showLessBtn
                  : `${t.showAllBtn} (${filteredProjects.length})`}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                  showAll ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        <p className="mt-10 text-xs text-[#94A3B8] text-center">
          {t.verifiedDisclaimer}
        </p>
      </div>

      {/* Accessible Project Details Modal (for Completed Works) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="bg-[#171A22] border border-white/12 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 bg-[#171A22]/95 backdrop-blur-md px-5 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 z-20">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#60A5FA]">
                  {isRtl
                    ? selectedProject.categoryLabelAr
                    : selectedProject.categoryLabelEn}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="text-base sm:text-lg font-bold text-[#F8FAFC] tracking-tight truncate"
                >
                  {isRtl ? selectedProject.titleAr : selectedProject.titleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#CBD5E1] hover:text-white hover:bg-white/10 rounded-xl border border-white/12 transition-colors shrink-0"
                aria-label={t.modalClose}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-6">
              {/* Viewport Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/8">
                <span className="text-xs font-medium text-[#CBD5E1]">
                  {t.previewProject}
                </span>
                <div className="flex items-center gap-1 bg-[#0B0D12] p-1 rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 text-xs font-semibold rounded-lg transition-colors ${
                      previewDevice === 'desktop'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isRtl ? 'حاسوب' : 'Desktop'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 text-xs font-semibold rounded-lg transition-colors ${
                      previewDevice === 'mobile'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isRtl ? 'جوال' : 'Mobile'}</span>
                  </button>
                </div>
              </div>

              {/* Showcase Frame */}
              <div className="bg-[#0B0D12] border border-white/10 rounded-xl p-4 flex justify-center">
                <div
                  className={`w-full transition-all duration-200 overflow-hidden rounded-xl border border-white/10 ${
                    previewDevice === 'mobile' ? 'max-w-[300px]' : 'max-w-2xl'
                  }`}
                >
                  {selectedProject.imageUrl && !failedImages[selectedProject.id] ? (
                    <img
                      src={selectedProject.imageUrl}
                      alt={
                        (isRtl
                          ? selectedProject.imageAltAr
                          : selectedProject.imageAltEn) ||
                        (isRtl ? selectedProject.titleAr : selectedProject.titleEn)
                      }
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] bg-[#171A22] flex items-center justify-center p-6 text-sm text-[#CBD5E1]">
                      {isRtl ? selectedProject.titleAr : selectedProject.titleEn}
                    </div>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {isRtl ? selectedProject.descriptionAr : selectedProject.descriptionEn}
              </p>

              {/* Features List */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#F8FAFC]">
                  {isRtl ? 'المزايا والوظائف المنجزة:' : 'Implemented Features:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(isRtl ? selectedProject.featuresAr : selectedProject.featuresEn).map(
                    (feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0B0D12] border border-white/8 text-xs sm:text-sm text-[#F8FAFC]"
                      >
                        <Check
                          className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Clean Tech List */}
              <div className="pt-4 border-t border-white/10 text-xs text-[#CBD5E1] flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#F8FAFC]">{t.technologiesUsed}:</span>
                {selectedProject.technologies.map((tech, idx) => (
                  <React.Fragment key={idx}>
                    <span className="font-mono">{tech}</span>
                    {idx < selectedProject.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Modal Bottom CTA */}
              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="text-xs text-[#CBD5E1] max-w-md space-y-1">
                  <div className="text-sm font-semibold text-[#F8FAFC]">
                    {t.ctaCreateUnique}
                  </div>
                  <p>{t.ctaCreateUniqueSubtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    onStartUniqueProject();
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.ctaCreateUnique}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

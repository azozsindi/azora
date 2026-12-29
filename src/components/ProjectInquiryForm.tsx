import React, { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  Calendar,
  Building,
  User,
  Mail,
  Phone,
  ChevronDown,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import { Language, ProjectInquiry } from '../types';
import { PRICING_PACKAGES, INQUIRY_SERVICES } from '../config/studio';
import { TRANSLATIONS } from '../config/translations';
import { saveInquiry, buildWhatsAppInquiryUrl } from '../utils/storage';

interface ProjectInquiryFormProps {
  lang: Language;
  preselectedPackage?: string;
  preselectedService?: string;
  onOpenPrivacy: () => void;
}

function validateNameValue(val: string): boolean {
  return val.trim().length >= 2;
}

function validatePhoneValue(val: string): boolean {
  const clean = val.replace(/[\s\-\+\(\)]/g, '');
  if (!/^\d+$/.test(clean)) return false;
  // Accept Saudi mobile (05XXXXXXXX = 10 digits, 5XXXXXXXX = 9 digits, 9665XXXXXXXX = 12 digits, 009665XXXXXXXX = 14 digits) or standard international 8-15 digits
  if (clean.startsWith('05')) return clean.length === 10;
  if (clean.startsWith('9665')) return clean.length === 12;
  if (clean.startsWith('009665')) return clean.length === 14;
  return clean.length >= 9 && clean.length <= 15;
}

export const ProjectInquiryForm: React.FC<ProjectInquiryFormProps> = ({
  lang,
  preselectedPackage,
  preselectedService,
  onOpenPrivacy,
}) => {
  const t = TRANSLATIONS[lang].inquiryForm;
  const isRtl = lang === 'ar';

  const defaultService = isRtl
    ? INQUIRY_SERVICES[1].titleAr
    : INQUIRY_SERVICES[1].titleEn;
  const defaultPackage = isRtl
    ? PRICING_PACKAGES[1].nameAr
    : PRICING_PACKAGES[1].nameEn;

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [businessCategory, setBusinessCategory] = useState(t.options.categories[0]);
  const [requestedService, setRequestedService] = useState(
    preselectedService || defaultService
  );
  const [selectedPackage, setSelectedPackage] = useState(
    preselectedPackage || defaultPackage
  );
  const [estimatedBudget, setEstimatedBudget] = useState(t.options.budgets[1]);
  const [desiredLaunchDate, setDesiredLaunchDate] = useState('');
  const [hasDomain, setHasDomain] = useState<'yes' | 'no' | 'need_help'>('need_help');
  const [needsDatabaseOrBooking, setNeedsDatabaseOrBooking] = useState<'yes' | 'no'>('no');
  const [businessGoals, setBusinessGoals] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [consentPrivacy, setConsentPrivacy] = useState(false);

  const [showOptional, setShowOptional] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<ProjectInquiry | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedPackage) setSelectedPackage(preselectedPackage);
  }, [preselectedPackage]);

  useEffect(() => {
    if (preselectedService) setRequestedService(preselectedService);
  }, [preselectedService]);

  // Keep default select values synced and clear stale language-specific errors when switching language
  useEffect(() => {
    setBusinessCategory(TRANSLATIONS[lang].inquiryForm.options.categories[0]);
    setEstimatedBudget(TRANSLATIONS[lang].inquiryForm.options.budgets[1]);
    setErrors({});
    if (!preselectedService) {
      setRequestedService(
        lang === 'ar' ? INQUIRY_SERVICES[1].titleAr : INQUIRY_SERVICES[1].titleEn
      );
    }
    if (!preselectedPackage) {
      setSelectedPackage(
        lang === 'ar' ? PRICING_PACKAGES[1].nameAr : PRICING_PACKAGES[1].nameEn
      );
    }
  }, [lang, preselectedPackage, preselectedService]);

  const validateSingleField = (field: string, value: string): string => {
    switch (field) {
      case 'fullName':
        return validateNameValue(value) ? '' : t.validationErrors.nameRequired;
      case 'whatsapp':
        if (!value.trim()) return t.validationErrors.whatsappRequired;
        return validatePhoneValue(value) ? '' : t.validationErrors.whatsappInvalid;
      case 'businessName':
        return value.trim().length >= 2 ? '' : t.validationErrors.businessRequired;
      case 'email':
        if (!value.trim()) return '';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? ''
          : t.validationErrors.emailInvalid;
      case 'businessGoals':
        return value.trim().length >= 5 ? '' : t.validationErrors.goalsRequired;
      default:
        return '';
    }
  };

  const handleFieldChange = (
    field: string,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    // Instant validation as user types once field is touched or for name/phone right away after typing
    if (touched[field] || field === 'fullName' || field === 'whatsapp') {
      const err = validateSingleField(field, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (err) next[field] = err;
        else delete next[field];
        return next;
      });
    }
  };

  const handleFieldBlur = (field: string, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateSingleField(field, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const validateAll = (): boolean => {
    const errs: Record<string, string> = {};
    const nameErr = validateSingleField('fullName', fullName);
    if (nameErr) errs.fullName = nameErr;

    const phoneErr = validateSingleField('whatsapp', whatsapp);
    if (phoneErr) errs.whatsapp = phoneErr;

    const bizErr = validateSingleField('businessName', businessName);
    if (bizErr) errs.businessName = bizErr;

    const emailErr = validateSingleField('email', email);
    if (emailErr) errs.email = emailErr;

    const goalsErr = validateSingleField('businessGoals', businessGoals);
    if (goalsErr) errs.businessGoals = goalsErr;

    if (!consentPrivacy) {
      errs.consentPrivacy = t.validationErrors.privacyRequired;
    }

    setTouched({
      fullName: true,
      whatsapp: true,
      businessName: true,
      email: true,
      businessGoals: true,
      consentPrivacy: true,
    });
    setErrors(errs);

    const firstErrorField = Object.keys(errs)[0];
    if (firstErrorField) {
      const idMap: Record<string, string> = {
        fullName: 'inquiry-full-name',
        whatsapp: 'inquiry-whatsapp',
        businessName: 'inquiry-business',
        email: 'inquiry-email',
        businessGoals: 'inquiry-goals',
      };
      const targetId = idMap[firstErrorField];
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) el.focus();
      }
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    if (!validateAll()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const payload = {
        fullName: fullName.trim(),
        businessName: businessName.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim() || undefined,
        businessCategory,
        requestedService,
        selectedPackage,
        estimatedBudget,
        desiredLaunchDate:
          desiredLaunchDate.trim() || (isRtl ? 'في أقرب وقت' : 'As soon as feasible'),
        hasDomain,
        needsDatabaseOrBooking,
        businessGoals: businessGoals.trim(),
        projectDescription: projectDescription.trim(),
        consentPrivacy,
      };

      const result = saveInquiry(payload);

      if (result.success && result.inquiry) {
        setSubmittedInquiry(result.inquiry);
        setSaveError(null);
      } else {
        // Still allow immediate WhatsApp submission even if local storage is unavailable (e.g. private browsing)
        setSubmittedInquiry({
          ...payload,
          id: 'temp_' + Date.now(),
          createdAt: new Date().toISOString(),
          status: 'new',
        });
        setSaveError(
          isRtl
            ? 'تم تجهيز رسالة واتساب بنجاح، لكن تعذر الحفظ المحلي في المتصفح.'
            : 'WhatsApp message is ready, though browser local storage was unavailable.'
        );
      }
      setIsSubmitting(false);
    }, 320);
  };

  const handleCopySummary = async () => {
    if (!submittedInquiry) return;
    try {
      const url = buildWhatsAppInquiryUrl(submittedInquiry, lang);
      const parsed = new URL(url);
      const text = parsed.searchParams.get('text') || '';
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const resetForm = () => {
    setSubmittedInquiry(null);
    setSaveError(null);
    setFullName('');
    setBusinessName('');
    setWhatsapp('');
    setEmail('');
    setDesiredLaunchDate('');
    setBusinessGoals('');
    setProjectDescription('');
    setConsentPrivacy(false);
    setTouched({});
    setErrors({});
  };

  const isNameValid = validateNameValue(fullName);
  const isPhoneValid = validatePhoneValue(whatsapp);

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 lg:py-36 bg-[#0B0D12] relative border-t border-white/8"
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

        {/* Form Card */}
        <div className="azora-card rounded-3xl p-6 sm:p-10">
          {submittedInquiry ? (
            /* Success & Direct WhatsApp Dispatch State */
            <div
              role="status"
              aria-live="polite"
              className="py-6 text-center max-w-xl mx-auto space-y-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#3B82F6]/15 border border-[#3B82F6]/40 text-[#60A5FA] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
                  {t.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {t.successDesc}
                </p>
              </div>

              {saveError && (
                <div className="p-3 bg-[#0B0D12] border border-[#60A5FA]/40 rounded-xl text-xs text-[#F8FAFC]">
                  {saveError}
                </div>
              )}

              {/* Organized Summary Card */}
              <div className="bg-[#0B0D12] border border-white/10 rounded-2xl p-5 text-start text-sm space-y-2">
                <div className="flex justify-between gap-4 border-b border-white/8 pb-2">
                  <span className="text-[#94A3B8]">{t.fields.fullName}</span>
                  <span className="font-semibold text-[#F8FAFC]">{submittedInquiry.fullName}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/8 pb-2">
                  <span className="text-[#94A3B8]">{t.fields.whatsapp}</span>
                  <span className="font-mono text-[#F8FAFC]" dir="ltr">{submittedInquiry.whatsapp}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/8 pb-2">
                  <span className="text-[#94A3B8]">{t.fields.businessName}</span>
                  <span className="font-semibold text-[#F8FAFC]">{submittedInquiry.businessName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#94A3B8]">{t.fields.selectedPackage}</span>
                  <span className="font-semibold text-[#60A5FA]">{submittedInquiry.selectedPackage}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <a
                  href={buildWhatsAppInquiryUrl(submittedInquiry, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors shadow-[0_12px_28px_-10px_rgba(37,99,235,0.5)]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.whatsappFollowup}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 text-sm font-semibold text-[#F8FAFC] bg-[#0B0D12] hover:bg-white/10 rounded-xl border border-white/15 transition-colors"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#CBD5E1]" aria-hidden="true" />
                      <span>{t.copySummary}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="min-h-[44px] px-4 text-xs font-medium text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                {t.submitAnother}
              </button>
            </div>
          ) : (
            /* Streamlined Active Form */
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Essential Row 1: Full Name + WhatsApp (with instant validation feedback) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-full-name"
                    className="block text-sm font-semibold text-[#F8FAFC]"
                  >
                    {t.fields.fullName}{' '}
                    <span className="text-[#60A5FA]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="inquiry-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value, setFullName)
                      }
                      onBlur={(e) => handleFieldBlur('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      placeholder={isRtl ? 'مثال: محمد العتيبي' : 'e.g. Mohammed Al-Otaibi'}
                      className={`w-full min-h-[48px] ps-10 pe-10 py-3 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border transition-colors ${
                        errors.fullName
                          ? 'border-[#60A5FA]'
                          : isNameValid
                          ? 'border-white/35'
                          : 'border-white/14'
                      }`}
                    />
                    {isNameValid && !errors.fullName && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#F8FAFC] absolute top-1/2 -translate-y-1/2 end-3.5 pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  {errors.fullName && (
                    <p
                      id="error-full-name"
                      role="alert"
                      className="text-xs font-medium text-[#60A5FA] flex items-start gap-1.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* WhatsApp Mobile Number */}
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-whatsapp"
                    className="block text-sm font-semibold text-[#F8FAFC]"
                  >
                    {t.fields.whatsapp}{' '}
                    <span className="text-[#60A5FA]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="inquiry-whatsapp"
                      name="whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      required
                      value={whatsapp}
                      onChange={(e) =>
                        handleFieldChange('whatsapp', e.target.value, setWhatsapp)
                      }
                      onBlur={(e) => handleFieldBlur('whatsapp', e.target.value)}
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={errors.whatsapp ? 'error-whatsapp' : undefined}
                      placeholder={isRtl ? '0547002821' : '+966 54 700 2821'}
                      className={`w-full min-h-[48px] ps-10 pe-10 py-3 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border transition-colors text-start ${
                        errors.whatsapp
                          ? 'border-[#60A5FA]'
                          : isPhoneValid
                          ? 'border-white/35'
                          : 'border-white/14'
                      }`}
                    />
                    {isPhoneValid && !errors.whatsapp && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#F8FAFC] absolute top-1/2 -translate-y-1/2 end-3.5 pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  {errors.whatsapp && (
                    <p
                      id="error-whatsapp"
                      role="alert"
                      className="text-xs font-medium text-[#60A5FA] flex items-start gap-1.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.whatsapp}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Essential Row 2: Business Name + Selected Package */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-business"
                    className="block text-sm font-semibold text-[#F8FAFC]"
                  >
                    {t.fields.businessName}{' '}
                    <span className="text-[#60A5FA]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <Building
                      className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="inquiry-business"
                      name="businessName"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) =>
                        handleFieldChange('businessName', e.target.value, setBusinessName)
                      }
                      onBlur={(e) => handleFieldBlur('businessName', e.target.value)}
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={errors.businessName ? 'error-business' : undefined}
                      placeholder={
                        isRtl ? 'مثال: عيادة النخبة، مركز صيانة، متجر...' : 'Company or brand name'
                      }
                      className={`w-full min-h-[48px] ps-10 pe-4 py-3 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border transition-colors ${
                        errors.businessName ? 'border-[#60A5FA]' : 'border-white/14'
                      }`}
                    />
                  </div>
                  {errors.businessName && (
                    <p
                      id="error-business"
                      role="alert"
                      className="text-xs font-medium text-[#60A5FA] flex items-start gap-1.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.businessName}</span>
                    </p>
                  )}
                </div>

                {/* Selected Package */}
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-package"
                    className="block text-sm font-semibold text-[#F8FAFC]"
                  >
                    {t.fields.selectedPackage}
                  </label>
                  <select
                    id="inquiry-package"
                    name="selectedPackage"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 bg-[#0B0D12] text-[#F8FAFC] text-sm rounded-xl border border-white/14 transition-colors"
                  >
                    {PRICING_PACKAGES.map((pkg) => {
                      const name = isRtl ? pkg.nameAr : pkg.nameEn;
                      return (
                        <option key={pkg.id} value={name}>
                          {name} ({pkg.price} {isRtl ? 'ر.س' : 'SAR'})
                        </option>
                      );
                    })}
                    <option value={isRtl ? 'عرض سعر مخصص' : 'Custom Bespoke Quote'}>
                      {isRtl ? 'عرض سعر مخصص' : 'Custom Bespoke Quote'}
                    </option>
                  </select>
                </div>
              </div>

              {/* Essential Row 3: Requested Service */}
              <div className="space-y-2">
                <label
                  htmlFor="inquiry-service"
                  className="block text-sm font-semibold text-[#F8FAFC]"
                >
                  {t.fields.requestedService}
                </label>
                <select
                  id="inquiry-service"
                  name="requestedService"
                  value={requestedService}
                  onChange={(e) => setRequestedService(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 bg-[#0B0D12] text-[#F8FAFC] text-sm rounded-xl border border-white/14 transition-colors"
                >
                  {INQUIRY_SERVICES.map((srv) => {
                    const title = isRtl ? srv.titleAr : srv.titleEn;
                    return (
                      <option key={srv.id} value={title}>
                        {title}
                      </option>
                    );
                  })}
                  {requestedService &&
                    !INQUIRY_SERVICES.some(
                      (s) => (isRtl ? s.titleAr : s.titleEn) === requestedService
                    ) && <option value={requestedService}>{requestedService}</option>}
                </select>
              </div>

              {/* Essential Row 4: Brief & Goals */}
              <div className="space-y-2">
                <label
                  htmlFor="inquiry-goals"
                  className="block text-sm font-semibold text-[#F8FAFC]"
                >
                  {t.fields.businessGoals}{' '}
                  <span className="text-[#60A5FA]" aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea
                  id="inquiry-goals"
                  name="businessGoals"
                  rows={3}
                  required
                  value={businessGoals}
                  onChange={(e) =>
                    handleFieldChange('businessGoals', e.target.value, setBusinessGoals)
                  }
                  onBlur={(e) => handleFieldBlur('businessGoals', e.target.value)}
                  aria-invalid={Boolean(errors.businessGoals)}
                  aria-describedby={errors.businessGoals ? 'error-goals' : undefined}
                  placeholder={t.fields.businessGoalsPlaceholder}
                  className={`w-full p-4 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border transition-colors leading-relaxed ${
                    errors.businessGoals ? 'border-[#60A5FA]' : 'border-white/14'
                  }`}
                />
                {errors.businessGoals && (
                  <p
                    id="error-goals"
                    role="alert"
                    className="text-xs font-medium text-[#60A5FA] flex items-start gap-1.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.businessGoals}</span>
                  </p>
                )}
              </div>

              {/* Progressive Disclosure for Optional Technical Details (Keeps form concise while preserving all fields) */}
              <div className="pt-2 border-t border-white/8">
                <button
                  type="button"
                  onClick={() => setShowOptional((prev) => !prev)}
                  aria-expanded={showOptional}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3 text-sm font-medium text-[#CBD5E1] hover:text-white rounded-xl transition-colors"
                >
                  <ChevronDown
                    className={`w-4 h-4 text-[#60A5FA] transition-transform duration-150 ${
                      showOptional ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>{t.fields.optionalToggle}</span>
                </button>

                {showOptional && (
                  <div className="mt-4 space-y-6 pt-4 border-t border-white/8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Business Category */}
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-category"
                          className="block text-sm font-medium text-[#F8FAFC]"
                        >
                          {t.fields.businessCategory}
                        </label>
                        <select
                          id="inquiry-category"
                          value={businessCategory}
                          onChange={(e) => setBusinessCategory(e.target.value)}
                          className="w-full min-h-[48px] px-4 py-3 bg-[#0B0D12] text-[#F8FAFC] text-sm rounded-xl border border-white/14"
                        >
                          {t.options.categories.map((cat, idx) => (
                            <option key={idx} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-medium text-[#F8FAFC]"
                        >
                          {t.fields.email}
                        </label>
                        <div className="relative">
                          <Mail
                            className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            id="inquiry-email"
                            type="email"
                            autoComplete="email"
                            dir="ltr"
                            value={email}
                            onChange={(e) =>
                              handleFieldChange('email', e.target.value, setEmail)
                            }
                            onBlur={(e) => handleFieldBlur('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            placeholder="name@business.com"
                            className={`w-full min-h-[48px] ps-10 pe-4 py-3 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border text-start ${
                              errors.email ? 'border-[#60A5FA]' : 'border-white/14'
                            }`}
                          />
                        </div>
                        {errors.email && (
                          <p role="alert" className="text-xs font-medium text-[#60A5FA] flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Estimated Budget */}
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-budget"
                          className="block text-sm font-medium text-[#F8FAFC]"
                        >
                          {t.fields.estimatedBudget}
                        </label>
                        <select
                          id="inquiry-budget"
                          value={estimatedBudget}
                          onChange={(e) => setEstimatedBudget(e.target.value)}
                          className="w-full min-h-[48px] px-4 py-3 bg-[#0B0D12] text-[#F8FAFC] text-sm rounded-xl border border-white/14"
                        >
                          {t.options.budgets.map((b, idx) => (
                            <option key={idx} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Target Launch Date */}
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-launch"
                          className="block text-sm font-medium text-[#F8FAFC]"
                        >
                          {t.fields.desiredLaunchDate}
                        </label>
                        <div className="relative">
                          <Calendar
                            className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            id="inquiry-launch"
                            type="text"
                            value={desiredLaunchDate}
                            onChange={(e) => setDesiredLaunchDate(e.target.value)}
                            placeholder={
                              isRtl ? 'مثال: خلال أسبوعين' : 'e.g. Within 2 weeks'
                            }
                            className="w-full min-h-[48px] ps-10 pe-4 py-3 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border border-white/14"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Domain Ownership */}
                      <div className="space-y-2">
                        <span className="block text-sm font-medium text-[#F8FAFC]">
                          {t.fields.hasDomain}
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {(
                            [
                              { key: 'yes', label: t.options.domain.yes },
                              { key: 'need_help', label: t.options.domain.needHelp },
                              { key: 'no', label: t.options.domain.no },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.key}
                              type="button"
                              aria-pressed={hasDomain === opt.key}
                              onClick={() => setHasDomain(opt.key)}
                              className={`min-h-[44px] px-2 text-xs font-semibold rounded-xl border transition-colors ${
                                hasDomain === opt.key
                                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                                  : 'bg-[#0B0D12] text-[#CBD5E1] border-white/12 hover:text-white'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Database / Booking */}
                      <div className="space-y-2">
                        <span className="block text-sm font-medium text-[#F8FAFC]">
                          {t.fields.needsDatabase}
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {(
                            [
                              { key: 'yes', label: t.options.yesNo.yes },
                              { key: 'no', label: t.options.yesNo.no },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.key}
                              type="button"
                              aria-pressed={needsDatabaseOrBooking === opt.key}
                              onClick={() => setNeedsDatabaseOrBooking(opt.key)}
                              className={`min-h-[44px] px-3 text-xs font-semibold rounded-xl border transition-colors ${
                                needsDatabaseOrBooking === opt.key
                                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                                  : 'bg-[#0B0D12] text-[#CBD5E1] border-white/12 hover:text-white'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-notes"
                        className="block text-sm font-medium text-[#F8FAFC]"
                      >
                        {t.fields.projectDescription}
                      </label>
                      <textarea
                        id="inquiry-notes"
                        rows={2}
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder={
                          isRtl
                            ? 'أي ملاحظات إضافية أو روابط إلهام تود مشاركتها...'
                            : 'Any extra notes or preferences you would like to share...'
                        }
                        className="w-full p-4 bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#94A3B8]/75 text-sm rounded-xl border border-white/14 leading-relaxed"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy Consent */}
              <div className="space-y-2">
                <label className="flex items-start gap-3 cursor-pointer select-none min-h-[44px] py-1">
                  <input
                    type="checkbox"
                    checked={consentPrivacy}
                    onChange={(e) => {
                      setConsentPrivacy(e.target.checked);
                      if (e.target.checked) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.consentPrivacy;
                          return next;
                        });
                      }
                    }}
                    className="mt-1 w-5 h-5 rounded accent-[#2563EB] bg-[#0B0D12] border-white/25 shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {t.fields.privacyConsent}{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[#F8FAFC] hover:text-[#60A5FA] underline underline-offset-4 transition-colors font-medium"
                    >
                      {isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}
                    </button>
                  </span>
                </label>
                {errors.consentPrivacy && (
                  <p role="alert" className="text-xs font-medium text-[#60A5FA] flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.consentPrivacy}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-xl transition-all shadow-[0_12px_28px_-10px_rgba(37,99,235,0.5)] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
                      <span>{t.submitting}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.submitButton}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

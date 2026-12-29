import { ProjectInquiry, PortfolioItem } from '../types';
import { PORTFOLIO_DATA, STUDIO_CONFIG } from '../config/studio';

const INQUIRIES_KEY = 'azora_project_inquiries';
const PORTFOLIO_KEY = 'azora_portfolio_items';

/**
 * Returns sanitized international phone number without +, spaces, or leading zero.
 * Guarantees standard format: 966547002821
 */
export function getSanitizedWhatsAppPhone(): string {
  let clean = (STUDIO_CONFIG.contact.whatsappNumber || '').replace(/[^0-9]/g, '');
  if (clean.startsWith('05')) {
    clean = '966' + clean.slice(1);
  } else if (clean.startsWith('5') && clean.length === 9) {
    clean = '966' + clean;
  }
  return clean || '966547002821';
}

export function getStoredInquiries(): ProjectInquiry[] {
  try {
    const data = localStorage.getItem(INQUIRIES_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export interface SaveInquiryResult {
  success: boolean;
  inquiry?: ProjectInquiry;
  error?: string;
}

export function saveInquiry(
  inquiry: Omit<ProjectInquiry, 'id' | 'createdAt' | 'status'>
): SaveInquiryResult {
  const newInquiry: ProjectInquiry = {
    ...inquiry,
    id: 'inq_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    createdAt: new Date().toISOString(),
    status: 'new',
  };

  try {
    const existing = getStoredInquiries();
    const updated = [newInquiry, ...existing];
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));

    const verified = localStorage.getItem(INQUIRIES_KEY);
    if (!verified || !verified.includes(newInquiry.id)) {
      return { success: false, error: 'Storage verification failed' };
    }

    return { success: true, inquiry: newInquiry };
  } catch (err) {
    console.error('Failed to save inquiry to storage:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Unknown storage error',
    };
  }
}

export function updateInquiryStatus(
  id: string,
  status: ProjectInquiry['status']
): boolean {
  try {
    const existing = getStoredInquiries();
    const updated = existing.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
    return true;
  } catch (err) {
    console.error('Failed to update inquiry status:', err);
    return false;
  }
}

export function getPortfolioItems(): PortfolioItem[] {
  try {
    const data = localStorage.getItem(PORTFOLIO_KEY);
    if (!data) {
      localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(PORTFOLIO_DATA));
      return PORTFOLIO_DATA;
    }
    const stored = JSON.parse(data) as PortfolioItem[];
    if (!Array.isArray(stored)) return PORTFOLIO_DATA;
    return PORTFOLIO_DATA.map((item) => {
      const match = stored.find((s) => s.id === item.id);
      return match ? { ...item, published: match.published } : item;
    });
  } catch {
    return PORTFOLIO_DATA;
  }
}

export function togglePortfolioPublish(id: string): PortfolioItem[] {
  const items = getPortfolioItems();
  const updated = items.map((item) =>
    item.id === id ? { ...item, published: !item.published } : item
  );
  try {
    localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update portfolio items:', err);
  }
  return updated;
}

export function buildWhatsAppInquiryUrl(
  inquiry: Partial<ProjectInquiry>,
  lang: 'ar' | 'en' = 'ar'
): string {
  const phone = getSanitizedWhatsAppPhone();

  const domainTextAr =
    inquiry.hasDomain === 'yes'
      ? 'نعم، لدي دومين'
      : inquiry.hasDomain === 'need_help'
      ? 'أحتاج مساعدة في اختياره'
      : 'لا، لم أسجل بعد';

  const dbTextAr =
    inquiry.needsDatabaseOrBooking === 'yes'
      ? 'نعم (قاعدة بيانات / حجز)'
      : 'لا، موقع تعريفي';

  let text = '';
  if (lang === 'ar') {
    const lines = [
      'السلام عليكم ورحمة الله،',
      'أرغب في بدء مشروع موقع إلكتروني جديد مع استوديو AZORA:',
      '',
      `• الاسم: ${inquiry.fullName || 'غير محدد'}`,
      `• رقم الجوال: ${inquiry.whatsapp || 'غير محدد'}`,
      `• اسم النشاط / المشروع: ${inquiry.businessName || 'غير محدد'}`,
      `• مجال النشاط: ${inquiry.businessCategory || 'غير محدد'}`,
      `• الخدمة المطلوبة: ${inquiry.requestedService || 'غير محدد'}`,
      `• الباقة المختارة: ${inquiry.selectedPackage || 'لم تحدد'}`,
      `• الميزانية التقديرية: ${inquiry.estimatedBudget || 'لم تحدد'}`,
    ];
    if (inquiry.email) lines.push(`• البريد الإلكتروني: ${inquiry.email}`);
    if (inquiry.desiredLaunchDate)
      lines.push(`• الموعد المستهدف: ${inquiry.desiredLaunchDate}`);
    lines.push(`• الدومين: ${domainTextAr}`);
    lines.push(`• قواعد البيانات / الحجز: ${dbTextAr}`);
    lines.push('');
    lines.push('• نبذة عن النشاط وأهداف الموقع:');
    lines.push(inquiry.businessGoals || 'غير محدد');
    if (inquiry.projectDescription) {
      lines.push('');
      lines.push('• ملاحظات وتفاصيل إضافية:');
      lines.push(inquiry.projectDescription);
    }
    text = lines.join('\n');
  } else {
    const lines = [
      'Hello AZORA Digital Studio,',
      'I would like to start a new custom website project:',
      '',
      `• Name: ${inquiry.fullName || 'N/A'}`,
      `• WhatsApp: ${inquiry.whatsapp || 'N/A'}`,
      `• Business Name: ${inquiry.businessName || 'N/A'}`,
      `• Category: ${inquiry.businessCategory || 'N/A'}`,
      `• Requested Service: ${inquiry.requestedService || 'N/A'}`,
      `• Selected Package: ${inquiry.selectedPackage || 'N/A'}`,
      `• Estimated Budget: ${inquiry.estimatedBudget || 'N/A'}`,
    ];
    if (inquiry.email) lines.push(`• Email: ${inquiry.email}`);
    if (inquiry.desiredLaunchDate)
      lines.push(`• Target Launch: ${inquiry.desiredLaunchDate}`);
    lines.push(`• Domain Status: ${inquiry.hasDomain || 'N/A'}`);
    lines.push(`• Database / Booking: ${inquiry.needsDatabaseOrBooking || 'N/A'}`);
    lines.push('');
    lines.push('• Business Overview & Objectives:');
    lines.push(inquiry.businessGoals || 'N/A');
    if (inquiry.projectDescription) {
      lines.push('');
      lines.push('• Additional Notes:');
      lines.push(inquiry.projectDescription);
    }
    text = lines.join('\n');
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function buildServiceWhatsAppUrl(
  serviceTitle: string,
  lang: 'ar' | 'en' = 'ar'
): string {
  const phone = getSanitizedWhatsAppPhone();
  const message =
    lang === 'ar'
      ? `السلام عليكم استوديو AZORA،\nأرغب في طلب خدمة: «${serviceTitle}».\nأرجو تزويدي بالتفاصيل والخطوات التالية للبدء.`
      : `Hello AZORA Digital Studio,\nI would like to request the service: "${serviceTitle}".\nPlease share the next steps to get started.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildPackageWhatsAppUrl(
  packageName: string,
  price: number,
  pricePrefix: string | undefined,
  lang: 'ar' | 'en' = 'ar'
): string {
  const phone = getSanitizedWhatsAppPhone();
  const formattedPrice =
    lang === 'ar'
      ? `${pricePrefix ? pricePrefix + ' ' : ''}${price.toLocaleString('en-US')} ر.س`
      : `${pricePrefix ? pricePrefix + ' ' : ''}${price.toLocaleString('en-US')} SAR`;

  const message =
    lang === 'ar'
      ? `السلام عليكم استوديو AZORA،\nأرغب في اختيار باقة: «${packageName}» (${formattedPrice}).\nأود التنسيق للبدء في تصميم وبناء موقعي الجديد.`
      : `Hello AZORA Digital Studio,\nI would like to select the package: "${packageName}" (${formattedPrice}).\nI would like to coordinate starting my new website.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildSimilarSystemWhatsAppUrl(
  systemName: string,
  lang: 'ar' | 'en' = 'ar'
): string {
  const phone = getSanitizedWhatsAppPhone();
  const message =
    lang === 'ar'
      ? `السلام عليكم استوديو AZORA،\nاطّلعت على مشروع «${systemName}» ضمن معرض أعمال أزورا، وأرغب في طلب بناء نظام مشابه مخصص لنشاطي التجاري.`
      : `Hello AZORA Digital Studio,\nI saw "${systemName}" in the AZORA portfolio and would like to request a similar custom system tailored to my business.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(
  message = 'السلام عليكم استوديو AZORA، أرغب في بدء مشروع موقع إلكتروني جديد لنشاطي التجاري.'
): string {
  const phone = getSanitizedWhatsAppPhone();
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

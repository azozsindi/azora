import {
  ServiceItem,
  PortfolioItem,
  PricingPackage,
  PricingComparisonRow,
  TestimonialItem,
  FAQItem,
  UpcomingSystem,
} from '../types';
import drFixImg from '../assets/images/portfolio_dr_fix_1798508518147.jpg';
import riwaAlfanImg from '../assets/images/portfolio_riwa_alfan_1798508519547.jpg';
import noorGlassImg from '../assets/images/portfolio_noor_glass_1798508519754.jpg';
import borjAlSharqImg from '../assets/images/portfolio_borj_al_sharq_1798508520678.jpg';

export const STUDIO_CONFIG = {
  name: 'AZORA Digital Studio',
  nameAr: 'استوديو آزورا الرقمي',
  founder: 'Abdulaziz Sindi',
  founderAr: 'عبدالعزيز سندي',
  contact: {
    whatsappNumber: '966547002821',
    whatsappDisplay: '+966 54 700 2821',
    email: 'azozsindi23@gmail.com',
    locationAr: 'المملكة العربية السعودية',
    locationEn: 'Saudi Arabia',
    workingHoursAr: 'الأحد - الخميس: 9 ص - 6 م',
    workingHoursEn: 'Sun - Thu: 9 AM - 6 PM',
  },
  social: {
    github: 'https://github.com',
    x: 'https://x.com',
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'landing-pages',
    number: '01',
    titleAr: 'تصميم صفحات الهبوط',
    titleEn: 'Landing Page Design',
    shortDescAr:
      'تصميم صفحة مخصصة لعرض خدمة أو منتج، مع أقسام تسويقية واضحة وأزرار تواصل ونموذج استفسار.',
    shortDescEn:
      'Dedicated single-page sites built to present an offer or service with clear conversion paths and inquiry forms.',
    fullDescAr:
      'نصمم ونبني صفحات هبوط أصلية وعصرية تركز على توضيح القيمة لعميلك، بهيكلة بصرية توجه عين الزائر لأزرار التواصل واتخاذ الإجراء المناسب لنشاطك التجاري.',
    fullDescEn:
      'Modern, conversion-focused landing pages built from scratch with clean typography and direct calls-to-action tailored to your business.',
    iconName: 'LayoutTemplate',
    deliverablesAr: [
      'تصميم متجاوب بالكامل للجوال',
      'هيكلة تسويقية واضحة للعرض',
      'ربط فوري بأزرار واتساب ونماذج التواصل',
      'أداء محسّن وسرعة تصفح عالية',
    ],
    deliverablesEn: [
      'Full responsive mobile layout',
      'Clear conversion structure',
      'Direct WhatsApp & form triggers',
      'Optimized performance & smooth UX',
    ],
  },
  {
    id: 'business-websites',
    number: '02',
    titleAr: 'تصميم المواقع التعريفية',
    titleEn: 'Business Website Design',
    shortDescAr:
      'بناء موقع جديد للشركات والأنشطة التجارية، يتضمن معلومات النشاط والخدمات والمعرض والتواصل والأسئلة الشائعة حسب الاتفاق.',
    shortDescEn:
      'Original multi-section business websites featuring company profile, services, portfolio, contact intake, and FAQ.',
    fullDescAr:
      'حل متكامل للشركات والمؤسسات والعيادات والمتاجر لترسيخ هويتها الرقمية المستقلة، وتقديم خدماتها وفريق عملها بصورة منظمة وموثوقة أمام شركائها وعملائها.',
    fullDescEn:
      'Comprehensive websites built from scratch that establish company credibility, organize service offerings, and represent your brand professionally.',
    iconName: 'Building2',
    deliverablesAr: [
      'هيكلة أقسام متعددة متناسقة',
      'صفحات الخدمات، المعرض، والأسئلة الشائعة',
      'تهيئة أساسية لمحركات البحث (SEO)',
      'توافق تام مع معايير واجهة المستخدم الحديثة',
    ],
    deliverablesEn: [
      'Multi-section structured architecture',
      'Services, gallery & FAQ modules',
      'Essential on-page SEO setup',
      'Polished responsive UI standards',
    ],
  },
  {
    id: 'custom-web-dev',
    number: '03',
    titleAr: 'تطوير مواقع مخصصة',
    titleEn: 'Custom Web Development',
    shortDescAr:
      'إنشاء وظائف وتطبيقات ويب جديدة وفق متطلبات المشروع، مع تحديد نطاق العمل قبل التنفيذ.',
    shortDescEn:
      'Bespoke web functionality and interactive interfaces engineered from scratch according to defined project scope.',
    fullDescAr:
      'برمجة وتطوير حلول برمجية وواجهات تفاعلية تلائم العمليات الداخلية لنشاطك، بكود نظيف ومنظم يضمن كفاءة الأداء وسهولة التوسع المستقبلي.',
    fullDescEn:
      'Tailor-made web solutions and dynamic interactive interfaces built from scratch using modern standards for long-term scalability.',
    iconName: 'Code2',
    deliverablesAr: [
      'كود نظيف وقابل للتطوير المستقبلي',
      'واجهات تفاعلية مخصصة بدون قوالب جاهزة',
      'تكامل سلس مع واجهات البرمجة (APIs)',
      'أمان عالي وأداء محسّن',
    ],
    deliverablesEn: [
      'Clean, extensible code architecture',
      'Custom components without generic templates',
      'Seamless API integration',
      'High security & optimized performance',
    ],
  },
  {
    id: 'database-integration',
    number: '04',
    titleAr: 'ربط قواعد البيانات',
    titleEn: 'Database Integration',
    shortDescAr:
      'ربط الموقع بقاعدة بيانات مناسبة عند الحاجة، لحفظ بيانات الطلبات والحجوزات وإدارتها وفق متطلبات المشروع وقواعد وصول مناسبة.',
    shortDescEn:
      'Connecting the website to an appropriate database when needed to store and manage inquiries and bookings securely.',
    fullDescAr:
      'ربط الموقع بقواعد بيانات سحابية متوافقة لحفظ بيانات العملاء وطلبات الخدمات وإدارتها بصورة موثوقة وآمنة، مع تحديد قواعد حماية دقيقة للبيانات.',
    fullDescEn:
      'Structured, secure database architecture to organize customer records, inquiries, and workflows safely according to project scope.',
    iconName: 'Database',
    deliverablesAr: [
      'قواعد بيانات مهيأة ومؤمنة',
      'حفظ وإدارة طلبات واستفسارات العملاء',
      'صلاحيات وصول محمية وموثقة',
      'مزامنة موثوقة للبيانات',
    ],
    deliverablesEn: [
      'Secured & structured database storage',
      'Customer inquiries & booking management',
      'Protected access control rules',
      'Reliable data synchronization',
    ],
  },
  {
    id: 'domain-deployment',
    number: '05',
    titleAr: 'ربط الدومين ونشر الموقع',
    titleEn: 'Domain Setup & Deployment',
    shortDescAr:
      'إعداد النطاق، وضبط DNS، ونشر الموقع، وتفعيل HTTPS، واختبار الروابط قبل الإطلاق.',
    shortDescEn:
      'Domain configuration, DNS setup, live deployment, HTTPS encryption activation, and pre-launch link verification.',
    fullDescAr:
      'نتولى خطوات الإطلاق التقنية بالكامل: ربط النطاق الخاص بك، إعداد سجلات DNS السليمة، تفعيل شهادات التشفير، والنشر على خوادم سريعة وموثوقة.',
    fullDescEn:
      'Full technical launch operations: domain linking, DNS records, HTTPS encryption certificates, and deployment to fast hosting platforms.',
    iconName: 'Globe2',
    deliverablesAr: [
      'ربط النطاق الخاص بالنشاط التجاري',
      'تفعيل شهادة الأمان SSL / HTTPS',
      'نشر الموقع على منصات استضافة عالمية سريعة',
      'فحص شامل لروابط الموقع قبل الإطلاق',
    ],
    deliverablesEn: [
      'Custom domain linking',
      'SSL / HTTPS certificate setup',
      'Fast edge hosting setup',
      'Comprehensive pre-launch link validation',
    ],
  },
  {
    id: 'booking-systems',
    number: '06',
    titleAr: 'أنظمة الحجز وطلبات الخدمات',
    titleEn: 'Booking & Inquiry Systems',
    shortDescAr:
      'إنشاء نماذج للحجوزات والطلبات، مع حفظ البيانات والتنبيهات ولوحة الإدارة عند الاتفاق على ذلك.',
    shortDescEn:
      'Booking and service request workflows with validated intake, instant notifications, and optional admin views.',
    fullDescAr:
      'نظام رقمي يسمح لعملائك بحجز المواعيد أو طلب الخدمات في أي وقت، مع إرسال إشعارات فورية عبر واتساب أو البريد وتنظيم الطلبات في واجهة واضحة.',
    fullDescEn:
      'Automated booking and service request pipelines with instant WhatsApp notifications and a clean intake flow.',
    iconName: 'CalendarCheck2',
    deliverablesAr: [
      'نماذج حجز مصممة لمنع الأخطاء والرسائل العشوائية',
      'توجيه مباشر للعميل مع تنبيه فوري للنشاط',
      'تنظيم المواعيد حسب أوقات العمل المتاحة',
      'لوحة تحكم مبسطة لإدارة الطلبات عند الاتفاق الصريح',
    ],
    deliverablesEn: [
      'Validated, spam-resistant intake forms',
      'Instant WhatsApp notifications',
      'Working hour slots & scheduling',
      'Simplified request dashboard when agreed',
    ],
  },
  {
    id: 'launch-preparation',
    number: '07',
    titleAr: 'تهيئة الموقع للإطلاق والتسليم',
    titleEn: 'Website Launch Preparation & Handover',
    shortDescAr:
      'فحص التجاوب، والروابط، والنماذج، والأداء، وإعدادات النشر، وتسليم المشروع وفق نطاق العمل المتفق عليه.',
    shortDescEn:
      'Testing responsiveness, links, forms, performance, deployment readiness, and clean handover per agreed scope.',
    fullDescAr:
      'خدمة تدقيق واختبار شاملة قبل إطلاق موقعك الجديد: فحص التجاوب عبر مختلف الشاشات والمتصفحات، اختبار تكامل النماذج والروابط، وضمان جاهزية المنصة لاستقبال عملائك بكفاءة.',
    fullDescEn:
      'End-to-end quality assurance before go-live: verifying layouts across mobile and desktop screens, validating form inputs, and confirming smooth performance.',
    iconName: 'ShieldCheck',
    deliverablesAr: [
      'فحص شامل لتوافق الموقع على متصفحات الجوال والحاسوب',
      'اختبار سرعة تحميل الصفحات وتجربة الاستخدام',
      'التحقق من عمل أزرار ونماذج التواصل وربط واتساب',
      'تسليم التوثيق الإرشادي وحسابات الموقع بالكامل للعميل',
    ],
    deliverablesEn: [
      'Comprehensive mobile & desktop testing',
      'Page load performance and UX audit',
      'Form validation and WhatsApp link testing',
      'Clear handover documentation and credentials',
    ],
  },
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'dr-fix',
    titleAr: 'د.فكس — خدمات السيارات المتنقلة',
    titleEn: 'DR.FIX — Mobile Automotive Services',
    category: 'automotive',
    categoryLabelAr: 'خدمات سيارات',
    categoryLabelEn: 'Automotive Services',
    descriptionAr:
      'منصة ويب متكاملة لطلب صيانة وتصليح السيارات في موقع العميل، مع نموذج حجز مباشر وربط سريع مع فنيي الصيانة.',
    descriptionEn:
      'On-demand mobile car servicing platform featuring instant service booking and location-based WhatsApp dispatching.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Linkage'],
    featuresAr: [
      'نموذج تحديد نوع العطل والسيارة بدقة',
      'ربط الحجز المباشر مع واتساب المركز',
      'تصميم داكن عالي التباين مناسب لبيئة العمل الميدانية',
      'أداء محسّن وتوافق كامل مع متصفحات الجوال',
    ],
    featuresEn: [
      'Vehicle diagnostics & issue selector',
      'Direct WhatsApp dispatch linkage',
      'High-contrast mobile interface',
      'Optimized performance and full mobile compatibility',
    ],
    imageUrl: drFixImg,
    imageAltAr: 'معاينة واجهة منصة د.فكس لخدمات وصيانة السيارات المتنقلة بتصميم داكن وأحمر',
    imageAltEn: 'Interface showcase of DR.FIX mobile automotive repair booking website in dark crimson design',
    featured: true,
    published: true,
    accentColor: '#2563EB',
    mockupType: 'automotive',
  },
  {
    id: 'riwa-alfan',
    titleAr: 'رواء الفن — أنشطة الغوص والرياضات البحرية',
    titleEn: 'Riwa Al Fan — Diving & Marine Activities',
    category: 'booking',
    categoryLabelAr: 'حجوزات وفعاليات',
    categoryLabelEn: 'Marine & Bookings',
    descriptionAr:
      'موقع تعريفي ونظام حجز لرحلات الغوص والاستكشاف البحري في البحر الأحمر، مع تفاصيل البرامج وتنسيق مواعيد الرحلات.',
    descriptionEn:
      'Showcase and reservation platform for Red Sea scuba diving expeditions, equipment rentals, and certified training sessions.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    featuresAr: [
      'عرض باقات الغوص والشهادات التدريبية',
      'جدول مواعيد تفاعلي للرحلات الاستكشافية',
      'معرض مرئي تفاعلي للأنشطة البحرية',
      'نموذج تسجيل فوري مع تأكيد المواعيد',
    ],
    featuresEn: [
      'Expedition packages & certification grid',
      'Interactive departure calendar',
      'Visual marine showcase gallery',
      'Instant reservation confirmation',
    ],
    imageUrl: riwaAlfanImg,
    imageAltAr: 'معاينة موقع رواء الفن لحجز رحلات الغوص والرياضات البحرية على الحاسوب والجوال',
    imageAltEn: 'Desktop and mobile showcase of Riwa Al Fan Red Sea diving expedition booking platform',
    featured: true,
    published: true,
    accentColor: '#2563EB',
    mockupType: 'marine',
  },
  {
    id: 'noor-glass',
    titleAr: 'نور جلاس — بصريات ونظارات طبية',
    titleEn: 'Noor Glass — Optical Retail Studio',
    category: 'ecommerce',
    categoryLabelAr: 'متاجر وبصريات',
    categoryLabelEn: 'Optical Retail',
    descriptionAr:
      'واجهة رقمية عصرية لمعرض البصريات والنظارات الطبية والشمسية، تعرض التشكيلات ومميزات العدسات وتتيح استشارة أخصائي البصريات.',
    descriptionEn:
      'Minimalist luxury showcase for prescription eyewear, designer sunglasses, and direct optometry consultation booking.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Catalog UI'],
    featuresAr: [
      'كتالوج تصفح نظيف لإطارات النظارات',
      'دليل اختيار العدسات المناسبة للرؤية',
      'طلب استشارة وفحص النظر عبر واتساب',
      'تصميم راقٍ يعكس فخامة المتجر وتوافقه مع الجوال',
    ],
    featuresEn: [
      'Editorial frames & lenses catalog',
      'Prescription consultation request flow',
      'Store location and appointment scheduler',
      'Minimalist luxury aesthetic optimized for mobile',
    ],
    imageUrl: noorGlassImg,
    imageAltAr: 'معاينة واجهة معرض نور جلاس للبصريات والنظارات الطبية على جهاز لوحي',
    imageAltEn: 'Tablet showcase of Noor Glass optical eyewear studio catalog interface',
    featured: true,
    published: true,
    accentColor: '#2563EB',
    mockupType: 'optics',
  },
  {
    id: 'borj-al-sharq',
    titleAr: 'برج الشرق — إكسسوارات وقطع غيار السيارات',
    titleEn: 'Borj Al Sharq — Automotive Accessories',
    category: 'automotive',
    categoryLabelAr: 'إكسسوارات سيارات',
    categoryLabelEn: 'Automotive Tuning',
    descriptionAr:
      'كتالوج رقمي متخصص لعرض إكسسوارات وقطع غيار السيارات، مع إمكانية البحث والفرز بحسب نوع وموديل المركبة.',
    descriptionEn:
      'Digital parts catalog for automotive accessories and performance components with vehicle model search.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Filter Engine'],
    featuresAr: [
      'تصفح منظم للقطع بحسب فئة المركبة',
      'زر فوري للاستفسار عن توفر القطعة ورقم الهيكل',
      'تصميم احترافي داكن بلمسات حمراء',
      'سهولة تصفح المنتجات وأداء سريع',
    ],
    featuresEn: [
      'Filtered parts navigation by vehicle make',
      'Chassis number & stock inquiry trigger',
      'Dark technical dashboard styling',
      'Fast structured catalog navigation',
    ],
    imageUrl: borjAlSharqImg,
    imageAltAr: 'معاينة كتالوج برج الشرق لإكسسوارات وقطع غيار السيارات بتصميم داكن تقني',
    imageAltEn: 'Widescreen showcase of Borj Al Sharq automotive parts and accessories catalog interface',
    featured: true,
    published: true,
    accentColor: '#2563EB',
    mockupType: 'tuning',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'package-starter',
    nameAr: 'موقع البداية (صفحة واحدة)',
    nameEn: 'Starter Website (One-Page)',
    tierBadgeAr: 'للانطلاق السريع',
    tierBadgeEn: 'Quick Launch',
    price: 699,
    descriptionAr:
      'الخيار الأمثل للأنشطة الناشئة والمشاريع التي تحتاج واجهة رقمية سريعة ومقنعة للتعريف بخدماتها وبدء استقبال العملاء.',
    descriptionEn:
      'Ideal for new ventures and independent businesses needing an immediate, credible digital landing page.',
    featuresAr: [
      'موقع صفحة هبوط واحدة متكامل من الصفر (حتى 5 أقسام)',
      'تصميم متجاوب بالكامل مع الجوال ويدعم العربية والإنجليزية',
      'أقسام الخدمات ومعلومات النشاط ومميزاته وروابط التواصل',
      'تنظيم وإدخال النصوص والصور المقدمة من العميل',
      'جولة مراجعة وتعديلات محددة قبل الاعتماد النهائي',
      'أزرار تواصل مباشرة ومفعلة للواتساب والهاتف',
      'تهيئة أساسية لمحركات البحث (SEO) والمساعدة في ربط الدومين',
    ],
    featuresEn: [
      'Original one-page business website (up to 5 sections)',
      'Fully responsive mobile & desktop design with RTL & LTR support',
      'Services, business overview, advantages & contact triggers',
      'Formatting and placement of client-supplied copy & images',
      'One structured revision round before final delivery',
      'Direct WhatsApp and phone call triggers',
      'Essential SEO setup & domain linking assistance',
    ],
    disclaimerAr:
      'الدومين والاستضافة والاشتراكات الخارجية المدفوعة ليست مشمولة وتُسجل باسم العميل ما لم يُذكر خلاف ذلك بعرض السعر. كتابة المحتوى التسويقي من الصفر غير مشمولة.',
    disclaimerEn:
      'Domain registration, external hosting, and third-party subscriptions are excluded and billed in client name unless stated otherwise.',
  },
  {
    id: 'package-pro',
    nameAr: 'الباقة الذهبية — موقع الأعمال الاحترافي',
    nameEn: 'Golden Package — Professional Business',
    tierBadgeAr: 'الأكثر طلباً · الباقة الذهبية',
    tierBadgeEn: 'Most Popular · Golden Tier',
    price: 1299,
    popular: true,
    descriptionAr:
      'الباقة الذهبية الأكثر طلباً للشركات والأنشطة التي تحتاج موقعاً متكاملاً من الصفر يعرض الخدمات والمعرض ونماذج التواصل.',
    descriptionEn:
      'Our most requested golden tier for businesses needing a full multi-section website with showcase gallery and smart inquiry intake.',
    featuresAr: [
      'حتى 5 صفحات أو أقسام رئيسية حسب نطاق العمل المتفق عليه',
      'تصميم وبناء أصلي من الصفر بهوية بصرية مخصصة تعكس نشاطك',
      'أقسام موسعة: الخدمات، المعرض، الأسئلة الشائعة، والتواصل',
      'نموذج طلب واستفسار مخصص مع تحقق فوري وربط واتساب',
      'تنظيم محتوى العميل مع جولتي مراجعة وتعديلات قبل الإطلاق',
      'تهيئة متقدمة لمحركات البحث (SEO & OpenGraph) وتفعيل HTTPS',
      'فحص شامل للتجاوب والسرعة عبر الأجهزة قبل التسليم',
    ],
    featuresEn: [
      'Up to 5 pages or structured sections per agreed scope',
      'Original visual identity and layout built from scratch',
      'Expanded sections: Services, Gallery, FAQ & Contact intake',
      'Custom inquiry form with instant validation & WhatsApp sync',
      'Client content placement with two revision rounds prior to launch',
      'Advanced SEO setup, OpenGraph social previews & HTTPS security',
      'Complete responsiveness and speed testing prior to handover',
    ],
    disclaimerAr:
      'سعر محدد للمواصفات الموضحة (حتى 5 صفحات). الدومين والاستضافة والاشتراكات الخارجية ليست مشمولة إلا إذا ذُكر خلاف ذلك في عرض السعر.',
    disclaimerEn:
      'Fixed price for standard scope (up to 5 pages). External domain, hosting, and third-party tools are excluded unless specified in quote.',
  },
  {
    id: 'package-integrated',
    nameAr: 'موقع الأعمال المتكامل والأنظمة المخصصة',
    nameEn: 'Integrated Business Solution',
    tierBadgeAr: 'للأنظمة والوظائف المخصصة',
    tierBadgeEn: 'Custom Systems',
    price: 2499,
    pricePrefixAr: 'يبدأ من',
    pricePrefixEn: 'Starting at',
    descriptionAr:
      'بناء موقع مخصص من الصفر للأنشطة التي تتطلب ربط قواعد بيانات، أنظمة حجز وإدارة طلبات، أو وظائف برمجية مخصصة.',
    descriptionEn:
      'Custom engineering from scratch for businesses needing dynamic workflows, database integration, or booking management.',
    featuresAr: [
      'بناء وتطوير مخصص من الصفر وفق متطلبات النشاط المحددة',
      'ربط قواعد البيانات المناسبة لحفظ وإدارة البيانات عند الحاجة',
      'نظام رقمي لاستقبال طلبات الخدمات أو جدولة المواعيد',
      'لوحة تحكم إدارية مبسطة لاستعراض الطلبات عند الاتفاق الصريح',
      'قواعد أمان سحابية مدروسة وموثقة لحماية البيانات',
      'تهيئة الموقع للإطلاق وفحص شامل للأداء والتجاوب',
      'جلسة تسليم وتوثيق تفصيلي لكيفية متابعة وإدارة الموقع',
    ],
    featuresEn: [
      'Bespoke web architecture and workflows engineered from scratch',
      'Appropriate database integration to store and manage data securely',
      'Structured booking or inquiry management workflow',
      'Simplified administrative dashboard when explicitly agreed in scope',
      'Audited security rules protecting client records',
      'Launch preparation with comprehensive multi-device testing',
      'Handover briefing and clear operational documentation',
    ],
    disclaimerAr:
      'السعر النهائي يعتمد على حجم المتطلبات الفنية وقواعد البيانات المطلوبة، ويُقدم عرض سعر دقيق بعد دراسة الاحتياج. الخوادم والاشتراكات الخارجية تُسجل وتُسدد باسم العميل.',
    disclaimerEn:
      'Final cost depends on functional complexity; an itemized quote is provided after discovery. External hosting & services are billed in client name.',
  },
];

export const PRICING_COMPARISON: PricingComparisonRow[] = [
  {
    labelAr: 'عدد الصفحات / الأقسام',
    labelEn: 'Pages / Sections Scope',
    starterAr: 'صفحة واحدة (حتى 5 أقسام)',
    starterEn: '1 Page (up to 5 sections)',
    proAr: 'حتى 5 صفحات / أقسام موسعة',
    proEn: 'Up to 5 pages / sections',
    integratedAr: 'مخصص حسب المتطلبات',
    integratedEn: 'Custom per scope',
  },
  {
    labelAr: 'التجاوب مع الجوال ودعم RTL',
    labelEn: 'Mobile-First & RTL Support',
    starterAr: 'مشمول بالكامل',
    starterEn: 'Included',
    proAr: 'مشمول بالكامل',
    proEn: 'Included',
    integratedAr: 'مشمول بالكامل',
    integratedEn: 'Included',
  },
  {
    labelAr: 'ربط واتساب ونموذج الطلب',
    labelEn: 'WhatsApp & Inquiry Form',
    starterAr: 'أزرار واتساب مباشرة',
    starterEn: 'Direct WhatsApp CTAs',
    proAr: 'نموذج ذكي + تحقق فوري + واتساب',
    proEn: 'Validated form + WhatsApp sync',
    integratedAr: 'نظام حجز وطلبات متكامل',
    integratedEn: 'Full booking & intake system',
  },
  {
    labelAr: 'ربط قواعد البيانات',
    labelEn: 'Database Integration',
    starterAr: 'غير مشمول',
    starterEn: 'Not included',
    proAr: 'حسب الطلب (إضافي)',
    proEn: 'Optional add-on',
    integratedAr: 'مشمول وفق نطاق العمل',
    integratedEn: 'Included per scope',
  },
  {
    labelAr: 'جولات المراجعة والتعديلات',
    labelEn: 'Revision Rounds',
    starterAr: 'جولة واحدة',
    starterEn: '1 revision round',
    proAr: 'جولتان قبل الإطلاق',
    proEn: '2 revision rounds',
    integratedAr: 'مراجعة مرحلية متعددة',
    integratedEn: 'Milestone-based reviews',
  },
  {
    labelAr: 'تهيئة محركات البحث (SEO)',
    labelEn: 'Technical SEO & OpenGraph',
    starterAr: 'تهيئة أساسية',
    starterEn: 'Essential SEO',
    proAr: 'SEO + OpenGraph + HTTPS',
    proEn: 'Advanced SEO + OpenGraph',
    integratedAr: 'تهيئة شاملة + بيانات منظمة',
    integratedEn: 'Full SEO + Structured Data',
  },
  {
    labelAr: 'الدومين والاستضافة الخارجية',
    labelEn: 'External Domain & Hosting',
    starterAr: 'باسم العميل (غير مشمولة)',
    starterEn: 'Client-owned (excluded)',
    proAr: 'باسم العميل (غير مشمولة)',
    proEn: 'Client-owned (excluded)',
    integratedAr: 'باسم العميل (غير مشمولة)',
    integratedEn: 'Client-owned (excluded)',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'rev-1',
    authorAr: 'إدارة د.فكس',
    authorEn: 'DR.FIX Management',
    roleAr: 'خدمات السيارات المتنقلة',
    roleEn: 'Mobile Automotive Services',
    projectAr: 'منصة حجز الصيانة المتنقلة',
    projectEn: 'Mobile Servicing Platform',
    quoteAr:
      'كان هدفنا موقعاً سريعاً يعمل بسلاسة على الجوال ويسهّل على العميل تحديد العطل ومراسلتنا عبر واتساب فوراً. النتيجة جاءت واضحة ومنظمة وبعيدة تماماً عن القوالب المكررة.',
    quoteEn:
      'We needed a fast mobile-first website that lets drivers specify their issue and reach our technicians on WhatsApp immediately. The result was clean, organized, and built specifically for our workflow.',
  },
  {
    id: 'rev-2',
    authorAr: 'فريق رواء الفن',
    authorEn: 'Riwa Al Fan Team',
    roleAr: 'أنشطة الغوص والرحلات البحرية',
    roleEn: 'Diving & Marine Expeditions',
    projectAr: 'موقع باقات وحجوزات الرحلات',
    projectEn: 'Expedition Booking Website',
    quoteAr:
      'التواصل المباشر ووضوح خطوات العمل من البداية حتى التسليم اختصر علينا الكثير من الوقت. الموقع يعرض برامج الغوص بطريقة مريحة وسهلة التصفح بالعربية والإنجليزية.',
    quoteEn:
      'Direct communication and clear milestones from discovery to launch saved us weeks. The site presents our diving programs cleanly in both Arabic and English.',
  },
  {
    id: 'rev-3',
    authorAr: 'إدارة نور جلاس',
    authorEn: 'Noor Glass Studio',
    roleAr: 'معرض بصريات ونظارات طبية',
    roleEn: 'Optical & Eyewear Retail',
    projectAr: 'واجهة الكتالوج والاستشارة البصرية',
    projectEn: 'Eyewear Catalog & Consultation',
    quoteAr:
      'الهوية البصرية الهادئة وتنظيم عرض الإطارات والعدسات أعطى المتجر حضوراً رقمياً يليق بجودة منتجاتنا، مع سهولة تواصل العملاء لطلب الاستشارة وحجز الفحص.',
    quoteEn:
      'The calm visual hierarchy and structured frames showcase gave our store a digital presence that matches our in-store quality, making consultation requests effortless.',
  },
];

export const INQUIRY_SERVICES = [
  {
    id: 'landing-page',
    titleAr: 'بناء صفحة هبوط جديدة من الصفر',
    titleEn: 'Build a new landing page from scratch',
  },
  {
    id: 'business-website',
    titleAr: 'بناء موقع تعريفي جديد من الصفر',
    titleEn: 'Build a new business website from scratch',
  },
  {
    id: 'multipage-commercial',
    titleAr: 'بناء موقع تجاري متعدد الصفحات من الصفر',
    titleEn: 'Build a new multi-page website from scratch',
  },
  {
    id: 'database-website',
    titleAr: 'بناء موقع مع ربط قواعد البيانات',
    titleEn: 'Build a website with database integration',
  },
  {
    id: 'booking-system',
    titleAr: 'بناء موقع مع نظام حجوزات أو طلبات',
    titleEn: 'Build a website with booking or order system',
  },
  {
    id: 'custom-business',
    titleAr: 'بناء موقع مخصص حسب هوية واحتياجات النشاط',
    titleEn: 'Custom website tailored to business requirements',
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    questionAr: 'كم تكلفة تصميم الموقع؟',
    questionEn: 'How much does website design cost?',
    answerAr:
      'تبدأ باقاتنا من 699 ر.س لمواقع البداية، والباقة الذهبية للأعمال الاحترافية بـ 1299 ر.س، بينما تبدأ المشاريع ذات الوظائف المخصصة وقواعد البيانات من 2499 ر.س. نقدم أسعاراً واضحة ومحددة مسبقاً دون رسوم خفية وفق نطاق العمل المتفق عليه.',
    answerEn:
      'Our packages start from 699 SAR for starter sites, 1299 SAR for the Golden Professional Business package, and from 2499 SAR for custom systems with databases. All pricing is upfront and transparent.',
  },
  {
    id: 'faq-2',
    questionAr: 'كم يستغرق تنفيذ الموقع؟',
    questionEn: 'How long does it take to deliver the website?',
    answerAr:
      'يعتمد وقت التنفيذ على حجم المشروع وسرعة تزويدنا بالنصوص والشعار والموافقات. المواقع التعريفية وصفحات الهبوط تستغرق عادة من 4 إلى 8 أيام عمل، بينما المشاريع المتكاملة قد تستغرق من أسبوعين إلى 3 أسابيع حسب حجم المتطلبات البرمجية.',
    answerEn:
      'Delivery time depends on project scope and turnaround for content and approvals. Single-page sites typically take 4–8 business days, while integrated web systems take 2–3 weeks.',
  },
  {
    id: 'faq-3',
    questionAr: 'هل توفرون الدومين؟',
    questionEn: 'Do you provide the domain name?',
    answerAr:
      'نساعدك بالكامل في اختيار وتسجيل الدومين باسمك الشخصي أو التجاري لضمان ملكيتك التامة له. رسوم تجديد الدومين السنوية تُسدد مباشرة لشركة التسجيل المعتمدة، ونحن نتولى الإعدادات والربط الفني وشهادات HTTPS وفق الاتفاق.',
    answerEn:
      'We guide you in registering the domain in your own name to ensure 100% legal ownership. Annual domain renewal fees are paid directly to the registrar while we handle DNS setup and HTTPS.',
  },
  {
    id: 'faq-4',
    questionAr: 'هل الموقع يعمل على الجوال؟',
    questionEn: 'Is the website optimized for mobile phones?',
    answerAr:
      'نعم، بكل تأكيد. نبني جميع مشاريعنا وفق مبدأ "الجوال أولاً" (Mobile-First)، ونختبر الموقع على شاشات الهواتف والأجهزة اللوحية والحواسيب بمختلف المقاسات لضمان تجربة تصفح سريعة وسلسة مع دعم كامل لاتجاه النص العربي (RTL).',
    answerEn:
      'Yes, absolutely. Every project is engineered mobile-first and tested across smartphones, tablets, and desktops with seamless RTL Arabic and LTR English layouts.',
  },
  {
    id: 'faq-5',
    questionAr: 'هل يمكن ربط الموقع بواتساب؟',
    questionEn: 'Can the website be linked with WhatsApp?',
    answerAr:
      'نعم، نوفر أزراراً وتدفقات حجز مسبقة الصياغة توجه العميل مباشرة لفتح محادثة واتساب معك، مع كتابة تفاصيل الخدمة أو الباقة التي اختارها الزائر تلقائياً لتسهيل الرد السريع وإغلاق الطلب.',
    answerEn:
      'Yes, we embed pre-formatted WhatsApp call-to-actions that open directly with the customer’s selected service or package details prefilled for immediate follow-up.',
  },
  {
    id: 'faq-6',
    questionAr: 'هل يمكن إضافة حجوزات أو لوحة تحكم؟',
    questionEn: 'Can booking systems or an admin dashboard be added?',
    answerAr:
      'نعم، يمكن تضمين نماذج حجز مواعيد، استقبال استفسارات العملاء، وتوفير لوحة تحكم إدارية مبسطة لمتابعة الطلبات وتغيير حالتها ضمن باقة الأعمال المتكاملة أو كإضافة مخصصة.',
    answerEn:
      'Yes, appointment booking forms, customer inquiry intake, and administrative dashboards to review request statuses are available in our integrated package.',
  },
  {
    id: 'faq-7',
    questionAr: 'هل أستطيع تعديل المحتوى لاحقاً؟',
    questionEn: 'Can I edit the content later on?',
    answerAr:
      'نعم. نبني كود الموقع وهيكلة البيانات بصورة منظمة ونظيفة، ونوفر لك دليلاً إرشادياً واضحاً يتيح لك إجراء التعديلات الأساسية على النصوص والمعلومات بسهولة، مع إمكانية طلب إضافات مستقبلية عند توسع نشاطك.',
    answerEn:
      'Yes. We engineer clean, modular architectures and provide a clear handover guide making it straightforward to update text and business details as your business scales.',
  },
  {
    id: 'faq-8',
    questionAr: 'هل توجد رسوم سنوية؟',
    questionEn: 'Are there recurring annual fees?',
    answerAr:
      'أتعاب تصميم وبرمجة الموقع تُدفع مرة واحدة. الرسوم الدورية المعتادة على الإنترنت تقتصر على تجديد اسم النطاق (الدومين) سنوياً وتكلفة الاستضافة إن وجدت لخدمات معينة، ونوضح كافة هذه التكاليف مسبقاً وبكل شفافية قبل بدء العمل.',
    answerEn:
      'Our design and engineering fee is a one-time project fee. Routine external costs are limited to annual domain renewal and hosting if required, all disclosed upfront.',
  },
  {
    id: 'faq-9',
    questionAr: 'هل يمكن تطوير الموقع مستقبلاً؟',
    questionEn: 'Can the website be scaled or expanded in the future?',
    answerAr:
      'نعم، نبني المواقع بأكواد معيارية نظيفة دون الاعتماد على برمجيات قديمة مغلقة، مما يتيح لك إضافة صفحات جديدة، ربط بوابات دفع، أو تطوير تطبيقات متقدمة في أي وقت.',
    answerEn:
      'Yes. We develop using modern, maintainable web standards so your website can scale to additional pages, payment gateways, or custom features at any time.',
  },
  {
    id: 'faq-10',
    questionAr: 'هل تضمنون الظهور في الصفحة الأولى من Google؟',
    questionEn: 'Do you guarantee ranking on page one of Google?',
    answerAr:
      'نحن نجهّز الموقع وفق أفضل الممارسات التقنية لمحركات البحث (كود نظيف، أداء محسّن، وسوم Meta، وبيانات منظمة). ومع ذلك، نحن صادقون مع عملائنا: لا يمكن لأي جهة موثوقة ضمان ترتيب محدد في الصفحة الأولى لأن خوارزميات جوجل والمنافسة ومحتوى النشاط المستمر هي العوامل المحددة للنتائج.',
    answerEn:
      'We implement technical SEO best practices (clean markup, optimized speed, semantic metadata, OpenGraph, and structured schema). However, we are transparent: no legitimate studio can guarantee a first-page Google ranking.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    titleAr: 'اكتشاف احتياجك',
    titleEn: 'Discovery & Scope',
    descAr:
      'نفهم طبيعة نشاطك التجاري، جمهورك المستهدف، أهدافك الرقمية، والميزات والميزانية المحددة للمشروع.',
    descEn:
      'Understanding your business model, target audience, digital objectives, required features, and budget.',
  },
  {
    step: '02',
    titleAr: 'التصميم والتخطيط',
    titleEn: 'Architecture & Design',
    descAr:
      'إعداد هيكل الصفحات، وتوزيع المحتوى بصرياً بما يضمن تجربة مستخدم سلسة وهوية بصرية متناسقة.',
    descEn:
      'Structuring page hierarchy, visual layout, and content flow to deliver intuitive UX and sharp aesthetics.',
  },
  {
    step: '03',
    titleAr: 'التطوير والاختبار',
    titleEn: 'Engineering & Testing',
    descAr:
      'برمجة الموقع، فحص التجاوب عبر مختلف الأجهزة، التأكد من سرعة التحميل، وتكامل الروابط والنماذج.',
    descEn:
      'Clean code development, responsive multi-device verification, speed optimization, and form validation.',
  },
  {
    step: '04',
    titleAr: 'الإطلاق والتسليم',
    titleEn: 'Launch & Handover',
    descAr:
      'ربط الدومين، تفعيل التشفير، النشر على خادم سريع، واختبار الأداء الحي وتسليم التوثيق والبيانات.',
    descEn:
      'Domain connection, HTTPS activation, high-speed deployment, live verification, and documentation handover.',
  },
];

export const UPCOMING_SYSTEMS_DATA: UpcomingSystem[] = [
  {
    id: 'sys-qisha',
    nameAr: 'QISHA',
    nameEn: 'QISHA',
    category: 'food_retail',
    status: 'awaiting_launch',
    summaryAr:
      'منصة منيو إلكتروني عبر رمز QR وطلبات مطاعم مباشرة، مزوّدة بلوحة إدارة منظّمة للوجبات والتصنيفات ومتابعة الطلبات.',
    summaryEn:
      'QR digital menu and restaurant ordering platform paired with an organized management panel for items, categories, and incoming orders.',
    featuresAr: [
      'قائمة طعام رقمية تفاعلية عبر QR متوافقة مع الجوال',
      'استقبال الطلبات وترتيبها حسب الحالة والأولوية',
      'لوحة إدارة لتحديث الأصناف والأسعار وتوفر الوجبات',
    ],
    featuresEn: [
      'Mobile-first interactive QR restaurant menu',
      'Structured order intake and live status flow',
      'Management dashboard for dishes, pricing, and availability',
    ],
    iconName: 'QrCode',
  },
  {
    id: 'sys-erizq',
    nameAr: 'ERIZQ',
    nameEn: 'ERIZQ',
    category: 'business_ops',
    status: 'in_development',
    summaryAr:
      'نظام تقارير مبيعات يومية مخصص لفروع محلات المجوهرات، يجمع بيانات الفروع مع مسار تدقيق ومراجعة وتحليل مالي واضح.',
    summaryEn:
      'Daily sales reporting system tailored for jewelry retail branches, combining multi-branch entries with auditing and financial analysis.',
    featuresAr: [
      'تسجيل وتجميع المبيعات اليومية لكل فرع بسهولة',
      'خطوات تدقيق ومراجعة منظمة للفروقات والسجلات',
      'ملخصات وتحليلات مالية واضحة لدعم قرارات الإدارة',
    ],
    featuresEn: [
      'Streamlined daily branch sales reporting',
      'Structured audit trail and variance verification',
      'Clear financial summaries for management oversight',
    ],
    iconName: 'BarChart3',
  },
  {
    id: 'sys-hadir',
    nameAr: 'HADIR | حاضر',
    nameEn: 'HADIR | Smart Attendance',
    category: 'business_ops',
    status: 'prototype',
    summaryAr:
      'أداة ذكية لعدّ وتسجيل دخول المدعوين عبر مسح رمز QR مع مراقبة فورية لسعة القاعات وتنظيم تدفق الحضور في الفعاليات.',
    summaryEn:
      'Smart guest check-in counter using QR scanning with live hall capacity tracking to streamline entry at events and venues.',
    featuresAr: [
      'مسح سريع لرموز QR للتحقق الفوري من الدعوات',
      'متابعة مباشرة لعدد الحاضرين ونسبة إشغال القاعة',
      'واجهة تشغيل خفيفة ومناسبة للاستخدام الميداني على الجوال',
    ],
    featuresEn: [
      'Fast QR scanning for instant guest verification',
      'Real-time headcount and hall capacity tracking',
      'Lightweight mobile interface built for door staff',
    ],
    iconName: 'Users',
  },
  {
    id: 'sys-qr-tables',
    nameAr: 'نظام طلبات الطاولات QR',
    nameEn: 'QR Table Ordering System',
    category: 'food_retail',
    status: 'prototype',
    summaryAr:
      'تجربة طلب متكاملة من طاولة المطعم عبر QR ترتبط بشاشة الكاشير وإدارة الطلبات لتقليل وقت الانتظار وتحسين الخدمة.',
    summaryEn:
      'End-to-end dine-in QR table ordering experience linked directly to cashier and kitchen order screens to speed up service.',
    featuresAr: [
      'تحديد رقم الطاولة تلقائياً عند مسح رمز QR',
      'شاشة كاشير واضحة لمتابعة الطلبات المفتوحة وتأكيدها',
      'تقسيم سلس للطلبات وتحديث حالتها حتى التقديم',
    ],
    featuresEn: [
      'Automatic table identification on QR scan',
      'Clear cashier view for active orders and confirmations',
      'Smooth order tracking from placement to table serving',
    ],
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'sys-our-space',
    nameAr: 'Our Space',
    nameEn: 'Our Space',
    category: 'ai',
    status: 'in_development',
    summaryAr:
      'مساحة عمل رقمية لفرق العمل تجمع إدارة المهام والتقارير اليومية، مع ملخص ذكي مدعوم بالذكاء الاصطناعي لمتابعة الإنجاز.',
    summaryEn:
      'Collaborative team workspace uniting task tracking and daily reports with AI-assisted summaries for clear progress visibility.',
    featuresAr: [
      'تنظيم المهام وتوزيع المسؤوليات داخل الفريق بوضوح',
      'تقديم تقارير العمل اليومية في قالب موحد وسريع',
      'ملخص ذكي تلقائي يبرز الإنجازات والمهام المتأخرة',
    ],
    featuresEn: [
      'Structured team task boards and assignments',
      'Unified daily check-in and progress reporting',
      'AI-powered daily digest highlighting wins and blockers',
    ],
    iconName: 'KanbanSquare',
  },
  {
    id: 'sys-drfix-pos',
    nameAr: 'Dr.Fix POS',
    nameEn: 'Dr.Fix POS',
    category: 'business_ops',
    status: 'in_development',
    summaryAr:
      'نظام نقاط بيع وتشغيل لمراكز صيانة السيارات يغطي أوامر العمل، ومتابعة قطع الغيار والمخزون، وتجهيز الفوترة الإلكترونية.',
    summaryEn:
      'Point-of-sale and workshop operations platform covering maintenance work orders, spare-parts inventory, and e-invoicing readiness.',
    featuresAr: [
      'إنشاء ومتابعة أوامر الصيانة وحالة المركبة خطوة بخطوة',
      'إدارة مخزون القطع والخدمات وربطها بأمر العمل',
      'إصدار فواتير منظمة متوافقة مع متطلبات الفوترة الإلكترونية',
    ],
    featuresEn: [
      'Step-by-step vehicle work orders and service tracking',
      'Spare parts inventory linked directly to service tickets',
      'Structured invoicing workflow ready for e-invoicing standards',
    ],
    iconName: 'Wrench',
  },
  {
    id: 'sys-stamp-pen',
    nameAr: 'Stamp Pen',
    nameEn: 'Stamp Pen',
    category: 'food_retail',
    status: 'awaiting_launch',
    summaryAr:
      'متجر إلكتروني متخصص في الأختام المكتبية والتجارية يتيح للعميل معاينة تصميم الختم المخصص قبل الطلب، مع لوحة إدارة للطلبات.',
    summaryEn:
      'Specialized online store for custom business stamps featuring an interactive live stamp preview before checkout and an order dashboard.',
    featuresAr: [
      'معاينة فورية لنص وشكل الختم المخصص قبل تأكيد الطلب',
      'اختيار المقاسات والألوان وتفاصيل الطباعة بسلاسة',
      'لوحة إدارة لمتابعة الطلبات وتجهيز ملفات التنفيذ',
    ],
    featuresEn: [
      'Interactive live preview of custom stamp text and layout',
      'Smooth selector for stamp dimensions, ink, and styles',
      'Order management panel for production tracking',
    ],
    iconName: 'Stamp',
  },
  {
    id: 'sys-ai-car-expert',
    nameAr: 'AI CAR EXPERT',
    nameEn: 'AI CAR EXPERT',
    category: 'ai',
    status: 'in_development',
    summaryAr:
      'موسوعة تقنية ومساعد ذكاء اصطناعي يساعد السائقين والفنيين على فهم أعطال السيارات ورموز الفحص واقتراح خطوات الفحص الأولي.',
    summaryEn:
      'Technical knowledge base and AI assistant helping drivers and technicians interpret vehicle symptoms, diagnostic codes, and initial checks.',
    featuresAr: [
      'شرح مبسّط لأعراض الأعطال الشائعة ورموز الفحص',
      'مساعد تفاعلي يطرح أسئلة إرشادية لتضييق سبب المشكلة',
      'واجهة عربية واضحة مصممة للاستخدام السريع من الجوال',
    ],
    featuresEn: [
      'Plain-language explanations of common faults and codes',
      'Interactive diagnostic Q&A to narrow likely causes',
      'Fast mobile-friendly Arabic & English reference UI',
    ],
    iconName: 'Car',
  },
  {
    id: 'sys-noor-inventory',
    nameAr: 'Noor Glass Inventory',
    nameEn: 'Noor Glass Inventory',
    category: 'food_retail',
    status: 'in_development',
    summaryAr:
      'نظام إدارة مخزون مخصص لمحلات البصريات لتنظيم العدسات والإطارات حسب المقاس والنوع، مع دعم مسح الباركود لتسريع الجرد.',
    summaryEn:
      'Optical retail inventory system tailored to organize lenses and eyewear frames by specs, enhanced with barcode scanning for fast stocktakes.',
    featuresAr: [
      'تصنيف دقيق للعدسات والإطارات حسب المقاس والدرجة والموديل',
      'دعم مسح الباركود لإدخال الأصناف وإجراء الجرد بسرعة',
      'تنبيهات واضحة عند انخفاض كميات الأصناف الأساسية',
    ],
    featuresEn: [
      'Detailed categorization for lenses, powers, and frames',
      'Barcode scanning support for rapid intake and stock counts',
      'Low-stock alerts for core optical items',
    ],
    iconName: 'Glasses',
  },
  {
    id: 'sys-smart-tickets',
    nameAr: 'نظام التذاكر الذكي',
    nameEn: 'Smart Ticketing System',
    category: 'business_ops',
    status: 'prototype',
    summaryAr:
      'حل رقمي لإصدار تذاكر الفعاليات المزودة برمز QR والتحقق منها عند البوابات، مع إمكانية تصدير تقارير الحضور بسهولة.',
    summaryEn:
      'Digital event ticketing workflow for generating QR passes, verifying gate entry, and exporting structured attendance reports.',
    featuresAr: [
      'توليد تذاكر رقمية برمز QR فريد لكل مشارك',
      'التحقق السريع من صلاحية التذكرة ومنع التكرار',
      'تصدير تقارير الحضور والإحصاءات بعد انتهاء الفعالية',
    ],
    featuresEn: [
      'Unique QR event pass generation per attendee',
      'Fast ticket validation preventing duplicate check-ins',
      'Exportable post-event attendance reports',
    ],
    iconName: 'Ticket',
  },
  {
    id: 'sys-rafiq-voiceos',
    nameAr: 'رفيق وVoiceOS',
    nameEn: 'Rafiq & VoiceOS',
    category: 'ai',
    status: 'in_development',
    summaryAr:
      'مشاريع مساعدات صوتية عربية مدعومة بالذكاء الاصطناعي لتسهيل التفاعل الصوتي الطبيعي وتنفيذ المهام والاستفسارات اليومية.',
    summaryEn:
      'Arabic AI voice assistant initiatives built for natural spoken interaction, daily inquiries, and voice-driven task execution.',
    featuresAr: [
      'فهم واستجابة طبيعية باللغة العربية بوضوح وسرعة',
      'واجهة صوتية مبسطة تركز على سهولة الوصول والاستخدام',
      'بنية مرنة قابلة للربط مع خدمات ومهام مخصصة لاحقاً',
    ],
    featuresEn: [
      'Natural Arabic voice comprehension and clear responses',
      'Accessible, distraction-free voice interaction interface',
      'Modular architecture designed for future custom workflows',
    ],
    iconName: 'AudioWaveform',
  },
  {
    id: 'sys-watheeq-hr',
    nameAr: 'وثيق وأنظمة نماذج الموارد البشرية',
    nameEn: 'Watheeq & HR Document Systems',
    category: 'business_ops',
    status: 'in_development',
    summaryAr:
      'منصة لتوليد وثائق ونماذج الموارد البشرية الرسمية باللغتين العربية والإنجليزية بمقاس A4 جاهز للطباعة مع الأختام والتواقيع.',
    summaryEn:
      'Bilingual Arabic/English HR document generator producing print-ready A4 official letters and forms with stamps and signatures.',
    featuresAr: [
      'قوالب موارد بشرية رسمية بالعربية والإنجليزية بمقاس A4 دقيق',
      'تضمين منظم لشعار المنشأة والأختام والتواقيع المعتمدة',
      'تصدير سريع للوثائق جاهزة للطباعة أو الأرشفة الرقمية',
    ],
    featuresEn: [
      'Official Arabic & English A4 HR templates ready to print',
      'Structured placement for company headers, stamps, and signatures',
      'Fast document export for printing or digital archiving',
    ],
    iconName: 'FileSignature',
  },
];

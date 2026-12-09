import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'Collections',
    description: 'Furniture, home appliances, kitchen, TVs and entertainment, outdoor living, home décor, carpets and rugs, heating and comfort — the AZALEA collections.',
  },
  hero: {
    eyebrow: 'Collections',
    title: 'Everything a home\nasks for.',
    lead: 'Eight collections, one idea: a home that feels complete, from the sofa to the final detail.',
    imageAlt: 'A bright dining room with a wooden table and chairs beside large windows',
    crumb: 'Collections',
  },
  intro: {
    eyebrow: 'The edit',
    title: 'Curated by room, by season, by the way you live.',
    body: 'Browse the collections as you would walk through a showroom. Each one opens to a closer look at what to expect and how to continue online.',
  },
  view: 'View collection',
  closing: {
    eyebrow: 'Continue',
    title: 'See it in person, or shop from home.',
    visit: 'Visit a showroom',
  },
}

const ar: typeof en = {
  meta: {
    title: 'المجموعات',
    description: 'الأثاث، الأجهزة المنزلية، المطبخ، التلفزيونات والترفيه، المساحات الخارجية، الديكور، السجّاد، والتدفئة والراحة — مجموعات أزاليا.',
  },
  hero: {
    eyebrow: 'المجموعات',
    title: 'كل ما يحتاجه\nالبيت.',
    lead: 'ثماني مجموعات بفكرة واحدة: بيت يشعر بالاكتمال، من الكنبة إلى آخر التفاصيل.',
    imageAlt: 'غرفة طعام مشرقة بطاولة وكراسٍ خشبية بجانب نوافذ واسعة',
    crumb: 'المجموعات',
  },
  intro: {
    eyebrow: 'الاختيارات',
    title: 'منتقاة بحسب الغرفة والفصل وأسلوب حياتكم.',
    body: 'تصفّحوا المجموعات كما لو كنتم تتجوّلون في صالة عرض. كل مجموعة تفتح على نظرة أقرب إلى ما ستجدونه وكيف تتابعون عبر الإنترنت.',
  },
  view: 'اكتشفوا المجموعة',
  closing: {
    eyebrow: 'تابعوا',
    title: 'شاهدوها بأنفسكم، أو تسوّقوا من البيت.',
    visit: 'زوروا صالة عرض',
  },
}

export const collectionsPage: Bilingual<typeof en> = { en, ar }

const dEn = {
  crumbs: 'Collections',
  includes: { eyebrow: 'What you will find', title: 'Inside the collection' },
  gallery: { eyebrow: 'In context' },
  online: {
    eyebrow: 'Online store',
    title: 'Continue on azaleaonline.com',
    body: 'These categories on the AZALEA online store relate to this collection.',
    none: 'Browse the full AZALEA online store for the latest selection.',
    cta: 'Shop online',
  },
  assortment: {
    label: 'Please note',
    text: 'Assortment varies by showroom and over time. Contact the team to confirm availability before you visit.',
  },
  visit: 'Find a showroom',
  prev: 'Previous',
  next: 'Next',
  others: { eyebrow: 'Keep exploring', title: 'Other collections' },
  imageAlt: 'Illustrative image for the collection:',
}

const dAr: typeof dEn = {
  crumbs: 'المجموعات',
  includes: { eyebrow: 'ما ستجدونه', title: 'داخل المجموعة' },
  gallery: { eyebrow: 'في أجواء المنزل' },
  online: {
    eyebrow: 'المتجر الإلكتروني',
    title: 'تابعوا على azaleaonline.com',
    body: 'هذه الفئات في متجر أزاليا الإلكتروني ترتبط بهذه المجموعة.',
    none: 'تصفّحوا متجر أزاليا الإلكتروني الكامل لأحدث التشكيلات.',
    cta: 'تسوّقوا أونلاين',
  },
  assortment: {
    label: 'يُرجى العلم',
    text: 'تختلف التشكيلة بين صالات العرض وتتغيّر مع الوقت. تواصلوا مع الفريق لتأكيد التوفّر قبل الزيارة.',
  },
  visit: 'ابحثوا عن صالة عرض',
  prev: 'السابق',
  next: 'التالي',
  others: { eyebrow: 'تابعوا الاستكشاف', title: 'مجموعات أخرى' },
  imageAlt: 'صورة توضيحية لمجموعة',
}

export const collectionDetailPage: Bilingual<typeof dEn> = { en: dEn, ar: dAr }

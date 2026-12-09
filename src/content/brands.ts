import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'Brands',
    description: 'Brand names observed in product listings on the AZALEA online store, shown as text only.',
  },
  eyebrow: 'Brands',
  title: 'Names you\nknow and trust.',
  lead: 'International names seen in the home appliance and personal care listings on the AZALEA online store.',
  groupsEyebrow: 'By category',
  groupsTitle: 'Where we observed them.',
  groups: [
    { title: 'Large appliances, electronics & climate', note: 'Appliances, televisions, home comfort', brands: ['LG', 'Midea', 'Hitachi', 'TCL', 'Gree'] },
    { title: 'Kitchen', note: 'Cooking, preparation, countertop', brands: ['Tefal', 'Moulinex', 'Kenwood'] },
    { title: 'Personal care & small appliances', note: 'Everyday care and helpers', brands: ['Philips', 'Braun', 'Kemei'] },
    { title: 'Floor care', note: 'Cleaning the home', brands: ['BISSELL'] },
    { title: 'Small appliances', note: 'Everyday household helpers', brands: ['Sonifer', 'DSP'] },
  ],
  disclaimerTitle: 'Please read',
  disclaimer: [
    'Brand names are listed as observed in product listings on azaleaonline.com at the time of research. This list is not exhaustive and may change.',
    'All trademarks belong to their respective owners. Their appearance here does not imply an official dealership, partnership or endorsement.',
    'Logos can be added once usage rights are confirmed.',
  ],
  cta: { title: 'See what is available today.', body: 'Current brands and models are listed on the online store.', button: 'Shop online', secondary: 'Explore collections' },
}

const ar: typeof en = {
  meta: {
    title: 'العلامات التجارية',
    description: 'أسماء علامات تجارية ظهرت في قوائم منتجات متجر أزاليا الإلكتروني، تُعرض نصًا فقط.',
  },
  eyebrow: 'العلامات التجارية',
  title: 'أسماء تعرفونها\nوتثقون بها.',
  lead: 'أسماء عالمية ظهرت في قوائم الأجهزة المنزلية والعناية الشخصية في متجر أزاليا الإلكتروني.',
  groupsEyebrow: 'بحسب الفئة',
  groupsTitle: 'حيث لاحظناها.',
  groups: [
    { title: 'الأجهزة الكبيرة والإلكترونيات والتكييف', note: 'أجهزة منزلية، تلفزيونات، راحة المنزل', brands: ['LG', 'Midea', 'Hitachi', 'TCL', 'Gree'] },
    { title: 'المطبخ', note: 'طهي وتحضير ومستلزمات', brands: ['Tefal', 'Moulinex', 'Kenwood'] },
    { title: 'العناية الشخصية والأجهزة الصغيرة', note: 'عناية يومية ومساعدات منزلية', brands: ['Philips', 'Braun', 'Kemei'] },
    { title: 'العناية بالأرضيات', note: 'تنظيف المنزل', brands: ['BISSELL'] },
    { title: 'الأجهزة الصغيرة', note: 'مساعدات منزلية يومية', brands: ['Sonifer', 'DSP'] },
  ],
  disclaimerTitle: 'يُرجى القراءة',
  disclaimer: [
    'أسماء العلامات التجارية مذكورة كما ظهرت في قوائم المنتجات على azaleaonline.com وقت إعداد البحث. القائمة غير حصرية وقابلة للتغيير.',
    'جميع العلامات التجارية ملك لأصحابها. ظهورها هنا لا يعني وجود وكالة رسمية أو شراكة أو تزكية.',
    'يمكن إضافة الشعارات بعد تأكيد حقوق الاستخدام.',
  ],
  cta: { title: 'اطّلعوا على المتوفّر اليوم.', body: 'العلامات والموديلات الحالية مدرجة في المتجر الإلكتروني.', button: 'تسوّقوا أونلاين', secondary: 'استكشفوا المجموعات' },
}

export const brandsPage: Bilingual<typeof en> = { en, ar }

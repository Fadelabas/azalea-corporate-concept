import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'The Home that Loves you Back',
    description: 'AZALEA — a home and lifestyle destination in Lebanon for furniture, home appliances, outdoor living, carpets, rugs and home décor.',
  },
  hero: {
    eyebrow: 'Home & Lifestyle · Lebanon',
    title: 'The Home that\nLoves you Back',
    lead: 'Furniture, appliances, outdoor living and décor in one destination — with care from the first visit to the final setup.',
    primary: 'Discover AZALEA',
    secondary: 'Explore Collections',
    flagshipLabel: 'Flagship showroom',
    flagship: 'Cascada Mall, Taanayel',
    scroll: 'Scroll',
    imageAlt: 'A calm, light-filled living room with a soft sofa and large windows',
  },
  intro: {
    eyebrow: 'About AZALEA',
    statement: 'A home and lifestyle destination, built on more than five decades of Lebanese retail heritage.',
    body: 'AZALEA was launched by the owners of NEW Home, a business established in 1970. Today it brings together furniture, home appliances, outdoor living, carpets, rugs and home décor — with the choice, value and service a family needs to make a house a home.',
    cta: 'Our story',
    facts: [
      { value: '1970', label: 'NEW Home is founded — the heritage behind AZALEA' },
      { value: '3', label: 'Showrooms across the Bekaa and the South' },
      { value: 'A–Z', label: 'From first visit to final setup' },
    ],
    imageAlt: 'An open-plan interior with natural light and refined architectural lines',
    detailAlt: 'Styled décor details on a shelf',
  },
  collections: {
    eyebrow: 'Collections',
    title: 'Every room,\nconsidered.',
    lead: 'Eight collections for the way Lebanese families live — from the living room to the terrace.',
    cta: 'View all collections',
    open: 'Open collection',
  },
  experience: {
    eyebrow: 'The AZALEA Experience',
    title: 'From the first visit\nto the final setup.',
    lead: 'Choosing for your home should feel as good as living in it. That is the promise behind every AZALEA showroom.',
    steps: [
      { title: 'Discover', body: 'Walk through room settings in our showrooms, or start browsing online.' },
      { title: 'Choose', body: 'Our team helps you compare, combine and customize pieces for your space.' },
      { title: 'Deliver', body: 'Dedicated delivery brings every piece safely to your door.' },
      { title: 'Install', body: 'Installation and setup, so your home is ready to live in from day one.' },
    ],
    imageAlt: 'Friends sharing a relaxed meal around a dining table at home',
  },
  showrooms: {
    eyebrow: 'Our Showrooms',
    title: 'Visit us across Lebanon.',
    lead: 'Three showrooms, with our flagship at Cascada Mall in Taanayel, Bekaa.',
    cta: 'All showroom details',
    flagshipBadge: 'Flagship',
    hoursNote: 'Opening hours: please call before visiting.',
    imageAlt: 'Illustrative furniture showroom interior',
  },
  brands: {
    eyebrow: 'Brands',
    title: 'International names, chosen for Lebanese homes.',
    note: 'Brand names observed on the AZALEA online store at the time of research. Trademarks belong to their respective owners; no official dealership or partnership is implied.',
    cta: 'Explore brands',
  },
  services: {
    eyebrow: 'Services',
    title: 'Care that continues\nafter you choose.',
    cta: 'All services',
    items: [
      { title: 'Delivery', body: 'Dedicated delivery for furniture and appliances.', proposed: false },
      { title: 'Installation', body: 'Professional installation and final setup at home.', proposed: false },
      { title: 'Customizable furniture', body: 'Adapt selected pieces to your space and taste.', proposed: false },
      { title: 'Showroom advice', body: 'Guidance on layouts, sizes and combinations.', proposed: true },
    ],
    imageAlt: 'A technician carefully installing a home appliance',
  },
  business: {
    eyebrow: 'Business & Partnerships',
    title: 'Let’s build something lasting together.',
    body: 'Suppliers, brands, developers and corporate clients — discover how AZALEA could work with your business.',
    cta: 'Business opportunities',
    imageAlt: 'A refined, modern meeting space',
  },
  careers: {
    eyebrow: 'Careers',
    title: 'Grow with the home of Lebanese living.',
    body: 'Help families furnish their homes — in our showrooms, warehouses, offices and online.',
    cta: 'Explore careers',
    imageAlt: 'A team collaborating in a bright workspace',
  },
}

const ar: typeof en = {
  meta: {
    title: 'البيت لبِحبَّك',
    description: 'أزاليا — وجهة للمنزل ونمط الحياة في لبنان: أثاث، أجهزة منزلية، مساحات خارجية، سجّاد وديكور.',
  },
  hero: {
    eyebrow: 'المنزل ونمط الحياة · لبنان',
    title: 'البيت\nلبِحبَّك',
    lead: 'أثاث وأجهزة منزلية ومساحات خارجية وديكور في وجهة واحدة — مع عناية ترافقك من الزيارة الأولى حتى التجهيز النهائي.',
    primary: 'اكتشف أزاليا',
    secondary: 'استكشف المجموعات',
    flagshipLabel: 'صالة العرض الرئيسية',
    flagship: 'كاسكادا مول، تعنايل',
    scroll: 'مرّر',
    imageAlt: 'غرفة جلوس هادئة مضاءة بنور طبيعي مع كنبة مريحة ونوافذ واسعة',
  },
  intro: {
    eyebrow: 'عن أزاليا',
    statement: 'وجهة للمنزل ونمط الحياة، قائمة على أكثر من خمسة عقود من الخبرة في السوق اللبناني.',
    body: 'أطلق أصحاب "نيو هوم" — المؤسسة عام 1970 — علامة أزاليا. واليوم تجمع أزاليا الأثاث والأجهزة المنزلية والمساحات الخارجية والسجّاد والديكور، مع الخيارات والقيمة والخدمة التي تحتاجها كل عائلة لتحوّل منزلها إلى بيت.',
    cta: 'قصّتنا',
    facts: [
      { value: '1970', label: 'تأسيس "نيو هوم" — إرث أزاليا' },
      { value: '3', label: 'صالات عرض في البقاع والجنوب' },
      { value: 'A–Z', label: 'من الزيارة الأولى حتى التجهيز النهائي' },
    ],
    imageAlt: 'مساحة داخلية مفتوحة بإضاءة طبيعية وخطوط معمارية أنيقة',
    detailAlt: 'تفاصيل ديكور منسّقة على رفّ',
  },
  collections: {
    eyebrow: 'المجموعات',
    title: 'كل غرفة،\nبعناية.',
    lead: 'ثماني مجموعات تناسب طريقة عيش العائلة اللبنانية — من غرفة الجلوس إلى التراس.',
    cta: 'عرض كل المجموعات',
    open: 'افتح المجموعة',
  },
  experience: {
    eyebrow: 'تجربة أزاليا',
    title: 'من الزيارة الأولى\nحتى التجهيز النهائي.',
    lead: 'اختيار أغراض بيتك يجب أن يكون ممتعًا بقدر العيش فيه. هذا هو الوعد وراء كل صالة عرض لأزاليا.',
    steps: [
      { title: 'اكتشف', body: 'تجوّل بين الغرف المنسّقة في صالات العرض، أو ابدأ التصفّح أونلاين.' },
      { title: 'اختر', body: 'يساعدك فريقنا على المقارنة والتنسيق وتخصيص القطع لمساحتك.' },
      { title: 'التوصيل', body: 'خدمة توصيل مخصّصة توصل كل قطعة بأمان إلى بابك.' },
      { title: 'التركيب', body: 'تركيب وتجهيز كاملان، ليكون بيتك جاهزًا للعيش من اليوم الأول.' },
    ],
    imageAlt: 'أصدقاء يتشاركون وجبة هادئة حول طاولة الطعام في البيت',
  },
  showrooms: {
    eyebrow: 'صالات العرض',
    title: 'زورونا في مختلف المناطق اللبنانية.',
    lead: 'ثلاث صالات عرض، أبرزها صالتنا الرئيسية في كاسكادا مول، تعنايل، البقاع.',
    cta: 'تفاصيل صالات العرض',
    flagshipBadge: 'الصالة الرئيسية',
    hoursNote: 'أوقات العمل: يُرجى الاتصال قبل الزيارة.',
    imageAlt: 'صورة توضيحية لصالة عرض أثاث',
  },
  brands: {
    eyebrow: 'العلامات التجارية',
    title: 'أسماء عالمية مختارة للبيت اللبناني.',
    note: 'أسماء علامات ظهرت على متجر أزاليا الإلكتروني وقت إعداد هذا التصميم. العلامات التجارية ملك لأصحابها، ولا يُقصد بذكرها وجود وكالة أو شراكة رسمية.',
    cta: 'استكشف العلامات',
  },
  services: {
    eyebrow: 'الخدمات',
    title: 'عناية تستمر\nبعد اختيارك.',
    cta: 'كل الخدمات',
    items: [
      { title: 'التوصيل', body: 'خدمة توصيل مخصّصة للأثاث والأجهزة.', proposed: false },
      { title: 'التركيب', body: 'تركيب احترافي وتجهيز نهائي في المنزل.', proposed: false },
      { title: 'أثاث قابل للتخصيص', body: 'كيّف قطعًا مختارة بما يناسب مساحتك وذوقك.', proposed: false },
      { title: 'استشارة في صالة العرض', body: 'إرشاد حول التوزيع والمقاسات والتنسيق.', proposed: true },
    ],
    imageAlt: 'فنّي يركّب جهازًا منزليًا بعناية',
  },
  business: {
    eyebrow: 'الأعمال والشراكات',
    title: 'لنبنِ معًا شيئًا يدوم.',
    body: 'مورّدون وعلامات تجارية ومطوّرون عقاريون وعملاء من الشركات — اكتشفوا كيف يمكن لأزاليا أن تتعاون مع أعمالكم.',
    cta: 'فرص الأعمال',
    imageAlt: 'مساحة اجتماعات عصرية وأنيقة',
  },
  careers: {
    eyebrow: 'الوظائف',
    title: 'انمُ مع بيت العيش اللبناني.',
    body: 'ساعد العائلات على تأثيث بيوتها — في صالات العرض والمستودعات والمكاتب وعبر الإنترنت.',
    cta: 'استكشف الوظائف',
    imageAlt: 'فريق عمل يتعاون في مساحة مشرقة',
  },
}

export const home: Bilingual<typeof en> = { en, ar }

/**
 * Brand names observed in azaleaonline.com product listings (CONTENT-SOURCES.md F16).
 * Rendered as text only — no logos until usage rights are confirmed.
 */
export const brandNames = ['LG', 'Midea', 'Hitachi', 'TCL', 'Gree', 'Tefal', 'Moulinex', 'Kenwood', 'Philips', 'Braun', 'BISSELL', 'Kemei', 'Sonifer', 'DSP']

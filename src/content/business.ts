import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'Business & Partnerships',
    description: 'Explore proposed ways to work with AZALEA: corporate and bulk orders, project furnishing, retail partnerships and B2B delivery and installation.',
  },
  hero: {
    crumb: 'Business',
    eyebrow: 'Business & Partnerships',
    title: 'Let’s build something\nlasting together.',
    lead: 'Offices, hospitality, developers, brands and retailers — a conversation starts here.',
    imageAlt: 'A modern business meeting around a table in a bright office',
    cta: 'Start a conversation',
  },
  intro: {
    eyebrow: 'Collaboration',
    title: 'Five ways we could work together.',
    lead: 'The areas below are proposed directions for AZALEA to review. They describe where a business relationship could begin, not existing partnerships or agreements.',
  },
  areas: [
    { n: '01', title: 'Brand & supplier partnerships', body: 'Manufacturers and suppliers looking for a considered retail presence across Bekaa and South Lebanon.' },
    { n: '02', title: 'Corporate & bulk orders', body: 'Furniture and appliance supply for offices, hotels, restaurants and guesthouses, coordinated as a single order.' },
    { n: '03', title: 'Developers & project furnishing', body: 'Furnishing support for residential and commercial projects, from model apartments to full handover.' },
    { n: '04', title: 'Retail & mall partnerships', body: 'Shop-in-shop concepts, pop-ups and joint activations with malls and complementary retailers.' },
    { n: '05', title: 'B2B delivery & installation', body: 'Scheduled delivery and professional installation for business customers, building on AZALEA’s existing service.' },
  ],
  why: {
    eyebrow: 'Why AZALEA',
    title: 'A retail partner with deep local roots.',
    imageAlt: 'A refined showroom interior with layered furniture and soft lighting',
    points: [
      { value: '3', title: 'Showrooms', body: 'Across Bekaa and South Lebanon, with the flagship at Cascada Mall, Taanayel.' },
      { value: '1970', title: 'NEW Home heritage', body: 'Launched by the owners of NEW Home, established in 1970.' },
      { value: '1', title: 'Roof, many categories', body: 'Furniture and home appliances together, plus outdoor living, rugs and décor.' },
      { value: '↔', title: 'Delivery & installation', body: 'Dedicated services from the first visit to the final setup.' },
      { value: '@', title: 'Online store', body: 'An e-commerce presence at azaleaonline.com.' },
    ],
  },
  proposedNote: 'Collaboration areas are proposed for discussion. No existing partner, client or agreement is claimed on this page.',
  form: {
    eyebrow: 'Business inquiry',
    title: 'Tell us about your project.',
    lead: 'Share a few details and the team can respond with the right next step.',
    company: 'Company',
    name: 'Your name',
    role: 'Role',
    email: 'Email',
    phone: 'Phone',
    type: 'Type of partnership',
    typePlaceholder: 'Select an option',
    types: ['Brand or supplier partnership', 'Corporate or bulk order', 'Developer or project furnishing', 'Retail or mall partnership', 'B2B delivery & installation', 'Other'],
    message: 'How can we collaborate?',
    consent: 'I understand this is a demonstration form and no data is sent or stored.',
    submit: 'Send inquiry',
    careersPrompt: 'Looking for a role rather than a partnership?',
    careersCta: 'See careers',
  },
}

const ar: typeof en = {
  meta: {
    title: 'الأعمال والشراكات',
    description: 'اكتشف مجالات تعاون مقترحة مع أزاليا: الطلبات المؤسسية والكميات، تأثيث المشاريع، شراكات التجزئة والمجمّعات، والتوصيل والتركيب للشركات.',
  },
  hero: {
    crumb: 'الأعمال',
    eyebrow: 'الأعمال والشراكات',
    title: 'لنبنِ معًا\nشيئًا يدوم.',
    lead: 'مكاتب وضيافة ومطوّرون وعلامات تجارية وتجّار — من هنا يبدأ الحوار.',
    imageAlt: 'اجتماع عمل حول طاولة في مكتب مشرق',
    cta: 'ابدأ المحادثة',
  },
  intro: {
    eyebrow: 'التعاون',
    title: 'خمس طرق يمكن أن نعمل بها معًا.',
    lead: 'المجالات التالية اتجاهات مقترحة لتراجعها أزاليا. وهي تصف نقاط انطلاق ممكنة لعلاقة تجارية، وليست شراكات أو اتفاقيات قائمة.',
  },
  areas: [
    { n: '01', title: 'شراكات العلامات التجارية والموردين', body: 'للمصنّعين والموردين الباحثين عن حضور تجاري مدروس في البقاع والجنوب.' },
    { n: '02', title: 'الطلبات المؤسسية وبالجملة', body: 'تأمين الأثاث والأجهزة للمكاتب والفنادق والمطاعم ودور الضيافة ضمن طلب واحد منسّق.' },
    { n: '03', title: 'المطوّرون وتأثيث المشاريع', body: 'دعم تأثيث المشاريع السكنية والتجارية، من الشقق النموذجية حتى التسليم الكامل.' },
    { n: '04', title: 'شراكات التجزئة والمجمّعات', body: 'مساحات داخل المتجر وعروض مؤقتة وفعاليات مشتركة مع المجمّعات التجارية وتجّار مكمّلين.' },
    { n: '05', title: 'توصيل وتركيب للشركات', body: 'توصيل مجدول وتركيب احترافي لعملاء الأعمال، انطلاقًا من خدمة أزاليا القائمة.' },
  ],
  why: {
    eyebrow: 'لماذا أزاليا',
    title: 'شريك تجزئة بجذور محلية عميقة.',
    imageAlt: 'صالة عرض أنيقة بأثاث متناسق وإضاءة هادئة',
    points: [
      { value: '3', title: 'صالات عرض', body: 'في البقاع وجنوب لبنان، وصالتنا الرئيسية في كاسكادا مول، تعنايل.' },
      { value: '1970', title: 'إرث نيو هوم', body: 'أطلقها أصحاب نيو هوم التي تأسست عام 1970.' },
      { value: '1', title: 'سقف واحد وفئات متعددة', body: 'الأثاث والأجهزة المنزلية معًا، إضافةً إلى المساحات الخارجية والسجّاد والديكور.' },
      { value: '↔', title: 'التوصيل والتركيب', body: 'خدمات مخصّصة من الزيارة الأولى حتى التركيب النهائي.' },
      { value: '@', title: 'المتجر الإلكتروني', body: 'حضور للتجارة الإلكترونية عبر azaleaonline.com.' },
    ],
  },
  proposedNote: 'مجالات التعاون مقترحة للنقاش. لا تدّعي هذه الصفحة وجود شريك أو عميل أو اتفاقية قائمة.',
  form: {
    eyebrow: 'استفسار تجاري',
    title: 'حدّثنا عن مشروعك.',
    lead: 'شاركنا بعض التفاصيل ليتمكّن الفريق من اقتراح الخطوة التالية المناسبة.',
    company: 'الشركة',
    name: 'الاسم',
    role: 'المنصب',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    type: 'نوع الشراكة',
    typePlaceholder: 'اختر خيارًا',
    types: ['شراكة علامة تجارية أو مورّد', 'طلب مؤسسي أو بالجملة', 'مطوّر عقاري أو تأثيث مشروع', 'شراكة تجزئة أو مجمّع', 'توصيل وتركيب للشركات', 'أخرى'],
    message: 'كيف يمكننا التعاون؟',
    consent: 'أفهم أن هذا نموذج تجريبي وأنه لا يتم إرسال أي بيانات أو حفظها.',
    submit: 'أرسل الاستفسار',
    careersPrompt: 'تبحث عن وظيفة لا عن شراكة؟',
    careersCta: 'الوظائف',
  },
}

export const business: Bilingual<typeof en> = { en, ar }

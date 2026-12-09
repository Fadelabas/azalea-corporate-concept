import type { Bilingual } from '@/lib/i18n'

type Status = 'verified' | 'proposed'

const en = {
  meta: {
    title: 'Services',
    description: 'Delivery, installation and final setup, customizable furniture, online shopping and phone sales — AZALEA services from the first visit to the final setup.',
  },
  hero: {
    eyebrow: 'Services',
    title: 'From the first visit\nto the final setup.',
    lead: 'Choosing is only the beginning. AZALEA looks after delivery, installation and the details that follow.',
    imageAlt: 'A delivery team carrying furniture into a bright home',
    crumb: 'Services',
  },
  list: {
    eyebrow: 'What we offer',
    title: 'Care at every step.',
    proposedNote: 'Proposed service',
    items: [
      { id: 'delivery', status: 'verified' as Status, image: 'delivery-service', title: 'Delivery', body: 'Dedicated delivery brings your purchase to your door. Contact the showroom to confirm delivery areas and timing.' },
      { id: 'installation', status: 'verified' as Status, image: 'installation-service', title: 'Installation & final setup', body: 'From the first visit to the final setup, our team supports installation so appliances and furniture are ready to use.' },
      { id: 'custom', status: 'verified' as Status, image: 'furniture', title: 'Customizable furniture', body: 'Selected furniture can be tailored to your space. Ask the showroom team what can be customized.' },
      { id: 'online', status: 'verified' as Status, image: 'electronics', title: 'Online shopping', body: 'Browse and order from the AZALEA online store at azaleaonline.com, from anywhere in Lebanon.', to: 'shop' },
      { id: 'phone', status: 'verified' as Status, image: 'customer-service', title: 'Phone online sales', body: 'Prefer to talk? Call our online sales line and the team will help you.', to: 'phone' },
      { id: 'consult', status: 'proposed' as Status, image: 'showroom-interior', title: 'Showroom consultation', body: 'Visit a showroom and talk through your space, needs and style with the team.' },
      { id: 'aftersales', status: 'proposed' as Status, image: 'experience', title: 'After-sales guidance', body: 'Guidance after your purchase, including how to reach the team for support. Terms and warranty details are confirmed by AZALEA.' },
      { id: 'business', status: 'proposed' as Status, image: 'business-partnerships', title: 'Corporate & bulk orders', body: 'Supplying hotels, offices and projects. Learn about working with AZALEA as a business.', to: 'business' },
    ],
    shopCta: 'Shop online',
    businessCta: 'Business & partnerships',
    phoneCta: 'Call online sales',
  },
  process: {
    eyebrow: 'How it works',
    title: 'Four simple steps.',
    steps: [
      { title: 'Visit', body: 'Walk through a showroom or browse online.' },
      { title: 'Choose', body: 'Compare options with help from the team.' },
      { title: 'Deliver', body: 'Your order is delivered to your home.' },
      { title: 'Install', body: 'Installation and final setup, so it is ready to enjoy.' },
    ],
  },
  faq: {
    eyebrow: 'Good to know',
    title: 'Common questions.',
    items: [
      { q: 'Which areas do you deliver to?', a: 'Please contact your nearest showroom or our online sales line to confirm delivery areas and timing.' },
      { q: 'Is installation available?', a: 'Yes, AZALEA offers installation and final setup. Contact the team to confirm details for your purchase.' },
      { q: 'Can furniture be customized?', a: 'Customizable furniture is part of the offering. Ask the showroom team which pieces can be tailored.' },
      { q: 'How can I order without visiting?', a: 'You can shop on azaleaonline.com or call the online sales line.' },
      { q: 'What are the showroom opening hours?', a: 'Please call before visiting so the team can confirm opening hours.' },
    ],
  },
  cta: { title: 'Let us help you start.', body: 'Call the team or visit a showroom.', contact: 'Contact us', showrooms: 'Our showrooms' },
}

const ar: typeof en = {
  meta: {
    title: 'الخدمات',
    description: 'التوصيل، التركيب والتجهيز النهائي، الأثاث القابل للتخصيص، التسوّق أونلاين والمبيعات الهاتفية — خدمات أزاليا من الزيارة الأولى حتى التجهيز النهائي.',
  },
  hero: {
    eyebrow: 'الخدمات',
    title: 'من الزيارة الأولى\nإلى التجهيز النهائي.',
    lead: 'الاختيار ليس إلا البداية. تتولّى أزاليا التوصيل والتركيب والتفاصيل التي تليهما.',
    imageAlt: 'فريق توصيل ينقل الأثاث إلى منزل مشرق',
    crumb: 'الخدمات',
  },
  list: {
    eyebrow: 'ما نقدّمه',
    title: 'عناية في كل خطوة.',
    proposedNote: 'خدمة مقترحة',
    items: [
      { id: 'delivery', status: 'verified', image: 'delivery-service', title: 'التوصيل', body: 'خدمة توصيل مخصّصة تُوصل مشترياتكم إلى باب البيت. تواصلوا مع صالة العرض لتأكيد مناطق التوصيل ومواعيده.' },
      { id: 'installation', status: 'verified', image: 'installation-service', title: 'التركيب والتجهيز النهائي', body: 'من الزيارة الأولى حتى التجهيز النهائي، يدعمكم فريقنا في التركيب لتصبح الأجهزة والأثاث جاهزة للاستخدام.' },
      { id: 'custom', status: 'verified', image: 'furniture', title: 'أثاث قابل للتخصيص', body: 'يمكن تفصيل أثاث مختار ليناسب مساحتكم. اسألوا فريق صالة العرض عمّا يمكن تخصيصه.' },
      { id: 'online', status: 'verified', image: 'electronics', title: 'التسوّق أونلاين', body: 'تصفّحوا واطلبوا من متجر أزاليا الإلكتروني على azaleaonline.com من أي مكان في لبنان.', to: 'shop' },
      { id: 'phone', status: 'verified', image: 'customer-service', title: 'المبيعات الهاتفية', body: 'تفضّلون الاتصال؟ اتصلوا بخط المبيعات أونلاين وسيساعدكم الفريق.', to: 'phone' },
      { id: 'consult', status: 'proposed', image: 'showroom-interior', title: 'استشارة في صالة العرض', body: 'زوروا صالة العرض وتحدّثوا مع الفريق عن مساحتكم واحتياجاتكم وذوقكم.' },
      { id: 'aftersales', status: 'proposed', image: 'experience', title: 'إرشاد ما بعد البيع', body: 'إرشاد بعد الشراء، يشمل كيفية الوصول إلى الفريق للدعم. تؤكّد أزاليا الشروط وتفاصيل الكفالة.' },
      { id: 'business', status: 'proposed', image: 'business-partnerships', title: 'طلبات الشركات والكميات', body: 'تجهيز الفنادق والمكاتب والمشاريع. تعرّفوا على التعاون مع أزاليا كجهة أعمال.', to: 'business' },
    ],
    shopCta: 'تسوّقوا أونلاين',
    businessCta: 'الأعمال والشراكات',
    phoneCta: 'اتصلوا بالمبيعات أونلاين',
  },
  process: {
    eyebrow: 'كيف تعمل الخدمة',
    title: 'أربع خطوات بسيطة.',
    steps: [
      { title: 'زيارة', body: 'تجوّلوا في صالة عرض أو تصفّحوا أونلاين.' },
      { title: 'اختيار', body: 'قارنوا الخيارات بمساعدة الفريق.' },
      { title: 'توصيل', body: 'يصل طلبكم إلى بيتكم.' },
      { title: 'تركيب', body: 'تركيب وتجهيز نهائي ليصبح كل شيء جاهزًا للاستمتاع.' },
    ],
  },
  faq: {
    eyebrow: 'من الجيّد أن تعرفوا',
    title: 'أسئلة شائعة.',
    items: [
      { q: 'ما هي مناطق التوصيل؟', a: 'يُرجى التواصل مع أقرب صالة عرض أو مع خط المبيعات أونلاين لتأكيد مناطق التوصيل ومواعيده.' },
      { q: 'هل يتوفّر التركيب؟', a: 'نعم، تقدّم أزاليا خدمة التركيب والتجهيز النهائي. تواصلوا مع الفريق لتأكيد تفاصيل مشترياتكم.' },
      { q: 'هل يمكن تخصيص الأثاث؟', a: 'الأثاث القابل للتخصيص جزء من عروضنا. اسألوا فريق صالة العرض عن القطع التي يمكن تفصيلها.' },
      { q: 'كيف أطلب دون زيارة؟', a: 'يمكنكم التسوّق عبر azaleaonline.com أو الاتصال بخط المبيعات أونلاين.' },
      { q: 'ما هي ساعات عمل صالات العرض؟', a: 'يُرجى الاتصال قبل الزيارة ليؤكّد لكم الفريق ساعات العمل.' },
    ],
  },
  cta: { title: 'دعونا نساعدكم على البداية.', body: 'اتصلوا بالفريق أو زوروا صالة عرض.', contact: 'تواصلوا معنا', showrooms: 'صالات العرض' },
}

export const servicesPage: Bilingual<typeof en> = { en, ar }

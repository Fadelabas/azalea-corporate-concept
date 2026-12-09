import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'Contact Us',
    description: 'Contact AZALEA: online sales by phone, three showrooms in Bekaa and South Lebanon with directions, and social channels.',
  },
  hero: {
    crumb: 'Contact',
    eyebrow: 'Contact Us',
    title: 'We’re glad\nto hear from you.',
    lead: 'Call online sales, visit a showroom or send a message — whatever is easiest for you.',
    imageAlt: 'A friendly customer service desk in a bright retail space',
  },
  phone: {
    label: 'Online sales',
    note: 'Call to order, ask about availability, delivery or installation.',
    cta: 'Call online sales',
  },
  online: {
    label: 'Online store',
    note: 'Browse and shop on the AZALEA online store.',
    cta: 'Visit azaleaonline.com',
  },
  pending: {
    label: 'Email & WhatsApp',
    note: 'A general email address and WhatsApp number have not been confirmed yet.',
  },
  showrooms: {
    eyebrow: 'Showrooms',
    title: 'Visit us in person.',
    hours: 'Opening hours: please call before visiting.',
    flagship: 'Flagship',
    directions: 'Get directions',
  },
  social: {
    eyebrow: 'Follow',
    title: 'Stay close to AZALEA.',
    lead: 'Collections, showroom moments and updates on our social channels.',
  },
  form: {
    eyebrow: 'Send a message',
    title: 'Write to the team.',
    lead: 'Choose a topic and tell us how we can help.',
    name: 'Your name',
    email: 'Email',
    phone: 'Phone',
    topic: 'Topic',
    topicPlaceholder: 'Select a topic',
    topics: ['Products & collections', 'Delivery & installation', 'Showroom visit', 'Online order', 'Feedback', 'Other'],
    showroom: 'Preferred showroom',
    showroomPlaceholder: 'Select a showroom',
    message: 'Message',
    consent: 'I understand this is a demonstration form and no data is sent or stored.',
    submit: 'Send message',
  },
  more: {
    businessTitle: 'Partnerships & business',
    businessBody: 'Corporate orders, projects and brand collaborations.',
    businessCta: 'Business & Partnerships',
    careersTitle: 'Join the team',
    careersBody: 'Explore how working at AZALEA could look.',
    careersCta: 'Careers',
  },
}

const ar: typeof en = {
  meta: {
    title: 'تواصل معنا',
    description: 'تواصل مع أزاليا: المبيعات أونلاين عبر الهاتف، وثلاث صالات عرض في البقاع وجنوب لبنان مع الاتجاهات، وقنواتنا على مواقع التواصل.',
  },
  hero: {
    crumb: 'تواصل',
    eyebrow: 'تواصل معنا',
    title: 'يسعدنا\nأن نسمع منكم.',
    lead: 'اتصلوا بالمبيعات أونلاين أو زوروا إحدى الصالات أو أرسلوا رسالة — بالطريقة الأسهل لكم.',
    imageAlt: 'مكتب خدمة عملاء ودّي في مساحة تجزئة مشرقة',
  },
  phone: {
    label: 'المبيعات أونلاين',
    note: 'اتصلوا للطلب أو للسؤال عن التوفّر أو التوصيل أو التركيب.',
    cta: 'اتصل بالمبيعات',
  },
  online: {
    label: 'المتجر الإلكتروني',
    note: 'تصفّحوا وتسوّقوا عبر متجر أزاليا الإلكتروني.',
    cta: 'زيارة azaleaonline.com',
  },
  pending: {
    label: 'البريد الإلكتروني وواتساب',
    note: 'لم يتم تأكيد عنوان بريد إلكتروني عام ولا رقم واتساب بعد.',
  },
  showrooms: {
    eyebrow: 'صالات العرض',
    title: 'زورونا شخصيًا.',
    hours: 'ساعات العمل: يُرجى الاتصال قبل الزيارة.',
    flagship: 'الرئيسية',
    directions: 'الاتجاهات',
  },
  social: {
    eyebrow: 'تابعونا',
    title: 'ابقوا قريبين من أزاليا.',
    lead: 'مجموعات ولحظات من صالات العرض وآخر المستجدات على قنواتنا.',
  },
  form: {
    eyebrow: 'أرسل رسالة',
    title: 'اكتب إلى الفريق.',
    lead: 'اختر موضوعًا وأخبرنا كيف نساعدك.',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    topic: 'الموضوع',
    topicPlaceholder: 'اختر موضوعًا',
    topics: ['المنتجات والمجموعات', 'التوصيل والتركيب', 'زيارة صالة عرض', 'طلب أونلاين', 'ملاحظات', 'أخرى'],
    showroom: 'صالة العرض المفضّلة',
    showroomPlaceholder: 'اختر صالة عرض',
    message: 'الرسالة',
    consent: 'أفهم أن هذا نموذج تجريبي وأنه لا يتم إرسال أي بيانات أو حفظها.',
    submit: 'أرسل الرسالة',
  },
  more: {
    businessTitle: 'الشراكات والأعمال',
    businessBody: 'طلبات مؤسسية ومشاريع وتعاون مع العلامات التجارية.',
    businessCta: 'الأعمال والشراكات',
    careersTitle: 'انضمّ إلى الفريق',
    careersBody: 'تعرّف إلى شكل العمل في أزاليا.',
    careersCta: 'الوظائف',
  },
}

export const contact: Bilingual<typeof en> = { en, ar }

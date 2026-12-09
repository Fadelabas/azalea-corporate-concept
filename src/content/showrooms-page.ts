import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'Our Showrooms',
    description: 'Visit AZALEA in Cascada Mall Taanayel, on the Baalbeck Highway and at Jal Al Bahr in Sour. Get directions or call before you visit.',
  },
  hero: {
    eyebrow: 'Our Showrooms',
    title: 'Three doors\nto the same welcome.',
    lead: 'Visit AZALEA in the Bekaa and in the south — see the collections in person and talk to the team.',
    imageAlt: 'A retail interior with curved wooden shelving, décor pieces and a lounge chair',
    crumb: 'Showrooms',
  },
  intro: {
    eyebrow: 'Find us',
    title: 'Come and see it\nin person.',
    body: 'Furniture feels different when you sit on it, and a rug reads differently in daylight. Our showrooms are where the collections come together — with a team ready to help from the first visit.',
  },
  labels: {
    flagship: 'Flagship showroom',
    showroom: 'Showroom',
    location: 'Location',
    hours: 'Opening hours',
    hoursValue: 'Please call before visiting',
    phone: 'Online sales line',
    directions: 'Get directions',
    call: 'Call',
    mapNote: 'Map link opens a place search. Exact pin to be confirmed.',
    index: 'Showroom',
  },
  flagshipText: {
    title: 'The flagship, inside Cascada Mall.',
    body: [
      'Our flagship showroom is located at Cascada Mall in Taanayel, in the Bekaa — the area where AZALEA is headquartered.',
      'It is the natural first stop to explore furniture, home appliances, outdoor living, carpets and rugs, and home décor together.',
    ],
  },
  baalbeckText: {
    title: 'On the Baalbeck Highway.',
    body: ['A showroom along the Baalbeck Highway, easy to reach for families across the Bekaa.', 'Call ahead to confirm what is on display and when the team is available.'],
  },
  sourText: {
    title: 'By the sea in Sour.',
    body: ['Our Jal Al Bahr showroom brings AZALEA to Sour (Tyre) and the wider south of Lebanon.', 'Call ahead to confirm what is on display and when the team is available.'],
  },
  inStore: {
    eyebrow: 'In the showrooms',
    title: 'What you will find in-store.',
    note: 'Assortment can vary by showroom. Please contact the team to confirm availability.',
    cta: 'Explore the collections',
  },
  visit: {
    eyebrow: 'Plan your visit',
    title: 'Not sure which showroom suits you?',
    body: 'Tell us what you are looking for and we will point you to the right place.',
    cta: 'Contact us',
    secondary: 'Shop online instead',
  },
}

const ar: typeof en = {
  meta: {
    title: 'صالات العرض',
    description: 'زوروا أزاليا في كاسكادا مول تعنايل، وعلى أوتوستراد بعلبك، وفي جلّ البحر – صور. احصلوا على الاتجاهات أو اتصلوا قبل الزيارة.',
  },
  hero: {
    eyebrow: 'صالات العرض',
    title: 'ثلاثة أبواب\nلاستقبال واحد.',
    lead: 'زوروا أزاليا في البقاع وفي الجنوب — شاهدوا المجموعات على أرض الواقع وتحدّثوا إلى الفريق.',
    imageAlt: 'مساحة عرض بأرفف خشبية منحنية وقطع ديكور وكرسي استرخاء',
    crumb: 'صالات العرض',
  },
  intro: {
    eyebrow: 'تجدوننا',
    title: 'تعالوا وشاهدوا\nبأنفسكم.',
    body: 'الأثاث يُحَسّ بشكل مختلف حين تجلسون عليه، والسجادة تبدو مختلفة تحت ضوء النهار. صالات العرض هي المكان الذي تجتمع فيه المجموعات، مع فريق جاهز لمساعدتكم منذ الزيارة الأولى.',
  },
  labels: {
    flagship: 'صالة العرض الرئيسية',
    showroom: 'صالة عرض',
    location: 'الموقع',
    hours: 'ساعات العمل',
    hoursValue: 'يُرجى الاتصال قبل الزيارة',
    phone: 'خط المبيعات أونلاين',
    directions: 'الاتجاهات',
    call: 'اتصل',
    mapNote: 'رابط الخريطة يفتح بحثًا عن المكان. الموقع الدقيق بانتظار التأكيد.',
    index: 'صالة العرض',
  },
  flagshipText: {
    title: 'الصالة الرئيسية في كاسكادا مول.',
    body: [
      'تقع صالة عرضنا الرئيسية في كاسكادا مول في تعنايل، في البقاع — المنطقة التي يقع فيها مقرّ أزاليا.',
      'وهي المحطة الأولى المثالية لاستكشاف الأثاث والأجهزة المنزلية والمساحات الخارجية والسجّاد والديكور في مكان واحد.',
    ],
  },
  baalbeckText: {
    title: 'على أوتوستراد بعلبك.',
    body: ['صالة عرض على أوتوستراد بعلبك، يسهل الوصول إليها للعائلات في أنحاء البقاع.', 'يُرجى الاتصال مسبقًا لتأكيد المعروض وأوقات توفّر الفريق.'],
  },
  sourText: {
    title: 'عند البحر في صور.',
    body: ['تقرّب صالة جلّ البحر أزاليا من صور وسائر مناطق الجنوب اللبناني.', 'يُرجى الاتصال مسبقًا لتأكيد المعروض وأوقات توفّر الفريق.'],
  },
  inStore: {
    eyebrow: 'في صالات العرض',
    title: 'ما ستجدونه في المعرض.',
    note: 'قد تختلف التشكيلة بين صالة وأخرى. يُرجى التواصل مع الفريق لتأكيد التوفّر.',
    cta: 'استكشفوا المجموعات',
  },
  visit: {
    eyebrow: 'خطّطوا لزيارتكم',
    title: 'لستم متأكدين أي صالة تناسبكم؟',
    body: 'أخبرونا بما تبحثون عنه وسنرشدكم إلى المكان المناسب.',
    cta: 'تواصلوا معنا',
    secondary: 'تسوّقوا أونلاين',
  },
}

export const showroomsPage: Bilingual<typeof en> = { en, ar }

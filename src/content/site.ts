/**
 * Company facts and navigation. Every fact here is traced in CONTENT-SOURCES.md (private).
 * Anything not verified is either omitted or carries a `status` flag the UI renders as a label.
 */
import type { Bilingual } from '@/lib/i18n'
import { SHOP_URL, mapsSearch } from '@/lib/paths'

export const company = {
  name: 'AZALEA',
  heritageYear: 1970, // NEW Home, established 1970 (LinkedIn) — AZALEA itself is the newer brand
  phone: { display: '70 828 044', intl: '+961 70 828 044', href: 'tel:+96170828044' },
  shopUrl: SHOP_URL,
  social: [
    { id: 'instagram', label: 'Instagram', handle: '@azalea_leb', href: 'https://www.instagram.com/azalea_leb/' },
    { id: 'facebook', label: 'Facebook', handle: 'AZALEA', href: 'https://www.facebook.com/share/1CfAcyKhi7/' },
    { id: 'tiktok', label: 'TikTok', handle: '@azalea_leb', href: 'https://www.tiktok.com/@azalea_leb' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'azalealb', href: 'https://www.linkedin.com/company/azalealb/' },
  ],
} as const

export type Showroom = {
  id: string
  name: string
  area: string
  region: string
  flagship: boolean
  note: string
  mapsHref: string
  image: string
}

const showroomsEn: Showroom[] = [
  {
    id: 'cascada',
    name: 'Cascada Mall',
    area: 'Taanayel',
    region: 'Bekaa',
    flagship: true,
    note: 'Flagship showroom',
    mapsHref: mapsSearch('Cascada Mall, Taanayel, Lebanon'),
    image: 'showroom-interior',
  },
  {
    id: 'baalbeck',
    name: 'Baalbeck Highway',
    area: 'Baalbeck Highway',
    region: 'Bekaa',
    flagship: false,
    note: 'Showroom',
    mapsHref: mapsSearch('AZALEA Baalbeck Highway, Lebanon'),
    image: 'showroom-exterior',
  },
  {
    id: 'sour',
    name: 'Jal Al Bahr',
    area: 'Sour (Tyre)',
    region: 'South Lebanon',
    flagship: false,
    note: 'Showroom',
    mapsHref: mapsSearch('AZALEA Jal Al Bahr, Tyre, Lebanon'),
    image: 'hero-showrooms',
  },
]

const showroomsAr: Showroom[] = [
  { ...showroomsEn[0], name: 'كاسكادا مول', area: 'تعنايل', region: 'البقاع', note: 'صالة العرض الرئيسية' },
  { ...showroomsEn[1], name: 'أوتوستراد بعلبك', area: 'أوتوستراد بعلبك', region: 'البقاع', note: 'صالة عرض' },
  { ...showroomsEn[2], name: 'جلّ البحر', area: 'صور', region: 'جنوب لبنان', note: 'صالة عرض' },
]

export const showrooms: Bilingual<Showroom[]> = { en: showroomsEn, ar: showroomsAr }

/* ───────────────────────── Navigation ───────────────────────── */

export type NavLink = { label: string; to: string; description?: string }
export type NavItem = { label: string; to?: string; children?: NavLink[] }

const navEn: NavItem[] = [
  {
    label: 'About',
    children: [
      { label: 'About AZALEA', to: '/about', description: 'Who we are and what we do' },
      { label: 'Our Story', to: '/about/our-story', description: 'A retail heritage that began in 1970' },
      { label: 'Vision, Mission & Values', to: '/about/vision-mission-values', description: 'What guides every home we furnish' },
      { label: 'News & Events', to: '/news', description: 'Openings, collections and moments' },
    ],
  },
  { label: 'Collections', to: '/collections' },
  { label: 'Showrooms', to: '/showrooms' },
  { label: 'Services', to: '/services' },
  { label: 'Business', to: '/business' },
  { label: 'Careers', to: '/careers' },
]

const navAr: NavItem[] = [
  {
    label: 'من نحن',
    children: [
      { label: 'عن أزاليا', to: '/about', description: 'من نحن وماذا نقدّم' },
      { label: 'قصّتنا', to: '/about/our-story', description: 'إرث تجاري بدأ عام 1970' },
      { label: 'الرؤية والرسالة والقيم', to: '/about/vision-mission-values', description: 'ما يوجّهنا في كل بيت نؤثّثه' },
      { label: 'الأخبار والفعاليات', to: '/news', description: 'افتتاحات ومجموعات ومناسبات' },
    ],
  },
  { label: 'المجموعات', to: '/collections' },
  { label: 'صالات العرض', to: '/showrooms' },
  { label: 'الخدمات', to: '/services' },
  { label: 'الأعمال', to: '/business' },
  { label: 'الوظائف', to: '/careers' },
]

export const nav: Bilingual<NavItem[]> = { en: navEn, ar: navAr }

/* ───────────────────────── Footer ───────────────────────── */

const footerEn = {
  tagline: 'The Home that Loves you Back',
  intro: 'A home and lifestyle destination in Lebanon — furniture, appliances, outdoor living and décor under one roof.',
  groups: [
    {
      title: 'Company',
      links: [
        { label: 'About AZALEA', to: '/about' },
        { label: 'Our Story', to: '/about/our-story' },
        { label: 'Vision, Mission & Values', to: '/about/vision-mission-values' },
        { label: 'News & Events', to: '/news' },
        { label: 'Business & Partnerships', to: '/business' },
      ],
    },
    {
      title: 'Explore',
      links: [
        { label: 'Collections', to: '/collections' },
        { label: 'Brands', to: '/brands' },
        { label: 'Services', to: '/services' },
        { label: 'Showrooms', to: '/showrooms' },
        { label: 'Careers', to: '/careers' },
      ],
    },
  ],
  contactTitle: 'Contact',
  phoneLabel: 'Online sales',
  showroomsTitle: 'Showrooms',
  followTitle: 'Follow',
  contactLink: 'All contact options',
  privacy: 'Privacy Policy (draft)',
  concept: 'Independent website design concept. Not an official AZALEA website.',
  credit: 'Concept design & development by Fadel Abou Hamdan',
  rights: 'AZALEA name and slogan belong to their owners. Photography is licensed stock used for illustration.',
}

const footerAr: typeof footerEn = {
  tagline: 'البيت لبِحبَّك',
  intro: 'وجهة للمنزل ونمط الحياة في لبنان — أثاث وأجهزة منزلية ومساحات خارجية وديكور تحت سقف واحد.',
  groups: [
    {
      title: 'الشركة',
      links: [
        { label: 'عن أزاليا', to: '/about' },
        { label: 'قصّتنا', to: '/about/our-story' },
        { label: 'الرؤية والرسالة والقيم', to: '/about/vision-mission-values' },
        { label: 'الأخبار والفعاليات', to: '/news' },
        { label: 'الأعمال والشراكات', to: '/business' },
      ],
    },
    {
      title: 'استكشف',
      links: [
        { label: 'المجموعات', to: '/collections' },
        { label: 'العلامات التجارية', to: '/brands' },
        { label: 'الخدمات', to: '/services' },
        { label: 'صالات العرض', to: '/showrooms' },
        { label: 'الوظائف', to: '/careers' },
      ],
    },
  ],
  contactTitle: 'تواصل',
  phoneLabel: 'المبيعات أونلاين',
  showroomsTitle: 'صالات العرض',
  followTitle: 'تابعونا',
  contactLink: 'جميع وسائل التواصل',
  privacy: 'سياسة الخصوصية (مسودّة)',
  concept: 'تصميم مستقل مقترح لموقع إلكتروني. ليس الموقع الرسمي لأزاليا.',
  credit: 'تصميم وتطوير المفهوم: فضل أبو حمدان',
  rights: 'اسم أزاليا وشعارها ملك لأصحابهما. الصور مرخّصة ومستخدمة لأغراض توضيحية.',
}

export const footer: Bilingual<typeof footerEn> = { en: footerEn, ar: footerAr }

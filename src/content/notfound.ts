import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: { title: 'Page not found', description: 'The page you are looking for could not be found.' },
  code: '404',
  eyebrow: 'Page not found',
  title: 'This room is\nstill empty.',
  body: 'The page you’re looking for has moved, or never existed. Let’s get you back to somewhere comfortable.',
  linksTitle: 'Try one of these',
  links: [
    { label: 'Home', to: '/' },
    { label: 'Collections', to: '/collections' },
    { label: 'Showrooms', to: '/showrooms' },
    { label: 'Contact', to: '/contact' },
  ],
  shop: 'Shop Online',
}

const ar: typeof en = {
  meta: { title: 'الصفحة غير موجودة', description: 'تعذّر العثور على الصفحة التي تبحث عنها.' },
  code: '404',
  eyebrow: 'الصفحة غير موجودة',
  title: 'هذه الغرفة\nما زالت فارغة.',
  body: 'الصفحة التي تبحث عنها نُقلت أو لم تكن موجودة. دعنا نعدك إلى مكان أكثر راحة.',
  linksTitle: 'جرّب أحد هذه الروابط',
  links: [
    { label: 'الرئيسية', to: '/' },
    { label: 'المجموعات', to: '/collections' },
    { label: 'صالات العرض', to: '/showrooms' },
    { label: 'تواصل معنا', to: '/contact' },
  ],
  shop: 'تسوّق أونلاين',
}

export const notfound: Bilingual<typeof en> = { en, ar }

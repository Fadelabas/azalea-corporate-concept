/** Copy for the reusable Shop Online band (store categories verified on azaleaonline.com, F13). */
import type { Bilingual } from '@/lib/i18n'

export const shopBand: Bilingual<{ eyebrow: string; title: string; body: string; categories: string[] }> = {
  en: {
    eyebrow: 'Shop online',
    title: 'Bring it home\nfrom anywhere in Lebanon.',
    body: 'Browse appliances, electronics, rugs, heating and more on the AZALEA online store.',
    categories: ['Large Appliances', 'Kitchen Appliances', 'Small Appliances', 'TVs & Entertainment', 'Home Comfort & Air Quality', 'Carpet & Rugs', 'Heaters', 'Personal Care'],
  },
  ar: {
    eyebrow: 'تسوّق أونلاين',
    title: 'اطلبه إلى بيتك\nمن أي مكان في لبنان.',
    body: 'تصفّح الأجهزة المنزلية والإلكترونيات والسجّاد والتدفئة وغيرها عبر متجر أزاليا الإلكتروني.',
    categories: ['الأجهزة الكبيرة', 'أجهزة المطبخ', 'الأجهزة الصغيرة', 'التلفزيونات والترفيه', 'راحة المنزل وجودة الهواء', 'السجّاد', 'المدافئ', 'العناية الشخصية'],
  },
}

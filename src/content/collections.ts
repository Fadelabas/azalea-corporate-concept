/**
 * Collections = AZALEA business categories. Source: LinkedIn About + azaleaonline.com categories
 * (see CONTENT-SOURCES.md F3, F6, F13, F14). "What you'll find" lists describe product types,
 * not specific stock — assortment is confirmed on the online store.
 * Slugs are read at build time by vite.config.ts → keep the `slug: '...'` form.
 */
import type { Bilingual } from '@/lib/i18n'

export type Collection = {
  slug: string
  image: string
  index: string
  title: string
  kicker: string
  summary: string
  intro: string
  body: string[]
  includes: string[]
  storeCategories: string[]
  gallery: string[]
}

const en: Collection[] = [
  {
    slug: 'furniture',
    image: 'furniture',
    index: '01',
    title: 'Furniture',
    kicker: 'Living · Dining · Bedroom',
    summary: 'Ready-made and customizable pieces for every room.',
    intro: 'Furniture is where a house becomes a home. AZALEA brings together ready-made pieces and customizable options, so each room can reflect the people who live in it.',
    body: [
      'From the sofa your family gathers on to the dining table that hosts every occasion, the collection balances comfort, proportion and everyday durability.',
      'Customizable options let you adjust finishes and configurations to suit your space — ask our showroom team what can be tailored.',
    ],
    includes: ['Living room seating', 'Dining sets', 'Bedroom furniture', 'Storage & cabinetry', 'Occasional tables', 'Customizable options'],
    storeCategories: [],
    gallery: ['hero-collections', 'experience'],
  },
  {
    slug: 'home-appliances',
    image: 'home-appliances',
    index: '02',
    title: 'Home Appliances',
    kicker: 'Large & small appliances',
    summary: 'Reliable appliances that keep the home running.',
    intro: 'The appliances that quietly power daily life — chosen for reliability, efficiency and design that sits comfortably in a modern home.',
    body: [
      'Large appliances, small appliances and everyday helpers are available across leading international brands.',
      'Delivery and installation are handled by AZALEA, from the first visit to the final setup.',
    ],
    includes: ['Refrigerators & freezers', 'Washers & dryers', 'Cooking appliances', 'Vacuum & floor care', 'Small appliances', 'Personal care'],
    storeCategories: ['Large Appliances', 'Small Appliances', 'Additional Appliances', 'Personal Care'],
    gallery: ['installation-service', 'kitchen'],
  },
  {
    slug: 'kitchen',
    image: 'kitchen',
    index: '03',
    title: 'Kitchen',
    kicker: 'Cooking · Preparing · Hosting',
    summary: 'Appliances and essentials for the heart of the home.',
    intro: 'The kitchen is the heart of the Lebanese home — a place for family recipes, long lunches and generous hosting. Our kitchen collection is built around it.',
    body: [
      'Kitchen appliances and cookware selected for performance and longevity, from everyday preparation to entertaining.',
    ],
    includes: ['Kitchen appliances', 'Food preparation', 'Coffee & beverages', 'Cookware', 'Countertop essentials'],
    storeCategories: ['Kitchen Appliances'],
    gallery: ['experience', 'home-appliances'],
  },
  {
    slug: 'electronics',
    image: 'electronics',
    index: '04',
    title: 'TVs & Entertainment',
    kicker: 'Screens · Sound · Media',
    summary: 'Screens and sound for shared evenings at home.',
    intro: 'Entertainment brings the household together. Discover televisions and entertainment solutions that fit beautifully into the living room.',
    body: [
      'Our team can help you choose the right screen size and setup for your space, with delivery and installation available.',
    ],
    includes: ['Televisions', 'Home entertainment', 'Media furniture pairing', 'Installation on request'],
    storeCategories: ['TVs & Entertainment'],
    gallery: ['hero-about', 'furniture'],
  },
  {
    slug: 'outdoor-living',
    image: 'outdoor-living',
    index: '05',
    title: 'Outdoor Living',
    kicker: 'Terraces · Gardens · Balconies',
    summary: 'Collections made for Lebanese terraces and gardens.',
    intro: 'Life in Lebanon spills outdoors — onto balconies, terraces and gardens. Our outdoor collections are made for long evenings and slow weekends.',
    body: [
      'Outdoor seating, dining and lounge pieces chosen to bring the comfort of the living room into the open air.',
    ],
    includes: ['Outdoor lounge sets', 'Outdoor dining', 'Garden & terrace pieces', 'Shade & comfort'],
    storeCategories: [],
    gallery: ['news-2', 'experience'],
  },
  {
    slug: 'home-decor',
    image: 'home-decor',
    index: '06',
    title: 'Home Décor',
    kicker: 'Accents · Accessories · Details',
    summary: 'The finishing details that make a space personal.',
    intro: 'Décor is the final layer of a home — the details that make a space feel personal, warm and complete.',
    body: [
      'Decorative accessories, textiles and accents curated to complement our furniture collections.',
    ],
    includes: ['Decorative accessories', 'Vases & ceramics', 'Textiles & cushions', 'Wall & table accents'],
    storeCategories: [],
    gallery: ['news-1', 'furniture'],
  },
  {
    slug: 'carpets-rugs',
    image: 'carpets-rugs',
    index: '07',
    title: 'Carpets & Rugs',
    kicker: 'Texture · Warmth · Pattern',
    summary: 'Texture and warmth underfoot, room by room.',
    intro: 'A rug anchors a room. Our carpets and rugs bring texture, warmth and pattern — from classic designs to contemporary pieces.',
    body: ['A wide range of sizes, styles and textures to ground every living space.'],
    includes: ['Living room rugs', 'Classic designs', 'Contemporary designs', 'Runners'],
    storeCategories: ['Carpet & Rugs'],
    gallery: ['hero-collections', 'home-decor'],
  },
  {
    slug: 'heating-comfort',
    image: 'heating-comfort',
    index: '08',
    title: 'Heating & Comfort',
    kicker: 'Heating · Air quality',
    summary: 'Warmth for Lebanese winters, fresh air all year.',
    intro: 'Bekaa winters are cold and summers are warm. Our heating and home-comfort range keeps every season comfortable.',
    body: [
      'Heaters, fireplaces and accessories, together with air-quality and climate-comfort solutions for the home.',
    ],
    includes: ['Heaters', 'Fireplaces & accessories', 'Water heaters', 'Air quality & humidity'],
    storeCategories: ['Heaters', 'Home Comfort & Air Quality'],
    gallery: ['hero-story', 'experience'],
  },
]

const ar: Collection[] = [
  {
    ...en[0],
    title: 'الأثاث',
    kicker: 'غرف الجلوس · الطعام · النوم',
    summary: 'قطع جاهزة وأخرى قابلة للتخصيص لكل غرفة.',
    intro: 'بالأثاث يتحوّل المنزل إلى بيت. تجمع أزاليا بين القطع الجاهزة والخيارات القابلة للتخصيص، لتعكس كل غرفة شخصية من يعيش فيها.',
    body: [
      'من الكنبة التي تجتمع حولها العائلة إلى طاولة الطعام التي تستضيف كل المناسبات، تجمع المجموعة بين الراحة والتناسق والمتانة اليومية.',
      'تتيح الخيارات القابلة للتخصيص تعديل التشطيبات والتصاميم بما يناسب مساحتك — اسأل فريق صالة العرض عمّا يمكن تفصيله.',
    ],
    includes: ['مقاعد غرف الجلوس', 'أطقم السفرة', 'أثاث غرف النوم', 'وحدات التخزين والخزائن', 'طاولات جانبية', 'خيارات قابلة للتخصيص'],
  },
  {
    ...en[1],
    title: 'الأجهزة المنزلية',
    kicker: 'أجهزة كبيرة وصغيرة',
    summary: 'أجهزة موثوقة تُبقي البيت في أفضل حال.',
    intro: 'الأجهزة التي تدير الحياة اليومية بهدوء — مختارة لموثوقيتها وكفاءتها وتصاميمها التي تنسجم مع البيت العصري.',
    body: [
      'أجهزة كبيرة وصغيرة ومستلزمات يومية من علامات عالمية رائدة.',
      'تتولّى أزاليا التوصيل والتركيب، من الزيارة الأولى حتى التجهيز النهائي.',
    ],
    includes: ['البرّادات والفريزرات', 'الغسالات والنشافات', 'أجهزة الطهي', 'المكانس والعناية بالأرضيات', 'الأجهزة الصغيرة', 'العناية الشخصية'],
    storeCategories: ['الأجهزة الكبيرة', 'الأجهزة الصغيرة', 'أجهزة إضافية', 'العناية الشخصية'],
  },
  {
    ...en[2],
    title: 'المطبخ',
    kicker: 'طهي · تحضير · ضيافة',
    summary: 'أجهزة ومستلزمات لقلب البيت.',
    intro: 'المطبخ قلب البيت اللبناني — مكان الوصفات العائلية والغداءات الطويلة والضيافة الكريمة. صمّمنا مجموعة المطبخ حوله.',
    body: ['أجهزة مطبخ وأدوات طهي مختارة لأدائها وعمرها الطويل، من التحضير اليومي إلى استقبال الضيوف.'],
    includes: ['أجهزة المطبخ', 'تحضير الطعام', 'القهوة والمشروبات', 'أدوات الطهي', 'مستلزمات سطح العمل'],
    storeCategories: ['أجهزة المطبخ'],
  },
  {
    ...en[3],
    title: 'التلفزيونات والترفيه',
    kicker: 'شاشات · صوت · ترفيه',
    summary: 'شاشات وصوت لأمسيات عائلية في البيت.',
    intro: 'الترفيه يجمع أهل البيت. اكتشف أجهزة التلفزيون وحلول الترفيه التي تنسجم بأناقة مع غرفة الجلوس.',
    body: ['يساعدك فريقنا على اختيار حجم الشاشة والتجهيز المناسبين لمساحتك، مع إمكانية التوصيل والتركيب.'],
    includes: ['أجهزة التلفزيون', 'الترفيه المنزلي', 'تنسيق مع أثاث الوسائط', 'التركيب عند الطلب'],
    storeCategories: ['التلفزيونات والترفيه'],
  },
  {
    ...en[4],
    title: 'المساحات الخارجية',
    kicker: 'تراسات · حدائق · شرفات',
    summary: 'مجموعات مصمّمة للتراسات والحدائق اللبنانية.',
    intro: 'الحياة في لبنان تمتدّ إلى الخارج — إلى الشرفات والتراسات والحدائق. صُمّمت مجموعاتنا الخارجية للأمسيات الطويلة وعطلات نهاية الأسبوع الهادئة.',
    body: ['مقاعد وطاولات وجلسات خارجية تنقل راحة غرفة الجلوس إلى الهواء الطلق.'],
    includes: ['جلسات خارجية', 'طاولات طعام خارجية', 'قطع للحديقة والتراس', 'الظلّ والراحة'],
  },
  {
    ...en[5],
    title: 'الديكور المنزلي',
    kicker: 'لمسات · إكسسوارات · تفاصيل',
    summary: 'التفاصيل الأخيرة التي تمنح المكان طابعه.',
    intro: 'الديكور هو الطبقة الأخيرة في البيت — التفاصيل التي تجعل المكان شخصيًا ودافئًا ومكتملًا.',
    body: ['إكسسوارات ديكور ومنسوجات ولمسات مختارة لتكمّل مجموعات الأثاث لدينا.'],
    includes: ['إكسسوارات الديكور', 'المزهريات والسيراميك', 'المنسوجات والوسائد', 'لمسات للجدران والطاولات'],
  },
  {
    ...en[6],
    title: 'السجّاد',
    kicker: 'ملمس · دفء · نقوش',
    summary: 'ملمس ودفء تحت القدمين في كل غرفة.',
    intro: 'السجادة تمنح الغرفة توازنها. يضيف السجّاد لدينا الملمس والدفء والنقوش — من التصاميم الكلاسيكية إلى القطع المعاصرة.',
    body: ['تشكيلة واسعة من المقاسات والأنماط والخامات لكل مساحة معيشة.'],
    includes: ['سجّاد غرف الجلوس', 'تصاميم كلاسيكية', 'تصاميم معاصرة', 'سجّاد الممرات'],
    storeCategories: ['السجّاد'],
  },
  {
    ...en[7],
    title: 'التدفئة والراحة',
    kicker: 'تدفئة · جودة الهواء',
    summary: 'دفء لشتاء لبنان، وهواء نقي طوال العام.',
    intro: 'شتاء البقاع بارد وصيفه دافئ. تحافظ تشكيلة التدفئة وراحة المنزل لدينا على راحتك في كل الفصول.',
    body: ['مدافئ ومواقد وإكسسواراتها، إلى جانب حلول جودة الهواء والراحة المناخية في المنزل.'],
    includes: ['المدافئ', 'المواقد وإكسسواراتها', 'سخانات المياه', 'جودة الهواء والرطوبة'],
    storeCategories: ['المدافئ', 'راحة المنزل وجودة الهواء'],
  },
]

export const collections: Bilingual<Collection[]> = { en, ar }

export function findCollection(list: Collection[], slug: string | undefined) {
  return list.find((c) => c.slug === slug)
}

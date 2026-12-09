import type { Bilingual } from '@/lib/i18n'

const en = {
  about: {
    meta: {
      title: 'About AZALEA',
      description: 'AZALEA is a home and lifestyle destination in Lebanon, launched by the owners of NEW Home — furniture, home appliances, outdoor living, carpets, rugs and home décor.',
    },
    crumb: 'About AZALEA',
    hero: {
      eyebrow: 'About AZALEA',
      title: 'A destination\nfor the way\nwe live at home.',
      lead: 'A leading home and lifestyle destination in Lebanon, launched by the owners of NEW Home.',
      imageAlt: 'A bright, welcoming living space with natural light',
    },
    intro: {
      eyebrow: 'Who we are',
      statement: 'Everything a Lebanese home needs, gathered in one place.',
      body: [
        'AZALEA is a home and lifestyle destination offering furniture, home appliances, outdoor living solutions, carpets, rugs and home décor.',
        'The brand was launched by the owners of NEW Home, a business established in 1970, and carries more than five decades of experience in the Lebanese market into a modern retail experience.',
      ],
      imageAlt: 'A styled interior with refined furniture and soft light',
      facts: [
        { value: '1970', label: 'NEW Home is established' },
        { value: '3', label: 'Showrooms across Lebanon' },
        { value: '5', label: 'Product worlds, from furniture to décor' },
      ],
    },
    activities: {
      eyebrow: 'What we do',
      title: 'Eight collections,\none address.',
      lead: 'Ready-made and customizable furniture, small and large appliances, outdoor collections and decorative accessories — with competitive prices.',
      cta: 'Explore all collections',
      open: 'Open collection',
    },
    identity: {
      eyebrow: 'Brand identity',
      sloganLabel: 'Our slogan',
      slogan: 'The Home that\nLoves you Back',
      body: 'A gold angular “A” above a blue wordmark. Blue for trust and calm, gold for the warmth of a home that welcomes you.',
      blue: 'Blue',
      gold: 'Gold',
      logoNote: 'Concept wordmark, recreated in the style of the brand. The official logo replaces it after approval.',
    },
    experience: {
      eyebrow: 'Retail experience',
      title: 'Customer-focused,\nfrom the first visit\nto the final setup.',
      body: 'Competitive prices and dedicated delivery and installation services mean your relationship with AZALEA does not end at the checkout. We stay with you until the piece is in place and working.',
      points: [
        { title: 'Showrooms', body: 'Three showrooms, led by the flagship at Cascada Mall, Taanayel.' },
        { title: 'Delivery', body: 'Dedicated delivery for furniture and appliances.' },
        { title: 'Installation', body: 'Installation and final setup at home.' },
      ],
      cta: 'Our services',
      imageAlt: 'A technician installing a home appliance with care',
    },
    teasers: {
      eyebrow: 'Go deeper',
      items: [
        { title: 'Our Story', body: 'From NEW Home in 1970 to AZALEA today.', to: '/about/our-story' },
        { title: 'Vision, Mission & Values', body: 'What guides every home we furnish.', to: '/about/vision-mission-values' },
      ],
    },
  },

  story: {
    meta: {
      title: 'Our Story',
      description: 'From NEW Home, established in 1970, to AZALEA — a modern home and lifestyle destination with showrooms in Taanayel, Baalbeck Highway and Sour.',
    },
    crumbs: { about: 'About AZALEA', current: 'Our Story' },
    hero: {
      eyebrow: 'Our Story',
      title: 'Fifty years of\nfurnishing Lebanese homes.',
      lead: 'AZALEA grows from the heritage of NEW Home — and looks forward.',
      imageAlt: 'Close-up of carved wooden cabinetry with traditional detailing',
    },
    lead: {
      statement: 'Our story begins in 1970 with a simple belief: a home deserves to be chosen with care.',
    },
    timeline: {
      eyebrow: 'Milestones',
      title: 'The road to AZALEA.',
      items: [
        {
          marker: '1970',
          title: 'NEW Home is established',
          body: 'A retail business takes root in Lebanon. Its owners would later launch AZALEA.',
        },
        {
          marker: '50+',
          title: 'More than five decades in the Lebanese market',
          body: 'Years of experience listening to Lebanese families and learning what makes a home comfortable.',
        },
        {
          marker: 'AZALEA',
          title: 'A modern home and lifestyle destination',
          body: 'The owners of NEW Home launch AZALEA, bringing furniture, appliances, outdoor living, carpets, rugs and décor together.',
          confirm: 'The launch year of AZALEA',
        },
        {
          marker: 'Today',
          title: 'Three showrooms',
          body: 'The flagship at Cascada Mall, Taanayel, joined by showrooms on the Baalbeck Highway and in Jal Al Bahr, Sour.',
        },
      ],
      confirmLabel: 'Date to be confirmed by AZALEA:',
    },
    today: {
      eyebrow: 'Today',
      title: 'Where we are today.',
      body: 'AZALEA welcomes families in three showrooms, with the flagship at Cascada Mall in Taanayel, Bekaa. Each showroom shows the collections as rooms you can imagine living in, and the online store extends the choice across Lebanon.',
      places: ['Cascada Mall, Taanayel — flagship', 'Baalbeck Highway', 'Jal Al Bahr, Sour'],
      cta: 'Visit our showrooms',
      imageAlt: 'Illustrative furniture showroom interior',
      detailAlt: 'Illustrative showroom exterior',
    },
    next: {
      eyebrow: 'Next',
      title: 'What guides us.',
      body: 'Our proposed vision, mission and values.',
      cta: 'Vision, Mission & Values',
    },
  },

  values: {
    meta: {
      title: 'Vision, Mission & Values',
      description: 'A proposed vision, mission and set of core values for AZALEA, written for review and approval by the company.',
    },
    crumbs: { about: 'About AZALEA', current: 'Vision, Mission & Values' },
    hero: {
      eyebrow: 'What guides us',
      title: 'Vision, Mission\n& Values.',
      lead: 'Principles for a home and lifestyle retailer built on more than five decades of Lebanese retail heritage.',
      imageAlt: 'A calm, welcoming home interior',
    },
    notice: 'AZALEA has not published a vision, mission or values. The wording on this page is proposed for the company to review, change and approve.',
    vision: {
      eyebrow: 'Vision',
      statement: 'To be the home every Lebanese family trusts to love them back.',
    },
    mission: {
      eyebrow: 'Mission',
      statement: 'To furnish and equip homes with a wide choice of quality pieces at fair prices, and to care for each customer from the first visit to the final setup.',
    },
    valuesIntro: {
      eyebrow: 'Core values',
      title: 'Six values,\nthe way we would hope to be known.',
    },
    values: [
      { title: 'Warmth & hospitality', body: 'Every visitor is a guest. We welcome people the way a Lebanese home does.' },
      { title: 'Choice for every budget', body: 'Honest value and a broad range, so families can furnish well at their own pace.' },
      { title: 'Care to the final setup', body: 'Our responsibility continues through delivery and installation, until the home is ready.' },
      { title: 'Reliability', body: 'Quality pieces and dependable service that families can count on for years.' },
      { title: 'Heritage & trust', body: 'We build on the experience of NEW Home and the trust earned across five decades.' },
      { title: 'Customer first', body: 'We listen first, advise honestly and shape the experience around the family.' },
    ],
    closing: {
      title: 'See these principles in practice.',
      cta: 'Our services',
      ctaSecondary: 'Our Story',
    },
  },
}

const ar: typeof en = {
  about: {
    meta: {
      title: 'عن أزاليا',
      description: 'أزاليا وجهة للمنزل ونمط الحياة في لبنان، أطلقها أصحاب "نيو هوم": أثاث، أجهزة منزلية، مساحات خارجية، سجّاد وديكور.',
    },
    crumb: 'عن أزاليا',
    hero: {
      eyebrow: 'عن أزاليا',
      title: 'وجهة\nلطريقة عيشنا\nفي البيت.',
      lead: 'وجهة رائدة للمنزل ونمط الحياة في لبنان، أطلقها أصحاب "نيو هوم".',
      imageAlt: 'مساحة معيشة مشرقة ومرحّبة بنور طبيعي',
    },
    intro: {
      eyebrow: 'من نحن',
      statement: 'كل ما يحتاجه البيت اللبناني، في مكان واحد.',
      body: [
        'أزاليا وجهة للمنزل ونمط الحياة، تقدّم الأثاث والأجهزة المنزلية وحلول المساحات الخارجية والسجّاد والديكور.',
        'أطلق العلامةَ أصحابُ "نيو هوم"، المؤسسة عام 1970، لتنقل أكثر من خمسة عقود من الخبرة في السوق اللبناني إلى تجربة تسوّق عصرية.',
      ],
      imageAlt: 'مساحة داخلية منسّقة بأثاث أنيق وإضاءة ناعمة',
      facts: [
        { value: '1970', label: 'تأسيس "نيو هوم"' },
        { value: '3', label: 'صالات عرض في لبنان' },
        { value: '5', label: 'عوالم منتجات، من الأثاث إلى الديكور' },
      ],
    },
    activities: {
      eyebrow: 'ماذا نقدّم',
      title: 'ثماني مجموعات،\nوعنوان واحد.',
      lead: 'أثاث جاهز وقابل للتخصيص، وأجهزة صغيرة وكبيرة، ومجموعات للمساحات الخارجية، وإكسسوارات ديكور — بأسعار تنافسية.',
      cta: 'استكشف كل المجموعات',
      open: 'افتح المجموعة',
    },
    identity: {
      eyebrow: 'هوية العلامة',
      sloganLabel: 'شعارنا',
      slogan: 'البيت\nلبِحبَّك',
      body: 'حرف "A" ذهبي زاوي فوق اسم أزرق. الأزرق للثقة والهدوء، والذهبي لدفء بيت يرحّب بك.',
      blue: 'الأزرق',
      gold: 'الذهبي',
      logoNote: 'شعار تصميمي مُعاد رسمه على طراز العلامة. يحلّ الشعار الرسمي مكانه بعد الموافقة.',
    },
    experience: {
      eyebrow: 'تجربة التسوّق',
      title: 'اهتمام بالعميل،\nمن الزيارة الأولى\nحتى التجهيز النهائي.',
      body: 'أسعار تنافسية وخدمات توصيل وتركيب مخصّصة، فلا تنتهي علاقتك بأزاليا عند الدفع. نبقى معك حتى تصبح القطعة في مكانها وجاهزة للاستخدام.',
      points: [
        { title: 'صالات العرض', body: 'ثلاث صالات عرض، أبرزها الصالة الرئيسية في كاسكادا مول، تعنايل.' },
        { title: 'التوصيل', body: 'خدمة توصيل مخصّصة للأثاث والأجهزة.' },
        { title: 'التركيب', body: 'تركيب وتجهيز نهائي في المنزل.' },
      ],
      cta: 'خدماتنا',
      imageAlt: 'فنّي يركّب جهازًا منزليًا بعناية',
    },
    teasers: {
      eyebrow: 'اكتشف المزيد',
      items: [
        { title: 'قصّتنا', body: 'من "نيو هوم" عام 1970 إلى أزاليا اليوم.', to: '/about/our-story' },
        { title: 'الرؤية والرسالة والقيم', body: 'ما يوجّهنا في كل بيت نؤثّثه.', to: '/about/vision-mission-values' },
      ],
    },
  },

  story: {
    meta: {
      title: 'قصّتنا',
      description: 'من "نيو هوم"، المؤسسة عام 1970، إلى أزاليا — وجهة عصرية للمنزل ونمط الحياة بصالات عرض في تعنايل وأوتوستراد بعلبك وصور.',
    },
    crumbs: { about: 'عن أزاليا', current: 'قصّتنا' },
    hero: {
      eyebrow: 'قصّتنا',
      title: 'خمسون عامًا\nمن تأثيث البيوت اللبنانية.',
      lead: 'تنطلق أزاليا من إرث "نيو هوم"، وتتطلّع إلى الأمام.',
      imageAlt: 'تفاصيل خزانة خشبية منحوتة بزخارف تقليدية عن قرب',
    },
    lead: {
      statement: 'تبدأ قصّتنا عام 1970 من قناعة بسيطة: البيت يستحق أن يُختار بعناية.',
    },
    timeline: {
      eyebrow: 'محطّات',
      title: 'الطريق إلى أزاليا.',
      items: [
        {
          marker: '1970',
          title: 'تأسيس "نيو هوم"',
          body: 'يبدأ عمل تجاري في لبنان، سيُطلق أصحابه لاحقًا أزاليا.',
        },
        {
          marker: '+50',
          title: 'أكثر من خمسة عقود في السوق اللبناني',
          body: 'سنوات من الإصغاء إلى العائلات اللبنانية وتعلّم ما يجعل البيت مريحًا.',
        },
        {
          marker: 'أزاليا',
          title: 'وجهة عصرية للمنزل ونمط الحياة',
          body: 'يطلق أصحاب "نيو هوم" أزاليا، فتجتمع تحت سقف واحد مجموعات الأثاث والأجهزة والمساحات الخارجية والسجّاد والديكور.',
          confirm: 'سنة إطلاق أزاليا',
        },
        {
          marker: 'اليوم',
          title: 'ثلاث صالات عرض',
          body: 'الصالة الرئيسية في كاسكادا مول، تعنايل، إلى جانب صالتَي أوتوستراد بعلبك وجل البحر في صور.',
        },
      ],
      confirmLabel: 'تاريخ ينتظر تأكيد أزاليا:',
    },
    today: {
      eyebrow: 'اليوم',
      title: 'أين نحن اليوم.',
      body: 'تستقبل أزاليا العائلات في ثلاث صالات عرض، أبرزها الصالة الرئيسية في كاسكادا مول، تعنايل، البقاع. تعرض كل صالة المجموعات كغرف يمكنك تخيّل العيش فيها، ويوسّع المتجر الإلكتروني الخيارات إلى كل لبنان.',
      places: ['كاسكادا مول، تعنايل — الصالة الرئيسية', 'أوتوستراد بعلبك', 'جل البحر، صور'],
      cta: 'زوروا صالات العرض',
      imageAlt: 'صورة توضيحية لصالة عرض أثاث',
      detailAlt: 'صورة توضيحية لواجهة صالة عرض',
    },
    next: {
      eyebrow: 'التالي',
      title: 'ما يوجّهنا.',
      body: 'رؤيتنا ورسالتنا وقيمنا المقترحة.',
      cta: 'الرؤية والرسالة والقيم',
    },
  },

  values: {
    meta: {
      title: 'الرؤية والرسالة والقيم',
      description: 'رؤية ورسالة ومجموعة قيم أساسية مقترحة لأزاليا، كُتبت لتراجعها الشركة وتعتمدها.',
    },
    crumbs: { about: 'عن أزاليا', current: 'الرؤية والرسالة والقيم' },
    hero: {
      eyebrow: 'ما يوجّهنا',
      title: 'الرؤية والرسالة\nوالقيم.',
      lead: 'مبادئ لعلامة منزلية تستند إلى أكثر من خمسة عقود من الخبرة في السوق اللبناني.',
      imageAlt: 'مساحة منزلية هادئة ومرحّبة',
    },
    notice: 'لم تنشر أزاليا رؤية أو رسالة أو قيمًا. الصياغة في هذه الصفحة مقترحة لتراجعها الشركة وتعدّلها وتعتمدها.',
    vision: {
      eyebrow: 'الرؤية',
      statement: 'أن نكون البيت الذي تثق به كل عائلة لبنانية ليحبّها بدوره.',
    },
    mission: {
      eyebrow: 'الرسالة',
      statement: 'أن نؤثّث البيوت ونجهّزها بخيارات واسعة من القطع الجيدة بأسعار عادلة، وأن نعتني بكل عميل من الزيارة الأولى حتى التجهيز النهائي.',
    },
    valuesIntro: {
      eyebrow: 'القيم الأساسية',
      title: 'ست قيم،\nكما نتمنى أن نُعرف.',
    },
    values: [
      { title: 'الدفء والضيافة', body: 'كل زائر ضيف. نستقبل الناس كما يستقبلهم البيت اللبناني.' },
      { title: 'خيارات لكل ميزانية', body: 'قيمة صادقة ومجموعة واسعة، لتؤثّث العائلات بيتها جيدًا وبالوتيرة التي تناسبها.' },
      { title: 'عناية حتى التجهيز النهائي', body: 'تستمر مسؤوليتنا عبر التوصيل والتركيب، حتى يصبح البيت جاهزًا.' },
      { title: 'الموثوقية', body: 'قطع بجودة عالية وخدمة يمكن للعائلات الاعتماد عليها لسنوات.' },
      { title: 'الإرث والثقة', body: 'نبني على خبرة "نيو هوم" وعلى الثقة التي اكتسبتها عبر خمسة عقود.' },
      { title: 'العميل أولًا', body: 'نصغي أولًا، ونشير بصدق، ونصمّم التجربة حول العائلة.' },
    ],
    closing: {
      title: 'شاهد هذه المبادئ على أرض الواقع.',
      cta: 'خدماتنا',
      ctaSecondary: 'قصّتنا',
    },
  },
}

export const aboutContent: Bilingual<typeof en> = { en, ar }

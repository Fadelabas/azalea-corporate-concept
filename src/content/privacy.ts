import type { Bilingual } from '@/lib/i18n'

const en = {
  meta: {
    title: 'Privacy Policy (draft)',
    description: 'A proposed draft privacy policy for the AZALEA website concept. Not legal advice; requires review by AZALEA and legal counsel.',
  },
  hero: { eyebrow: 'Legal · Proposed draft', title: 'Privacy Policy' },
  notice: {
    title: 'Proposed draft — not legal advice',
    body: 'This text requires review by AZALEA and legal counsel before use. It is not an official AZALEA policy.',
  },
  tocLabel: 'On this page',
  sections: [
    {
      id: 'concept',
      title: 'This concept website',
      intro: 'This is an independent design concept. It is built to collect and transmit no personal data. Specifically:',
      items: [
        'No cookies are set for tracking or advertising.',
        'No analytics or third-party tracking scripts are used.',
        'Forms are demonstrations: nothing you type is transmitted or stored.',
        'Your language preference is stored only in your browser’s localStorage, on your device.',
        'Fonts are self-hosted; no third-party requests are made when you browse.',
      ],
    },
    {
      id: 'external',
      title: 'External links',
      intro: 'Links to azaleaonline.com and to social networks (Instagram, Facebook, TikTok, LinkedIn) and Google Maps open other websites. Those services have their own privacy policies and practices, which apply once you leave this site.',
      items: [],
    },
    {
      id: 'outline',
      title: 'Proposed policy outline for the live website',
      intro: 'If AZALEA launches this website, a final policy would be written with legal counsel. A suggested outline follows.',
      items: [],
    },
  ],
  outline: [
    { title: 'Who we are', body: 'The legal entity operating the website and how to reach it. To be confirmed by AZALEA.' },
    { title: 'Information we collect', body: 'Details submitted through contact, business and job application forms, and any technical data collected.' },
    { title: 'How we use information', body: 'Responding to inquiries, processing applications, and improving the service.' },
    { title: 'Cookies and analytics', body: 'Which cookies or analytics tools are used, and how consent is requested.' },
    { title: 'Sharing and service providers', body: 'Any third parties that process data on AZALEA’s behalf.' },
    { title: 'Retention and security', body: 'How long information is kept and how it is protected.' },
    { title: 'Your rights and contact', body: 'How to request access, correction or deletion, and who to contact.' },
    { title: 'Changes to this policy', body: 'How updates are announced and dated.' },
  ],
  footnote: 'Last reviewed: not reviewed. This draft has no effective date.',
}

const ar: typeof en = {
  meta: {
    title: 'سياسة الخصوصية (مسودّة)',
    description: 'مسودّة مقترحة لسياسة الخصوصية لتصميم موقع أزاليا. ليست استشارة قانونية وتحتاج إلى مراجعة أزاليا ومستشار قانوني.',
  },
  hero: { eyebrow: 'قانوني · مسودّة مقترحة', title: 'سياسة الخصوصية' },
  notice: {
    title: 'مسودّة مقترحة — ليست استشارة قانونية',
    body: 'يحتاج هذا النص إلى مراجعة أزاليا ومستشار قانوني قبل اعتماده. وهو ليس سياسة رسمية لأزاليا.',
  },
  tocLabel: 'في هذه الصفحة',
  sections: [
    {
      id: 'concept',
      title: 'موقع التصميم هذا',
      intro: 'هذا تصميم مستقل مقترح، مبنيّ بحيث لا يجمع ولا ينقل أي بيانات شخصية. وبالتحديد:',
      items: [
        'لا تُستخدم أي ملفات تعريف ارتباط للتتبع أو الإعلانات.',
        'لا تُستخدم أدوات تحليلات ولا سكريبتات تتبع من جهات خارجية.',
        'النماذج تجريبية: لا يُرسَل ولا يُخزَّن أي شيء تكتبه.',
        'يُحفظ تفضيل اللغة في localStorage داخل متصفحك وعلى جهازك فقط.',
        'الخطوط مستضافة ذاتيًا، ولا تُجرى أي طلبات إلى جهات خارجية أثناء التصفّح.',
      ],
    },
    {
      id: 'external',
      title: 'الروابط الخارجية',
      intro: 'الروابط إلى azaleaonline.com ومواقع التواصل (إنستغرام، فيسبوك، تيك توك، لينكدإن) وخرائط غوغل تفتح مواقع أخرى. لهذه الخدمات سياسات خصوصية وممارسات خاصة بها تسري بمجرد مغادرتك هذا الموقع.',
      items: [],
    },
    {
      id: 'outline',
      title: 'مخطط السياسة المقترح للموقع الفعلي',
      intro: 'إذا أطلقت أزاليا هذا الموقع، تُكتب السياسة النهائية بمشاركة مستشار قانوني. وفيما يلي مخطط مقترح.',
      items: [],
    },
  ],
  outline: [
    { title: 'من نحن', body: 'الجهة القانونية المشغّلة للموقع وطريقة التواصل معها. تؤكّدها أزاليا.' },
    { title: 'المعلومات التي نجمعها', body: 'البيانات المرسلة عبر نماذج التواصل والأعمال والتقديم للوظائف، وأي بيانات تقنية تُجمع.' },
    { title: 'كيف نستخدم المعلومات', body: 'الرد على الاستفسارات ومعالجة الطلبات وتحسين الخدمة.' },
    { title: 'ملفات تعريف الارتباط والتحليلات', body: 'ما هي الملفات أو أدوات التحليل المستخدمة وكيف يُطلب الموافقة عليها.' },
    { title: 'المشاركة ومزوّدو الخدمات', body: 'أي أطراف ثالثة تعالج البيانات نيابةً عن أزاليا.' },
    { title: 'الاحتفاظ والأمان', body: 'مدة الاحتفاظ بالمعلومات وكيفية حمايتها.' },
    { title: 'حقوقك والتواصل', body: 'كيفية طلب الاطلاع أو التصحيح أو الحذف، وجهة التواصل.' },
    { title: 'تعديلات السياسة', body: 'كيف تُعلن التحديثات وتُؤرَّخ.' },
  ],
  footnote: 'آخر مراجعة: لم تتم المراجعة. ليس لهذه المسودّة تاريخ سريان.',
}

export const privacy: Bilingual<typeof en> = { en, ar }

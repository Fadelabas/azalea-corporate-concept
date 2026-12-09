/**
 * Careers content. IMPORTANT: every job below is a DEMONSTRATION opening, not a real vacancy
 * (no openings are listed in CONTENT-SOURCES.md). Employer value proposition, development and culture
 * copy are PROPOSED wording. Locations use only the three verified showrooms plus the online store.
 * Slugs are read at build time by vite.config.ts → keep `slug: '...'` literal in the EN array only;
 * the AR array spreads from EN (never repeat slug literals there).
 */
import type { Bilingual } from '@/lib/i18n'

export type DepartmentId =
  | 'sales'
  | 'marketing'
  | 'it'
  | 'finance'
  | 'hr'
  | 'logistics'
  | 'operations'
  | 'customer-service'
  | 'showroom-management'
export type JobType = 'full-time' | 'part-time' | 'internship'
export type LocationId = 'cascada' | 'baalbeck' | 'sour' | 'online'

export type Job = {
  slug: string
  department: DepartmentId
  type: JobType
  location: LocationId
  title: string
  summary: string
  about: string
  responsibilities: string[]
  qualifications: string[]
  offers: string[]
}

type JobText = Pick<Job, 'title' | 'summary' | 'about' | 'responsibilities' | 'qualifications' | 'offers'>

const offersEn = ['Structured onboarding in the showroom', 'Staff discount on AZALEA collections (proposed)', 'Training and internal mobility (proposed)', 'A team with a retail heritage dating back to 1970']
const offersAr = ['برنامج تهيئة منظّم داخل صالة العرض', 'خصم للموظفين على مجموعات أزاليا (مقترح)', 'تدريب وفرص انتقال داخلي (مقترح)', 'فريق يستند إلى إرث تجاري يعود إلى عام 1970']

const jobsEn: Job[] = [
  {
    slug: 'showroom-sales-consultant',
    department: 'sales',
    type: 'full-time',
    location: 'cascada',
    title: 'Showroom Sales Consultant',
    summary: 'Guide families through furniture and appliances on the showroom floor.',
    about: 'You are the first face of AZALEA for visitors planning to furnish a home. You listen, advise and help customers choose pieces that suit their space, budget and routine.',
    responsibilities: ['Welcome and advise customers on furniture, appliances and décor', 'Explain ready-made and customizable options', 'Prepare quotations and follow up on enquiries', 'Coordinate with delivery and installation teams after the sale', 'Keep the display area presentable and accurate'],
    qualifications: ['Experience in retail or customer-facing sales is an advantage', 'Warm, patient communication in Arabic; English or French is a plus', 'Interest in home and interior products', 'Comfortable working weekends on a rota'],
    offers: offersEn,
  },
  {
    slug: 'showroom-manager',
    department: 'showroom-management',
    type: 'full-time',
    location: 'baalbeck',
    title: 'Showroom Manager',
    summary: 'Lead the daily rhythm of a showroom: team, display and customer experience.',
    about: 'The showroom manager owns the experience on the floor, from how the space looks at opening to how every customer is followed up.',
    responsibilities: ['Lead and schedule the showroom team', 'Maintain display standards and stock accuracy', 'Review daily sales and service performance', 'Resolve customer concerns with care', 'Work with head office on merchandising and promotions'],
    qualifications: ['Prior experience managing a retail team', 'Strong organisation and coaching skills', 'Comfortable with reporting and basic spreadsheets', 'Calm under pressure during busy seasons'],
    offers: offersEn,
  },
  {
    slug: 'digital-marketing-specialist',
    department: 'marketing',
    type: 'full-time',
    location: 'online',
    title: 'Digital Marketing Specialist',
    summary: 'Tell the AZALEA story across social channels and the online store.',
    about: 'You will plan and publish content that brings collections, showrooms and services to life, and support campaigns for the online store.',
    responsibilities: ['Plan the content calendar for social channels', 'Coordinate photography and short-form video', 'Support online store promotions and newsletters', 'Report on campaign results in plain language', 'Keep Arabic and English tone consistent'],
    qualifications: ['Experience with social media and basic analytics', 'Strong writing in Arabic and English', 'Good visual judgement', 'Familiarity with e-commerce is a plus'],
    offers: offersEn,
  },
  {
    slug: 'it-support-officer',
    department: 'it',
    type: 'full-time',
    location: 'online',
    title: 'IT Support Officer',
    summary: 'Keep showroom systems, devices and the online store running smoothly.',
    about: 'A hands-on role supporting point-of-sale, networks and everyday tools across showrooms, with an eye on the online store.',
    responsibilities: ['Provide first-line support to showroom and office teams', 'Maintain devices, printers and network equipment', 'Manage user accounts and basic security hygiene', 'Coordinate with software and hosting vendors', 'Document fixes and recurring issues'],
    qualifications: ['Diploma or degree in IT or a related field', 'Experience in helpdesk or systems support', 'Clear communication with non-technical colleagues', 'Willingness to travel between sites'],
    offers: offersEn,
  },
  {
    slug: 'accounts-assistant',
    department: 'finance',
    type: 'full-time',
    location: 'cascada',
    title: 'Accounts Assistant',
    summary: 'Support day-to-day bookkeeping, reconciliations and supplier payments.',
    about: 'You will help keep the numbers behind a multi-showroom retailer accurate, timely and well documented.',
    responsibilities: ['Record daily sales and supplier invoices', 'Reconcile showroom cash and bank entries', 'Prepare payment batches for approval', 'Support month-end closing', 'File and archive documents carefully'],
    qualifications: ['Degree or diploma in accounting or finance', 'Accuracy and discretion with figures', 'Working knowledge of spreadsheets and accounting software', 'Fresh graduates are welcome to apply'],
    offers: offersEn,
  },
  {
    slug: 'hr-coordinator',
    department: 'hr',
    type: 'full-time',
    location: 'cascada',
    title: 'HR Coordinator',
    summary: 'Support recruitment, onboarding and everyday people operations.',
    about: 'You will be the point of contact for candidates and employees, keeping hiring and onboarding clear and respectful.',
    responsibilities: ['Post roles and screen applications', 'Schedule interviews with hiring managers', 'Prepare onboarding for new colleagues', 'Maintain employee records and attendance', 'Support training and internal communication'],
    qualifications: ['Degree in HR, business or a related field', 'Excellent organisation and confidentiality', 'Friendly, professional communication', 'Prior HR exposure is an advantage'],
    offers: offersEn,
  },
  {
    slug: 'logistics-coordinator',
    department: 'logistics',
    type: 'full-time',
    location: 'baalbeck',
    title: 'Logistics Coordinator',
    summary: 'Plan deliveries so every order reaches the home on time and intact.',
    about: 'You will connect showrooms, warehouse and delivery crews, making sure each delivery is scheduled, tracked and confirmed with the customer.',
    responsibilities: ['Schedule deliveries and route planning', 'Coordinate stock movement between sites', 'Confirm delivery windows with customers', 'Track delivery status and resolve delays', 'Report damages and returns accurately'],
    qualifications: ['Experience in logistics, dispatch or warehouse coordination', 'Strong planning and problem-solving', 'Good knowledge of regional geography', 'Comfortable with basic inventory tools'],
    offers: offersEn,
  },
  {
    slug: 'installation-supervisor',
    department: 'operations',
    type: 'full-time',
    location: 'sour',
    title: 'Installation Operations Supervisor',
    summary: 'Oversee installation teams so every home is set up with care.',
    about: 'Installation is where the promise of a new home is kept. You will supervise crews and standards across appointments.',
    responsibilities: ['Assign and supervise installation appointments', 'Maintain quality and safety standards', 'Coach installers and review completed jobs', 'Liaise with showroom and logistics teams', 'Collect customer feedback after installation'],
    qualifications: ['Experience supervising technical or field teams', 'Knowledge of furniture and appliance installation', 'Leadership with a customer-first attitude', 'Valid driving licence'],
    offers: offersEn,
  },
  {
    slug: 'customer-service-representative',
    department: 'customer-service',
    type: 'part-time',
    location: 'online',
    title: 'Customer Service Representative',
    summary: 'Answer questions by phone and message and follow each case to its end.',
    about: 'You will help customers with order status, delivery questions and after-sales needs for the online store and showrooms.',
    responsibilities: ['Respond to calls and messages', 'Log and follow up on customer cases', 'Coordinate with showrooms and delivery teams', 'Share clear, honest delivery information', 'Flag recurring issues to management'],
    qualifications: ['Pleasant phone and written manner in Arabic', 'Patience and a problem-solving mindset', 'Comfortable with computers and messaging tools', 'Flexible hours, including some evenings'],
    offers: offersEn,
  },
  {
    slug: 'sales-intern',
    department: 'sales',
    type: 'internship',
    location: 'sour',
    title: 'Sales Intern',
    summary: 'Learn retail from the showroom floor alongside experienced consultants.',
    about: 'A short learning placement for students and recent graduates curious about home and lifestyle retail.',
    responsibilities: ['Shadow sales consultants during customer visits', 'Help keep displays and samples in order', 'Support follow-up calls and quotations', 'Learn product ranges across collections', 'Share a short learning summary at the end'],
    qualifications: ['Currently studying or recently graduated', 'Curious, reliable and a good listener', 'Interest in interiors and retail', 'No previous experience required'],
    offers: ['Mentoring from an experienced consultant (proposed)', 'Certificate of completion (proposed)', 'Possible path to a permanent role (proposed)'],
  },
]

const jobsArText: JobText[] = [
  {
    title: 'مستشار مبيعات في صالة العرض',
    summary: 'رافق العائلات في اختيار الأثاث والأجهزة المنزلية داخل صالة العرض.',
    about: 'أنت الوجه الأول لأزاليا أمام الزوّار الذين يخطّطون لتأثيث منازلهم. تصغي وتنصح وتساعد العملاء على اختيار قطع تناسب مساحتهم وميزانيتهم وروتينهم.',
    responsibilities: ['استقبال العملاء وتقديم المشورة حول الأثاث والأجهزة والديكور', 'شرح الخيارات الجاهزة وخيارات التخصيص', 'إعداد عروض الأسعار ومتابعة الاستفسارات', 'التنسيق مع فريقَي التوصيل والتركيب بعد البيع', 'الحفاظ على مظهر منطقة العرض ودقّة معلوماتها'],
    qualifications: ['الخبرة في التجزئة أو المبيعات المباشرة ميزة', 'تواصل ودود وصبور بالعربية، والإنكليزية أو الفرنسية ميزة إضافية', 'اهتمام بمنتجات المنزل والديكور', 'الاستعداد للعمل في عطل نهاية الأسبوع وفق جدول مناوبة'],
    offers: offersAr,
  },
  {
    title: 'مدير صالة عرض',
    summary: 'قُد إيقاع العمل اليومي في الصالة: الفريق والعرض وتجربة العميل.',
    about: 'يتولّى مدير الصالة مسؤولية التجربة على أرض العرض، من مظهر المكان عند الافتتاح إلى متابعة كل عميل.',
    responsibilities: ['قيادة فريق الصالة وتنظيم مناوباته', 'الحفاظ على معايير العرض ودقّة المخزون', 'مراجعة أداء المبيعات والخدمة اليومي', 'معالجة ملاحظات العملاء بعناية', 'العمل مع الإدارة العامة على العرض التجاري والعروض الترويجية'],
    qualifications: ['خبرة سابقة في إدارة فريق تجزئة', 'مهارات تنظيم وتوجيه قوية', 'إلمام بإعداد التقارير والجداول الحسابية الأساسية', 'هدوء تحت الضغط في المواسم المزدحمة'],
    offers: offersAr,
  },
  {
    title: 'أخصائي تسويق رقمي',
    summary: 'اروِ حكاية أزاليا عبر قنوات التواصل والمتجر الإلكتروني.',
    about: 'ستخطّط لمحتوى ينشر الحياة في المجموعات وصالات العرض والخدمات، وتدعم حملات المتجر الإلكتروني.',
    responsibilities: ['تخطيط تقويم المحتوى لقنوات التواصل', 'تنسيق التصوير والفيديو القصير', 'دعم عروض المتجر الإلكتروني والنشرات', 'عرض نتائج الحملات بلغة واضحة', 'الحفاظ على اتساق النبرة بالعربية والإنكليزية'],
    qualifications: ['خبرة في وسائل التواصل والتحليلات الأساسية', 'كتابة متمكّنة بالعربية والإنكليزية', 'ذائقة بصرية جيدة', 'الإلمام بالتجارة الإلكترونية ميزة'],
    offers: offersAr,
  },
  {
    title: 'مسؤول دعم تقنية المعلومات',
    summary: 'حافظ على سلاسة أنظمة الصالات والأجهزة والمتجر الإلكتروني.',
    about: 'دور عملي لدعم نقاط البيع والشبكات والأدوات اليومية في الصالات، مع متابعة المتجر الإلكتروني.',
    responsibilities: ['تقديم الدعم الأول لفرق الصالات والمكاتب', 'صيانة الأجهزة والطابعات ومعدّات الشبكة', 'إدارة حسابات المستخدمين وأساسيات الأمان', 'التنسيق مع مزوّدي البرمجيات والاستضافة', 'توثيق الحلول والمشكلات المتكررة'],
    qualifications: ['دبلوم أو إجازة في تقنية المعلومات أو مجال قريب', 'خبرة في الدعم الفني أو إدارة الأنظمة', 'تواصل واضح مع الزملاء من غير المتخصصين', 'الاستعداد للتنقّل بين المواقع'],
    offers: offersAr,
  },
  {
    title: 'مساعد محاسبة',
    summary: 'ادعم المسك اليومي للدفاتر والمطابقات ودفعات الموردين.',
    about: 'ستساعد في إبقاء أرقام شركة تجزئة متعددة الصالات دقيقة وفي وقتها وموثّقة جيدًا.',
    responsibilities: ['تسجيل المبيعات اليومية وفواتير الموردين', 'مطابقة نقد الصالات مع القيود المصرفية', 'تحضير دفعات السداد للموافقة', 'دعم الإقفال الشهري', 'حفظ المستندات وأرشفتها بعناية'],
    qualifications: ['إجازة أو دبلوم في المحاسبة أو المالية', 'دقّة وكتمان في التعامل مع الأرقام', 'معرفة بالجداول وبرامج المحاسبة', 'حديثو التخرّج مدعوون للتقديم'],
    offers: offersAr,
  },
  {
    title: 'منسّق موارد بشرية',
    summary: 'ادعم التوظيف والتهيئة والعمليات اليومية للموارد البشرية.',
    about: 'ستكون نقطة التواصل للمرشحين والموظفين، لتبقى عمليات التوظيف والتهيئة واضحة ومحترمة.',
    responsibilities: ['نشر الوظائف وفرز الطلبات', 'تنسيق المقابلات مع المدراء', 'تحضير تهيئة الزملاء الجدد', 'متابعة ملفات الموظفين والحضور', 'دعم التدريب والتواصل الداخلي'],
    qualifications: ['إجازة في الموارد البشرية أو الأعمال أو مجال قريب', 'تنظيم ممتاز وحفظ للسرية', 'تواصل ودود ومهني', 'خبرة سابقة في الموارد البشرية ميزة'],
    offers: offersAr,
  },
  {
    title: 'منسّق لوجستيات',
    summary: 'خطّط للتوصيل ليصل كل طلب إلى البيت في موعده وسليمًا.',
    about: 'ستربط بين الصالات والمستودع وفرق التوصيل، وتضمن جدولة كل توصيلة ومتابعتها وتأكيدها مع العميل.',
    responsibilities: ['جدولة التوصيل وتخطيط المسارات', 'تنسيق حركة المخزون بين المواقع', 'تأكيد مواعيد التوصيل مع العملاء', 'متابعة حالة التوصيل ومعالجة التأخير', 'الإبلاغ بدقّة عن الأضرار والمرتجعات'],
    qualifications: ['خبرة في اللوجستيات أو التوزيع أو تنسيق المستودعات', 'تخطيط قوي وقدرة على حل المشكلات', 'معرفة جيدة بجغرافيا المنطقة', 'إلمام بأدوات المخزون الأساسية'],
    offers: offersAr,
  },
  {
    title: 'مشرف عمليات التركيب',
    summary: 'أشرف على فرق التركيب ليُجهَّز كل بيت بعناية.',
    about: 'التركيب هو اللحظة التي يتحقّق فيها وعد البيت الجديد. ستشرف على الفرق والمعايير عبر المواعيد المختلفة.',
    responsibilities: ['توزيع مواعيد التركيب والإشراف عليها', 'الحفاظ على معايير الجودة والسلامة', 'توجيه الفنيين ومراجعة الأعمال المنجزة', 'التنسيق مع فرق الصالة واللوجستيات', 'جمع ملاحظات العملاء بعد التركيب'],
    qualifications: ['خبرة في الإشراف على فرق فنية أو ميدانية', 'معرفة بتركيب الأثاث والأجهزة', 'قيادة بروح تضع العميل أولًا', 'رخصة قيادة سارية'],
    offers: offersAr,
  },
  {
    title: 'ممثل خدمة عملاء',
    summary: 'أجب عن الأسئلة هاتفيًا وكتابيًا وتابع كل حالة حتى نهايتها.',
    about: 'ستساعد العملاء في حالة الطلبات وأسئلة التوصيل واحتياجات ما بعد البيع للمتجر الإلكتروني والصالات.',
    responsibilities: ['الرد على المكالمات والرسائل', 'تسجيل حالات العملاء ومتابعتها', 'التنسيق مع الصالات وفرق التوصيل', 'تقديم معلومات توصيل واضحة وصادقة', 'رفع المشكلات المتكررة إلى الإدارة'],
    qualifications: ['أسلوب لطيف هاتفيًا وكتابيًا بالعربية', 'صبر وعقلية حلّ مشكلات', 'إلمام بالحاسوب وأدوات المراسلة', 'ساعات مرنة تشمل بعض الأمسيات'],
    offers: offersAr,
  },
  {
    title: 'متدرّب مبيعات',
    summary: 'تعلّم التجزئة من أرض الصالة إلى جانب مستشارين من ذوي الخبرة.',
    about: 'فترة تدريب قصيرة للطلاب وحديثي التخرّج الراغبين في استكشاف تجارة المنزل ونمط الحياة.',
    responsibilities: ['مرافقة مستشاري المبيعات خلال زيارات العملاء', 'المساعدة في ترتيب العرض والعيّنات', 'دعم مكالمات المتابعة وعروض الأسعار', 'التعرّف إلى المجموعات المختلفة', 'تقديم ملخّص قصير للتعلّم في النهاية'],
    qualifications: ['طالب حاليًا أو حديث التخرّج', 'فضول وانضباط وحسن إصغاء', 'اهتمام بالديكور والتجزئة', 'لا خبرة سابقة مطلوبة'],
    offers: ['إرشاد من مستشار ذي خبرة (مقترح)', 'شهادة إتمام التدريب (مقترح)', 'إمكانية الانتقال إلى وظيفة دائمة (مقترح)'],
  },
]

const jobsAr: Job[] = jobsEn.map((j, i) => ({ ...j, ...jobsArText[i] }))
export const jobs: Bilingual<Job[]> = { en: jobsEn, ar: jobsAr }

const en = {
  meta: {
    title: 'Careers',
    description: 'Explore working at AZALEA, a Lebanese home and lifestyle retailer, and browse sample openings in this website concept.',
    detailSuffix: 'Careers at AZALEA',
  },
  hero: {
    eyebrow: 'Careers',
    title: 'Build a career in the home that loves you back',
    lead: 'Join the people who help Lebanese families furnish, equip and enjoy their homes.',
    imageAlt: 'A team gathered around a table in a bright workspace',
    cta: 'View sample openings',
  },
  intro: {
    eyebrow: 'Working at AZALEA',
    title: 'Helping families furnish\nthe places they love',
    body: [
      'AZALEA is a Lebanese home and lifestyle retailer with three showrooms, in Taanayel (Cascada Mall), on the Baalbeck Highway and in Sour (Jal Al Bahr), and an online store at azaleaonline.com.',
      'It was launched by the owners of NEW Home, whose retail heritage in Lebanon goes back to 1970. Behind every sofa, appliance and rug is a team of people who advise, deliver, install and look after customers long after the sale.',
    ],
    pillars: ['Showrooms', 'Delivery & installation', 'Online store'],
  },
  evp: {
    eyebrow: 'Why AZALEA',
    title: 'What we would like to offer',
    note: 'A proposed employer value proposition for AZALEA to review.',
    items: [
      { title: 'A heritage to belong to', body: 'Join a business built on more than five decades of Lebanese retail heritage, going back to NEW Home in 1970.' },
      { title: 'Work that is felt in homes', body: 'Your effort ends in a delivered, installed and lived-in home, not an abstract number.' },
      { title: 'Many kinds of roles', body: 'Showroom floors, logistics, online, finance and more, so different talents have a place.' },
      { title: 'Respect and clarity', body: 'Clear expectations, honest feedback and a team that looks out for each other.' },
    ],
  },
  development: {
    eyebrow: 'Growing with us',
    title: 'Career development',
    note: 'Proposed programme outline.',
    steps: [
      { label: 'Welcome', body: 'A structured first weeks in the showroom or team, with a named colleague to guide you.' },
      { label: 'Learn', body: 'Product knowledge, service standards and the tools of your department.' },
      { label: 'Practise', body: 'Real responsibility with regular check-ins and constructive feedback.' },
      { label: 'Advance', body: 'Opportunities to lead, move between departments or take on new showrooms.' },
    ],
  },
  culture: {
    eyebrow: 'Our culture',
    title: 'The way we would like to work',
    note: 'Proposed culture statements.',
    image: 'careers-team',
    imageAlt: 'Colleagues collaborating in a bright office',
    values: [
      { title: 'Warm hospitality', body: 'Every customer is a guest in our home.' },
      { title: 'Craft and care', body: 'We take pride in details, from the display to the delivery.' },
      { title: 'Honest advice', body: 'We recommend what suits the customer, not just what sells.' },
      { title: 'Together', body: 'Showroom, warehouse, office and online: one team.' },
    ],
  },
  departments: {
    eyebrow: 'Departments',
    title: 'Where you could fit',
    lead: 'Nine areas of the business. Counts show the sample openings in this demonstration.',
    openings: (n: number) => (n === 1 ? '1 sample opening' : n === 0 ? 'No sample openings' : `${n} sample openings`),
    explore: 'See roles',
    list: {
      sales: 'Sales',
      marketing: 'Marketing',
      it: 'Information Technology',
      finance: 'Finance',
      hr: 'Human Resources',
      logistics: 'Logistics',
      operations: 'Operations',
      'customer-service': 'Customer Service',
      'showroom-management': 'Showroom Management',
    } as Record<DepartmentId, string>,
  },
  board: {
    eyebrow: 'Opportunities',
    title: 'Sample openings',
    demoNotice: 'Sample openings to demonstrate the experience — not real vacancies.',
    demoDetail: 'Nothing here is a current job at AZALEA. Applications in this concept are not sent anywhere.',
    searchLabel: 'Search roles',
    searchPlaceholder: 'Search by title or keyword',
    filtersLabel: 'Filter openings',
    filtersToggle: 'Filters',
    department: 'Department',
    type: 'Job type',
    location: 'Location',
    all: 'All',
    allDepartments: 'All departments',
    allTypes: 'All types',
    allLocations: 'All locations',
    clear: 'Clear filters',
    count: (n: number) => (n === 1 ? '1 opening found' : `${n} openings found`),
    emptyTitle: 'No sample openings match',
    emptyBody: 'Try a different keyword or remove a filter to see more roles.',
    reset: 'Reset filters',
    view: 'View role',
    tag: 'Demonstration',
    types: { 'full-time': 'Full-time', 'part-time': 'Part-time', internship: 'Internship' } as Record<JobType, string>,
    locations: {
      cascada: 'Taanayel – Cascada Mall',
      baalbeck: 'Baalbeck Highway',
      sour: 'Sour – Jal Al Bahr',
      online: 'Online / E-commerce',
    } as Record<LocationId, string>,
  },
  detail: {
    back: 'All openings',
    demoNotice: 'Demonstration opening — not a real vacancy.',
    about: 'About the role',
    responsibilities: 'Responsibilities',
    qualifications: 'Qualifications',
    offers: 'What we offer',
    summary: 'Role summary',
    apply: 'Apply for this role',
    share: 'Copy link',
    copied: 'Link copied',
    related: 'Other sample openings',
    notFoundBack: 'Back to careers',
  },
  apply: {
    eyebrow: 'Application',
    title: 'Apply for this role',
    lead: 'Try the application experience. This is a demonstration: nothing you enter is sent or stored.',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    link: 'LinkedIn or portfolio',
    linkPlaceholder: 'https://',
    cover: 'Cover note',
    coverPlaceholder: 'Tell us a little about yourself and why this role interests you.',
    cvLabel: 'CV / resume',
    cvTitle: 'CV upload is disabled in this demonstration',
    cvBody: 'No files are read, uploaded or stored. In a live version, candidates would attach a PDF or Word document here.',
    cvButton: 'Choose file',
    consent: 'I understand this is a demonstration and my details will not be sent or stored.',
    submit: 'Submit demo application',
  },
}

const ar: typeof en = {
  meta: {
    title: 'الوظائف',
    description: 'تعرّف إلى العمل في أزاليا، وجهة المنزل ونمط الحياة في لبنان، وتصفّح وظائف نموذجية ضمن هذا التصميم المقترح.',
    detailSuffix: 'الوظائف في أزاليا',
  },
  hero: {
    eyebrow: 'الوظائف',
    title: 'ابنِ مسيرتك في البيت الذي يحبّك',
    lead: 'انضم إلى من يساعدون العائلات اللبنانية على تأثيث بيوتها وتجهيزها والاستمتاع بها.',
    imageAlt: 'فريق يجتمع حول طاولة في مساحة عمل مضيئة',
    cta: 'تصفّح الوظائف النموذجية',
  },
  intro: {
    eyebrow: 'العمل في أزاليا',
    title: 'نساعد العائلات على تأثيث\nالأماكن التي تحبّها',
    body: [
      'أزاليا وجهة لبنانية للمنزل ونمط الحياة، لها ثلاث صالات عرض في تعنايل (كاسكادا مول) وعلى أوتوستراد بعلبك وفي صور (جلّ البحر)، ومتجر إلكتروني على azaleaonline.com.',
      'أطلقها أصحاب نيو هوم الذين يعود إرثهم التجاري في لبنان إلى عام 1970. وخلف كل كنبة وجهاز وسجادة فريق يقدّم المشورة ويوصّل ويركّب ويعتني بالعملاء بعد البيع بوقت طويل.',
    ],
    pillars: ['صالات العرض', 'التوصيل والتركيب', 'المتجر الإلكتروني'],
  },
  evp: {
    eyebrow: 'لماذا أزاليا',
    title: 'ما نودّ تقديمه',
    note: 'طرح مقترح لقيمة العمل لدى أزاليا لتراجعه الشركة.',
    items: [
      { title: 'إرث تنتمي إليه', body: 'انضم إلى شركة قامت على أكثر من خمسة عقود من الإرث التجاري اللبناني، يعود إلى نيو هوم عام 1970.' },
      { title: 'عمل يُحَسّ في البيوت', body: 'ينتهي جهدك ببيت وُصِّل إليه وركِّب وسُكن، لا برقم مجرّد.' },
      { title: 'أدوار متنوعة', body: 'أرض الصالات واللوجستيات والتجارة الإلكترونية والمالية وغيرها، فلكل موهبة مكان.' },
      { title: 'احترام ووضوح', body: 'توقعات واضحة وملاحظات صادقة وفريق يسند بعضه بعضًا.' },
    ],
  },
  development: {
    eyebrow: 'النموّ معنا',
    title: 'التطوّر المهني',
    note: 'مخطّط مقترح للبرنامج.',
    steps: [
      { label: 'الترحيب', body: 'أسابيع أولى منظّمة في الصالة أو الفريق، مع زميل يرافقك ويرشدك.' },
      { label: 'التعلّم', body: 'معرفة المنتجات ومعايير الخدمة وأدوات قسمك.' },
      { label: 'الممارسة', body: 'مسؤولية حقيقية مع متابعة منتظمة وملاحظات بنّاءة.' },
      { label: 'التقدّم', body: 'فرص للقيادة أو الانتقال بين الأقسام أو تولّي صالات جديدة.' },
    ],
  },
  culture: {
    eyebrow: 'ثقافتنا',
    title: 'الطريقة التي نودّ أن نعمل بها',
    note: 'عبارات مقترحة عن الثقافة.',
    image: 'careers-team',
    imageAlt: 'زملاء يتعاونون في مكتب مضيء',
    values: [
      { title: 'ضيافة دافئة', body: 'كل عميل ضيف في بيتنا.' },
      { title: 'إتقان وعناية', body: 'نعتزّ بالتفاصيل، من العرض إلى التوصيل.' },
      { title: 'مشورة صادقة', body: 'نوصي بما يناسب العميل، لا بما يُباع فقط.' },
      { title: 'معًا', body: 'الصالة والمستودع والمكتب والمتجر الإلكتروني: فريق واحد.' },
    ],
  },
  departments: {
    eyebrow: 'الأقسام',
    title: 'أين يمكن أن تجد مكانك',
    lead: 'تسعة مجالات في العمل. تُظهر الأرقام عدد الوظائف النموذجية في هذا العرض التجريبي.',
    openings: (n: number) => (n === 0 ? 'لا وظائف نموذجية' : n === 1 ? 'وظيفة نموذجية واحدة' : n === 2 ? 'وظيفتان نموذجيتان' : `${n} وظائف نموذجية`),
    explore: 'عرض الوظائف',
    list: {
      sales: 'المبيعات',
      marketing: 'التسويق',
      it: 'تقنية المعلومات',
      finance: 'المالية',
      hr: 'الموارد البشرية',
      logistics: 'اللوجستيات',
      operations: 'العمليات',
      'customer-service': 'خدمة العملاء',
      'showroom-management': 'إدارة صالات العرض',
    },
  },
  board: {
    eyebrow: 'الفرص',
    title: 'وظائف نموذجية',
    demoNotice: 'وظائف نموذجية لعرض التجربة — ليست شواغر حقيقية.',
    demoDetail: 'لا شيء هنا هو وظيفة قائمة حاليًا في أزاليا. الطلبات في هذا التصميم لا تُرسل إلى أي جهة.',
    searchLabel: 'ابحث في الوظائف',
    searchPlaceholder: 'ابحث بالمسمّى أو بكلمة مفتاحية',
    filtersLabel: 'تصفية الوظائف',
    filtersToggle: 'التصفية',
    department: 'القسم',
    type: 'نوع الوظيفة',
    location: 'الموقع',
    all: 'الكل',
    allDepartments: 'كل الأقسام',
    allTypes: 'كل الأنواع',
    allLocations: 'كل المواقع',
    clear: 'مسح التصفية',
    count: (n: number) => (n === 0 ? 'لا توجد وظائف' : n === 1 ? 'وُجدت وظيفة واحدة' : n === 2 ? 'وُجدت وظيفتان' : `وُجدت ${n} وظائف`),
    emptyTitle: 'لا توجد وظائف نموذجية مطابقة',
    emptyBody: 'جرّب كلمة مختلفة أو أزل أحد عوامل التصفية لعرض المزيد.',
    reset: 'إعادة ضبط التصفية',
    view: 'عرض الوظيفة',
    tag: 'تجريبي',
    types: { 'full-time': 'دوام كامل', 'part-time': 'دوام جزئي', internship: 'تدريب' },
    locations: {
      cascada: 'تعنايل – كاسكادا مول',
      baalbeck: 'أوتوستراد بعلبك',
      sour: 'صور – جلّ البحر',
      online: 'أونلاين / التجارة الإلكترونية',
    },
  },
  detail: {
    back: 'كل الوظائف',
    demoNotice: 'وظيفة نموذجية — ليست شاغرًا حقيقيًا.',
    about: 'نبذة عن الدور',
    responsibilities: 'المسؤوليات',
    qualifications: 'المؤهلات',
    offers: 'ما نقدّمه',
    summary: 'ملخّص الوظيفة',
    apply: 'قدّم على هذه الوظيفة',
    share: 'نسخ الرابط',
    copied: 'تم نسخ الرابط',
    related: 'وظائف نموذجية أخرى',
    notFoundBack: 'العودة إلى الوظائف',
  },
  apply: {
    eyebrow: 'التقديم',
    title: 'قدّم على هذه الوظيفة',
    lead: 'جرّب تجربة التقديم. هذا عرض تجريبي: لا يُرسل أو يُحفظ أي شيء تكتبه.',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    link: 'لينكدإن أو معرض الأعمال',
    linkPlaceholder: 'https://',
    cover: 'رسالة تعريفية',
    coverPlaceholder: 'حدّثنا قليلًا عن نفسك وعن سبب اهتمامك بهذه الوظيفة.',
    cvLabel: 'السيرة الذاتية',
    cvTitle: 'رفع السيرة الذاتية معطّل في هذا العرض التجريبي',
    cvBody: 'لا تُقرأ أي ملفات ولا تُرفع ولا تُحفظ. في النسخة الفعلية سيُرفق المرشّحون ملف PDF أو Word هنا.',
    cvButton: 'اختر ملفًا',
    consent: 'أفهم أن هذا عرض تجريبي وأن بياناتي لن تُرسل أو تُحفظ.',
    submit: 'إرسال طلب تجريبي',
  },
}

export const careers: Bilingual<typeof en> = { en, ar }

/**
 * محتوى تجريبي — استبدله بمحتوى الشركة الحقيقي.
 * لا تعرض اسم عميل أو مشروع حقيقي إلا بموافقته (SRS 2.3).
 */
import type {
  Faq, Job, Post, Project, Service, Testimonial, TeamMember, TimelineItem,
} from "@/services/types";

const l = (ar: string, en: string) => ({ ar, en });

export const services: Service[] = [
  {
    slug: "systems-erp",
    icon: "system",
    title: l("تطوير الأنظمة وERP", "Systems & ERP Development"),
    summary: l(
      "أنظمة إدارة متكاملة تنظّم المحاسبة والمخزون والموارد البشرية والمبيعات في مكان واحد.",
      "Integrated management systems that bring accounting, inventory, HR and sales together.",
    ),
    description: l(
      "نبني أنظمة مؤسسية مصمّمة حول طريقة عملك الفعلية، لا حول قوالب جاهزة. نبدأ بتحليل العمليات، ثم نسلّم الوحدات تدريجياً لتستفيد منها فرقك مبكراً.",
      "We build enterprise systems around the way you actually work, not generic templates. We start with process analysis, then deliver modules incrementally so your teams benefit early.",
    ),
    features: [
      l("وحدات قابلة للتوسع تُضاف حسب الحاجة", "Scalable modules added as you grow"),
      l("صلاحيات وتقارير دقيقة لكل قسم", "Fine-grained permissions and reporting per department"),
      l("ربط مع الأنظمة الحالية وقواعد البيانات القديمة", "Integration with existing systems and legacy data"),
      l("لوحات مؤشرات لحظية للإدارة", "Real-time management dashboards"),
    ],
    tech: ["ASP.NET", "PostgreSQL", "Laravel", "React"],
    faqs: [
      {
        q: l("كم يستغرق بناء نظام ERP؟", "How long does an ERP take to build?"),
        a: l(
          "يعتمد على عدد الوحدات. نسلّم عادةً أول وحدة قابلة للاستخدام خلال 6 إلى 10 أسابيع ثم نتوسع.",
          "It depends on the number of modules. We usually deliver the first usable module within 6–10 weeks, then expand.",
        ),
      },
      {
        q: l("هل يمكن نقل بياناتنا الحالية؟", "Can you migrate our existing data?"),
        a: l(
          "نعم، نجهّز خطة ترحيل وننفّذ اختبارات مطابقة قبل الإطلاق.",
          "Yes. We prepare a migration plan and run reconciliation tests before launch.",
        ),
      },
    ],
  },
  {
    slug: "web-mobile",
    icon: "app",
    title: l("تطبيقات الويب والموبايل", "Web & Mobile Apps"),
    summary: l(
      "تطبيقات سريعة وسهلة الاستخدام لأندرويد وiOS والويب والحاسوب من قاعدة كود واحدة.",
      "Fast, easy-to-use apps for Android, iOS, web and desktop from a single codebase.",
    ),
    description: l(
      "نصمم ونطوّر تطبيقات تجارية بتجربة استخدام مدروسة، ونعتني بالأداء والعمل دون اتصال عند الحاجة.",
      "We design and build commercial apps with a thoughtful user experience, with attention to performance and offline support where needed.",
    ),
    features: [
      l("تصميم واجهات يركّز على المستخدم", "User-centred interface design"),
      l("عمل دون اتصال مع مزامنة لاحقة", "Offline-first with background sync"),
      l("إشعارات فورية ولوحة إدارة مرافقة", "Push notifications and a companion admin panel"),
      l("نشر على المتاجر ومتابعة بعد الإطلاق", "Store publishing and post-launch support"),
    ],
    tech: ["Flutter", "Next.js", "Supabase", "Laravel"],
    faqs: [
      {
        q: l("هل تبنون تطبيقاً واحداً لعدة منصات؟", "Do you build one app for several platforms?"),
        a: l(
          "نعم، نعتمد Flutter لبناء تطبيق واحد يعمل على أندرويد وiOS والحاسوب، مما يخفض الكلفة والوقت.",
          "Yes. We use Flutter to build one app for Android, iOS and desktop, reducing cost and time.",
        ),
      },
    ],
  },
  {
    slug: "artificial-intelligence",
    icon: "ai",
    title: l("الذكاء الاصطناعي", "Artificial Intelligence"),
    summary: l(
      "حلول ذكاء اصطناعي عملية: مساعدات ذكية، تحليل مستندات، وتوصيات مبنية على بياناتك.",
      "Practical AI: smart assistants, document analysis and recommendations based on your data.",
    ),
    description: l(
      "ندمج نماذج الذكاء الاصطناعي في منتجاتك وعملياتك بطريقة آمنة وقابلة للقياس، ونبدأ بحالة استخدام واحدة تُثبت القيمة.",
      "We integrate AI models into your products and operations safely and measurably, starting with one use case that proves value.",
    ),
    features: [
      l("مساعدات محادثة مرتبطة بمعرفة شركتك", "Chat assistants grounded in your company knowledge"),
      l("استخراج البيانات من المستندات والصور", "Data extraction from documents and images"),
      l("تلخيص وتصنيف تلقائي للمحتوى", "Automatic summarisation and classification"),
      l("حماية الخصوصية وضبط جودة الإجابات", "Privacy protection and answer-quality controls"),
    ],
    tech: ["Python", "LLM APIs", "Vector DB", "FastAPI"],
    faqs: [
      {
        q: l("هل بياناتنا آمنة؟", "Is our data safe?"),
        a: l(
          "نحدّد مع الفريق ما يُرسل إلى النماذج وما يبقى داخل بنيتك، ونوثّق ذلك قبل البدء.",
          "We agree with your team on what is sent to models and what stays in your infrastructure, and document it before starting.",
        ),
      },
    ],
  },
  {
    slug: "automation",
    icon: "automation",
    title: l("الأتمتة", "Automation"),
    summary: l(
      "نحوّل المهام اليدوية المتكررة إلى عمليات آلية تقلل الأخطاء وتوفر ساعات العمل.",
      "We turn repetitive manual tasks into automated workflows that cut errors and save hours.",
    ),
    description: l(
      "نحلل سير العمل لديك ونحدد ما يستحق الأتمتة، ثم نبني تكاملات وتدفقات موثوقة بين أنظمتك.",
      "We analyse your workflow, identify what is worth automating, then build reliable integrations between your systems.",
    ),
    features: [
      l("تكامل بين الأنظمة عبر واجهات API", "System-to-system integration through APIs"),
      l("تقارير وفواتير تُولَّد تلقائياً", "Automatically generated reports and invoices"),
      l("تنبيهات ومراقبة للعمليات", "Alerts and process monitoring"),
    ],
    tech: ["Node.js", "Python", "n8n", "Webhooks"],
    faqs: [
      {
        q: l("كيف أعرف ما يستحق الأتمتة؟", "How do I know what is worth automating?"),
        a: l(
          "نقيس تكرار المهمة ووقتها وأخطاءها، ونرتّبها حسب العائد المتوقع.",
          "We measure a task's frequency, time and error rate, and rank it by expected return.",
        ),
      },
    ],
  },
  {
    slug: "tech-consulting",
    icon: "consulting",
    title: l("الاستشارات التقنية", "Technical Consulting"),
    summary: l(
      "مراجعة معمارية واختيار تقنيات وخطة تنفيذ واضحة قبل أن تستثمر في البناء.",
      "Architecture review, technology selection and a clear delivery plan before you invest in building.",
    ),
    description: l(
      "نساعدك على اتخاذ قرارات تقنية سليمة: ماذا تبني، وبأي أدوات، وبأي ترتيب، وبأي ميزانية.",
      "We help you make sound technical decisions: what to build, with which tools, in what order and on what budget.",
    ),
    features: [
      l("تقييم الأنظمة القائمة وتحديد المخاطر", "Assessment of existing systems and risk identification"),
      l("خريطة طريق تقنية مرحلية", "A phased technical roadmap"),
      l("تقدير واقعي للكلفة والوقت", "Realistic cost and time estimates"),
    ],
    tech: ["Architecture", "Cloud", "Security", "DevOps"],
    faqs: [
      {
        q: l("هل تقدمون جلسة استشارية أولية؟", "Do you offer an initial consultation?"),
        a: l(
          "نعم، أرسل طلب عرض سعر وسنحدد معك موعداً لجلسة تعارف.",
          "Yes. Send a quote request and we will schedule an introductory session with you.",
        ),
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "clinic-management",
    serviceSlug: "systems-erp",
    title: l("نظام إدارة عيادات", "Clinic Management System"),
    sector: l("الرعاية الصحية", "Healthcare"),
    summary: l(
      "نظام مكتبي يعمل دون اتصال لإدارة المواعيد والملفات والفواتير في العيادات.",
      "An offline-capable desktop system for appointments, records and billing in clinics.",
    ),
    challenge: l(
      "عيادات تعمل بإنترنت غير مستقر وتدير سجلاتها يدوياً.",
      "Clinics with unstable internet managing their records by hand.",
    ),
    solution: l(
      "تطبيق مكتبي يحفظ البيانات محلياً ويزامنها عند توفر الاتصال، مع تقارير يومية.",
      "A desktop app that stores data locally and syncs when connectivity returns, with daily reports.",
    ),
    results: [
      l("تقليص زمن تسجيل المريض بنسبة كبيرة", "Much shorter patient check-in time"),
      l("لا فقدان بيانات عند انقطاع الإنترنت", "No data loss during outages"),
    ],
    tech: ["Flutter Desktop", "SQLite", "Laravel"],
    year: 2026,
  },
  {
    slug: "ecommerce-platform",
    serviceSlug: "web-mobile",
    title: l("منصة تجارة إلكترونية", "E-commerce Platform"),
    sector: l("التجارة", "Retail"),
    summary: l(
      "تطبيق للعملاء وتطبيق إدارة منفصل لمتجر إلكتروني محلي.",
      "A customer app and a separate admin app for a local online store.",
    ),
    challenge: l(
      "الحاجة لإطلاق سريع بميزانية محدودة مع إمكانية التوسع لاحقاً.",
      "A need for a fast launch on a limited budget with room to grow.",
    ),
    solution: l(
      "إطلاق على مراحل: نسخة أولى أساسية ثم إضافة الدفع والتتبع والعروض تدريجياً.",
      "A phased launch: a lean first release, then payments, tracking and promotions added step by step.",
    ),
    results: [
      l("إطلاق النسخة الأولى خلال أسابيع", "First release shipped within weeks"),
      l("لوحة إدارة تُحدّث المنتجات والطلبات لحظياً", "An admin panel that updates products and orders in real time"),
    ],
    tech: ["Flutter", "Supabase"],
    year: 2026,
  },
  {
    slug: "real-estate-platform",
    serviceSlug: "web-mobile",
    title: l("منصة عقارات للوسطاء", "Real Estate Platform for Agents"),
    sector: l("العقارات", "Real estate"),
    summary: l(
      "منصة تربط الوسطاء بالعملاء مع أدوات لإدارة العروض والمتابعة.",
      "A platform connecting agents with clients, with tools for managing listings and follow-ups.",
    ),
    challenge: l(
      "عروض مبعثرة بين قنوات متعددة وصعوبة متابعة العملاء.",
      "Listings scattered across channels and difficulty following up with clients.",
    ),
    solution: l(
      "منصة مركزية بمزايا للوسطاء وبحث متقدم وإشعارات.",
      "A central platform with agent features, advanced search and notifications.",
    ),
    results: [
      l("تجربة بحث أسرع للعملاء", "A faster search experience for clients"),
      l("متابعة أوضح للعروض والطلبات", "Clearer tracking of listings and enquiries"),
    ],
    tech: ["Flutter", "Supabase", "Next.js"],
    year: 2026,
  },
  {
    slug: "document-assistant",
    serviceSlug: "artificial-intelligence",
    title: l("مساعد ذكي للمستندات", "AI Document Assistant"),
    sector: l("الخدمات المؤسسية", "Corporate services"),
    summary: l(
      "مساعد يجيب عن أسئلة الموظفين من أدلة الإجراءات الداخلية.",
      "An assistant that answers staff questions from internal procedure manuals.",
    ),
    challenge: l(
      "موظفون يقضون وقتاً طويلاً في البحث داخل مستندات ضخمة.",
      "Staff spending long hours searching large document sets.",
    ),
    solution: l(
      "بحث دلالي مع إجابات مرفقة بمصدرها داخل المستند.",
      "Semantic search with answers linked to their source passage.",
    ),
    results: [
      l("إجابات مرجعية قابلة للتحقق", "Verifiable, source-backed answers"),
      l("تقليل أسئلة الدعم الداخلي المتكررة", "Fewer repetitive internal support questions"),
    ],
    tech: ["Python", "LLM APIs", "Vector DB"],
    year: 2026,
  },
];

const posts: Post[] = [
  {
    slug: "choosing-erp-modules",
    title: l("من أين تبدأ عند بناء نظام ERP؟", "Where to Start When Building an ERP"),
    excerpt: l(
      "ترتيب الوحدات الصحيح يوفر أشهراً من العمل. إليك طريقة بسيطة لاختيار البداية.",
      "The right module order saves months of work. Here is a simple way to choose your starting point.",
    ),
    category: "software",
    tags: ["erp", "planning"],
    date: "2026-11-10",
    blocks: [
      { type: "p", text: l(
        "أكبر خطأ في مشاريع ERP هو محاولة بناء كل شيء دفعة واحدة. النتيجة نظام متأخر لا يستخدمه أحد.",
        "The biggest mistake in ERP projects is trying to build everything at once. The result is a late system nobody uses.") },
      { type: "h2", text: l("ابدأ بالألم الأكبر", "Start with the biggest pain") },
      { type: "p", text: l(
        "اسأل فرقك: أي عملية تستهلك أكثر وقت وتسبب أكثر أخطاء؟ هذه هي وحدتك الأولى.",
        "Ask your teams which process burns the most time and causes the most errors. That is your first module.") },
      { type: "h2", text: l("اختر ترتيباً منطقياً", "Pick a logical order") },
      { type: "ul", items: [
        l("الأساسيات: المستخدمون والصلاحيات والبيانات المرجعية", "Foundations: users, permissions and master data"),
        l("العمليات اليومية: المبيعات والمخزون", "Daily operations: sales and inventory"),
        l("المالية والتقارير", "Finance and reporting"),
      ] },
    ],
  },
  {
    slug: "ai-for-small-business",
    title: l("ثلاث حالات استخدام للذكاء الاصطناعي في شركة صغيرة", "Three AI Use Cases for a Small Business"),
    excerpt: l(
      "لا تحتاج ميزانية ضخمة. هذه ثلاث تطبيقات واقعية تُظهر عائداً سريعاً.",
      "You do not need a huge budget. Here are three realistic applications that show quick returns.",
    ),
    category: "ai",
    tags: ["ai", "small-business"],
    date: "2026-10-28",
    blocks: [
      { type: "p", text: l(
        "الذكاء الاصطناعي ليس حكراً على الشركات الكبرى. المفتاح هو اختيار مهمة محددة وقياس نتيجتها.",
        "AI is not only for large companies. The key is to pick a specific task and measure its result.") },
      { type: "h2", text: l("حالات الاستخدام", "The use cases") },
      { type: "ul", items: [
        l("الرد الأولي على أسئلة العملاء المتكررة", "First-line replies to repeated customer questions"),
        l("قراءة الفواتير والمستندات وإدخال بياناتها", "Reading invoices and documents and entering their data"),
        l("تلخيص الاجتماعات واستخراج المهام", "Summarising meetings and extracting action items"),
      ] },
      { type: "p", text: l(
        "ابدأ بواحدة، وقِس الوقت الموفَّر، ثم قرّر إن كان التوسع مجدياً.",
        "Start with one, measure the time saved, then decide whether to expand.") },
    ],
  },
  {
    slug: "offline-first-apps",
    title: l("لماذا تحتاج تطبيقاتك للعمل دون اتصال؟", "Why Your Apps Should Work Offline"),
    excerpt: l(
      "في الأسواق ذات الإنترنت غير المستقر، العمل دون اتصال ميزة أساسية لا كمالية.",
      "In markets with unstable internet, offline support is a core feature, not a luxury.",
    ),
    category: "software",
    tags: ["mobile", "offline"],
    date: "2026-10-12",
    blocks: [
      { type: "p", text: l(
        "حين ينقطع الإنترنت يتوقف العمل، إلا إذا صُمّم التطبيق ليتحمّل ذلك.",
        "When the internet drops, work stops, unless the app was designed to cope.") },
      { type: "h2", text: l("المبدأ", "The principle") },
      { type: "p", text: l(
        "تُحفظ البيانات محلياً أولاً، ثم تُزامَن في الخلفية عند عودة الاتصال، مع قواعد واضحة لحل التعارضات.",
        "Data is saved locally first, then synced in the background when connectivity returns, with clear rules for resolving conflicts.") },
    ],
  },
  {
    slug: "what-to-automate",
    title: l("كيف تحدد المهام التي تستحق الأتمتة؟", "How to Decide What to Automate"),
    excerpt: l(
      "ليست كل مهمة متكررة تستحق أتمتة. معيار بسيط لاتخاذ القرار.",
      "Not every repetitive task deserves automation. A simple rule for deciding.",
    ),
    category: "automation",
    tags: ["automation", "productivity"],
    date: "2026-09-30",
    blocks: [
      { type: "p", text: l(
        "قبل بناء أي أتمتة، اضرب عدد مرات تنفيذ المهمة في وقتها وكلفة أخطائها.",
        "Before building any automation, multiply how often a task runs by its duration and the cost of its errors.") },
      { type: "ul", items: [
        l("مهام تتكرر يومياً وتتبع قواعد ثابتة: مرشحة قوية", "Daily tasks following fixed rules: strong candidates"),
        l("مهام تحتاج حكماً بشرياً: تُترك أو تُساعَد جزئياً", "Tasks needing human judgement: leave or assist partially"),
      ] },
    ],
  },
];

export const postsData = posts;

export const jobs: Job[] = [
  {
    slug: "flutter-developer",
    title: l("مطوّر Flutter", "Flutter Developer"),
    department: l("الهندسة", "Engineering"),
    type: l("دوام كامل", "Full-time"),
    location: l("عن بُعد", "Remote"),
    summary: l(
      "انضم إلى فريقنا لبناء تطبيقات موبايل وحاسوب لعملاء متنوعين.",
      "Join our team building mobile and desktop apps for a range of clients.",
    ),
    responsibilities: [
      l("بناء واجهات وميزات بجودة عالية", "Build high-quality interfaces and features"),
      l("العمل مع الواجهات الخلفية عبر REST", "Work with back ends over REST"),
      l("كتابة اختبارات ومراجعة الكود", "Write tests and review code"),
    ],
    requirements: [
      l("خبرة سنتين على الأقل في Flutter وDart", "At least two years of Flutter and Dart"),
      l("معرفة بإدارة الحالة وبنية التطبيقات", "Knowledge of state management and app architecture"),
      l("قدرة على العمل ضمن فريق والتواصل بوضوح", "Able to work in a team and communicate clearly"),
    ],
    postedAt: "2026-11-15",
  },
  {
    slug: "backend-developer",
    title: l("مطوّر خلفية (ASP.NET)", "Back-end Developer (ASP.NET)"),
    department: l("الهندسة", "Engineering"),
    type: l("دوام كامل", "Full-time"),
    location: l("عن بُعد", "Remote"),
    summary: l(
      "ابنِ واجهات برمجية وقواعد بيانات لأنظمة الشركات.",
      "Build APIs and databases for business systems.",
    ),
    responsibilities: [
      l("تصميم واجهات API وقواعد بيانات PostgreSQL", "Design APIs and PostgreSQL databases"),
      l("ضمان الأمان والأداء", "Ensure security and performance"),
    ],
    requirements: [
      l("خبرة في ASP.NET Core وEntity Framework", "Experience with ASP.NET Core and Entity Framework"),
      l("فهم جيد لتصميم قواعد البيانات", "A solid grasp of database design"),
    ],
    postedAt: "2026-11-12",
  },
  {
    slug: "ui-designer",
    title: l("مصمم واجهات UI/UX", "UI/UX Designer"),
    department: l("التصميم", "Design"),
    type: l("دوام جزئي", "Part-time"),
    location: l("عن بُعد", "Remote"),
    summary: l(
      "صمّم تجارب عربية وإنجليزية واضحة وجذابة.",
      "Design clear, appealing Arabic and English experiences.",
    ),
    responsibilities: [
      l("إعداد Wireframes وتصاميم Figma", "Produce wireframes and Figma designs"),
      l("بناء وصيانة نظام التصميم", "Build and maintain the design system"),
    ],
    requirements: [
      l("محفظة أعمال تتضمن واجهات RTL", "A portfolio that includes RTL interfaces"),
      l("إتقان Figma", "Figma proficiency"),
    ],
    postedAt: "2026-11-05",
  },
];

export const team: TeamMember[] = [
  { id: "ceo", role: l("الإدارة والرؤية", "Management & Vision"), bio: l("يقود الاتجاه الاستراتيجي وعلاقات العملاء.", "Leads strategy and client relationships.") },
  { id: "cto", role: l("القيادة التقنية", "Technical Leadership"), bio: l("يشرف على المعمارية وجودة التسليم.", "Oversees architecture and delivery quality.") },
  { id: "mobile", role: l("تطوير التطبيقات", "App Development"), bio: l("يبني تطبيقات الموبايل والحاسوب.", "Builds mobile and desktop apps.") },
  { id: "ai", role: l("الذكاء الاصطناعي", "AI Engineering"), bio: l("يدمج النماذج في المنتجات والعمليات.", "Integrates models into products and workflows.") },
];

export const timeline: TimelineItem[] = [
  { year: "2024", title: l("الفكرة", "The idea"), text: l("بدأنا كفريق صغير يؤمن بأن البرمجيات الجيدة تغيّر طريقة العمل.", "We started as a small team that believes good software changes how people work.") },
  { year: "2025", title: l("أول المشاريع", "First projects"), text: l("سلّمنا أنظمة وتطبيقات لعملاء في عدة قطاعات.", "We delivered systems and apps for clients in several sectors.") },
  { year: "2026", title: l("الذكاء الاصطناعي", "Adding AI"), text: l("أضفنا حلول الذكاء الاصطناعي والأتمتة إلى خدماتنا.", "We added AI and automation solutions to our services.") },
  { year: "2027", title: l("التوسع", "Growing"), text: l("نخطط لتوسيع الفريق والمنتجات الجاهزة.", "We plan to grow the team and our ready-made products.") },
];

/** نماذج تجريبية فقط: استبدلها بآراء حقيقية موافَق على نشرها. */
export const testimonials: Testimonial[] = [
  { id: "t1", text: l("فهموا طريقة عملنا بسرعة وسلّموا نظاماً يناسبنا فعلاً.", "They understood how we work quickly and delivered a system that truly fits."), author: l("مدير عمليات، قطاع صحي", "Operations manager, healthcare") },
  { id: "t2", text: l("التواصل واضح والتسليم على مراحل ساعدنا على الإطلاق مبكراً.", "Clear communication and phased delivery helped us launch early."), author: l("مؤسس متجر إلكتروني", "Online store founder") },
  { id: "t3", text: l("وفّر لنا المساعد الذكي ساعات بحث أسبوعياً.", "The smart assistant saves us hours of searching every week."), author: l("مدير موارد بشرية", "HR manager") },
];

export const generalFaqs: Faq[] = [
  { q: l("ما أنواع المشاريع التي تنفّذونها؟", "What kinds of projects do you take on?"), a: l("أنظمة إدارة، تطبيقات ويب وموبايل، حلول ذكاء اصطناعي، وأتمتة العمليات.", "Management systems, web and mobile apps, AI solutions and process automation.") },
  { q: l("كيف يبدأ التعاون معكم؟", "How do we start working together?"), a: l("أرسل طلب عرض سعر، نراجعه خلال أيام عمل قليلة ونحدد معك جلسة لفهم المتطلبات.", "Send a quote request. We review it within a few working days and book a session to understand your needs.") },
  { q: l("هل تقدمون دعماً بعد التسليم؟", "Do you offer support after delivery?"), a: l("نعم، نقدم صيانة ودعماً وفق اتفاق واضح بعد الإطلاق.", "Yes. We provide maintenance and support under a clear agreement after launch.") },
  { q: l("بأي لغات تعملون؟", "Which languages do you work in?"), a: l("نعمل بالعربية والإنجليزية ونبني منتجات ثنائية اللغة.", "We work in Arabic and English and build bilingual products.") },
];

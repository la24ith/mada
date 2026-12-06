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
    slug: "dukkan",
    serviceSlug: "web-mobile",
    category: "e-commerce",
    title: l("دكان", "Dukkan"),
    summary: l("منصة تجارة إلكترونية متكاملة مصممة للسوق السوري، تتكوّن من تطبيق زبائن بـ 17 شاشة كاملة مع كل قواعد العمل (كوبونات، إلغاء طلبات، بحث ذكي، مفضلة، تقييمات) ولوحة تحكم أدمن مستقلة لإدارة المتجر بالكامل، من الطلبات والمنتجات وصولاً لرسوم التوصيل لكل محافظة سورية.", "A complete e-commerce platform designed for the Syrian market: a customer app with 17 full screens and all business rules (coupons, order cancellation, smart search, favourites, ratings) plus a standalone admin dashboard to run the whole store, from orders and products to delivery fees for each Syrian governorate."),
    highlights: [
      l("تطبيقان مستقلان: تطبيق الزبون (17 شاشة) ولوحة تحكم الأدمن (5 تبويبات)", "Two standalone apps: the customer app (17 screens) and the admin dashboard (5 tabs)"),
      l("بحث ذكي يتحمل الأخطاء الإملائية عبر pg_trgm مع فلاتر متقدمة وتحميل لا نهائي", "Typo-tolerant smart search using pg_trgm, with advanced filters and infinite loading"),
      l("نظام طلبات محمي بـ RPCs، لا تحديث مباشر على قاعدة البيانات من التطبيق", "Order system protected by RPCs, with no direct database updates from the app"),
      l("كوبونات خصم ذكية (نسبة أو مبلغ ثابت) مع منع الاستخدام المكرر على مستوى السيرفر", "Smart discount coupons (percentage or fixed amount) with duplicate-use prevention on the server"),
      l("إلغاء الطلب خلال 15 دقيقة مع إعادة المخزون والكوبون تلقائياً في transaction واحدة", "Order cancellation within 15 minutes, restoring stock and the coupon automatically in a single transaction"),
      l("وضع الزائر مع دمج السلة عند تسجيل الدخول", "Guest mode with cart merging on sign-in"),
      l("رفع الصور مع ضغط تلقائي إلى Supabase Storage", "Image upload with automatic compression to Supabase Storage"),
      l("رسوم توصيل مستقلة لكل محافظة من المحافظات السورية الـ 14", "Separate delivery fees for each of the 14 Syrian governorates"),
    ],
    tech: ["Flutter", "Supabase", "PostgreSQL", "BLoC", "Supabase Storage"],
    architecture: "Clean Architecture",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1786265830/logo_l1ajja.png",
    media: [
      "https://res.cloudinary.com/olhrhert/video/upload/v1786265245/%D8%AF%D9%83%D8%A7%D9%86_h3yd7q.mp4",
    ],
  },
  {
    slug: "akare-app",
    serviceSlug: "web-mobile",
    category: "real-estate",
    title: l("تطبيق عقار", "Akare App"),
    summary: l("تطبيق عقارات شامل لتصفح العقارات المتاحة للبيع والإيجار والبحث عنها، مع خرائط تفاعلية حقيقية وتواصل مباشر مع الوكلاء العقاريين، ومزايا ذكية تسهّل على المستخدم اتخاذ قرار الشراء بثقة.", "A full real-estate app for browsing and searching properties for sale and rent, with real interactive maps, direct contact with agents, and smart features that help users make buying decisions with confidence."),
    highlights: [
      l("بحث وفلترة متقدمة (المدينة، النوع، السعر، عدد الغرف)", "Advanced search and filtering (city, type, price, number of rooms)"),
      l("خريطة تفاعلية حقيقية لموقع كل عقار", "A real interactive map for each property's location"),
      l("مقارنة حتى 4 عقارات جنباً إلى جنب", "Compare up to 4 properties side by side"),
      l("تايم لاين لتاريخ تغيّر أسعار العقار", "A timeline of the property's price changes"),
      l("تواصل مباشر مع الوكيل (اتصال وواتساب)", "Direct contact with the agent (call and WhatsApp)"),
      l("مشاركة العقار كبطاقة تصميم احترافية أو رمز QR", "Share a property as a designed card or a QR code"),
      l("قائمة المفضلة وحفظ العقارات المهمة", "Favourites list to save important properties"),
      l("عرض آخر البيانات دون الحاجة للإنترنت (Offline-First)", "Latest data available without internet (Offline-First)"),
    ],
    tech: ["Flutter", "Supabase", "PostgreSQL", "BLoC", "REST API"],
    architecture: "Clean Architecture",
    github: "https://github.com/la24ith/akare",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1784200252/app_icon1_j39mdp.png",
    media: [
      "https://res.cloudinary.com/olhrhert/video/upload/v1784200035/%D9%81%D9%8A%D8%AF%D9%8A%D9%88_%D8%AA%D8%B7%D8%A8%D9%8A%D9%82_%D8%B9%D9%82%D8%A7%D8%B1%D9%8A_%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AE%D8%AF%D9%85_ujnumg.mp4",
    ],
  },
  {
    slug: "clinic-app",
    serviceSlug: "web-mobile",
    category: "health",
    title: l("تطبيق عيادتي", "Ayadati Clinic App"),
    summary: l("تطبيق لإدارة العيادة الطبية بشكل كامل وتسهيل عملية تسجيل المرضى ودخولهم، مع ميزات متعددة تسرّع العمل اليومي.", "An app that fully manages a medical clinic and simplifies patient registration and check-in, with many features that speed up daily work."),
    highlights: [
      l("إضافة مرضى", "Add patients"),
      l("تسجيل مواعيد", "Schedule appointments"),
      l("ملف طبي شامل", "Comprehensive medical file"),
      l("قائمة انتظار ذكية", "Smart waiting list"),
      l("طباعة ملف طبي", "Print medical files"),
      l("اختصارات سريعة", "Quick shortcuts"),
    ],
    tech: ["Flutter", "SQL", "BLoC", "REST API"],
    architecture: "Clean Architecture",
    github: "https://github.com/la24ith/clinic_app",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1783594167/logo_mu_clinc_t74jo1.png",
    media: [
      "https://res.cloudinary.com/olhrhert/video/upload/v1783593573/%D8%AA%D8%B7%D8%A8%D9%8A%D9%82_%D8%B9%D9%8A%D8%A7%D8%AF%D8%AA%D9%8A_kwxd7j.mp4",
    ],
  },
  {
    slug: "joy-of-change",
    serviceSlug: "web-mobile",
    category: "health",
    title: l("تطبيق متعة التغيير", "Joy of Change App"),
    summary: l("تطبيق نظام صحي متكامل لتتبع الوزن ومراقبة النتائج والالتزام لحظة بلحظة.", "An integrated health-programme app for tracking weight, monitoring results and staying on plan moment by moment."),
    highlights: [
      l("متابعة الوزن", "Weight tracking"),
      l("أنظمة صحية مناسبة", "Suitable health programmes"),
      l("تخزين محلي للبيانات (Hive)", "Local data storage (Hive)"),
      l("متابعة الالتزام", "Adherence tracking"),
    ],
    tech: ["Flutter", "Hive", "BLoC", "REST API"],
    architecture: "Clean Architecture",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1783595785/photo_1_2026-07-08_11-51-05-removebg-preview_g3kb7j.png",
    media: [
      "https://res.cloudinary.com/olhrhert/video/upload/v1783596311/AQNXTg8diwHX4qDIM8nA753CyP0uPfQkz4Tq2h_3S9E4n7p1OGLPDKjNr5TagQG_z379sv.mp4",
    ],
  },
  {
    slug: "akare-agent",
    serviceSlug: "web-mobile",
    category: "real-estate",
    title: l("تطبيق الوكيل العقاري", "Real Estate Agent App"),
    summary: l("تطبيق موبايل مخصص للوكلاء العقاريين لإدارة عقاراتهم المعروضة، ومتابعة طلبات العملاء والمعاينات، والتواصل المباشر مع العملاء المهتمين بكل سهولة.", "A mobile app for real-estate agents to manage their listed properties, follow client requests and viewings, and talk directly to interested clients with ease."),
    highlights: [
      l("إضافة وإدارة العقارات الخاصة بالوكيل", "Add and manage the agent's own properties"),
      l("متابعة طلبات المعاينة والحجز", "Follow viewing and booking requests"),
      l("الدردشة المباشرة مع العملاء", "Live chat with clients"),
      l("إشعارات فورية للطلبات الجديدة", "Instant notifications for new requests"),
      l("ملف تعريفي للوكيل (تقييمات وسجل مبيعات)", "Agent profile (ratings and sales record)"),
      l("تقارير أداء العقارات المعروضة", "Performance reports for listed properties"),
    ],
    tech: ["Flutter", "SQL", "BLoC", "REST API"],
    architecture: "Clean Architecture",
    github: "https://github.com/la24ith/akare",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1784384344/2_beefub.png",
    media: [
      "https://res.cloudinary.com/olhrhert/video/upload/v1784383457/video_2026-07-18_16-58-38_uxse6o.mp4",
    ],
  },
  {
    slug: "akare-admin",
    serviceSlug: "systems-erp",
    category: "admin",
    title: l("لوحة تحكم عقار", "Akare Admin Dashboard"),
    summary: l("لوحة تحكم ويب لإدارة تطبيق عقار بشكل كامل، تتيح للأدمن إضافة العقارات وتعديلها، وإدارة المستخدمين والوكلاء، ومتابعة الطلبات والحجوزات، وعرض إحصائيات وتقارير تفصيلية عن الأداء.", "A web dashboard that fully manages the Akare app: admins add and edit properties, manage users and agents, follow requests and bookings, and view detailed performance statistics and reports."),
    highlights: [
      l("إدارة العقارات (إضافة، تعديل، حذف)", "Property management (add, edit, delete)"),
      l("إدارة المستخدمين والوكلاء العقاريين", "User and real-estate agent management"),
      l("متابعة الطلبات والحجوزات", "Follow requests and bookings"),
      l("لوحة إحصائيات ورسوم بيانية", "Statistics dashboard and charts"),
      l("نظام صلاحيات متعدد المستويات", "Multi-level permission system"),
      l("بحث وفلترة متقدمة", "Advanced search and filtering"),
    ],
    tech: ["Flutter", "Supabase", "PostgreSQL", "BLoC", "REST API"],
    architecture: "Clean Architecture",
    github: "https://github.com/la24ith/admin_web_akare",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1784200252/app_icon1_j39mdp.png",
    media: [
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209502/chrome_SycMeB6i8R_n52hyq.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209502/chrome_zubVdHZbfp_frhodf.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209502/chrome_hGsenG8Jwp_cz1rgo.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209502/chrome_bMHmMBXBaz_wcxcya.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209501/chrome_nE0Qs1CKaj_frcy91.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209501/chrome_Nc2xlaX5iR_jiagjm.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1784209501/chrome_r2Htgs08qI_asfdjk.png",
    ],
  },
  {
    slug: "dukkan-admin",
    serviceSlug: "systems-erp",
    category: "admin",
    title: l("دكان: لوحة تحكم الأدمن", "Dukkan Admin App"),
    summary: l("تطبيق موبايل احترافي (Android وiOS) لإدارة المتجر الإلكتروني بالكامل، يتيح للأدمن متابعة الطلبات وتحديث حالتها، وإدارة المنتجات والتصنيفات مع رفع الصور، وإنشاء كوبونات الخصم، وضبط رسوم التوصيل لكل محافظة، مع حماية كاملة تمنع أي دخول غير مصرح به.", "A professional mobile app (Android and iOS) that runs the online store: admins follow orders and update their status, manage products and categories with image upload, create discount coupons and set delivery fees per governorate, with full protection against unauthorised access."),
    highlights: [
      l("إدارة الطلبات مع فلتر الحالة والبحث، وتحديث الحالة بالتسلسل الصحيح فقط عبر RPC", "Order management with status filter and search, updating status only in the correct sequence via RPC"),
      l("timeline كامل لكل طلب مع بيانات الزبون والعنوان والمنتجات والمبالغ", "A full timeline for every order with customer, address, products and amounts"),
      l("إضافة وتعديل المنتجات مع رفع صور مضغوطة تلقائياً (flutter_image_compress)", "Add and edit products with automatically compressed images (flutter_image_compress)"),
      l("إدارة التصنيفات مع ترتيب قابل للتعديل وتفعيل/إخفاء من الواجهة", "Category management with editable ordering and show/hide from the storefront"),
      l("كوبونات ذكية بنسبة أو مبلغ ثابت مع حد استخدامات وتاريخ انتهاء", "Smart coupons, percentage or fixed amount, with usage limits and expiry dates"),
      l("رسوم توصيل لكل محافظة مع فلترة المحافظات المضافة مسبقاً", "Delivery fees per governorate, filtering out those already added"),
      l("أمان متعدد الطبقات: فحص role=admin بعد تسجيل الدخول مباشرة وعند كل Splash", "Layered security: role=admin check right after sign-in and on every splash"),
      l("Supabase Storage منظّم بمجلدات مع policies خاصة بالأدمن فقط", "Supabase Storage organised in folders with admin-only policies"),
    ],
    tech: ["Flutter", "Supabase", "PostgreSQL", "BLoC", "Supabase Storage"],
    architecture: "Clean Architecture",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1786265830/logo_l1ajja.png",
    media: [
      "https://res.cloudinary.com/olhrhert/video/upload/v1786265244/%D8%A7%D8%AF%D9%85%D9%86_%D8%AF%D9%83%D8%A7%D9%86_jmdwqv.mp4",
    ],
  },
  {
    slug: "health-admin-dashboard",
    serviceSlug: "systems-erp",
    category: "admin",
    title: l("لوحة تحكم نظام صحي", "Health System Dashboard"),
    summary: l("لوحة تحكم شاملة لإدارة البرامج الصحية والمستخدمين مع طباعة تقارير مفصلة.", "A comprehensive dashboard for managing health programmes and users, with detailed printable reports."),
    highlights: [
      l("إدارة المستخدمين والبرامج الصحية", "User and health-programme management"),
      l("طباعة تقارير مفصلة", "Detailed printable reports"),
      l("لوحة إحصائيات متقدمة", "Advanced statistics dashboard"),
      l("نظام صلاحيات متعدد المستويات", "Multi-level permission system"),
    ],
    tech: ["Flutter", "Laravel", "BLoC", "REST API"],
    architecture: "Clean Architecture",
    cover: "https://res.cloudinary.com/olhrhert/image/upload/v1783605586/%D9%84%D9%88%D8%BA%D9%88_%D9%84%D9%88%D8%AD%D8%A9_%D8%A7%D9%84%D8%AA%D8%AD%D9%83%D9%85_rkcky6.png",
    media: [
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581543/standing-iphone-mockup_s6ri1n.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581541/standing-iphone-mockup_1_stimd7.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581542/standing-iphone-mockup_2_d69dxp.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581542/standing-iphone-mockup_3_tl4srw.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581539/standing-iphone-mockup_4_a37ha9.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581536/standing-iphone-mockup_5_snshiz.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581530/standing-iphone-mockup_6_ymz6ri.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581535/standing-iphone-mockup_7_d3v8y6.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581533/standing-iphone-mockup_8_qou0tr.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581537/standing-iphone-mockup_9_vvnnus.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581531/standing-iphone-mockup_10_fl7dau.png",
      "https://res.cloudinary.com/olhrhert/image/upload/v1783581538/standing-iphone-mockup_11_gt3g30.png",
    ],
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
  { id: "laith-kallash", name: l("المهندس ليث كلش", "Eng. Laith Kallash") },
  { id: "laith-almustafa", name: l("المهندس ليث المصطفى", "Eng. Laith Al-Mustafa") },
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

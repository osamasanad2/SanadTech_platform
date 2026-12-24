/* ============================================
   SANAD — Digital · Engineering · Design
   Bilingual · Theme · Scalable Architecture
   ============================================ */
(function () {
  'use strict';

  /* ==========================================
     DATA LAYER — قابل للتوسع بإضافة عناصر جديدة
     ========================================== */
  const DATA = {

    // إحصائيات الهيرو
    stats: [
      { key: 'stats.1', count: 7, suffix: '+' },
      { key: 'stats.2', count: 360, suffix: '°' },
      { key: 'stats.3', count: null, text: true }
    ],

    // الخدمات — البرمجة والتصميم الجرافيكي فقط
    services: [
      {
        id: 'tech', color: '#2ed4c7', en: 'SANAD WEB',
        i18nKey: 'services.cards.tech',
        items: ['services.cards.tech_l1','services.cards.tech_l2','services.cards.tech_l3','services.cards.tech_l4']
      },
      {
        id: 'mobile', color: '#38bdf8', en: 'SANAD MOBILE',
        i18nKey: 'services.cards.mobile',
        items: ['services.cards.mobile_l1','services.cards.mobile_l2','services.cards.mobile_l3','services.cards.mobile_l4']
      },
      {
        id: 'design', color: '#5DCAA5', en: 'SANAD GRAPHIC',
        i18nKey: 'services.cards.design',
        items: ['services.cards.design_l1','services.cards.design_l2','services.cards.design_l3','services.cards.design_l4']
      },
      {
        id: 'full', color: '#FFFFFF', en: 'FULL PACKAGE',
        i18nKey: 'services.cards.full',
        full: true,
        items: []
      }
    ],

    // لماذا سند
    why: [
      { icon: 'fa-medal', i18nKey: 'why.cards.0' },
      { icon: 'fa-handshake', i18nKey: 'why.cards.1' },
      { icon: 'fa-microchip', i18nKey: 'why.cards.2' }
    ],

    // خطوات العمل
    process: [
      { num: '01', i18nKey: 'process.steps.0' },
      { num: '02', i18nKey: 'process.steps.1' },
      { num: '03', i18nKey: 'process.steps.2' },
      { num: '04', i18nKey: 'process.steps.3' }
    ],

    // تصنيفات الفلترة
    portfolioFilters: [
      { id: 'all', labelAr: 'الكل', labelEn: 'All' },
      { id: 'web', labelAr: 'منصات ويب', labelEn: 'Web Platforms' },
      { id: 'mobile', labelAr: 'تطبيقات موبايل', labelEn: 'Mobile Apps' },
      { id: 'tools', labelAr: 'أدوات وأنظمة', labelEn: 'Tools & Systems' }
    ],

    // المشاريع الرسمية من البورتفوليو (osama-sanad-portfolio)
    projects: [
      {
        id: 'sanad-academy',
        filter: 'web',
        badge: 'WEB PLATFORM',
        icon: 'fa-graduation-cap',
        image: 'images/previews/sanad-academy.webp',
        titleAr: 'أكاديمية سند — Sanad Academy',
        titleEn: 'Sanad Academy',
        descAr: 'منصة تعليم برمجة عربية متكاملة تضم 7 مسارات (171 درساً)، محرر أكواد تفاعلي داخل المتصفح، اختبارات، وشهادات قابلة للطباعة.',
        descEn: 'Arabic-first programming platform with 7 full courses (171 lessons), in-browser code editors, quizzes, and printable certificates.',
        stack: ['Next.js', 'React', 'TypeScript', 'Django'],
        liveUrl: 'https://osamasanad2.github.io/sanad-academy/ar/',
        repoUrl: 'https://github.com/osamasanad2/sanad-academy'
      },
      {
        id: 'sanad-lingo',
        filter: 'mobile',
        badge: 'MOBILE APP',
        icon: 'fa-mobile-screen-button',
        image: null,
        titleAr: 'سند لينغو — SanadLingo',
        titleEn: 'SanadLingo',
        descAr: 'تطبيق Flutter تفاعلي لتعلم البرمجة بأسلوب اللعب (16 مساراً، 112 درساً، 704 أسئلة) مع نقاط XP ومكافآت وواجهة عربية وإنجليزية.',
        descEn: 'Gamified Flutter app for learning programming across 16 tracks (112 lessons, 704 questions) with XP rewards and bilingual UI.',
        stack: ['Flutter', 'Dart', 'BLoC', 'Firebase'],
        liveUrl: '',
        repoUrl: 'https://github.com/osamasanad2/sanad-lingo'
      },
      {
        id: 'ibrahim-islamic-app',
        filter: 'mobile',
        badge: 'MOBILE APP',
        icon: 'fa-mosque',
        image: null,
        titleAr: 'تطبيق إبراهيم الإسلامي',
        titleEn: 'Ibrahim Islamic App',
        descAr: 'تطبيق Flutter شامل يجمع القرآن الكريم والتفسير ومواقيت الصلاة والأذكار والقبلة وحاسبة الزكاة ومساعد ذكاء اصطناعي يعمل دون إنترنت.',
        descEn: 'Comprehensive Flutter app combining Quran, tafsir, prayer times, azkar, qibla, zakat calculator, and Gemini AI assistant.',
        stack: ['Flutter', 'Dart', 'Gemini AI', 'Firebase'],
        liveUrl: '',
        repoUrl: 'https://github.com/osamasanad2/ibrahim_islamic_app'
      },
      {
        id: 'sanad-islamic-app',
        filter: 'mobile',
        badge: 'ANDROID APP',
        icon: 'fa-moon',
        image: null,
        titleAr: 'تطبيق سند الإسلامي',
        titleEn: 'Sanad Islamic App',
        descAr: 'تطبيق أندرويد أصلي للعبادات اليومية يضم أذكار الصباح والمساء، الورد اليومي، السبحة الإلكترونية، ومواقيت الصلاة وتنبيهات الأذان.',
        descEn: 'Native Android application for daily Islamic practices featuring adhkar, daily wird, tasbeeh, and prayer time notifications.',
        stack: ['Kotlin', 'Jetpack', 'MVVM', 'Room'],
        liveUrl: '',
        repoUrl: 'https://github.com/osamasanad2/Sanad_islamic_app'
      },
      {
        id: 'personal-portfolio',
        filter: 'web',
        badge: 'WEB PLATFORM',
        icon: 'fa-globe',
        image: 'images/previews/portfolio.webp',
        titleAr: 'الموقع الشخصي والبورتفوليو',
        titleEn: 'Personal Portfolio Website',
        descAr: 'موقع شخصي تفاعلي يجمع المشاريع البرمجية ومعرض الأعمال الهندسية والتصميمية مع 10 ثيمات لونية وخلفية شبكية متحركة.',
        descEn: 'Interactive personal website uniting software projects and design portfolio with 10 color palettes and animated network background.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Python'],
        liveUrl: 'https://osamasanad2.github.io/osama-sanad-portfolio/',
        repoUrl: 'https://github.com/osamasanad2/osama-sanad-portfolio'
      },
      {
        id: 'sanad-tech-platform',
        filter: 'web',
        badge: 'WEB PLATFORM',
        icon: 'fa-layer-group',
        image: 'images/previews/sanad-tech.webp',
        titleAr: 'منصة سند تك — Sanad Tech',
        titleEn: 'Sanad Tech Platform',
        descAr: 'منصة ثنائية اللغة لعرض خدمات التقنية والهندسة والتصميم مع حركات GSAP، ربط مباشر بواتساب، ومساعد محادثة ذكي.',
        descEn: 'Bilingual platform presenting technology, engineering, and design services with GSAP animations, WhatsApp integration, and chatbot.',
        stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
        liveUrl: 'https://osamasanad2.github.io/SanadTech_platform/',
        repoUrl: 'https://github.com/osamasanad2/SanadTech_platform'
      },
      {
        id: 'gallery-data-generator',
        filter: 'tools',
        badge: 'AUTOMATION TOOL',
        icon: 'fa-terminal',
        image: null,
        titleAr: 'أداة توليد بيانات المعرض',
        titleEn: 'Gallery Data Generator',
        descAr: 'أداة Python لأتمتة فحص مجلدات المشاريع وتوليد ملفات بيانات المعرض (صور، فيديوهات، ومستندات) تلقائياً بصيغة JavaScript.',
        descEn: 'Python automation utility that scans project asset folders and automatically generates JavaScript gallery data catalogs.',
        stack: ['Python', 'Automation', 'JavaScript'],
        liveUrl: '',
        repoUrl: ''
      }
    ],

    // رقم واتساب للتواصل
    whatsappNumber: '967774561368',

    // آراء العملاء
    testimonials: [
      { nameKey: 'testimonials.0.name', companyKey: 'testimonials.0.company',
        quoteKey: 'testimonials.0.quote', avatar: 'م', avatarColor: '#1E90FF', stars: 5 },
      { nameKey: 'testimonials.1.name', companyKey: 'testimonials.1.company',
        quoteKey: 'testimonials.1.quote', avatar: 'أ', avatarColor: '#5DCAA5', stars: 5 },
      { nameKey: 'testimonials.2.name', companyKey: 'testimonials.2.company',
        quoteKey: 'testimonials.2.quote', avatar: 'س', avatarColor: '#F2A623', stars: 5 }
    ]
  };

  /* ==========================================
     الترجمة (i18n)
     ========================================== */
  const I18N = {
    ar: {
      'meta.title': 'SANAD — سند | برمجة · تصميم جرافيكي',
      'meta.desc': 'SANAD — منصة متخصصة في البرمجة وتطوير التطبيقات والتصميم الجرافيكي. نبني أفكارك… واقعًا.',
      'nav.services': 'الخدمات',
      'nav.portfolio': 'الأعمال',
      'nav.about': 'من نحن',
      'nav.contact': 'تواصل',
      'nav.cta': 'ابدأ مشروعك',
      'hero.title': 'حيث يلتقي الإبداع بالبرمجة',
      'hero.subtitle': 'Where Code Meets Creative Design',
      'hero.desc': 'نحن في <strong>سند</strong> نجمع بين تطوير البرمجيات والتصميم الجرافيكي الاحترافي لنحوّل أفكارك إلى منتجات رقمية وهويات بصرية متكاملة.',
      'hero.btn1': 'اكتشف خدماتنا',
      'hero.btn2': 'تواصل معنا',
      'stats.1': 'مشاريع منجزة',
      'stats.2': 'حلول برمجية وجرافيك',
      'stats.3': 'فريق واحد · من الفكرة للإطلاق',
      'services.subtitle': 'Our Services',
      'services.title': 'خدماتنا',
      'services.cards.tech': 'تطوير الويب والأنظمة',
      'services.cards.tech_l1': 'تطوير المواقع',
      'services.cards.tech_l2': 'متاجر إلكترونية',
      'services.cards.tech_l3': 'أنظمة إدارية',
      'services.cards.tech_l4': 'حلول مخصصة',
      'services.cards.design': 'التصميم الجرافيكي',
      'services.cards.design_l1': 'هويات بصرية',
      'services.cards.design_l2': 'سوشيال ميديا',
      'services.cards.design_l3': 'بروشورات',
      'services.cards.design_l4': 'موشن جرافيك',
      'services.cards.media': 'الإعلام',
      'services.cards.media_l1': 'تصوير إعلاني',
      'services.cards.media_l2': 'مونتاج',
      'services.cards.media_l3': 'Reels / TikTok',
      'services.cards.media_l4': 'فيديو تسويقي',
      'services.cards.arch': 'الهندسة المعمارية',
      'services.cards.arch_l1': 'تصميم معماري',
      'services.cards.arch_l2': 'ديكور داخلي',
      'services.cards.arch_l3': 'مخططات تنفيذية',
      'services.cards.arch_l4': 'BIM',
      'services.cards.eng': 'الهندسة الإنشائية',
      'services.cards.mobile': 'تطوير التطبيقات',
      'services.cards.mobile_l1': 'تطبيقات Flutter',
      'services.cards.mobile_l2': 'تطبيقات iOS',
      'services.cards.mobile_l3': 'تطبيقات أندرويد',
      'services.cards.mobile_l4': 'API وتكامل',
      'services.cards.eng_l1': 'تصميم إنشائي',
      'services.cards.eng_l2': 'إشراف هندسي',
      'services.cards.eng_l3': 'دراسات الجدوى',
      'services.cards.full': 'الحزمة المتكاملة',
      'services.cards.full_desc': 'من الفكرة للتنفيذ — نغطي كل شيء',
      'why.subtitle': 'Why SANAD',
      'why.title': 'لماذا SANAD؟',
      'why.cards.0.title': 'الجودة أولاً',
      'why.cards.0.text': 'نعمل حتى يكون المشروع جاهزاً ليمثّلنا. كل تفصيل صغير يحظى باهتمامنا لأن جودة العمل هي بصمتنا.',
      'why.cards.1.title': 'شراكة حقيقية',
      'why.cards.1.text': 'نستثمر في نجاحك كأنه نجاحنا. نفهم رؤيتك ونعمل كفريق واحد لتحقيق أهدافك.',
      'why.cards.2.title': 'الابتكار المستمر',
      'why.cards.2.text': 'أحدث التقنيات في حلول عملية. نواكب التطور الرقمي لنقدم لك أفضل ما في العالم الحديث.',
      'process.subtitle': 'Our Process',
      'process.title': 'كيف نعمل',
      'process.steps.0.title': 'الاستماع والفهم',
      'process.steps.0.text': 'نبدأ بفهم رؤيتك وأهدافك لنحدد معًا مسار المشروع.',
      'process.steps.1.title': 'التخطيط والاستراتيجية',
      'process.steps.1.text': 'نضع خارطة طريق واضحة ومتكاملة لكل مراحل العمل.',
      'process.steps.2.title': 'التصميم والتطوير',
      'process.steps.2.text': 'ننفذ المشروع بدقة وإبداع مع متابعة مستمرة.',
      'process.steps.3.title': 'التسليم والدعم',
      'process.steps.3.text': 'نسلم المشروع بكامل الوثائق والدعم الفني المستمر.',
      'portfolio.subtitle': 'Our Work',
      'portfolio.title': 'أحدث أعمالنا',
      'portfolio.cta': 'عرض جميع الأعمال',

      'testimonials.subtitle': 'Testimonials',
      'testimonials.title': 'قالوا عنا',
      'testimonials.0.quote': '"فريق SANAD قدّم لنا موقعاً إلكترونياً متكاملاً باحترافية عالية. التزامهم بالمواعيد ودقة التنفيذ كانت مذهلة."',
      'testimonials.0.name': 'م. محمد العنسي',
      'testimonials.0.company': 'شركة العنسي للمقاولات',
      'testimonials.1.quote': '"تصميم الهوية البصرية للمتجر كان أكثر من رائع. حصلنا على إعجاب الجميع بفضل إبداع فريق SANAD DESIGN."',
      'testimonials.1.name': 'أحمد السقاف',
      'testimonials.1.company': 'متجر السقاف للتجارة',
      'testimonials.2.quote': '"ما يميز SANAD هو فهمهم العميق لاحتياجات العملاء. كانوا شركاء حقيقيين في نجاح مشروعنا."',
      'testimonials.2.name': 'سارة الحداد',
      'testimonials.2.company': 'مؤسسة الحداد للتطوير',
      'portfolio.filter.all': 'الكل',
      'portfolio.filter.arch': 'عمارة',
      'portfolio.filter.decor': 'ديكور',
      'portfolio.filter.facad': 'واجهات',
      'portfolio.filter.graphic': 'جرافيك',
      'portfolio.filter.uiux': 'UI/UX',
      'portfolio.filter.software': 'برمجيات',
      'portfolio.project.interior-decor': 'تصميم ديكور داخلي',
      'portfolio.project.villa-design': 'تصميم فيلا سكنية',
      'portfolio.project.facade-design': 'تصميم واجهات',
      'portfolio.project.arch-plans': 'مخططات معمارية',
      'portfolio.project.brand-identity': 'هويات بصرية و brand identity',
      'portfolio.project.ui-design': 'تصميم واجهات تطبيقات',
      'portfolio.project.motion-video': 'موشن جرافيك',
      'portfolio.project.ibrahim-app': 'تطبيق إبراهيم الإسلامي',
      'portfolio.project.portfolio-website': 'موقع أعمال تفاعلي',
      'portfolio.project.gallery-generator': 'أداة توليد البيانات',
      'portfolio.items': 'ملف',
      'portfolio.lightbox.close': 'إغلاق',
      'portfolio.lightbox.of': 'من',
      'portfolio.no_images': 'لا يوجد معرض لهذا المشروع',
      'cta.title': 'جاهز لتحويل فكرتك إلى واقع؟',
      'cta.subtitle': 'فريق SANAD في انتظارك',
      'cta.btn': 'ابدأ الآن',
      'footer.slogan': 'نبني أفكارك… واقعًا',
      'footer.col1.title': 'الشركة',
      'footer.col1.link1': 'من نحن',
      'footer.col1.link2': 'خدماتنا',
      'footer.col1.link3': 'أعمالنا',
      'footer.col2.title': 'الخدمات',
      'footer.col3.title': 'التواصل',
      'footer.col4.title': 'متابعة',
      'modal.title': 'اختر الخدمة المناسبة',
      'modal.subtitle': 'اختر الخدمة التي تريدها وسنرسل طلبك عبر واتساب',
      'modal.back': 'رجوع',
      'modal.send': 'أرسل عبر واتساب',
      'modal.request': 'مرحباً، أنا مهتم بخدمة',
      'footer.copyright': '© 2025 SANAD · جميع الحقوق محفوظة'
    },
    en: {
      'meta.title': 'SANAD — Programming · Graphic Design',
      'meta.desc': 'SANAD — A specialized platform for software development and graphic design. We Build Your Ideas Into Reality.',
      'nav.services': 'Services',
      'nav.portfolio': 'Portfolio',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.cta': 'Start Project',
      'hero.title': 'Where Code Meets Creative Design',
      'hero.subtitle': 'حيث يلتقي الإبداع بالبرمجة',
      'hero.desc': 'At <strong>SANAD</strong>, we combine software engineering with professional graphic design to transform your ideas into complete digital products and brand identities.',
      'hero.btn1': 'Discover Services',
      'hero.btn2': 'Contact Us',
      'stats.1': 'Completed Projects',
      'stats.2': 'Code & Graphic Solutions',
      'stats.3': 'One Team · Idea to Launch',
      'services.subtitle': 'خدماتنا',
      'services.title': 'Our Services',
      'services.cards.tech': 'Web & Systems',
      'services.cards.tech_l1': 'Web Development',
      'services.cards.tech_l2': 'E-commerce',
      'services.cards.tech_l3': 'Management Systems',
      'services.cards.tech_l4': 'Custom Solutions',
      'services.cards.design': 'Design',
      'services.cards.design_l1': 'Brand Identity',
      'services.cards.design_l2': 'Social Media',
      'services.cards.design_l3': 'Brochures',
      'services.cards.design_l4': 'Motion Graphics',
      'services.cards.media': 'Media',
      'services.cards.media_l1': 'Commercial Photography',
      'services.cards.media_l2': 'Editing',
      'services.cards.media_l3': 'Reels / TikTok',
      'services.cards.media_l4': 'Marketing Video',
      'services.cards.arch': 'Architecture',
      'services.cards.arch_l1': 'Architectural Design',
      'services.cards.arch_l2': 'Interior Design',
      'services.cards.arch_l3': 'Execution Plans',
      'services.cards.arch_l4': 'BIM',
      'services.cards.eng': 'Structural Engineering',
      'services.cards.mobile': 'Mobile Development',
      'services.cards.mobile_l1': 'Flutter Apps',
      'services.cards.mobile_l2': 'iOS Apps',
      'services.cards.mobile_l3': 'Android Apps',
      'services.cards.mobile_l4': 'API & Integration',
      'services.cards.eng_l1': 'Structural Design',
      'services.cards.eng_l2': 'Engineering Supervision',
      'services.cards.eng_l3': 'Feasibility Studies',
      'services.cards.full': 'Full Package',
      'services.cards.full_desc': 'From idea to execution — we cover it all',
      'why.subtitle': 'لماذا SANAD',
      'why.title': 'Why SANAD?',
      'why.cards.0.title': 'Quality First',
      'why.cards.0.text': 'We work until the project is ready to represent us. Every small detail gets our attention because quality is our signature.',
      'why.cards.1.title': 'True Partnership',
      'why.cards.1.text': 'We invest in your success as if it were our own. We understand your vision and work as one team to achieve your goals.',
      'why.cards.2.title': 'Constant Innovation',
      'why.cards.2.text': 'Latest technologies in practical solutions. We keep up with digital evolution to bring you the best of the modern world.',
      'process.subtitle': 'كيف نعمل',
      'process.title': 'How We Work',
      'process.steps.0.title': 'Listen & Understand',
      'process.steps.0.text': 'We begin by understanding your vision and goals to define the project path together.',
      'process.steps.1.title': 'Plan & Strategize',
      'process.steps.1.text': 'We create a clear, integrated roadmap for every stage of the work.',
      'process.steps.2.title': 'Design & Develop',
      'process.steps.2.text': 'We execute with precision and creativity while maintaining continuous follow-up.',
      'process.steps.3.title': 'Deliver & Support',
      'process.steps.3.text': 'We deliver the project with full documentation and ongoing technical support.',
      'portfolio.subtitle': 'أحدث أعمالنا',
      'portfolio.title': 'Our Recent Work',
      'portfolio.cta': 'View All Projects',
      'portfolio.filter.all': 'All',
      'portfolio.filter.arch': 'Architecture',
      'portfolio.filter.decor': 'Interior',
      'portfolio.filter.facad': 'Facades',
      'portfolio.filter.graphic': 'Graphic',
      'portfolio.filter.uiux': 'UI/UX',
      'portfolio.filter.software': 'Software',
      'portfolio.project.interior-decor': 'Interior Design',
      'portfolio.project.villa-design': 'Villa Design',
      'portfolio.project.facade-design': 'Facade Design',
      'portfolio.project.arch-plans': 'Architectural Plans',
      'portfolio.project.brand-identity': 'Brand Identity',
      'portfolio.project.ui-design': 'App UI Design',
      'portfolio.project.motion-video': 'Motion Graphics',
      'portfolio.project.ibrahim-app': 'Ibrahim Islamic App',
      'portfolio.project.portfolio-website': 'Interactive Portfolio Website',
      'portfolio.project.gallery-generator': 'Gallery Data Generator',
      'portfolio.items': 'files',
      'portfolio.lightbox.close': 'Close',
      'portfolio.lightbox.of': 'of',
      'portfolio.no_images': 'No gallery for this project',
      'testimonials.subtitle': 'قالوا عنا',
      'testimonials.title': 'Testimonials',
      'testimonials.0.quote': '"SANAD delivered a fully integrated website with exceptional professionalism. Their commitment to deadlines and execution accuracy was impressive."',
      'testimonials.0.name': 'Eng. Mohammed Al-Ansi',
      'testimonials.0.company': 'Al-Ansi Contracting Co.',
      'testimonials.1.quote': '"The brand identity design for our store was outstanding. Everyone admired it thanks to the creativity of the SANAD DESIGN team."',
      'testimonials.1.name': 'Ahmed Al-Saqqaf',
      'testimonials.1.company': 'Al-Saqqaf Trading Store',
      'testimonials.2.quote': '"What sets SANAD apart is their deep understanding of client needs. They were true partners in our project\'s success."',
      'testimonials.2.name': 'Sara Al-Haddad',
      'testimonials.2.company': 'Al-Haddad Development Est.',
      'cta.title': 'Ready to Turn Your Idea Into Reality?',
      'cta.subtitle': 'The SANAD team is waiting for you',
      'cta.btn': 'Start Now',
      'footer.slogan': 'We Build Your Ideas Into Reality',
      'footer.col1.title': 'Company',
      'footer.col1.link1': 'About Us',
      'footer.col1.link2': 'Our Services',
      'footer.col1.link3': 'Our Work',
      'footer.col2.title': 'Services',
      'footer.col3.title': 'Contact',
      'footer.col4.title': 'Follow Us',
      'modal.title': 'Choose Your Service',
      'modal.subtitle': 'Select the service you need and we will send your request via WhatsApp',
      'modal.back': 'Back',
      'modal.send': 'Send via WhatsApp',
      'modal.request': 'Hello, I am interested in',
      'footer.copyright': '© 2025 SANAD · All Rights Reserved'
    }
  };

  /* ==========================================
     STATE
     ========================================== */
  const STATE = {
    lang: localStorage.getItem('sanad-lang') || 'ar',
    theme: localStorage.getItem('sanad-theme') || 'dark',
    loading: document.getElementById('loading-screen'),
    navbar: document.getElementById('navbar'),
    hero: document.querySelector('.hero'),
    gsapReady: typeof gsap !== 'undefined'
  };

  /* ==========================================
     I18N ENGINE
     ========================================== */
  function t(key) {
    return I18N[STATE.lang]?.[key] || I18N['ar']?.[key] || key;
  }

  function applyLanguage() {
    const lang = STATE.lang;
    const html = document.documentElement;

    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (el.tagName === 'META') {
        el.setAttribute('content', t(key));
      } else {
        el.innerHTML = t(key);
      }
    });

    // Lang button
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.querySelector('.lang-label').textContent = lang === 'ar' ? 'EN' : 'ع';
    }

    // Theme-color meta
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', STATE.theme === 'dark' ? '#0A1F44' : '#FFFFFF');
    }

    localStorage.setItem('sanad-lang', lang);
  }

  /* ==========================================
     THEME ENGINE
     ========================================== */
  function applyTheme() {
    const html = document.documentElement;
    html.setAttribute('data-theme', STATE.theme);

    const icon = document.querySelector('#theme-toggle i');
    if (icon) {
      icon.className = STATE.theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // Navbar scrolled state color
    if (STATE.theme === 'light' && window.scrollY > 80) {
      STATE.navbar?.classList.add('scrolled');
    }

    localStorage.setItem('sanad-theme', STATE.theme);
  }

  /* ==========================================
     TOGGLE HANDLERS
     ========================================== */
  function toggleLanguage() {
    STATE.lang = STATE.lang === 'ar' ? 'en' : 'ar';
    applyLanguage();
    renderDynamicContent();
    if (STATE.gsapReady) ScrollTrigger.refresh();
  }

  function toggleTheme() {
    STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  }

  /* ==========================================
     RENDER ENGINE — يُنشئ المحتوى من DATA
     ========================================== */
  function renderStats() {
    const container = document.getElementById('hero-stats');
    if (!container) return;
    container.innerHTML = DATA.stats.map(function (s, i) {
      const isLast = i === DATA.stats.length - 1;
      let inner;
      if (s.text) {
        inner = '<span class="stat-label-wide">' + t(s.key) + '</span>';
      } else {
        inner = '<span class="stat-num" data-count="' + s.count + '">' + s.count + '</span>'
          + (s.suffix === '+' ? '<span class="stat-plus">+</span>' : s.suffix === '°' ? '<span class="stat-deg">°</span>' : '')
          + '<span class="stat-label">' + t(s.key) + '</span>';
      }
      return '<div class="stat-item">' + inner + '</div>'
        + (isLast ? '' : '<div class="stat-divider"></div>');
    }).join('');
  }

  function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;
    container.innerHTML = DATA.services.map(function (s) {
      const isFull = s.full;
      const title = s.i18nKey;
      var itemsHtml = '';
      if (isFull) {
        itemsHtml = '<p class="card-full-text">' + t(title + '_desc') + '</p>';
      } else {
        itemsHtml = '<ul class="card-list">' + s.items.map(function (item) {
          return '<li>' + t(item) + '</li>';
        }).join('') + '</ul>';
      }
      return '<div class="service-card' + (isFull ? ' card-full' : '') + '" style="--card-color: ' + s.color + ';">'
        + '<div class="card-dot"></div>'
        + '<h3 class="card-title-en">' + s.en + '</h3>'
        + '<h4 class="card-title-ar">' + t(title) + '</h4>'
        + itemsHtml
        + '</div>';
    }).join('');
  }

  function renderWhy() {
    const container = document.getElementById('why-grid');
    if (!container) return;
    container.innerHTML = DATA.why.map(function (w) {
      return '<div class="why-card">'
        + '<div class="why-icon"><i class="fas ' + w.icon + '"></i></div>'
        + '<h3 class="why-title">' + t(w.i18nKey + '.title') + '</h3>'
        + '<p class="why-text">' + t(w.i18nKey + '.text') + '</p>'
        + '</div>';
    }).join('');
  }

  function renderProcess() {
    const container = document.getElementById('process-timeline');
    if (!container) return;
    // Keep the process-line div
    const lineDiv = container.querySelector('.process-line') || document.createElement('div');
    container.innerHTML = '';
    container.appendChild(lineDiv);

    DATA.process.forEach(function (p) {
      const div = document.createElement('div');
      div.className = 'process-step';
      div.innerHTML = '<div class="step-num">' + p.num + '</div>'
        + '<h3 class="step-title">' + t(p.i18nKey + '.title') + '</h3>'
        + '<p class="step-text">' + t(p.i18nKey + '.text') + '</p>';
      container.appendChild(div);
    });
  }

  // حالة البرتفليو
  var activeFilter = 'all';
  var lightboxOpen = false;

  function getProjectCover(proj) {
    if (!proj.cover) return null;
    if (proj.cover.endsWith('.pdf')) return null;
    return 'images/portfolio/' + proj.cover;
  }

  function isImage(path) {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(path);
  }

  function renderPortfolioFilters() {
    var container = document.getElementById('portfolio-filters');
    if (!container) return;
    var isAr = STATE.lang === 'ar';
    container.innerHTML = DATA.portfolioFilters.map(function (f) {
      return '<button class="filter-btn' + (activeFilter === f.id ? ' active' : '') + '" data-filter="' + f.id + '">'
        + (isAr ? f.labelAr : f.labelEn) + '</button>';
    }).join('');
  }

  function renderPortfolio() {
    var container = document.getElementById('portfolio-grid');
    if (!container) return;
    var isAr = STATE.lang === 'ar';

    var filtered = activeFilter === 'all'
      ? DATA.projects
      : DATA.projects.filter(function (p) { return p.filter === activeFilter; });

    container.innerHTML = filtered.map(function (proj, idx) {
      var title = isAr ? proj.titleAr : proj.titleEn;
      var desc = isAr ? proj.descAr : proj.descEn;
      var isFeatured = (activeFilter === 'all' && idx === 0);
      var mediaHtml = proj.image
        ? '<div class="project-media"><img src="' + proj.image + '" alt="' + title + '" loading="lazy"></div>'
        : '<div class="project-media project-media-icon"><i class="fas ' + proj.icon + '"></i></div>';

      var stackHtml = (proj.stack || []).map(function (tech) {
        return '<span class="project-tech">' + tech + '</span>';
      }).join('');

      var actionsHtml = '';
      if (proj.liveUrl) {
        actionsHtml += '<a href="' + proj.liveUrl + '" target="_blank" rel="noopener" class="project-link project-link-primary">'
          + '<i class="fas fa-arrow-up-right-from-square"></i> ' + (isAr ? 'معاينة حية' : 'Live Demo') + '</a>';
      }
      if (proj.repoUrl) {
        actionsHtml += '<a href="' + proj.repoUrl + '" target="_blank" rel="noopener" class="project-link project-link-secondary">'
          + '<i class="fab fa-github"></i> ' + (isAr ? 'الكود' : 'GitHub') + '</a>';
      }

      return '<article class="project-card' + (isFeatured ? ' project-featured' : '') + '" data-project="' + proj.id + '">'
        + mediaHtml
        + '<div class="project-body">'
        + '<span class="project-badge">' + (isFeatured ? (isAr ? '★ مشروع مميز · ' : '★ FEATURED · ') : '') + proj.badge + '</span>'
        + '<h3 class="project-title">' + title + '</h3>'
        + '<p class="project-desc">' + desc + '</p>'
        + '<div class="project-stack">' + stackHtml + '</div>'
        + (actionsHtml ? '<div class="project-actions">' + actionsHtml + '</div>' : '')
        + '</div></article>';
    }).join('');
  }

  function renderLightbox() {
    var existing = document.getElementById('portfolio-lightbox');
    if (existing) existing.remove();
    var lb = document.createElement('div');
    lb.id = 'portfolio-lightbox';
    lb.className = 'lightbox';
    var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    lb.innerHTML = '<button class="lightbox-close" id="lb-close">&times;</button>'
      + '<button class="lightbox-nav lightbox-prev" id="lb-prev">' + (isRtl ? '&#8250;' : '&#8249;') + '</button>'
      + '<button class="lightbox-nav lightbox-next" id="lb-next">' + (isRtl ? '&#8249;' : '&#8250;') + '</button>'
      + '<div class="lightbox-content" id="lb-content"></div>'
      + '<div class="lightbox-counter" id="lb-counter"></div>';
    document.body.appendChild(lb);
  }

  var lbProject = null;
  var lbIndex = 0;

  function openLightbox(projectId, imgIndex) {
    for (var i = 0; i < DATA.projects.length; i++) {
      if (DATA.projects[i].id === projectId) {
        lbProject = DATA.projects[i];
        lbIndex = imgIndex || 0;
        break;
      }
    }
    if (!lbProject) return;
    lightboxOpen = true;
    var lb = document.getElementById('portfolio-lightbox');
    if (!lb) renderLightbox();
    lb = document.getElementById('portfolio-lightbox');
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
    showLightboxItem();
  }

  function showLightboxItem() {
    if (!lbProject) return;
    var content = document.getElementById('lb-content');
    var counter = document.getElementById('lb-counter');
    if (!content || !counter) return;
    if (!lbProject.images || !lbProject.images.length) {
      content.innerHTML = '<div style="color:rgba(255,255,255,0.5);font-size:18px;text-align:center;">' + t('portfolio.no_images') + '</div>';
      counter.textContent = '';
      return;
    }
    var item = lbProject.images[lbIndex];
    var path = 'images/portfolio/' + item;
    if (isImage(path)) {
      content.innerHTML = '<img src="' + path + '" alt="" class="lightbox-img">';
    } else if (path.endsWith('.pdf')) {
      content.innerHTML = '<iframe src="' + path + '" class="lightbox-iframe"></iframe>';
    } else if (path.endsWith('.webm') || path.endsWith('.mp4')) {
      content.innerHTML = '<video src="' + path + '" class="lightbox-video" controls autoplay></video>';
    }
    counter.textContent = (lbIndex + 1) + ' ' + t('portfolio.lightbox.of') + ' ' + lbProject.images.length;
  }

  function closeLightbox() {
    lightboxOpen = false;
    var lb = document.getElementById('portfolio-lightbox');
    if (lb) lb.classList.remove('active');
    document.body.style.overflow = '';
    lbProject = null;
  }

  function initPortfolioEvents() {
    // Filter buttons
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (btn) {
        activeFilter = btn.getAttribute('data-filter');
        renderPortfolioFilters();
        renderPortfolio();
        if (typeof gsap !== 'undefined') ScrollTrigger.refresh();
        return;
      }
      // Portfolio card click → lightbox
      var card = e.target.closest('.portfolio-card');
      if (card) {
        var pid = card.getAttribute('data-project');
        openLightbox(pid, 0);
        return;
      }
      // Lightbox close
      if (e.target.closest('#lb-close') || e.target.closest('.lightbox') && !e.target.closest('.lightbox-content') && !e.target.closest('.lightbox-nav')) {
        if (lightboxOpen) closeLightbox();
        return;
      }
      // Lightbox nav
      if (e.target.closest('#lb-prev')) {
        if (lbProject) { lbIndex = (lbIndex - 1 + lbProject.images.length) % lbProject.images.length; showLightboxItem(); }
        return;
      }
      if (e.target.closest('#lb-next')) {
        if (lbProject) { lbIndex = (lbIndex + 1) % lbProject.images.length; showLightboxItem(); }
        return;
      }
    });

    // Keyboard nav
    document.addEventListener('keydown', function (e) {
      if (!lightboxOpen || !lbProject) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbProject.images.length) % lbProject.images.length; showLightboxItem(); }
      if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbProject.images.length; showLightboxItem(); }
    });
  }

  /* ==========================================
     SERVICE MODAL
     ========================================== */
  function renderModalServices() {
    var container = document.getElementById('modal-services');
    if (!container) return;
    var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    container.innerHTML = DATA.services.map(function (s) {
      if (s.full) return '';
      return '<button class="modal-service-card" data-service="' + s.id + '" style="--card-color: ' + s.color + ';">'
        + '<span class="modal-service-dot" style="background:' + s.color + ';"></span>'
        + '<span class="modal-service-en">' + s.en + '</span>'
        + '<span class="modal-service-ar">' + t(s.i18nKey) + '</span>'
        + '<i class="fas fa-chevron-' + (isRtl ? 'left' : 'right') + '"></i>'
        + '</button>';
    }).join('');
  }

  function openServiceModal() {
    var modal = document.getElementById('service-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    // Reset to list view
    document.getElementById('modal-step-list').style.display = '';
    document.getElementById('modal-step-detail').style.display = 'none';
  }

  function closeServiceModal() {
    var modal = document.getElementById('service-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showServiceDetail(serviceId) {
    var service = null;
    for (var i = 0; i < DATA.services.length; i++) {
      if (DATA.services[i].id === serviceId) { service = DATA.services[i]; break; }
    }
    if (!service || service.full) return;

    document.getElementById('modal-step-list').style.display = 'none';
    document.getElementById('modal-step-detail').style.display = '';

    var badge = document.getElementById('modal-detail-badge');
    var title = document.getElementById('modal-detail-title');
    var list = document.getElementById('modal-detail-list');
    var whatsappBtn = document.getElementById('modal-whatsapp-btn');

    badge.textContent = service.en;
    badge.style.background = service.color;
    title.textContent = t(service.i18nKey);

    list.innerHTML = service.items.map(function (key) {
      return '<li><i class="fas fa-check-circle" style="color:' + service.color + ';"></i> ' + t(key) + '</li>';
    }).join('');

    // Build WhatsApp message
    var lang = document.documentElement.getAttribute('dir') === 'rtl' ? 'ar' : 'en';
    var msg = t('modal.request') + ' ' + service.en + ':\n';
    service.items.forEach(function (key) {
      msg += '- ' + t(key) + '\n';
    });
    msg += '\n' + (lang === 'ar' ? 'أرجو التواصل معي' : 'Please contact me');
    var url = 'https://wa.me/' + DATA.whatsappNumber + '?text=' + encodeURIComponent(msg);
    whatsappBtn.href = url;
  }

  function initServiceModal() {
    renderModalServices();

    // Modal service card click
    document.getElementById('modal-services')?.addEventListener('click', function (e) {
      var card = e.target.closest('.modal-service-card');
      if (card) showServiceDetail(card.getAttribute('data-service'));
    });

    // Close button
    document.getElementById('modal-close')?.addEventListener('click', closeServiceModal);
    document.getElementById('modal-overlay')?.addEventListener('click', closeServiceModal);

    // Back button
    document.getElementById('modal-back')?.addEventListener('click', function () {
      document.getElementById('modal-step-list').style.display = '';
      document.getElementById('modal-step-detail').style.display = 'none';
    });

    // ESC close
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeServiceModal();
    });

    // Modal trigger buttons
    document.querySelectorAll('.modal-trigger').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openServiceModal();
      });
    });
  }

  function renderTestimonials() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;
    container.innerHTML = DATA.testimonials.map(function (tst) {
      var stars = '';
      for (var i = 0; i < tst.stars; i++) stars += '<i class="fas fa-star"></i>';
      return '<div class="testimonial-card">'
        + '<div class="testi-stars">' + stars + '</div>'
        + '<p class="testi-quote">' + t(tst.quoteKey) + '</p>'
        + '<div class="testi-author">'
        + '<div class="testi-avatar" style="background: ' + tst.avatarColor + ';">' + tst.avatar + '</div>'
        + '<div>'
        + '<h4 class="testi-name">' + t(tst.nameKey) + '</h4>'
        + '<p class="testi-company">' + t(tst.companyKey) + '</p>'
        + '</div></div></div>';
    }).join('');
  }

  function renderFooterServices() {
    const container = document.getElementById('footer-services');
    if (!container) return;
    container.innerHTML = DATA.services.map(function (s) {
      return '<li><a href="#services">' + s.en + '</a></li>';
    }).join('');
  }

  function renderDynamicContent() {
    renderStats();
    renderServices();
    renderWhy();
    renderProcess();
    renderPortfolioFilters();
    renderPortfolio();
    renderTestimonials();
    renderFooterServices();
    renderModalServices();
  }

  /* ==========================================
     GSAP ANIMATIONS
     ========================================== */
  function initGsapAnimations() {
    if (!STATE.gsapReady) return;
    var loading = STATE.loading;
    var loaderImg = document.querySelector('.loader-img');
    var navbar = STATE.navbar;

    // Loading screen
    if (loading && loaderImg) {
      var tl = gsap.timeline();
      tl
        .fromTo(loaderImg, { scale: 0, rotation: -180, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 1.2, ease: 'elastic.out(1,0.5)' })
        .fromTo('.loader-ar', { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.6')
        .fromTo('.loader-en', { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, '-=0.3')
        .to(loading, {
          y: '-100%', duration: 0.8, ease: 'power4.inOut', delay: 0.4,
          onComplete: function () { loading.style.display = 'none'; }
        });
    }

    // Navbar entrance
    if (navbar) {
      gsap.fromTo('.nav-logo', { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.6 });
      gsap.fromTo('.nav-link', { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.08, delay: 1.7 });
      gsap.fromTo('.nav-cta', { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)', delay: 2.1 });
    }

    // Hero
    var heroTl = gsap.timeline({ delay: 2.2 });
    heroTl
      .fromTo('.hero-badge', { y: -40, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo('.hero-title', { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, '-=0.4')
      .fromTo('.hero-subtitle', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .fromTo('.hero-desc', { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hero-buttons .btn', { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)', stagger: 0.12 }, '-=0.2')
      .fromTo('.stat-item', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1 }, '-=0.2');

    // Stats counter
    ScrollTrigger.create({
      trigger: '.hero-stats',
      start: 'top 85%',
      onEnter: function () {
        document.querySelectorAll('.stat-num').forEach(function (el) {
          var target = parseInt(el.getAttribute('data-count'));
          if (isNaN(target)) return;
          var obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration: 2, ease: 'power3.out',
            onUpdate: function () { el.textContent = Math.floor(obj.val); }
          });
        });
      },
      once: true
    });

    // Hero parallax
    if (STATE.hero) {
      gsap.to('.hero-content', {
        y: function () { return STATE.hero.offsetHeight * 0.15; },
        ease: 'none',
        scrollTrigger: {
          trigger: STATE.hero, start: 'top top', end: 'bottom top',
          scrub: true, invalidateOnRefresh: true
        }
      });
    }

    // Section headers reveal
    document.querySelectorAll('.section-header').forEach(function (header) {
      gsap.fromTo(header.querySelector('.section-subtitle'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: header, start: 'top 80%' } });
      gsap.fromTo(header.querySelector('.section-title'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: header, start: 'top 78%' } });
      gsap.fromTo(header.querySelector('.section-line'),
        { width: 0, opacity: 0 },
        { width: 60, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: header, start: 'top 75%' } });
    });

    // Services cards
    gsap.fromTo('.service-card',
      { y: 80, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: '.services-grid', start: 'top 82%', once: true } });

    // Why cards
    gsap.fromTo('.why-card',
      { y: 60, opacity: 0, rotateX: 10 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: '.why-grid', start: 'top 82%', once: true } });

    // Process line + steps
    var pLine = document.querySelector('.process-line');
    if (pLine) {
      gsap.fromTo(pLine, { scaleX: 0 },
        { scaleX: 1, duration: 1.5, ease: 'power3.inOut',
          scrollTrigger: { trigger: '.process-timeline', start: 'top 75%' } });
    }
    gsap.fromTo('.process-step',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: '.process-timeline', start: 'top 75%', once: true } });
    gsap.fromTo('.step-num', { scale: 0 },
      { scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.2,
        scrollTrigger: { trigger: '.process-timeline', start: 'top 72%', once: true } });

    // Portfolio
    gsap.fromTo('.portfolio-card',
      { y: 60, opacity: 0, scale: 0.92 },
      { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: '.portfolio-grid', start: 'top 82%', once: true } });

    // Testimonials
    gsap.fromTo('.testimonial-card',
      { y: 50, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: '.testimonials-grid', start: 'top 82%', once: true } });

    // CTA
    gsap.fromTo('.cta-title', { y: 50, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-banner', start: 'top 80%' } });
    gsap.fromTo('.cta-subtitle', { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-banner', start: 'top 78%' } });
    gsap.fromTo('.btn-cta', { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.cta-banner', start: 'top 75%' } });

    // Footer
    gsap.fromTo('.footer-col', { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: '.footer-grid', start: 'top 85%', once: true } });

    // 3D tilt on service cards
    document.querySelectorAll('.service-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var rx = (y - rect.height / 2) / 12;
        var ry = (rect.width / 2 - x) / 12;
        gsap.to(card, { rotateX: rx, rotateY: ry, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
        card.style.setProperty('--glow-x', (x / rect.width) * 100 + '%');
        card.style.setProperty('--glow-y', (y / rect.height) * 100 + '%');
      });
      card.addEventListener('mouseleave', function () {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' });
      });
    });

    // 3D tilt on portfolio
    document.querySelectorAll('.portfolio-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var rx = (y - rect.height / 2) / 20;
        var ry = (rect.width / 2 - x) / 20;
        gsap.to(card.querySelector('.portfolio-img'), {
          rotateX: rx, rotateY: ry, scale: 1.06, duration: 0.4, ease: 'power2.out', overwrite: 'auto'
        });
      });
      card.addEventListener('mouseleave', function () {
        gsap.to(card.querySelector('.portfolio-img'), {
          rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: 'power2.out'
        });
      });
    });

    ScrollTrigger.refresh();
  }

  /* ==========================================
     MOUSE FOLLOWER
     ========================================== */
  function initMouseFollower() {
    if (!STATE.gsapReady || 'ontouchstart' in window) return;
    var follower = document.createElement('div');
    follower.className = 'cursor-follower';
    document.body.appendChild(follower);

    var mx = 0, my = 0, fx = 0, fy = 0;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    gsap.ticker.add(function () {
      fx += (mx - fx) * 0.08;
      fy += (my - fy) * 0.08;
      gsap.set(follower, { x: fx - 12, y: fy - 12 });
    });
  }

  /* ==========================================
     PARTICLES CANVAS
     ========================================== */
  function initParticles() {
    var canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var particles = [];
    var mx = -1000, my = -1000;
    var frame = 0;
    var animId;

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    function Dot() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.r = Math.random() * 2.2 + 0.8;
      this.sx = (Math.random() - 0.5) * 0.3;
      this.sy = (Math.random() - 0.5) * 0.3;
      this.o = Math.random() * 0.4 + 0.1;
      this.pulse = Math.random() * 0.02 + 0.005;
      this.phase = Math.random() * Math.PI * 2;
    }
    Dot.prototype.update = function () {
      this.x += this.sx; this.y += this.sy;
      if (this.x < 0 || this.x > canvas.width) this.sx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.sy *= -1;
      var dx = this.x - mx, dy = this.y - my, dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) { var f = (120 - dist) / 120; this.x += dx * f * 0.008; this.y += dy * f * 0.008; }
    };
    Dot.prototype.draw = function () {
      var a = Math.sin(frame * this.pulse + this.phase) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(30,144,255,' + (this.o * a) + ')';
      ctx.fill();
    };

    var count = Math.min(Math.floor((canvas.width * canvas.height) / 9000), 100);
    for (var i = 0; i < count; i++) particles.push(new Dot());

    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left; my = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', function () { mx = -1000; my = -1000; });

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      for (var i = 0; i < particles.length; i++) { particles[i].update(); particles[i].draw(); }
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(30,144,255,' + ((1 - dist / 100) * 0.1) + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    }
    draw();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) cancelAnimationFrame(animId); else draw();
    });
  }

  /* ==========================================
     NAVBAR SCROLL
     ========================================== */
  function initNavbarScroll() {
    var navbar = STATE.navbar;
    if (!navbar) return;
    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ==========================================
     MOBILE NAV
     ========================================== */
  function initMobileNav() {
    var toggle = document.getElementById('nav-toggle');
    var navLinks = document.getElementById('nav-links');
    if (!toggle || !navLinks) return;
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ==========================================
     SMOOTH SCROLL
     ========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        if (id === '#') return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var navH = STATE.navbar ? STATE.navbar.offsetHeight : 80;
        var pos = target.getBoundingClientRect().top + window.pageYOffset - navH;
        if (STATE.gsapReady) {
          gsap.to(window, { scrollTo: { y: pos, autoKill: false }, duration: 1.2, ease: 'power4.inOut' });
        } else {
          window.scrollTo({ top: pos, behavior: 'smooth' });
        }
      });
    });
  }

  /* ==========================================
     INIT
     ========================================== */
  function init() {
    // Load saved state
    applyLanguage();
    applyTheme();

    // Render dynamic content
    renderDynamicContent();

    // Hide loading after 5s fallback
    setTimeout(function () {
      if (STATE.loading && !STATE.loading.classList.contains('hidden')) {
        STATE.loading.classList.add('hidden');
      }
    }, 5000);

    if (!STATE.gsapReady) {
      console.warn('GSAP not loaded — basic mode');
      if (STATE.loading) STATE.loading.classList.add('hidden');
    }

    // Bootstrap
    initNavbarScroll();
    initMobileNav();
    initParticles();
    initSmoothScroll();
    initMouseFollower();
    initPortfolioEvents();
    initServiceModal();
    initGsapAnimations();

    // Toggle events
    document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

    // Scroll progress bar & Back-to-top button
    initScrollEnhancements();
    initPaletteSwitcher();
    initScopeBuilder();
    initStudioInteractions();
  }

  function initPaletteSwitcher() {
    var toggle = document.getElementById('palette-toggle');
    var menu = document.getElementById('palette-menu');
    if (!toggle || !menu) return;

    var saved = localStorage.getItem('sanad_palette') || 'teal';
    function applyPalette(name) {
      document.documentElement.setAttribute('data-palette', name);
      localStorage.setItem('sanad_palette', name);
      menu.querySelectorAll('.palette-opt').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-palette') === name);
      });
    }
    applyPalette(saved);

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !menu.hidden;
      menu.hidden = open;
      toggle.setAttribute('aria-expanded', String(!open));
    });

    menu.addEventListener('click', function (e) {
      var opt = e.target.closest('.palette-opt');
      if (!opt) return;
      applyPalette(opt.getAttribute('data-palette'));
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#palette-picker')) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initScopeBuilder() {
    var typesWrap = document.getElementById('est-types');
    var featsWrap = document.getElementById('est-features');
    var sendBtn = document.getElementById('est-send');
    var preview = document.getElementById('est-preview');
    if (!typesWrap || !sendBtn) return;

    function getSelection() {
      var activeType = typesWrap.querySelector('.est-chip.active');
      var typeVal = activeType ? activeType.getAttribute('data-val') : 'مشروع جديد';
      var feats = Array.from(featsWrap.querySelectorAll('.est-chip.active')).map(function (b) {
        return b.getAttribute('data-val');
      });
      return { type: typeVal, features: feats };
    }

    function updatePreview() {
      var sel = getSelection();
      if (preview) {
        preview.textContent = 'المشروع المختار: ' + sel.type + (sel.features.length ? ' · المميزات: ' + sel.features.join('، ') : '');
      }
    }

    typesWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.est-chip');
      if (!chip) return;
      typesWrap.querySelectorAll('.est-chip').forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      updatePreview();
    });

    if (featsWrap) {
      featsWrap.addEventListener('click', function (e) {
        var chip = e.target.closest('.est-chip');
        if (!chip) return;
        chip.classList.toggle('active');
        updatePreview();
      });
    }

    sendBtn.addEventListener('click', function () {
      var sel = getSelection();
      var name = (document.getElementById('est-name')?.value || '').trim();
      var notes = (document.getElementById('est-notes')?.value || '').trim();
      var lines = ['مرحباً فريق SANAD، أرغب ببدء مشروع جديد:'];
      if (name) lines.push('الاسم: ' + name);
      lines.push('نوع المشروع: ' + sel.type);
      if (sel.features.length) lines.push('المميزات المطلوبة: ' + sel.features.join('، '));
      if (notes) lines.push('تفاصيل إضافية: ' + notes);
      var url = 'https://wa.me/' + DATA.whatsappNumber + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });

    updatePreview();
  }

  function initStudioInteractions() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.btn-primary, .nav-cta, .magnetic-btn').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.16;
        var y = (e.clientY - r.top - r.height / 2) * 0.16;
        btn.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  function initScrollEnhancements() {
    var progressBar = document.getElementById('scroll-progress');
    var backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', function () {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (progressBar && docHeight > 0) {
        var pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = pct + '%';
      }
      if (backToTop) {
        if (scrollTop > 400) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      }
    }, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

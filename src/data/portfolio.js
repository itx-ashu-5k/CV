export const EMAIL_ADDRESS = 'ashishkhardah@gmail.com';
export const TELEGRAM_HANDLE = '@Developer_ashish_007';
export const TELEGRAM_URL = 'https://t.me/Developer_ashish_007';
export const GITHUB_URL = 'https://github.com/itx-ashu-5k';

export const EMAILJS_CONFIG = {
  publicKey: 'uFwZ8lwDLP2WKTe-w',
  serviceId: 'service_irwc2yh',
  templateId: 'template_3ukozeb',
};

export const MARQUEE_STACK = [
  'Flutter',
  'Dart',
  'Kotlin',
  'Firebase',
  'SQLite',
  'Material 3',
  'React',
  'Tailwind CSS',
  'Framer Motion',
  'REST APIs',
  'GitHub Actions',
  'Technical SEO',
];

export const STACK_CATEGORIES = {
  mobile: {
    label: 'Mobile',
    pills: ['Flutter', 'Dart', 'Kotlin', 'Android SDK', 'SQLite', 'Material 3'],
    note: 'Production Android & cross-platform apps backed by pure-Dart engines and native Kotlin bridges.',
  },
  cloud: {
    label: 'Cloud',
    pills: ['Firebase Auth', 'Cloud Firestore', 'FCM Push', 'REST APIs', 'SharedPreferences', 'GitHub Actions'],
    note: 'Secure real-time backends, offline-first persistence, cloud sync, and automated release workflows.',
  },
  web: {
    label: 'Web',
    pills: ['React', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'HTML5 / CSS3', 'JSON-LD SEO'],
    note: 'High-speed web experiences with spring physics, semantic markup, and clean Google indexing.',
  },
};

export const CONVERTER_PRESETS = [
  { id: 'data', label: 'Data', expr: '12.5 GB → Megabytes', ans: '= 12,800 MB' },
  { id: 'temp', label: 'Temp', expr: '37 °C → Fahrenheit', ans: '= 98.6 °F' },
  { id: 'speed', label: 'Speed', expr: '100 km/h → mph', ans: '= 62.14 mph' },
];

export const FINANCE_PRESETS = [
  { id: 'emi', label: 'Loan EMI', expr: '₹5,00,000 · 9% · 3 yrs', ans: '₹15,900 / mo' },
  { id: 'gst', label: '18% GST', expr: '₹1,000 + 18% GST', ans: '₹1,180 total' },
  { id: 'disc', label: 'Discount', expr: '₹2,499 · 20% OFF', ans: '₹1,999.20' },
];

export const PROCESS_STEPS = [
  {
    id: 'discovery',
    step: '01',
    title: 'Discovery & Scope',
    duration: '1–2 Days',
    summary: 'We align on core user flows, target devices, backend needs, and realistic milestones via Telegram or email.',
    deliverables: ['Feature checklist', 'Screen flow outline', 'Tech & timeline plan'],
  },
  {
    id: 'architecture',
    step: '02',
    title: 'UI & Architecture',
    duration: '2–4 Days',
    summary: 'Clean Material 3 / responsive UI structure paired with modular state management and offline-first data models.',
    deliverables: ['Interactive UI screens', 'State & folder structure', 'Firebase / SQLite schema'],
  },
  {
    id: 'build',
    step: '03',
    title: 'Build & Motion',
    duration: '1–3 Weeks',
    summary: 'Iterative builds with APK previews so you can test real performance, animations, and edge cases early.',
    deliverables: ['Test APK / preview link', 'API & auth integration', '60fps performance tuning'],
  },
  {
    id: 'ship',
    step: '04',
    title: 'Ship & Support',
    duration: 'Launch + Support',
    summary: 'Signed APK & Play Store AAB deliverables, clean Git repository handoff, SEO setup, and post-launch fixes.',
    deliverables: ['Signed APK / AAB', 'Clean source code', 'Post-launch bug support'],
  },
];

export const FAQS = [
  {
    q: 'How long does a custom Flutter app take to build?',
    a: 'A focused MVP or utility app usually takes 1 to 2 weeks, while multi-screen apps with Firebase authentication, real-time sync, and custom animations take 3 to 5 weeks depending on scope.',
  },
  {
    q: 'Do you provide Play Store-ready signed APK and AAB files?',
    a: 'Yes. Every Android app build includes release-signed .apk and Google Play .aab deliverables along with clean source code.',
  },
  {
    q: 'Can you integrate Firebase Auth, Cloud Firestore, and notifications?',
    a: 'Yes — Firebase Authentication, Firestore data modeling with strict Security Rules, FCM push notifications, and offline caching are part of my core stack.',
  },
  {
    q: 'How do we start a project or discuss pricing?',
    a: 'Send your idea or requirements on Telegram (@Developer_ashish_007) or through the contact form below. I reply with a clear scope breakdown and timeline.',
  },
];

export const PROJECTS = [
  {
    id: 'yt-flow',
    category: 'flutter',
    featured: true,
    badgePrimary: 'Flagship App · v1.9.9',
    badgeSecondary: 'Public Open Source',
    title: 'YT Flow',
    description:
      'Lightweight (<20 MB), ad-free Android video & audio downloader and background music player for YouTube, Instagram, and Facebook — powered by Flutter, Kotlin, NewPipeExtractor, MediaMuxer, and LAME MP3.',
    stack: ['Flutter', 'Kotlin', 'NewPipeExtractor', 'MediaCodec', 'LAME MP3'],
    liveUrl: 'https://itx-ashu-5k.github.io/yt-flow/',
    liveLabel: 'Official Site',
    githubUrl: 'https://github.com/itx-ashu-5k/yt-flow',
    drawer: {
      eyebrow: 'Flagship Android App · v1.9.9',
      summary:
        'Lightweight (<20 MB), ad-free Android video & audio downloader and background music player built for speed and clean storage.',
      points: [
        'Flutter UI paired with native Kotlin integration, NewPipeExtractor, and OkHttp networking.',
        'Muxes high-resolution streams via Android MediaMuxer & MediaCodec and encodes MP3s with LAME MP3 + ID3 tags.',
        'Includes MediaStyle background music player, sleep timer, earphone auto-pause, and multi-audio track selector.',
        'Organizes downloads cleanly into Download/YT Flow/{Video, Music, Images} with in-app updates.',
      ],
      links: [
        { label: 'Official Website', href: 'https://itx-ashu-5k.github.io/yt-flow/', primary: true },
        { label: 'View on GitHub', href: 'https://github.com/itx-ashu-5k/yt-flow', primary: false },
      ],
    },
  },
  {
    id: 'pro-calc',
    category: 'flutter',
    featured: false,
    badgePrimary: 'Flutter · Material 3',
    badgeSecondary: 'v1.0.0 Signed APK / AAB',
    title: 'Pro Calculator',
    description:
      'Multi-mode Flutter calculator suite featuring a custom Shunting-yard scientific expression engine, 6-category real-time unit converter, and Loan EMI / GST / Discount tools.',
    stack: ['Flutter', 'Dart Engine', 'SharedPreferences'],
    hasMiniCalc: true,
    drawer: {
      eyebrow: 'Material 3 Utility App · v1.0.0',
      summary:
        'Multi-mode Android calculator combining scientific evaluation, real-time unit conversion, and Indian GST/EMI financial calculators.',
      points: [
        'Custom pure-Dart Shunting-yard expression tokenizer and evaluator (math_engine.dart) with live preview.',
        'Reactive ChangeNotifier controller with memory slots (MC/MR/M+/M-/MS), haptic feedback, and SharedPreferences history.',
        'Six-category bidirectional unit converter (Length, Weight, Temperature, Storage, Speed, Area).',
        'Built-in Loan EMI, GST slab (5%/12%/18%/28% inclusive & exclusive), and Discount suite.',
      ],
      links: [
        { label: 'Ask About App on Telegram', href: TELEGRAM_URL, primary: true },
      ],
    },
  },
  {
    id: 'portfolio-cv',
    category: 'web',
    featured: false,
    badgePrimary: 'Web · React + Motion',
    badgeSecondary: 'Public Open Source',
    title: 'devloperashish.cv',
    description:
      'Custom-domain developer portfolio built with React, Tailwind CSS, Framer Motion spring physics, Lenis momentum scroll, EmailJS integration, and Google Search Console JSON-LD SEO.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'EmailJS'],
    githubUrl: 'https://github.com/itx-ashu-5k/CV',
    seoMetrics: [
      { value: '60fps', label: 'GPU Motion' },
      { value: 'JSON-LD', label: 'Google Verified' },
      { value: 'CI/CD', label: 'GitHub Actions' },
    ],
    drawer: {
      eyebrow: 'Custom Domain Web · devloperashish.cv',
      summary:
        'Component-driven React portfolio featuring Aceternity/Magic UI spotlight cards, BorderBeam accents, Floating Dock nav, and full technical SEO.',
      points: [
        'Custom Sunset Obsidian & Warm Alabaster theme tokens with zero flash before first paint.',
        'GPU-composited Framer Motion layoutId spring transitions and Lenis smooth desktop wheel scrolling.',
        'Verified on Google Search Console with canonical metadata, sitemap.xml, and Person/ProfilePage JSON-LD.',
        'Direct EmailJS contact integration with validation and Telegram quick reach.',
      ],
      links: [
        { label: 'View Repository', href: 'https://github.com/itx-ashu-5k/CV', primary: true },
      ],
    },
  },
];

export const SERVICES = [
  {
    id: 'flutter',
    icon: 'smartphone',
    title: 'Flutter App Development',
    description:
      'Production Android and cross-platform apps with Material 3 interfaces, offline storage, and Play Store release packaging.',
  },
  {
    id: 'firebase',
    icon: 'zap',
    title: 'Firebase & Cloud Backends',
    description:
      'Authentication, Cloud Firestore data modeling, strict security rules, push notifications, and REST API integration.',
  },
  {
    id: 'web',
    icon: 'code',
    title: 'Modern Web & Landing Pages',
    description:
      'Responsive product sites and portfolios built for speed, smooth spring/scroll motion, and strong search indexing.',
  },
];

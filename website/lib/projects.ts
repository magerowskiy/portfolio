export type PreviewKind =
  | "mobile"
  | "backend"
  | "ios"
  | "pm"
  | "design"
  | "fullstack";

export type Project = {
  id: string;
  index: string;
  title: string;
  category: { ua: string; en: string };
  description: { ua: string; en: string };
  longDescription: { ua: string; en: string };
  role?: { ua: string; en: string };
  technologies: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "mednow",
    index: "01",
    title: "MedNow",
    category: { ua: "Платформа телемедицини", en: "Telemedicine platform" },
    description: {
      ua: "Єдина платформа для пацієнтів і лікарів: веб, Android та iOS.",
      en: "One platform for patients and doctors across web, Android, and iOS.",
    },
    longDescription: {
      ua: "MedNow об’єднує пошук лікаря, онлайн-запис, консультації в чаті та відеозв’язок. Пацієнти зберігають медичні документи й історію консультацій, а лікарі керують розкладом і прийомами в одному робочому просторі.",
      en: "MedNow brings together doctor search, appointment booking, chat, and video consultations. Patients keep medical documents and consultation history together, while doctors manage their schedules and appointments in one workspace.",
    },
    technologies: ["Flutter", "Dart", "Riverpod", "Firebase", "Cloud Firestore", "Cloud Functions", "LiveKit"],
    links: [
      { label: "medicalnow.app", href: "https://medicalnow.app/landing" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mednow.app" },
      { label: "App Store", href: "https://apps.apple.com/ua/app/mednow/id6805455403" },
    ],
  },
  {
    id: "film-websites",
    index: "02",
    title: "Film & Production",
    category: { ua: "Кіно та дистрибуція", en: "Film and distribution" },
    description: {
      ua: "Три сайти про кіно та дистрибуцію: Polygon, IQ Production та Rikki-Tikki-Tavi.",
      en: "Three film and distribution websites: Polygon, IQ Production, and Rikki-Tikki-Tavi.",
    },
    longDescription: {
      ua: "Polygon, IQ Production та Rikki-Tikki-Tavi — три сайти для представлення фільмів, продакшну та дистрибуції. Спільна кодова база з окремими брендовими збірками, базами даних і сховищами контенту. Українська й англійська версії, зображення та відео, анімації й інтеграція звернень із Telegram.",
      en: "Polygon, IQ Production, and Rikki-Tikki-Tavi are three websites presenting films, production, and distribution. A shared codebase supports separate brand builds, databases, and content storage. Ukrainian and English versions, images and video, animations, and Telegram enquiry integration.",
    },
    technologies: [
      "Next.js", "App Router", "React", "React DOM", "TypeScript", "Tailwind CSS", "CSS Variables",
      "PostCSS", "Autoprefixer", "Framer Motion", "GSAP", "AVIF", "WebP",
      "Firebase", "Cloud Firestore", "Firestore Rules", "Firebase Storage", "Storage Rules",
      "Firebase App Hosting", "Multi-brand Builds", "Telegram Bot API", "Webhooks",
      "Node.js", "npm", "Content Migration", "Firestore Seeding", "Video Faststart",
      "Contact Tests", "Performance Tests", "Brand Isolation Tests", "Visibility Tests", "Typecheck",
    ],
    links: [
      { label: "polygon.film", href: "https://polygon.film" },
      { label: "iqproduction.film", href: "https://iqproduction.film" },
      { label: "rikki-tikki-tavi.studio", href: "https://rikki-tikki-tavi.studio" },
    ],
  },
  {
    id: "cretox-thermal",
    index: "03",
    title: "Cretox Thermal",
    category: { ua: "Корпоративний сайт", en: "Company website" },
    description: {
      ua: "Сайт виробника вогнетривких і теплоізоляційних матеріалів Cretox Thermal.",
      en: "A website for Cretox Thermal, a refractory and thermal insulation manufacturer.",
    },
    longDescription: {
      ua: "Корпоративний сайт Cretox Thermal — виробника вогнетривких і теплоізоляційних матеріалів. Представлення компанії, напрямів виробництва, каталогів продукції та контактів.",
      en: "A company website for Cretox Thermal, a manufacturer of refractory and thermal insulation materials. It presents the company, manufacturing capabilities, product catalogues, and contacts.",
    },
    technologies: [
      "Vite", "vinext", "App Router", "React Server Components", "@vitejs/plugin-rsc", "@vitejs/plugin-react",
      "React", "React DOM", "TypeScript", "Tailwind CSS", "PostCSS",
      "Cloudflare Workers", "@cloudflare/vite-plugin", "Wrangler", "Cloudflare D1", "Cloudflare R2",
      "Drizzle ORM", "Drizzle Kit", "SQLite", "Firebase", "Firebase Hosting", "Google Apps Script",
      "ESLint", "typescript-eslint", "eslint-plugin-react", "eslint-plugin-react-hooks", "eslint-plugin-jsx-a11y",
      "@next/eslint-plugin-next", "Node.js", "node --test", "Rendered HTML Tests", "@openai/sites-vite-plugin",
    ],
    links: [{ label: "cretoxtermal.eu", href: "https://cretoxtermal.eu" }],
  },
  {
    id: "shelter",
    index: "04",
    title: "Shelter",
    category: { ua: "Застосунки · Архів", en: "Apps · Archive" },
    description: {
      ua: "Один застосунок для гостей, персоналу та керівника закладу.",
      en: "One app for the venue’s guests, staff, and management.",
    },
    longDescription: {
      ua: "Shelter — мобільний застосунок для закладу @shelter_bc. Один обліковий запис за номером телефону відкриває гостьовий режим, робочий простір персоналу або Boss Mode відповідно до прав доступу. Меню, бронювання, події та щоденна робота команди об’єднані в одному продукті. Заклад закрився, але бекенд працює; iOS-збірка доступна за посиланням TestFlight.",
      en: "Shelter is a mobile app for the @shelter_bc venue. A single phone-number account opens the guest experience, staff workspace, or Boss Mode according to access permissions. Menus, reservations, events, and daily team operations come together in one product. The venue has closed, but the backend remains operational; an iOS build is linked on TestFlight.",
    },
    role: { ua: "Повна розробка: мобільний застосунок, бекенд, рольова модель та інтеграції.", en: "Full development: mobile app, backend, role-based access, and integrations." },
    technologies: [
      "Flutter", "Dart", "Riverpod", "go_router", "Material 3", "Cupertino", "Montserrat",
      "flutter_localizations", "intl", "liquid_glass_easy", "flutter_animate", "Rive", "Lottie", "flutter_svg",
      "mobile_scanner", "image_picker", "image_cropper", "video_player", "cached_network_image",
      "shared_preferences", "connectivity_plus", "path_provider", "url_launcher", "share_plus", "logger",
      "Firebase", "TypeScript", "Node.js 22", "Cloud Functions", "firebase-functions", "Firebase Admin",
      "Cloud Firestore", "Firebase Storage", "Firebase Auth", "Google Sign-In", "App Check",
      "FCM", "Crashlytics", "Analytics", "Firebase Emulator Suite", "dev · stage · prod",
      "flutter_test", "mocktail", "fake_cloud_firestore", "firebase_auth_mocks", "flutter_lints",
      "Vitest", "@vitest/coverage-v8", "@firebase/rules-unit-testing", "Firestore Rules", "Firestore Indexes",
      "Storage Rules", "ESLint", "Gitleaks", "pre-commit", "GitHub Actions",
    ],
    links: [
      { label: "Shelter · iOS", href: "https://testflight.apple.com/join/xtUB4Rff" },
      { label: "Instagram · @shelter_bc", href: "https://www.instagram.com/shelter_bc/" },
    ],
  },
];

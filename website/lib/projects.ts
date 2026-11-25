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
  technologies: string[];
  preview: PreviewKind;
  link?: string;
  appStore?: string;
  playStore?: string;
};

export const projects: Project[] = [
  {
    id: "mobile-app",
    index: "01",
    title: "Mobile App",
    category: { ua: "Кросплатформа", en: "Cross-platform" },
    description: {
      ua: "Мобільний застосунок з реальним часом та відео-дзвінками",
      en: "Real-time mobile app with live video calling",
    },
    longDescription: {
      ua: "Повнофункціональний мобільний застосунок на Flutter з WebSockets, Firebase та відео-дзвінками через Agora. Опублікований в App Store та Google Play.",
      en: "Full-featured Flutter mobile app with WebSockets, Firebase and Agora video calls. Published on App Store and Google Play.",
    },
    technologies: ["Flutter", "Dart", "Firebase", "Agora", "WebSockets"],
    preview: "mobile",
  },
  {
    id: "web-platform",
    index: "02",
    title: "Web Platform",
    category: { ua: "Бекенд", en: "Backend" },
    description: {
      ua: "Серверна платформа з REST API та деплоєм на Railway",
      en: "Backend platform with REST API, deployed on Railway",
    },
    longDescription: {
      ua: "Серверна частина з REST API, JWT-автентифікацією, базою даних та CI/CD через Railway. Стабільна робота з тисячами одночасних WebSocket-з'єднань.",
      en: "Backend service with REST API, JWT auth, database and CI/CD via Railway. Handles thousands of concurrent WebSocket connections.",
    },
    technologies: ["Node.js", "JavaScript", "Railway", "Docker", "Firebase"],
    preview: "backend",
  },
  {
    id: "ios-app",
    index: "03",
    title: "iOS App",
    category: { ua: "Нативний iOS", en: "Native iOS" },
    description: {
      ua: "Нативний iOS застосунок на SwiftUI з інтерфейсом у Figma",
      en: "Native iOS app in SwiftUI, crafted in Figma",
    },
    longDescription: {
      ua: "Нативний застосунок з продуманою навігацією та анімаціями, спроектований у Figma. Пройшов App Store Review та використовується реальними користувачами.",
      en: "Native app with tactile navigation and SwiftUI transitions designed in Figma. Passed App Store Review and used in production.",
    },
    technologies: ["Swift", "SwiftUI", "Xcode", "Figma", "Firebase"],
    preview: "ios",
  },
  {
    id: "pm",
    index: "04",
    title: "Team Lead",
    category: { ua: "Менеджмент", en: "Delivery" },
    description: {
      ua: "Управління командою від ідеї до релізу в строк",
      en: "Team delivery from concept to on-time release",
    },
    longDescription: {
      ua: "Координував команду з 4 розробників: планування спринтів, code review, контроль дедлайнів та пряма комунікація з клієнтом.",
      en: "Coordinated a team of 4 developers: sprint planning, code reviews, deadline ownership, and direct client alignment.",
    },
    technologies: ["Agile", "Jira", "Figma", "GitHub", "Delivery"],
    preview: "pm",
  },
  {
    id: "design",
    index: "05",
    title: "UI/UX Design",
    category: { ua: "Дизайн-система", en: "Product Design" },
    description: {
      ua: "Дизайн-система та прототипування інтерфейсів у Figma",
      en: "Design system and interactive prototyping in Figma",
    },
    longDescription: {
      ua: "Проектування інтерфейсів для мобільних і веб-продуктів: користувацькі сценарії, вайрфрейми, інтерактивний прототип та компонентна система.",
      en: "UI/UX architecture for mobile and web: user flows, wireframes, interactive prototypes, and component tokens ready for engineering.",
    },
    technologies: ["Figma", "Prototyping", "Design Systems", "UX"],
    preview: "design",
  },
  {
    id: "fullstack",
    index: "06",
    title: "Full Stack Solo",
    category: { ua: "Повний цикл", en: "End-to-End" },
    description: {
      ua: "Повний стек: від архітектури даних до релізу клієнту",
      en: "Full stack solo: data architecture to shipped product",
    },
    longDescription: {
      ua: "Самостійно побудував продукт з нуля: структура даних, серверна логіка, клієнтський застосунок і CI/CD пайплайн.",
      en: "Built a complete product solo from scratch: database schema, server logic, mobile/web client, and automated CI/CD pipeline.",
    },
    technologies: ["Flutter", "Node.js", "Firebase", "Docker", "Railway"],
    preview: "fullstack",
  },
];

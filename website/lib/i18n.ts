export type Locale = "ua" | "en";
export type Messages = typeof messages[Locale];
export type NavT = Messages["nav"];
export type HeroT = Messages["hero"];
export type ShelfT = Messages["shelf"];
export type AboutT = Messages["about"];
export type SkillsT = Messages["skills"];
export type ContactT = Messages["contact"];
export type CookiesT = Messages["cookies"];

export const messages = {
  ua: {
    nav: {
      projects: "Проєкти",
      about: "Про мене",
      skills: "Технології",
      contact: "Контакт",
    },
    hero: {
      greeting: "Олександр · Full Stack розробник",
      title: "Перетворюю ідеї\nна продукти",
      subtitle:
        "Мобільні та веб-застосунки — від проєктування у Figma до релізу в App Store і Google Play",
      cta: "Переглянути роботи",
    },
    shelf: {
      title: "Мої роботи",
      subtitle: "Натисніть на проєкт, щоб дізнатися більше",
      viewProject: "Відкрити",
      technologies: "Технології",
      close: "Закрити",
      explore: "Детальніше",
    },
    about: {
      title: "Навіщо я вам",
      p1: "Я не просто пишу код — я вирішую проблеми. Кожен проєкт починається з розуміння болю клієнта: що заважає бізнесу рости, що витрачає час і що відлякує користувачів.",
      p2: "Шлях у розробку почався з простої мети — створити власний застосунок. Навчився сам: Flutter, SwiftUI, Node.js, Firebase. Перший реліз в App Store довів, що повний цикл під силу одній людині.",
      p3: "Сьогодні поєдную інженерію та менеджмент: беру продукт від ідеї до релізу, координую команду і відповідаю за кінцевий результат.",
      h1: "Мобільні та веб-застосунки",
      h2: "Від ідеї до публікації",
      h3: "Команда та відповідальність",
    },
    skills: {
      title: "Технічний стек",
      subtitle: "Інструменти, якими будую",
    },
    contact: {
      title: "Поговоримо",
      subtitle: "Маєте ідею або задачу — напишіть, обговоримо",
      email: "Написати листа",
      github: "GitHub",
      telegram: "Telegram",
    },
    cookies: {
      title: "Файли cookie",
      description:
        "Використовую технічні cookie для стабільної роботи сайту та збереження налаштувань",
      accept: "Прийняти",
      decline: "Лише необхідні",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      about: "About",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "Oleksandr · Full Stack Developer",
      title: "Turning ideas\ninto products",
      subtitle:
        "Mobile and web apps — from Figma architecture to App Store and Google Play release",
      cta: "See my work",
    },
    shelf: {
      title: "My Work",
      subtitle: "Click a project to explore",
      viewProject: "Open",
      technologies: "Technologies",
      close: "Close",
      explore: "Inspect",
    },
    about: {
      title: "Why work with me",
      p1: "I don't just write code — I solve bottlenecks. Every project starts by understanding the client's real pain: what slows growth, wastes time, or pushes users away.",
      p2: "My path started with a clear goal: ship my own app. I learned Flutter, SwiftUI, Node.js, and Firebase from scratch, and my first App Store release proved one builder can own the whole cycle.",
      p3: "Today I combine engineering and product delivery: taking a product from zero to launch, coordinating developers, and owning the outcome.",
      h1: "Mobile & web apps",
      h2: "Idea to App Store launch",
      h3: "Team & ownership",
    },
    skills: {
      title: "Tech Stack",
      subtitle: "Tools I build with",
    },
    contact: {
      title: "Let's talk",
      subtitle: "Have an idea or task in mind — reach out",
      email: "Send email",
      github: "GitHub",
      telegram: "Telegram",
    },
    cookies: {
      title: "Cookies",
      description:
        "Essential cookies are used to keep the site working smoothly and save preferences",
      accept: "Accept",
      decline: "Essential only",
    },
  },
} as const;

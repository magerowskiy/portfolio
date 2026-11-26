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
      title: "Кейси",
      subtitle: "Реальні проєкти — застосунки та вебсайти.",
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
      problems: ["Усе робимо вручну", "Є ідея, немає застосунку", "Реліз постійно відкладається"],
      pausePeople: "Зупинити анімацію людей",
      playPeople: "Продовжити анімацію людей",
    },
    skills: {
      title: "Технічний стек",
      subtitle: "Технології та компетенції — від проєктування до релізу",
      interaction: "Потягніть картку або проведіть із затиснутою мишкою. Натисніть, щоб перевернути.",
      flip: "Що я роблю",
      turnBack: "До технологій",
      previous: "Попередній напрям",
      next: "Наступний напрям",
      groups: [
        {
          label: "Мобільна розробка",
          description:
            "Кросплатформені застосунки для iOS та Android і нативні інтерфейси з навігацією та анімаціями.",
          skills: ["Flutter", "Dart", "Swift", "SwiftUI", "Xcode"],
        },
        {
          label: "Бекенд та інтеграції",
          description:
            "Серверна логіка, REST API, JWT-автентифікація, обмін даними в реальному часі та відеодзвінки.",
          skills: ["Node.js", "JavaScript", "REST API", "JWT", "WebSockets", "Agora", "100ms"],
        },
        {
          label: "Хмара та дані",
          description:
            "Структура даних, бази даних, розгортання сервісів і вебхостинг.",
          skills: ["Firebase", "Railway", "Docker", "Web Hosting"],
        },
        {
          label: "UI/UX та прототипування",
          description:
            "Користувацькі сценарії, вайрфрейми, інтерактивні прототипи та компонентні дизайн-системи.",
          skills: ["Figma", "UX", "Prototyping", "Design Systems"],
        },
        {
          label: "Реліз та автоматизація",
          description:
            "Повний цикл розробки: від архітектури й клієнтського застосунку до CI/CD та публікації в магазинах.",
          skills: ["GitHub", "CI/CD", "App Store", "Google Play"],
        },
        {
          label: "Команда та процеси",
          description:
            "Планування спринтів, координація розробників, code review, контроль термінів і комунікація з клієнтом.",
          skills: ["Agile", "Jira", "Code Review", "Delivery"],
        },
      ],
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
      title: "Case studies",
      subtitle: "Real projects — applications and websites.",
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
      problems: ["We do everything manually", "An idea, but no app", "The release keeps slipping"],
      pausePeople: "Pause people animation",
      playPeople: "Resume people animation",
    },
    skills: {
      title: "Tech Stack",
      subtitle: "Technologies and skills — from design to release",
      interaction: "Pull a card or sweep across while holding the mouse. Tap to flip.",
      flip: "What I do",
      turnBack: "Back to technologies",
      previous: "Previous skill group",
      next: "Next skill group",
      groups: [
        {
          label: "Mobile development",
          description:
            "Cross-platform iOS and Android apps and native interfaces with navigation and animations.",
          skills: ["Flutter", "Dart", "Swift", "SwiftUI", "Xcode"],
        },
        {
          label: "Backend & integrations",
          description:
            "Server logic, REST APIs, JWT authentication, real-time data exchange, and video calls.",
          skills: ["Node.js", "JavaScript", "REST API", "JWT", "WebSockets", "Agora", "100ms"],
        },
        {
          label: "Cloud & data",
          description:
            "Data architecture, databases, service deployment, and web hosting.",
          skills: ["Firebase", "Railway", "Docker", "Web Hosting"],
        },
        {
          label: "UI/UX & prototyping",
          description:
            "User flows, wireframes, interactive prototypes, and component design systems.",
          skills: ["Figma", "UX", "Prototyping", "Design Systems"],
        },
        {
          label: "Release & automation",
          description:
            "End-to-end development: architecture, client apps, CI/CD, and store publication.",
          skills: ["GitHub", "CI/CD", "App Store", "Google Play"],
        },
        {
          label: "Team & delivery",
          description:
            "Sprint planning, developer coordination, code reviews, deadline management, and client communication.",
          skills: ["Agile", "Jira", "Code Review", "Delivery"],
        },
      ],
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

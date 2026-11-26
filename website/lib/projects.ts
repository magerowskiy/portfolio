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
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "mednow",
    index: "01",
    title: "MedNow",
    category: { ua: "Медичний застосунок", en: "Medical app" },
    description: {
      ua: "Медичний застосунок MedNow.",
      en: "MedNow medical application.",
    },
    longDescription: {
      ua: "MedNow — медичний застосунок. Мобільний і вебпродукт на Flutter із Firebase. Сайт проєкту — medicalnow.app.",
      en: "MedNow is a medical application. A mobile and web product built with Flutter and Firebase. Project website: medicalnow.app.",
    },
    technologies: ["Flutter", "Dart", "Firebase"],
    links: [{ label: "medicalnow.app", href: "https://medicalnow.app/landing" }],
  },
  {
    id: "film-websites",
    index: "02",
    title: "Film & Production",
    category: { ua: "Сайти для кіно", en: "Film websites" },
    description: {
      ua: "Три сайти для режисера й продюсера: Polygon, IQ Production та Rikki-Tikki-Tavi.",
      en: "Three websites for a director and producer: Polygon, IQ Production, and Rikki-Tikki-Tavi.",
    },
    longDescription: {
      ua: "Сайти для режисера й продюсера: polygon.film, iqproduction.film та rikki-tikki-tavi.studio. Три окремі ресурси для представлення кінопроєктів і творчої роботи.",
      en: "Websites for a director and producer: polygon.film, iqproduction.film, and rikki-tikki-tavi.studio. Three individual sites presenting film projects and creative work.",
    },
    technologies: ["Next.js", "React", "Firebase", "GSAP", "Framer Motion"],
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
    technologies: ["React", "Firebase"],
    links: [{ label: "cretoxtermal.eu", href: "https://cretoxtermal.eu" }],
  },
  {
    id: "shelter",
    index: "04",
    title: "Shelter",
    category: { ua: "Застосунки · Архів", en: "Apps · Archive" },
    description: {
      ua: "Застосунки для закладу Shelter (@shelter_bc). Заклад закрився.",
      en: "Applications for the Shelter venue (@shelter_bc). The venue has closed.",
    },
    longDescription: {
      ua: "Застосунки для закладу Shelter, відомого в Instagram як @shelter_bc. Заклад закрився, тому робота представлена як архівний кейс. Посилання веде на Instagram закладу.",
      en: "Applications for the Shelter venue, known on Instagram as @shelter_bc. The venue has closed, so this work is presented as an archived project. The link leads to the venue’s Instagram profile.",
    },
    technologies: ["Flutter", "Dart", "Firebase"],
    links: [{ label: "Instagram · @shelter_bc", href: "https://www.instagram.com/shelter_bc/" }],
  },
];

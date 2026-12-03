import { ArrowUpRight, CalendarDays, Code2, FileText, MessagesSquare, Monitor, Server, ShieldCheck, Smartphone, Workflow } from "lucide-react";
import type { Project } from "@/lib/projects";
import { FallingTechnologies } from "./FallingTechnologies";
import { withBasePath } from "@/lib/asset-path";

const filmLogos: Record<string, `/${string}`> = {
  "https://polygon.film": "/folder-art/polygon-logo.jpg",
  "https://iqproduction.film": "/folder-art/iq-production-logo.png",
  "https://rikki-tikki-tavi.studio": "/folder-art/rikki-tikki-tavi-logo.png",
};

export function ProjectDetails({ project, locale, active, selectedHref, onSettled }: { project: Project; locale: "ua" | "en"; active: boolean; selectedHref?: string; onSettled?: () => void }) {
  const ua = locale === "ua";
  const mednow = project.id === "mednow";
  const icon = mednow ? "/folder-art/mednow-icon.png"
    : project.id === "shelter" ? "/folder-art/shelter-icon.png"
    : project.id === "cretox-thermal" ? "/folder-art/cretox-icon.png"
    : project.id === "film-websites" && selectedHref ? filmLogos[selectedHref] : undefined;
  const links = project.links.filter(link => !selectedHref || link.href === selectedHref);
  const title = selectedHref ? links[0]?.label ?? project.title : project.title;
  const platforms = mednow ? [
    { name: ua ? "Вебплатформа" : "Web platform", detail: "medicalnow.app", Icon: Monitor },
    { name: "Android", detail: "Google Play", Icon: Smartphone },
    { name: "iOS", detail: "App Store", Icon: Smartphone },
  ].map((platform, index) => ({ ...platform, href: project.links[index].href })) : links.map(link => ({
    href: link.href,
    name: link.label,
    detail: link.href.includes("testflight.apple.com") ? "TestFlight · iOS" : link.href.includes("instagram.com") ? "Instagram" : ua ? "Вебсайт" : "Website",
    Icon: link.href.includes("testflight.apple.com") ? Smartphone : Monitor,
  }));
  const problems = mednow ? [
    { Icon: CalendarDays, title: ua ? "Складно знайти лікаря й час" : "Finding a doctor takes time", text: ua ? "Пошук за спеціальністю та онлайн-запис на доступний час." : "Search by specialty and book an available appointment online." },
    { Icon: MessagesSquare, title: ua ? "Консультація потребує поїздки" : "A consultation means travelling", text: ua ? "Чат і відеоконсультації з лікарем без відвідування клініки." : "Chat and video consultations with a doctor without a clinic visit." },
    { Icon: FileText, title: ua ? "Документи й поради губляться" : "Records and advice get scattered", text: ua ? "Медичні файли, історія консультацій і рекомендації в одному місці." : "Medical files, consultation history, and recommendations in one place." },
  ] : project.id === "film-websites" ? [
    { Icon: Monitor, title: ua ? "Три окремі бренди" : "Three individual brands", text: ua ? "Окремий сайт для Polygon, IQ Production та Rikki-Tikki-Tavi." : "A dedicated website for Polygon, IQ Production, and Rikki-Tikki-Tavi." },
    { Icon: FileText, title: ua ? "Фільми та дистрибуція" : "Films and distribution", text: ua ? "Представлення фільмів, продакшну та дистрибуції з українською й англійською версіями." : "Film, production, and distribution content in Ukrainian and English." },
  ] : project.id === "cretox-thermal" ? [
    { Icon: FileText, title: ua ? "Каталоги продукції" : "Product catalogues", text: ua ? "Вогнетривкі й теплоізоляційні матеріали та напрями виробництва на одному сайті." : "Refractory and thermal insulation materials and manufacturing capabilities on one website." },
    { Icon: MessagesSquare, title: ua ? "Інформація для замовників" : "Information for customers", text: ua ? "Представлення компанії та контакти для звернень." : "Company information and contacts for enquiries." },
  ] : [
    { Icon: CalendarDays, title: ua ? "Гостю — усе для візиту" : "Everything a guest needs", text: ua ? "Меню, бронювання з картою столів та історією, події з нагадуваннями, Pulse Stories і вибір позицій у рахунок." : "Menus, table-map reservations and booking history, event reminders, Pulse Stories, and adding items to the bill." },
    { Icon: FileText, title: ua ? "Персоналу — робочий простір" : "A workspace for staff", text: ua ? "Зміни й графік, завдання, чеклісти, нагадування, оголошення та стоп-лист. База знань, техкарти й навчання в одному місці." : "Shifts and schedules, tasks, checklists, reminders, announcements, and unavailable menu items. Knowledge, recipe cards, and training in one place." },
    { Icon: ShieldCheck, title: ua ? "Керівнику — Boss Mode" : "Boss Mode for management", text: ua ? "Запрошення персоналу, керування бронюваннями й роботою команди, контроль ознайомлення з оголошеннями. Ролі та точкові дозволи перевіряє бекенд." : "Staff invitations, reservation and team management, and announcement read receipts. Roles and individual permissions are enforced by the backend." },
  ];
  const stack = mednow ? [
    { Icon: Code2, title: ua ? "Клієнтська частина" : "Frontend", tech: "Flutter · Dart · Riverpod", text: ua ? "Спільна кодова база для iOS, Android та Web." : "A shared codebase for iOS, Android, and Web." },
    { Icon: Server, title: ua ? "Бекенд та дані" : "Backend and data", tech: "Firebase · TypeScript · Node.js", text: ua ? "Cloud Functions, Firestore, Storage та Hosting." : "Cloud Functions, Firestore, Storage, and Hosting." },
    { Icon: Workflow, title: ua ? "Зовнішні інтеграції" : "Integrations", tech: "LiveKit · LiqPay · Checkbox", text: ua ? "Відеозв’язок, платежі, фіскальні чеки та сповіщення." : "Video calls, payments, fiscal receipts, and notifications." },
    { Icon: ShieldCheck, title: ua ? "Якість та доставка" : "Quality and delivery", tech: "Flutter Test · GitHub Actions", text: ua ? "Тести клієнтів і бекенду, перевірка правил доступу, CI/CD." : "Client and backend tests, access rules testing, and CI/CD." },
  ] : project.id === "shelter" ? [
    { Icon: Code2, title: ua ? "Мобільний клієнт" : "Mobile client", tech: "Flutter · Dart · Riverpod · go_router", text: ua ? "iOS та Android: Material 3, Cupertino й нативні iOS-таби та презентери. Liquid Glass, Flutter Animate, Rive та Lottie. Montserrat, українська й англійська локалізації." : "iOS and Android: Material 3, Cupertino, native iOS tabs and presenters. Liquid Glass, Flutter Animate, Rive, and Lottie. Montserrat with Ukrainian and English localization." },
    { Icon: Server, title: ua ? "Бекенд та безпека" : "Backend and security", tech: "Firebase · TypeScript · Node.js 22", text: ua ? "Cloud Functions, Firestore та Storage з правилами доступу й індексами. Firebase Auth, Google Sign-In та App Check. Ролі й точкові дозволи на бекенді." : "Cloud Functions, Firestore, and Storage with access rules and indexes. Firebase Auth, Google Sign-In, and App Check. Backend-enforced roles and individual permissions." },
    { Icon: Workflow, title: ua ? "Медіа та сповіщення" : "Media and notifications", tech: "FCM · mobile_scanner · image_picker · video_player", text: ua ? "Push-сповіщення та центр повідомлень. QR- і штрих-коди для Expirenza, вибір та обрізання зображень, відео й кешування медіа." : "Push notifications and a notification centre. QR and barcode scanning for Expirenza, image picking and cropping, video, and media caching." },
    { Icon: ShieldCheck, title: ua ? "Тестування та доставка" : "Testing and delivery", tech: "Flutter Test · Vitest · Emulator Suite · GitHub Actions", text: ua ? "Mocktail, тести правил Firebase, coverage-v8 та ESLint. Gitleaks і pre-commit. Середовища dev, stage та prod; Crashlytics і Analytics для моніторингу." : "Mocktail, Firebase rules tests, coverage-v8, and ESLint. Gitleaks and pre-commit. Dev, stage, and prod environments; Crashlytics and Analytics for monitoring." },
  ] : project.id === "film-websites" ? [
    { Icon: Code2, title: ua ? "Фронтенд і візуальна подача" : "Frontend and presentation", tech: "Next.js · React · TypeScript · Tailwind CSS", text: ua ? "App Router, українська й англійська локалі. GSAP і Framer Motion для анімацій; оптимізація зображень у AVIF та WebP." : "App Router with Ukrainian and English locales. GSAP and Framer Motion animations; image optimization with AVIF and WebP." },
    { Icon: Server, title: ua ? "Дані та хостинг" : "Data and hosting", tech: "Firestore · Firebase Storage · App Hosting", text: ua ? "Три окремі бази даних і три сховища для брендів. Правила доступу Firestore та Storage, окремі брендові збірки зі спільної кодової бази." : "Three separate databases and storage buckets for the brands. Firestore and Storage access rules, with individual brand builds from a shared codebase." },
    { Icon: Workflow, title: ua ? "Контент та інтеграції" : "Content and integrations", tech: "Telegram Bot API · Webhooks · Node.js", text: ua ? "Інтеграція звернень із Telegram. Скрипти для міграції та завантаження контенту, сідингу Firestore і підготовки відео до відтворення через faststart." : "Telegram enquiry integration. Scripts for content migration and uploads, Firestore seeding, and preparing video playback with faststart." },
    { Icon: ShieldCheck, title: ua ? "Якість та ізоляція брендів" : "Quality and brand isolation", tech: "TypeScript Strict · Node.js Tests · npm", text: ua ? "Перевірки контактних форм, продуктивності, видимості контенту, брендових збірок та ізоляції даних. Окрема перевірка типів." : "Checks for contact forms, performance, content visibility, brand builds, and data isolation. A separate type check." },
  ] : [
    { Icon: Code2, title: ua ? "Фреймворк та інтерфейс" : "Framework and interface", tech: "Vite · vinext · React · TypeScript · Tailwind CSS", text: ua ? "Next.js-сумісний App Router поверх Vite з React Server Components. Плагіни React і RSC та стилізація через Tailwind CSS і PostCSS." : "A Next.js-compatible App Router on Vite with React Server Components. React and RSC plugins, with Tailwind CSS and PostCSS styling." },
    { Icon: Server, title: ua ? "Бекенд та дані" : "Backend and data", tech: "Cloudflare Workers · D1 · R2 · Drizzle ORM", text: ua ? "Worker із локальними біндінгами D1 та R2. Схема SQLite через Drizzle ORM, інструменти Drizzle Kit і Wrangler." : "A Worker with local D1 and R2 bindings. A SQLite schema managed with Drizzle ORM, plus Drizzle Kit and Wrangler tooling." },
    { Icon: Workflow, title: ua ? "Хостинг та інтеграції" : "Hosting and integrations", tech: "Firebase Hosting · Firebase SDK · Google Apps Script", text: ua ? "Експорт статичної збірки для Firebase Hosting, клієнтський SDK та моніторинг Firebase. Інтеграція з Google Apps Script." : "Static build export for Firebase Hosting, the Firebase client SDK, and Firebase monitoring. Google Apps Script integration." },
    { Icon: ShieldCheck, title: ua ? "Якість та інструменти" : "Quality and tooling", tech: "ESLint · Node.js Test Runner · OpenAI Sites", text: ua ? "Перевірки TypeScript, React Hooks та доступності JSX. Тести згенерованого HTML через node --test. Стартер vinext із плагіном OpenAI Sites Creator." : "Lint checks for TypeScript, React Hooks, and JSX accessibility. Rendered HTML tests with node --test. A vinext starter with the OpenAI Sites Creator plugin." },
  ];

  return (
    <div className="mednow-details">
      <FallingTechnologies locale={locale} active={active} technologies={mednow ? undefined : project.technologies} projectTitle={project.title} onSettled={onSettled} />
      <header className="mednow-heading">
        {icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={withBasePath(icon)} alt="" width={72} height={72} className={project.id === "film-websites" ? "project-brand-logo" : undefined} />
        ) : <span className="project-heading-icon"><Monitor size={32} aria-hidden="true" /></span>}
        <div>
          <h2 id="project-detail-title">{title}</h2>
          <p>{mednow ? (ua ? "Платформа телемедицини · iOS, Android та Web" : "Telemedicine platform · iOS, Android, and Web") : project.category[locale]}</p>
        </div>
      </header>
      <p className="mednow-intro">{mednow ? (ua ? "Єдина платформа для пацієнтів і лікарів. У браузері та на смартфоні." : "One platform for patients and doctors. In your browser and on your phone.") : project.description[locale]}</p>

      <nav className="mednow-platforms" aria-label={`${ua ? "Відкрити" : "Open"} ${project.title}`}>
        {platforms.map(({ name, detail, Icon, href }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer">
            <Icon className="mednow-platform-icon" size={28} aria-hidden="true" />
            <span><strong>{name}</strong><small>{detail}</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>

      <section className="mednow-section" aria-labelledby="mednow-about">
        <h3 id="mednow-about">{mednow ? (ua ? "Що це за платформа" : "About the platform") : (ua ? "Про проєкт" : "About the project")}</h3>
        <p>{project.longDescription[locale]}</p>
      </section>

      {project.role && <section className="mednow-section" aria-labelledby="project-role">
        <h3 id="project-role">{ua ? "Моя роль" : "My role"}</h3>
        <p>{project.role[locale]}</p>
      </section>}

      {problems.length > 0 && <section className="mednow-section" aria-labelledby="mednow-problems">
        <h3 id="mednow-problems">{ua ? "Які проблеми вирішує" : "Problems it solves"}</h3>
        <ul className="mednow-problems">
          {problems.map(({ Icon, title, text }) => (
            <li key={title}><Icon size={20} aria-hidden="true" /><div><h4>{title}</h4><p>{text}</p></div></li>
          ))}
        </ul>
      </section>}

      <section className="mednow-section" aria-labelledby="mednow-stack">
        <h3 id="mednow-stack">{ua ? "Технологічний стек" : "Technology stack"}</h3>
        <div className="mednow-stack-overview">
          {stack.map(({ Icon, title, tech, text }) => (
            <div key={title} className="mednow-stack-group">
              <Icon size={20} aria-hidden="true" />
              <div><h4>{title}</h4><p className="mednow-stack-tech">{tech}</p><p>{text}</p></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

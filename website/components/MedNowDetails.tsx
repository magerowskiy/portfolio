import { ArrowUpRight, CalendarDays, Code2, FileText, MessagesSquare, Monitor, Server, ShieldCheck, Smartphone, Workflow } from "lucide-react";
import type { Project } from "@/lib/projects";
import { FallingTechnologies } from "./FallingTechnologies";
import { withBasePath } from "@/lib/asset-path";

export function MedNowDetails({ project, locale, active }: { project: Project; locale: "ua" | "en"; active: boolean }) {
  const ua = locale === "ua";
  const platforms = [
    { name: ua ? "Вебплатформа" : "Web platform", detail: "medicalnow.app", Icon: Monitor },
    { name: "Android", detail: "Google Play", Icon: Smartphone },
    { name: "iOS", detail: "App Store", Icon: Smartphone },
  ];
  const problems = [
    { Icon: CalendarDays, title: ua ? "Складно знайти лікаря й час" : "Finding a doctor takes time", text: ua ? "Пошук за спеціальністю та онлайн-запис на доступний час." : "Search by specialty and book an available appointment online." },
    { Icon: MessagesSquare, title: ua ? "Консультація потребує поїздки" : "A consultation means travelling", text: ua ? "Чат і відеоконсультації з лікарем без відвідування клініки." : "Chat and video consultations with a doctor without a clinic visit." },
    { Icon: FileText, title: ua ? "Документи й поради губляться" : "Records and advice get scattered", text: ua ? "Медичні файли, історія консультацій і рекомендації в одному місці." : "Medical files, consultation history, and recommendations in one place." },
  ];
  const stack = [
    { Icon: Code2, title: ua ? "Клієнтська частина" : "Frontend", tech: "Flutter · Dart · Riverpod", text: ua ? "Спільна кодова база для iOS, Android та Web." : "A shared codebase for iOS, Android, and Web." },
    { Icon: Server, title: ua ? "Бекенд та дані" : "Backend and data", tech: "Firebase · TypeScript · Node.js", text: ua ? "Cloud Functions, Firestore, Storage та Hosting." : "Cloud Functions, Firestore, Storage, and Hosting." },
    { Icon: Workflow, title: ua ? "Зовнішні інтеграції" : "Integrations", tech: "LiveKit · LiqPay · Checkbox", text: ua ? "Відеозв’язок, платежі, фіскальні чеки та сповіщення." : "Video calls, payments, fiscal receipts, and notifications." },
    { Icon: ShieldCheck, title: ua ? "Якість та доставка" : "Quality and delivery", tech: "Flutter Test · GitHub Actions", text: ua ? "Тести клієнтів і бекенду, перевірка правил доступу, CI/CD." : "Client and backend tests, access rules testing, and CI/CD." },
  ];


  return (
    <div className="mednow-details">
      <FallingTechnologies locale={locale} active={active} />
      <header className="mednow-heading">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBasePath("/folder-art/mednow-icon.png")} alt="" width={72} height={72} />
        <div>
          <h2 id="project-detail-title">MedNow</h2>
          <p>{ua ? "Платформа телемедицини · iOS, Android та Web" : "Telemedicine platform · iOS, Android, and Web"}</p>
        </div>
      </header>
      <p className="mednow-intro">{ua ? "Єдина платформа для пацієнтів і лікарів. У браузері та на смартфоні." : "One platform for patients and doctors. In your browser and on your phone."}</p>

      <nav className="mednow-platforms" aria-label={ua ? "Відкрити MedNow" : "Open MedNow"}>
        {platforms.map(({ name, detail, Icon }, index) => (
          <a key={name} href={project.links[index].href} target="_blank" rel="noopener noreferrer">
            <Icon className="mednow-platform-icon" size={28} aria-hidden="true" />
            <span><strong>{name}</strong><small>{detail}</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>

      <section className="mednow-section" aria-labelledby="mednow-about">
        <h3 id="mednow-about">{ua ? "Що це за платформа" : "About the platform"}</h3>
        <p>{project.longDescription[locale]}</p>
      </section>

      <section className="mednow-section" aria-labelledby="mednow-problems">
        <h3 id="mednow-problems">{ua ? "Які проблеми вирішує" : "Problems it solves"}</h3>
        <ul className="mednow-problems">
          {problems.map(({ Icon, title, text }) => (
            <li key={title}><Icon size={20} aria-hidden="true" /><div><h4>{title}</h4><p>{text}</p></div></li>
          ))}
        </ul>
      </section>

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

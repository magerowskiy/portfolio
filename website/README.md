# Portfolio website

Особисте портфоліо `@magerowskiy` на Next.js App Router, React, TypeScript, Tailwind CSS та Framer Motion. Інтерфейс українською й англійською. Контент кейсів зберігається локально; авторизації, API-маршрутів, бази даних і серверної форми немає.

## Запуск

Потрібні Node.js ≥20.9.0 та npm. Залежності зафіксовані в `package-lock.json`.

```bash
cd website
npm ci
npm run dev
```

Сайт: [http://localhost:3000](http://localhost:3000).

Tailwind обробляється `@tailwindcss/turbopack` у `next.config.ts`. Запускайте стандартні `dev` та `build`: `--webpack` із поточною конфігурацією не генерує потрібні стилі.

## Команди

| Команда | Призначення |
| --- | --- |
| `npm run dev` | Локальний сервер із Turbopack |
| `npm run build` | Production-збірка |
| `npm start` | Запуск готової production-збірки |
| `npm run typecheck` | Перевірка TypeScript |
| `npm test` | Тести Node.js: рух натовпу, жести, кеш обкладинок, конфігурація заголовків |
| `npm run lint` | ESLint |
| `npm audit` | Актуальний аудит production- і dev-залежностей |

Production-перевірка на окремому порту:

```bash
npm run build
npm start -- --hostname 127.0.0.1 --port 3100
```

Під час збірки `next/font` може завантажувати Geist із Google Fonts. У готовому застосунку файли шрифтів віддаються локально.

## Де змінювати контент

- `lib/projects.ts` — кейси, описи, технології, посилання.
- `lib/project-art.ts` — кольори й рецепти обкладинок.
- `lib/i18n.ts` — українські та англійські тексти.
- `components/GlassFolder.tsx` — папки, аркуші та черга генерації обкладинок.
- `components/ProjectModal.tsx` — виліт, переворот і повернення картки з деталями.
- `components/Skills.tsx`, `components/useStackGestures.ts` — картки стеку та пружні підвіси.
- `components/ProblemCrowd.tsx`, `lib/problem-crowd.ts` — рух людей і думки.
- `app/globals.css` — загальні стилі, світло, skeleton, матеріали.
- `public/people/` — локальні персонажі Open Peeps (CC0), отримані з наданого прикладу.
- `public/folder-art/` — векторні елементи Shelter.
- `app/icon.svg`, `app/favicon.ico` — рожева M.

## Кешування

- **HTML / RSC:** статичний рендеринг і кеш контролює Next.js; загальний довгий `Cache-Control` для HTML вручну не встановлюється.
- **`/_next/static/`:** Next.js кешує ресурси з хешами у назвах як immutable. Ці заголовки не перевизначаються.
- **`/people/*`, `/folder-art/*`:** лише у production — `public, max-age=3600, stale-while-revalidate=86400`. Свіжий ресурс кешується на годину; застарілий може тимчасово віддаватися під час фонової перевірки. Після зміни файлу для негайного оновлення змініть його URL/ім’я або очистьте відповідний кеш.
- **Canvas:** один спільний LRU-кеш до 32 рецептів/розмірів. Однакові запити використовують спільний Promise; найдавніше невикористане значення витісняється. Кеш живе в пам’яті вкладки, без IndexedDB, service worker або зберігання зображень на диску.
- **DEV:** додаткове довге кешування ресурсів не вмикається.

Skeleton використовується як route fallback (`app/loading.tsx`) та поки генерується обкладинка. Штучної затримки готового контенту немає; на швидкому з’єднанні fallback може бути непомітним.

## Безпека й приватність

`next.config.ts` задає CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` і `Permissions-Policy`. Заголовок `X-Powered-By` вимкнений. У production додатково ввімкнені HSTS на рік та `upgrade-insecure-requests`; публічний хостинг повинен обслуговувати сайт через HTTPS.

CSP обмежує ресурси й мережеві з’єднання власним origin, блокує вбудовування сторінки, плагіни й надсилання форм. Зовнішні сайти відкриваються звичайними посиланнями з `noopener noreferrer`.

**Межа поточного CSP:** `script-src` і `style-src` дозволяють `'unsafe-inline'` для статичного bootstrap Next.js та inline-стилів/анімацій. Це не суворий захист від усіх видів XSS. Nonce-based CSP потребував би динамічного рендерингу й окремої зміни стратегії кешування. `'unsafe-eval'` і WebSocket-джерела дозволені лише в DEV для HMR.

Сайт не має аналітики чи рекламних інтеграцій. Компонент `CookieBanner` зберігає лише вибір користувача в `localStorage` під ключем `portfolio_cookie_consent`; це не серверна cookie й не механізм авторизації. Контактні кнопки ведуть у пошту, GitHub та Telegram, а не надсилають дані на бекенд.

Секрети й `.env*` не комітити; вони вже виключені `.gitignore`. Для поточного сайту змінні середовища та API-ключі не потрібні.

## Перевірки та межі

Після змін:

```bash
npm test
npm run typecheck
npm run build
npm audit
```

На 2026-11-26 npm audit не повідомив відомих вразливостей у встановленому lockfile. Це перевірка відомих advisory, а не повний аудит застосунку.

Тести покривають логіку, але не замінюють перевірку Safari/Chrome та реального телефона: відкриття/повернення аркушів, переворот, drag, свайп, клавіатуру, reduced motion та CSP-помилки в консолі потрібно перевіряти у браузері.

## Публікація

Workflow `.github/workflows/pages.yml` запускає тести, перевірку TypeScript і production build для PR та `main`, а після успішного build автоматично публікує `main` у GitHub Pages. У **Settings → Pages → Build and deployment → Source** виберіть **GitHub Actions**.

Поле **Custom domain** залиште порожнім, якщо використовуєте стандартну адресу `https://magerowskiy.github.io/portfolio/`. Для власного домену його потрібно спершу налаштувати у DNS, а потім внести у це поле та оновити `NEXT_PUBLIC_SITE_URL` і `NEXT_PUBLIC_BASE_PATH` у workflow (`/portfolio` → порожній рядок).

Картка поширення Open Graph/Twitter доступна у `/opengraph-image.png`. GitHub Pages не підтримує серверні HTTP-заголовки з `next.config.ts`, тому CSP та інші заголовки безпеки, що налаштовуються там, на статичному хостингу не застосовуються.

Перед завантаженням Pages-артефакту CI запускає `node scripts/check-export.mjs`: перевіряє регістр `/portfolio/` та наявність ресурсів, на які посилається HTML. Для ручної перевірки виконайте цю команду після static-збірки з тим самим `NEXT_PUBLIC_BASE_PATH`.

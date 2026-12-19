# Book Tracker

SPA-застосунок для пошуку книг, перегляду детальної інформації про твори й авторів та ведення власної читацької бібліотеки зі статусами читання, оцінками (1–10) і нотатками. Підсумковий командний проєкт лабораторної роботи №7 (**Team 3**) з інженерії клієнтських веб-систем.

## Посилання

- **Live-версія (Vercel):** [https://book-tracker-sigma-sooty.vercel.app](https://book-tracker-sigma-sooty.vercel.app)
- **GitHub-репозиторій:** [https://github.com/KarinaOvsepian/book-tracker](https://github.com/KarinaOvsepian/book-tracker)
- **Дошка задач (GitHub Projects):** [https://github.com/users/KarinaOvsepian/projects/1](https://github.com/users/KarinaOvsepian/projects/1)

## Технологічний стек

- **Frontend:** Vue 3.5+ (Composition API, `<script setup lang="ts">`), TypeScript (`strict: true`, заборона `any`), Vite
- **Маршрутизація та стан:** Vue Router 5 (History API + lazy routes), Pinia (setup stores) + `pinia-plugin-persistedstate`
- **Форми та валідація:** VeeValidate + Zod (`@vee-validate/zod`)
- **Стилізація:** Tailwind CSS v4 (`@tailwindcss/vite`) з ручною темною темою (`@custom-variant dark`) і мобільною адаптивністю від `360px`
- **Якість коду та CI/CD:** ESLint (Flat Config + `eslint-config-prettier`), Prettier, Husky, GitHub Actions, деплой на Vercel

### Чому обрано чистий Tailwind CSS v4 без додаткової UI-бібліотеки

Для проєкту свідомо використано **чистий Tailwind CSS v4** замість підключення PrimeVue, Vuetify чи Shadcn-vue з таких причин:

1. **Невеликий набір спільних примітивів.** У _Book Tracker_ немає складних enterprise-компонентів на кшталт датагрідів, деревоподібних списків чи календарів — потрібні лише 4 базові елементи (`BaseModal`, `EmptyState`, `ErrorState`, `ToastContainer`), картки та прості форми.
2. **Мінімальний бандл і відсутність runtime-навантаження.** Tailwind v4 компілює лише реально використані utility-класи на етапі збірки без зайвого JS-коду й великих тем сторонніх бібліотек.
3. **Єдиний підхід до стилізації та сумісність з FSD.** Немає конфліктів специфічності, обгорток `:deep()` чи перевизначення чужих внутрішніх класів; світла й темна теми налаштовуються однією директивою `@custom-variant dark (&:where(.dark, .dark *));`.
4. **Точний контроль мобільної адаптивності від `360px`.** Компоненти одразу проєктувалися під вузькі екрани — зокрема, `BaseModal` працює як _bottom-sheet_ на мобільних (`max-h-[90dvh]`) і центрований діалог на десктопі.
5. **Простота командної розробки й менше залежностей.** Для команди з 4 осіб це зменшує поріг узгодження API сторонніх бібліотек і генераторів та уникає конфліктів версій пакетів.
6. **Усвідомлений компроміс (доступність).** Головний недолік відмови від готової UI-бібліотеки — потреба самостійно дбати про клавіатурну навігацію, керування фокусом і ARIA. Це компенсовано під час фінального полірування: у `BaseModal` додано focus management і підтримку `Escape`, перевірено контраст кольорів, `aria-label` та ієрархію заголовків.

## Предметна область та використане API

Предметна область — **трекер читання книг** (_Book Tracker_). Джерелом даних про книги, обкладинки й авторів є публічний **[Open Library API](https://openlibrary.org)** (авторизація та API-ключі не потрібні):

| Ендпоінт                                                     | Призначення                                                                                              |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `GET https://openlibrary.org/search.json`                    | Пошук книг за запитом (`q`), пагінація (`page`, `limit`), вибірка полів (`fields`) і сортування (`sort`) |
| `GET https://openlibrary.org/works/:workId.json`             | Детальна інформація про твір (опис, дата першої публікації, теми, ідентифікатори авторів та обкладинок)  |
| `GET https://openlibrary.org/authors/:authorId.json`         | Дані про авторів твору (ім'я, біографія, роки життя, фото)                                               |
| `https://covers.openlibrary.org/b/id/:coverId-{S\|M\|L}.jpg` | Обкладинки книг (з fallback-заглушкою при відсутності або помилці завантаження)                          |
| `https://covers.openlibrary.org/a/id/:photoId-M.jpg`         | Фото авторів                                                                                             |

Усі HTTP-запити централізовано проходять через `src/shared/api/httpClient.ts` (із `HttpError`, `AbortSignal` для скасування застарілих запитів і тайм-аутом через `AbortSignal.timeout` + `AbortSignal.any`). Сирі `snake_case` DTO перетворюються у чисті `camelCase` доменні моделі всередині `entities/*/api/mappers.ts` і не експортуються за межі слайсів.

## Склад команди та розподіл відповідальності (Team 3)

| Учасник                | Роль       | Шари та слайси FSD                                                                                                                                                                                                                  | Ключові функції та сторінки                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Карина Овсепян**     | Тімлід     | `app/` (router, guards, Pinia, `App.vue`)<br>`shared/` (`httpClient`, константи, роути, базовий UI-kit)<br>`entities/session/`<br>`features/auth/`<br>`pages/login/`, `pages/not-found/`                                            | Ініціалізація репозиторію, CI/CD, branch protection, HTTP-клієнт з тайм-аутом, Toast-сповіщення (без `alert()`/`confirm()`), авторизація (`LoginForm` на VeeValidate + Zod, `LogoutButton`), захищені маршрути з `?redirect=...`, сторінка 404, захист дій і ізоляція бібліотеки за `email`, `favicon.svg`, деплой і `README.md`.                           |
| **Оксана Михалинчук**  | Розробниця | `entities/book/` (`bookRepository`, DTO-мапери, `BookCard`, `BookCardSkeleton`)<br>`features/search-books/`, `features/sort-books/`<br>`widgets/book-catalog/`<br>`pages/catalog/`                                                  | Каталог книг з Open Library Search API, пошук із debounce (`useDebouncedRef`), сортування, серверна пагінація, синхронізація `q`, `sort`, `page` з `route.query`, стани `loading` / `error + retry` / `empty`, скасування запитів через `AbortController`, фінальне рев'ю PR#35,#36 якості та доступності (`BaseModal`, контраст, тайм-аут, `favicon.svg`). |
| **Степан Мельник**     | Розробник  | `entities/author/` (`authorRepository`, DTO-мапери, `AuthorBadge`, `AuthorCard`)<br>`features/prefetch-book/`<br>`widgets/book-details-view/`<br>`pages/book-details/`                                                              | Динамічна сторінка `/books/:workId`, завантаження деталей твору (Works API) та пов'язаних авторів (Authors API через `Promise.allSettled`), кешований `prefetch` при наведенні/фокусі на картку книги (TTL + дедуплікація `inFlight` запитів), стани `not found` / `network error + retry`, використання `APP_ROUTES` із `@/shared`.                        |
| **Дмитро Ковальський** | Розробник  | `entities/library-item/` (Pinia setup store + persistence)<br>`features/manage-library/`, `features/filter-library/`, `features/toggle-theme/`<br>`widgets/header/`, `widgets/library-shelf/`<br>`pages/library/`, `pages/profile/` | Власна бібліотека (CRUD, статуси читання, оцінки 1–10, відгуки через VeeValidate + Zod, `isPending`, `onBeforeRouteLeave`), фільтрація й сортування полиці, адаптивний хедер із мобільним бургер-меню та лічильником, темна тема з persistence, сторінка профілю зі статистикою, `afterHydrate`-захист сховища та полірування доступності.                  |

### Етапи розробки та командний Git-процес

| Етап       | Зміст робіт                                                                                                                                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Етап 0** | Ініціалізація репозиторію `book-tracker`, branch protection на `main` (PR + 1 approve + CI, вимкнений Squash Merge), налаштування Vite, Tailwind CSS v4, Prettier, ESLint, Husky, GitHub Actions CI та каркасу `shared/` / `app/`.   |
| **Етап 1** | Створення GitHub Projects Kanban-дошки (`Todo`, `In Progress`, `In Review`, `Done`), декомпозиція на атомарні GitHub Issues (`#1`–`#14`), домовленість про Conventional Commits.                                                     |
| **Етап 2** | Паралельна розробка шару `entities/` (`session`, `book`, `author`, `library-item`).                                                                                                                                                  |
| **Етап 3** | Паралельна розробка шару `features/` (`auth`, `search-books`, `sort-books`, `prefetch-book`, `manage-library`, `filter-library`, `toggle-theme`).                                                                                    |
| **Етап 4** | Розробка шарів `widgets/`, `pages/` і маршрутизації у дві хвилі: незалежна Хвиля А (з тимчасовим `RoutePlaceholder`) та інтеграційна Хвиля Б (підключення `AppHeader`, `useThemeStore`, `LibraryActionButton` і `LibraryItemModal`). |
| **Етап 5** | Аудит імпортів FSD, перевірка відсутності `any`/хардкодів/`alert()`/`confirm()`, тестування адаптивності на `360×800` і `390×844`, усунення знайдених зауважень.                                                                     |
| **Етап 6** | Полірування перед релізом, деплой на Vercel, smoke-тест live-версії та фінальна документація `README.md`.                                                                                                                            |

**Ротація взаємного Code Review:** Карина → Оксана → Степан → Дмитро → Карина. Усі зміни зливаються через стандартний **Create a merge commit** для збереження авторської історії комітів.

## Архітектура проєкту (Feature-Sliced Design)

У проєкті застосовано **6 шарів FSD зверху вниз**: `app → pages → widgets → features → entities → shared` (шар `processes` не використовується). Правила архітектури:

- імпорти дозволені лише з нижчих шарів;
- слайси одного шару не імпортують один одного напряму;
- зовнішній доступ до слайсу відбувається виключно через його публічний API (`index.ts`).

```text
src/
├── main.ts                       # Точка входу: ініціалізація Pinia, useThemeStore, Router
├── app/
│   ├── App.vue                   # Кореневий каркас (AppHeader, RouterView + Transition, ToastContainer)
│   │                             # + синхронізація активного email із useLibraryStore (без порушення FSD)
│   ├── providers/pinia.ts        # Ініціалізація Pinia з pinia-plugin-persistedstate
│   ├── router/index.ts           # Lazy-маршрути, meta, auth/guest guards, scrollBehavior, document.title
│   └── styles/main.css           # Підключення Tailwind CSS v4 та @custom-variant dark
├── pages/
│   ├── catalog/                  # /books — каталог книг
│   ├── book-details/             # /books/:workId — деталі книги та автори
│   ├── library/                  # /library — захищена бібліотека (onBeforeRouteLeave + BaseModal)
│   ├── profile/                  # /profile — захищений профіль користувача зі статистикою
│   ├── login/                    # /login — сторінка входу (guestOnly + безпечний redirect)
│   └── not-found/                # /:pathMatch(.*)* — сторінка 404
├── widgets/
│   ├── header/                   # Адаптивний хедер (десктоп + бургер-меню < 768px, лічильник, тема)
│   ├── book-catalog/             # Пошук, сортування, сітка карток/скелетонів, пагінація, route.query
│   ├── book-details-view/        # Відображення обкладинки, опису, тем, авторів і слоту дій
│   └── library-shelf/            # Фільтрація та список книг власної бібліотеки
├── features/
│   ├── auth/                     # LoginForm (VeeValidate + Zod), LogoutButton
│   ├── search-books/             # useDebouncedRef, BookSearchInput
│   ├── sort-books/               # SORT_OPTIONS, BookSortSelect
│   ├── prefetch-book/            # bookDetailsCache (TTL + inFlight), useBookPrefetch
│   ├── manage-library/           # libraryItemSchema (Zod), LibraryItemModal, LibraryActionButton (auth guard)
│   ├── filter-library/           # Константи фільтрів/сортування полиці, LibraryFilterBar
│   └── toggle-theme/             # useThemeStore (persistence), ThemeToggle
├── entities/
│   ├── book/                     # DTO, доменні типи, mappers, bookRepository, BookCard, BookCardSkeleton
│   ├── author/                   # DTO, доменний тип, mappers, authorRepository, AuthorBadge, AuthorCard
│   ├── library-item/             # Константа статусів/лімітів, useLibraryStore, ReadingStatusBadge
│   └── session/                  # UserSession, useSessionStore (UUID id, нормалізований email)
└── shared/
    ├── api/httpClient.ts         # Обгортка над fetch (params, AbortSignal, timeout, HttpError)
    ├── config/                   # constants.ts (API_CONFIG, STORAGE_KEYS, THEME, TOAST_TYPE, PAGINATION_CONFIG)
    │                             # routes.ts (APP_NAME, APP_ROUTES, ROUTE_NAMES)
    ├── lib/safeRedirect.ts       # Захист від open redirect та циклічних редіректів на /login
    ├── model/useToastStore.ts    # Глобальна система сповіщень (замість alert/confirm)
    └── ui/                       # BaseModal, EmptyState, ErrorState, ToastContainer
```

## Розподіл Server State та Client State

| Тип стану                                            | Що належить                                                                                               | Як реалізовано                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Server State** (зовнішні дані з Open Library API)  | Результати пошуку книг, пагінація, деталі творів, інформація про авторів                                  | Ізольовані `bookRepository` та `authorRepository` поверх `httpClient`, перетворення DTO → доменна модель у `mappers.ts`, `AbortController` для захисту від гонки запитів, кеш попереднього завантаження (`bookDetailsCache` з TTL і дедуплікацією `inFlight`), повні UI-стани (`loading`, `error + retry`, `empty`, `not found`).             |
| **Client-Owned State** (стан браузера й користувача) | Власна бібліотека (`LibraryItem[]` по користувачах), сесія користувача, тема інтерфейсу, Toast-сповіщення | Pinia **setup stores** з `pinia-plugin-persistedstate` та централізованими ключами у `STORAGE_KEYS`: `book_tracker_library`, `book_tracker_session`, `book_tracker_theme`. Усі клієнтські ID створюються через `crypto.randomUUID()` синхронно до мутацій. Стан фільтрів каталогу (`q`, `sort`, `page`) синхронізовано з URL (`route.query`). |

> **Примітка щодо клієнтської авторизації:** оскільки застосунок є SPA без власного бекенду та бази даних, сесія (`useSessionStore`) і розділення бібліотек за нормалізованим `email` (`itemsByUser` у `useLibraryStore`) реалізовані в `localStorage` для коректного UX та демонстрації guards/валідації. У продакшені справжню автентифікацію, права доступу й ізоляцію даних контролює бекенд.

## Реалізовані розширення (5 обов'язкових для команди з 4 осіб)

1. **Валідація форм через VeeValidate + Zod (2 форми):**
   - `LoginForm` (ім'я, валідний email, пароль, кнопка швидкого заповнення демо-даними, блокування кнопки, Toast-сповіщення);
   - `LibraryItemModal` (статус читання, цілочисельна оцінка 1–10 з обов'язковістю для статусу «Прочитано», ліміт довжини нотатки, індикатор `isPending`).
2. **Lazy routes (`() => import(...)`)** для всіх сторінок застосунку (`/books`, `/books/:workId`, `/library`, `/profile`, `/login`, `404`) з окремими JS-чанками.
3. **Navigation guards із `route.meta`:**
   - захист маршрутів `/library` і `/profile` (`meta.requiresAuth`) із редіректом на `/login?redirect=...` і безпечним поверненням через `resolveSafeRedirect`;
   - перенаправлення авторизованих користувачів із `/login` (`meta.guestOnly`);
   - динамічне оновлення `document.title` у `router.afterEach`;
   - захист виходу з незбереженої форми на `/library` через `onBeforeRouteLeave` і кастомний `BaseModal`.
4. **Prefetch даних при наведенні курсора або фокусі (`mouseenter` / `focus`)** на `BookCard` із фоновим завантаженням книги та авторів в in-memory кеш (TTL + уникнення дублювання `inFlight` запитів), щоб `/books/:workId` відкривався миттєво.
5. **Темна тема з persistence** у `localStorage` (`book_tracker_theme`) та миттєвим застосуванням класу `.dark` на `<html>` під час старту застосунку у `src/main.ts`.

## Інструкція запуску локально

### Вимоги

- **Node.js** `>= 22.22`
- **npm** (постачається разом із Node.js)

### Кроки запуску

```bash
git clone https://github.com/KarinaOvsepian/book-tracker.git
cd book-tracker
npm install
npm run dev
```

За замовчуванням застосунок буде доступний за адресою `http://localhost:5173`.

### Змінні оточення

Змінні оточення (`.env`) **не потрібні** — Open Library API є публічним і не вимагає токенів або API-ключів. Базові URL і конфігурація задані в `src/shared/config/constants.ts`.

### Доступні npm-скрипти

| Команда                | Опис                                                          |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Запуск локального dev-сервера Vite                            |
| `npm run build`        | Перевірка типів (`vue-tsc -b`) та production-збірка у `dist/` |
| `npm run preview`      | Локальний попередній перегляд зібраної версії                 |
| `npm run type-check`   | Перевірка типів TypeScript без генерації файлів               |
| `npm run lint`         | Перевірка коду ESLint                                         |
| `npm run format`       | Форматування файлів Prettier                                  |
| `npm run format:check` | Перевірка форматування Prettier (використовується в CI)       |

### Деплой на Vercel

Проєкт налаштовано для деплою як статичний SPA (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`). Файл `vercel.json` у корені репозиторію перенаправляє всі маршрути на `/index.html`, щоб пряме відкриття та оновлення вкладених шляхів (наприклад, `/books/OL45804W` або `/library`) не повертало 404.

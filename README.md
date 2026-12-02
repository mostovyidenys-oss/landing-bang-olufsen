# Landing Bang & Olufsen — лабораторна №10

Фінальний проєкт: адаптивний лендинг за макетом Figma, pixel perfect.

- **Варіант:** 1 — Bang & Olufsen, методологія **BEM + SMACSS**
- **Макет:** [Figma, сторінка v2 B&O](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6817-432)
- **Сайт (список завдань):** https://mostovyidenys-oss.github.io/landing-bang-olufsen/
- **Лендинг за макетом (завдання 4):** https://mostovyidenys-oss.github.io/landing-bang-olufsen/landing.html

## Де яке завдання

Стартова сторінка сайту — список завдань 1–7. Кожне завдання відкривається окремою сторінкою (`task-1.html` … `task-7.html`), завдання 4 — це сам лендинг `landing.html` (точно за макетом). Сторінки завдань зібрані з тих самих токенів і шаблонів: `src/pages/task-*.pug`, каркас `src/layouts/report.pug`, стилі `src/styles/report.scss`. Нижче — файли кожного завдання.

### Завдання 1. Аналіз макета та ресурси

- Дизайн-токени (кольори, шрифти, брейкпоінти, сітка, радіуси): [`src/styles/abstracts/_variables.scss`](src/styles/abstracts/_variables.scss); у CSS-змінні їх переводить [`src/styles/base/_root.scss`](src/styles/base/_root.scss).
- Розбиття на БЕМ-блоки: таблиця в розділі [«БЕМ-декомпозиція»](#бем-декомпозиція).
- Фото з Figma (2x): [`src/assets/source/`](src/assets/source/); логотип та іконки SVG: [`src/assets/icons/`](src/assets/icons/); SVG-спрайт: [`src/includes/sprite.pug`](src/includes/sprite.pug).
- Оптимізація фото (AVIF / WebP / JPG): скрипт [`scripts/images.mjs`](scripts/images.mjs) (`npm run images`), результат у [`src/assets/images/`](src/assets/images/).
- Шрифти Manrope та Inter з `font-display: swap`: [`src/includes/fonts.pug`](src/includes/fonts.pug).

### Завдання 2. Архітектура стилів (BEM + SMACSS)

- Папки SMACSS: [`src/styles/`](src/styles/) → `abstracts`, `base`, `layout` (`l-`), `modules` (БЕМ-блоки), `state` (`is-`).
- Порядок підключення: [`src/styles/main.scss`](src/styles/main.scss).
- Правила лінтера (БЕМ, вкладеність ≤ 3, без `id` та `!important`): [`.stylelintrc.json`](.stylelintrc.json).
- Опис: розділ [«Архітектура стилів»](#архітектура-стилів-smacss).

### Завдання 3. Модульна сітка

- Сітка 2 / 6 / 12 колонок: [`src/styles/layout/_grid.scss`](src/styles/layout/_grid.scss); поля й максимальна ширина: [`src/styles/layout/_container.scss`](src/styles/layout/_container.scss).
- Розстановка по колонках (`grid-column`): наприклад [`_recommended.scss`](src/styles/modules/_recommended.scss), [`_category.scss`](src/styles/modules/_category.scss), [`_about.scss`](src/styles/modules/_about.scss), [`_contacts.scss`](src/styles/modules/_contacts.scss).
- Щоб показати колонки, додай елементу з класом `l-grid` клас `l-grid--debug`.

### Завдання 4. Верстка сторінки

| Частина сторінки              | Розмітка (Pug)                                                 | Стилі                                                                                                                                                                 |
| ----------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Шапка + меню без JS           | [`components/header.pug`](src/components/header.pug)           | [`_header.scss`](src/styles/modules/_header.scss), [`_menu.scss`](src/styles/modules/_menu.scss)                                                                      |
| Перший екран «Your senses»    | [`components/hero.pug`](src/components/hero.pug)               | [`_hero.scss`](src/styles/modules/_hero.scss)                                                                                                                         |
| Recommended (картки товарів)  | [`components/recommended.pug`](src/components/recommended.pug) | [`_recommended.scss`](src/styles/modules/_recommended.scss), [`_product-card.scss`](src/styles/modules/_product-card.scss)                                            |
| «Sound. Vision.» (категорії)  | [`components/categories.pug`](src/components/categories.pug)   | [`_categories.scss`](src/styles/modules/_categories.scss), [`_category.scss`](src/styles/modules/_category.scss)                                                      |
| Банер + «Timeless»            | [`components/about.pug`](src/components/about.pug)             | [`_banner.scss`](src/styles/modules/_banner.scss), [`_about.scss`](src/styles/modules/_about.scss)                                                                    |
| Contact us (форма + контакти) | [`components/contacts.pug`](src/components/contacts.pug)       | [`_contacts.scss`](src/styles/modules/_contacts.scss), [`_contact-form.scss`](src/styles/modules/_contact-form.scss), [`_field.scss`](src/styles/modules/_field.scss) |

- Каркас сторінки: [`src/layouts/main.pug`](src/layouts/main.pug), збірка секцій: [`src/pages/landing.pug`](src/pages/landing.pug).
- Міксини (`+icon`, `+btn`, `+picture`, `+product-card`): [`src/mixins/mixins.pug`](src/mixins/mixins.pug); дані (товари, категорії, контакти): [`src/data/data.pug`](src/data/data.pug).
- Стани: кнопки — [`_button.scss`](src/styles/modules/_button.scss), поля — [`_field.scss`](src/styles/modules/_field.scss), наведення в шапці — [`_header.scss`](src/styles/modules/_header.scss), фокус — [`src/styles/base/_typography.scss`](src/styles/base/_typography.scss).

### Завдання 5. Pixel perfect

- Знімки макета 1:1: [`docs/mockup/`](docs/mockup/).
- Накладання макета на сайт (320 / 744 / 1260): [`docs/checks/`](docs/checks/) та розділ [«Перевірки»](#перевірки).

### Завдання 6. Якість: W3C та PageSpeed

- Скріншоти: [`docs/checks/w3c.jpg`](docs/checks/w3c.jpg), [`pagespeed-mobile.jpg`](docs/checks/pagespeed-mobile.jpg), [`pagespeed-desktop.jpg`](docs/checks/pagespeed-desktop.jpg); результати в розділі [«Перевірки»](#перевірки).

### Завдання 7. Публікація та README

- Автопублікація на GitHub Pages: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml); адреса сайту (`base`): [`vite.config.js`](vite.config.js).
- Перевірка комітів (husky + lint-staged + commitlint): [`.husky/`](.husky/), [`commitlint.config.js`](commitlint.config.js).
- Цей README.

## Запуск

Потрібен Node.js 20+.

| Команда           | Що робить                                                                  |
| ----------------- | -------------------------------------------------------------------------- |
| `npm install`     | встановлює залежності                                                      |
| `npm run dev`     | запускає сайт локально й відкриває браузер (http://localhost:5173)         |
| `npm run build`   | збирає готовий сайт у `dist/`                                              |
| `npm run preview` | відкриває зібраний `dist/` (http://localhost:4173/landing-bang-olufsen/)   |
| `npm run lint`    | Stylelint (SCSS) + перевірка форматування Prettier                         |
| `npm run format`  | форматує код Prettier                                                      |
| `npm run images`  | робить з `src/assets/source/*.png` AVIF/WebP/JPG потрібних ширин (`sharp`) |

Перед кожним комітом husky + lint-staged автоматично запускають Stylelint і Prettier для змінених файлів.

## Інструменти

- **Vite + Vituum + Pug**: збірка, шаблони сторінки.
- **Sass (SCSS)**: змінні, функції, міксини, `@use`/`@forward`.
- **PostCSS + Autoprefixer**: префікси за `browserslist` (останні 2 версії Chrome, Firefox, Edge, Safari, iOS Safari).
- **sharp**: оптимізація зображень (`scripts/images.mjs`).
- **Prettier, Stylelint, husky, lint-staged**: якість коду.
- **GitHub Actions**: публікація на GitHub Pages (`.github/workflows/deploy.yml`).

JavaScript на сторінці немає: меню працює через `:target`.

## Структура

```
src/
├─ pages/
│  ├─ index.pug           стартова: список завдань 1–7
│  ├─ landing.pug         лендинг за макетом (завдання 4)
│  └─ task-*.pug          сторінки завдань 1, 2, 3, 5, 6, 7
├─ layouts/report.pug     каркас сторінок завдань
├─ layouts/main.pug       каркас HTML (blocks: meta, title, styles, content, scripts)
├─ components/            секції: header (+ меню), hero, recommended, categories, about, contacts
├─ mixins/mixins.pug      +icon, +btn, +section-title, +picture, +product-card
├─ data/data.pug          дані: контакти, меню, товари, категорії
├─ includes/              meta, шрифти, SVG-спрайт іконок
├─ assets/
│  ├─ source/             PNG, вивантажені з Figma (2x)
│  ├─ images/             результат npm run images (AVIF / WebP / JPG)
│  └─ icons/              логотип та іконки SVG з макета
└─ styles/                SCSS (див. нижче)
docs/mockup/              знімки макета 1:1 для накладання PerfectPixel
```

## БЕМ-декомпозиція

| Блок            | Що це                                         | Елементи / модифікатори                                                                         |
| --------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `header`        | шапка поверх фото                             | `__inner`, `__actions`, `__phone`, `__phone-number`, `__burger`, `__burger-icon--hover`         |
| `logo`          | логотип                                       | `__image`                                                                                       |
| `icon`          | SVG-іконка зі спрайта                         | —                                                                                               |
| `menu`          | повноекранне меню                             | `__header`, `__close`, `__body`, `__list`, `__item`, `__link`, `__contacts`, `__phone`, `__cta` |
| `hero`          | перший екран                                  | `__picture`, `__image`, `__inner`, `__title`                                                    |
| `section-title` | заголовок секції (спільний для всіх)          | —                                                                                               |
| `product-card`  | картка товару                                 | `__picture`, `__image`, `__title`, `__text`, `__price`, `--spaced`                              |
| `recommended`   | секція Recommended                            | `__inner`, `__title`, `__list`, `__item`                                                        |
| `category`      | категорія: 2 фото + назва                     | `__picture`, `__image`, `__title`                                                               |
| `categories`    | секція «Sound. Vision.»                       | `__inner`, `__title`, `__list`, `__button`                                                      |
| `button`        | кнопка (default / hover / pressed)            | —                                                                                               |
| `banner`        | фото на всю ширину                            | `__picture`, `__image`                                                                          |
| `about`         | секція «Timeless»                             | `__banner`, `__content`, `__inner`, `__title`, `__text`                                         |
| `field`         | поле вводу (default / hover / focus / filled) | `--textarea`                                                                                    |
| `contact-form`  | форма                                         | `__field`, `__button`                                                                           |
| `contacts`      | секція Contact us (footer)                    | `__inner`, `__title`, `__form`, `__info`, `__list`, `__label`, `__value`                        |

Зовнішні відступи й місце в сітці блок отримує через мікс від батька, наприклад `class="button categories__button"`.

## Архітектура стилів (SMACSS)

```
src/styles/
├─ abstracts/   токени, функції rem() / color() / grid(), міксини mq(), visually-hidden, focus-ring, text()
├─ base/        стилі тегів без класів: :root-змінні, reset, типографіка, :focus-visible
├─ layout/      каркас з префіксом l-: .l-container, .l-grid (+ .l-grid--debug)
├─ modules/     БЕМ-блоки, один блок = один файл
├─ state/       глобальні стани з префіксом is-: .is-hidden, .is-visually-hidden
└─ main.scss    порядок підключення: base → layout → modules → state
```

- Іменування: БЕМ `block__element--modifier`, префікси SMACSS `l-` (layout) та `is-` (state).
- Stylelint перевіряє шаблон класів, вкладеність ≤ 3, відсутність `id`-селекторів і `!important`.
- Стани, що належать модулю (наведення, `:target` у меню), описані в самому модулі.
- Медіазапити тільки через `mq()`, mobile first.

## Модульна сітка

| Ширина     | Колонок | Gutter | Поля  |
| ---------- | ------- | ------ | ----- |
| 320        | 2       | 20px   | 20px  |
| 744        | 6       | 24px   | 72px  |
| 1260 (max) | 12      | 24px   | 120px |

`.l-container` задає поля й `max-width: 1260px` (вміст 1020px по центру). `.l-grid` — CSS Grid на 2 / 6 / 12 колонок, значення беруться з токена `$grid`. Елементи розставлені по колонках (`grid-column: span 4`, `8 / span 5`), а не фіксованою шириною в пікселях. Наприклад, картки Recommended займають 2 / 6 / 4 колонки, фото категорій 1+1 / 3+3 / 6+6. Головне фото й банер ідуть на всю ширину екрана й обрізаються через `object-fit: cover` (за блоками Image logic).

## Зображення та шрифти

- Фото, логотип та іконки вивантажені з макета Figma (фото у 2x). `npm run images` робить з них AVIF, WebP і JPG у кількох ширинах.
- `<picture>` + `srcset`/`sizes`, у `<img>` задані `width`/`height` (немає CLS). Головне фото — `fetchpriority="high"`, решта — `loading="lazy"`.
- Для мобільних карток і категорій окрема обрізка (`<source media>`), як у макеті 320.
- Шрифти з Google Fonts: Manrope 400/700, Inter 700, `display=swap` + `preconnect`.

## Меню без JavaScript і доступність

- Бургер — посилання на `#menu`; меню показується через `.menu:target`. Хрестик і будь-який пункт меню переводять на інший якір, і меню закривається.
- Наведення: на телефоні з'являється номер, бургер змінює іконку (кадр Header Hovers); у меню під пунктом з'являється лінія.
- Кнопки: default / hover / pressed (`:active`). Поля: default / hover / focus / filled; після введення некоректних даних — червона рамка (`:user-invalid`).
- Кожен інтерактивний елемент має видимий `:focus-visible` (помаранчева рамка з макета). Іконки-посилання мають `aria-label`, підписи полів сховані візуально, але доступні скрінрідерам. Є посилання «Skip to content».

## Перевірки

### Pixel perfect (макет 50% поверх сторінки)

Скріншоти опублікованої сторінки на ширинах 320 / 744 / 1260, поверх них напівпрозорий макет. Розбіжність не більше 3px (вимірювалася через `getBoundingClientRect` по ключових елементах).

| 320                            | 744                            | 1260                             |
| ------------------------------ | ------------------------------ | -------------------------------- |
| ![320](docs/checks/pp-320.jpg) | ![744](docs/checks/pp-744.jpg) | ![1260](docs/checks/pp-1260.jpg) |

### W3C Validator

0 помилок, 0 попереджень. Є лише інформаційні примітки «Trailing slash on void elements»: це `/>`, які Vite додає під час збірки, на роботу сторінки вони не впливають.

![W3C](docs/checks/w3c.jpg)

### PageSpeed Insights

| Режим   | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 97          | 96            | 100            | 100 |
| Desktop | 100         | 96            | 100            | 100 |

Accessibility 96: Lighthouse зауважує недостатній контраст білого тексту на помаранчевій кнопці (`#f98921`) і сірих підписів контактів (`#9393a3`). Обидва кольори взяті з макета, тому їх не змінено.

![PageSpeed Mobile](docs/checks/pagespeed-mobile.jpg)
![PageSpeed Desktop](docs/checks/pagespeed-desktop.jpg)

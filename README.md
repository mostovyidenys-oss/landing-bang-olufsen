# Landing Bang & Olufsen — лабораторна №10

Фінальний проєкт: адаптивний лендинг за макетом Figma, pixel perfect.

- **Варіант:** 1 — Bang & Olufsen, методологія **BEM + SMACSS**
- **Макет:** [Figma, сторінка v2 B&O](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6817-432)
- **Демо:** https://mostovyidenys-oss.github.io/landing-bang-olufsen/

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
├─ pages/index.pug        сторінка (збирає компоненти)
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

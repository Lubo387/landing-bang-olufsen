# Лабораторна робота №10 — Bang & Olufsen

Адаптивний лендінг за макетом Figma без використання JavaScript та сторонніх CSS-фреймворків.

- **Варіант:** 1 — Bang & Olufsen
- **Методологія:** BEM + SMACSS
- **Макет Figma:** [Лаба 10 — Bang & Olufsen](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6817-211&p=f&t=Nml5V7dDPHSKZV3A-0)
- **Демо (GitHub Pages):** https://lubo387.github.io/landing-bang-olufsen/

## Команди запуску

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run images
```

## Декомпозиція сторінки на BEM-блоки

- `hero` — перший екран із фоновим зображенням та заголовком (`hero__media`, `hero__img`, `hero__content`, `hero__title`).
- `nav` — повноекранне навігаційне меню-оверлей без JS на `:target` (`nav__content`, `nav__list`, `nav__item`, `nav__link`, `nav__contacts`, `nav__phone`, `nav__cta`).
- `section-title` — заголовок секції.
- `recommended` — секція рекомендованих товарів (`recommended__title`, `recommended__list`, `recommended__item`).
- `product-card` — картка товару (`product-card__media`, `product-card__img`, `product-card__title`, `product-card__description`, `product-card__price`).
- `categories` — секція категорій товарів (`categories__title`, `categories__list`, `categories__item`, `categories__actions`, `categories__button`).
- `category` — блок категорії з двома фото та назвою (`category__photos`, `category__photo-wrap`, `category__media`, `category__img`, `category__title`).
- `about` — банер та інформаційний блок «Timeless, for 50 years and counting» (`about__banner`, `about__banner-img`, `about__body`, `about__title`, `about__text`).
- `contact` — секція зворотного зв’язку та контактів (`contact__title`, `contact__grid`, `contact__form`, `contact__field`, `contact__submit`, `contact__info`).
- `field` — поле форми (`field__control`, `field__control--textarea`).
- `button` — кнопка (`button--primary`).
- `contacts` — блок контактної інформації (`contacts__group`, `contacts__label`, `contacts__value`, `contacts__address`).

Зовнішні відступи й сіткове позиціонування блоків задаються через BEM-мікси від батьківського блоку (наприклад, `product-card recommended__item`, `category categories__item`, `button button--primary categories__button`).

## Архітектура стилів

Стилі організовано за методологією **BEM + SMACSS** у `src/styles/`:

```text
src/styles/
├── abstracts/   # SCSS-змінні, map-и, міксин mq(), focus-ring, visually-hidden (не генерують CSS)
├── theme/       # CSS custom properties (:root) для кольорів, шрифтів, сітки
├── base/        # reset та базова типографіка (лише селектори HTML-елементів, без класів)
├── layout/      # .l-container, .l-grid (.l-grid--debug), .l-header, .l-section
├── modules/     # BEM-блоки (один блок — один SCSS-partial)
├── state/       # глобальні стани (.is-visually-hidden)
└── main.scss    # точка входу та порядок каскаду
```

### Правила іменування та порядок каскаду

- **BEM-модулі:** `block`, `block__element`, `block--modifier`.
- **Layout-шари:** префікс `l-` (`.l-container`, `.l-grid`, `.l-header`, `.l-section`).
- **Стани:** префікс `is-` (`.is-visually-hidden`), а локальні стани модулів описані всередині самих модулів (`.nav:target`, `:hover`, `:active`, `:focus-visible`, `:user-invalid`).
- **Порядок підключення у `main.scss`:** `abstracts` → `theme` → `base` → `layout` → `modules` → `state`. Такий порядок гарантує, що базові скидання не перекривають сітку та модулі, а стани мають найвищий пріоритет у каскаді.

## Модульна сітка

Сітка реалізована на CSS Grid за підходом mobile first (`.l-container` + `.l-grid`), параметри винесені в дизайн-токени:

| Версія  | Ширина   | Колонки | Gutter | Margin (поля) | Max-width |
| ------- | -------- | ------- | ------ | ------------- | --------- |
| Mobile  | `320px`  | 2       | `20px` | `20px`        | —         |
| Tablet  | `744px`  | 6       | `24px` | `72px`        | —         |
| Desktop | `1260px` | 12      | `24px` | `120px`       | `1260px`  |

Для візуальної звірки колонок додано модифікатор налагодження `.l-grid--debug` на `repeating-linear-gradient`.

## Перевірки якості

### PerfectPixel

- `320px`

  ![PerfectPixel — 320px](public/assets/checks/perfectpixel-320.png)

- `744px`

  ![PerfectPixel — 744px](public/assets/checks/perfectpixel-744.png)

- `1260px`

  ![PerfectPixel — 1260px](public/assets/checks/perfectpixel-1260.png)

### W3C Markup Validation Service

- Перевірка опублікованої сторінки завершена без помилок і попереджень.

  ![W3C Markup Validation Service — без помилок](public/assets/checks/w3c-validator.png)

### PageSpeed Insights (Mobile & Desktop)

- Mobile: Performance — `96`, Accessibility — `96`, Best Practices — `100`, SEO — `100`.

  ![PageSpeed Insights — Mobile](public/assets/checks/pagespeed-mobile.png)

- Desktop: Performance — `100`, Accessibility — `96`, Best Practices — `100`, SEO — `100`.

  ![PageSpeed Insights — Desktop](public/assets/checks/pagespeed-desktop.png)

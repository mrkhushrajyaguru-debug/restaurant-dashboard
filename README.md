# Spice Route Admin – Restaurant Dashboard UI

**Week 5 Project – Advanced CSS & Modern Layouts**
The Developers Arena · Web Developer Internship · Khush Rajyaguru (Intern ID: TDA20261110-8634)

> This is the admin dashboard for **Spice Route**, the restaurant website from my Week 4 project. All figures (revenue, orders, bookings, customer names) are **sample data** used to demonstrate the layout.

---

## 1. Project Overview

A responsive **admin dashboard UI** for a restaurant manager, built only with HTML and advanced CSS. The only JavaScript is the theme switcher. It shows today's key numbers, a weekly sales chart, orders by category, recent orders, today's table bookings, a popular-dishes image gallery and daily targets.

### Goals & Objectives
- **CSS Grid for the main layout:**
  - the page (sidebar, top bar, content, footer) uses named grid areas
  - the dashboard widgets use a second Grid that re-arranges itself on phone, tablet, laptop and desktop
- **CSS variables for the colour scheme:** all colours, chart colours, spacing and motion are custom properties, and a light/dark **theme switcher** changes them.
- **Smooth animations and transitions:**
  - cards fade in one after another
  - chart bars grow, the donut chart spins in and progress bars fill
  - hover effects, plus a smooth light ↔ dark change
- **Mobile-first responsive design:** base styles for phones, enhanced at 360px, 700px, 1000px and 1300px.
- **Advanced CSS selectors:** `:has()`, `:is()`, `:not()`, `:nth-child()`, `:last-child`, `:focus-within`, attribute selectors, `attr()`, `::before` and `::after`.
- **BEM methodology** for every class name.
- **CSS-only charts:** a bar chart (Grid + variables), a donut chart (`conic-gradient`) and progress bars, with no chart library.

### Dashboard widgets
| Widget | Built with |
|---|---|
| Sidebar navigation | Flexbox (horizontal on phones, sticky full-height column from 1000px) |
| Top bar (title, search, theme switcher, profile) | Flexbox with `flex-wrap` and `order` |
| 4 stat cards (revenue, orders, bookings, new customers) | Grid, with `[data-trend]` attribute selectors for ▲ / ▼ |
| Weekly Sales bar chart | Grid with 7 columns; bar height from `--value` |
| Orders by Category donut chart | `conic-gradient()` calculated from `--dosa`, `--pavbhaji`, `--pulav` |
| Recent Orders table | Real table on tablet/desktop; stacked cards on phones using `attr(data-label)` |
| Today's Bookings | Grid rows; `:has(.badge--pending)` highlights the pending booking |
| Popular Dishes image gallery | Grid gallery with a featured 2×2 image |
| Daily Targets progress bars | Width from `--progress` |

---

## 2. Setup Instructions

1. Download or clone the repository:
   ```bash
   git clone https://github.com/mrkhushrajyaguru/restaurant-dashboard.git
   cd restaurant-dashboard
   ```
2. **Option A:** double-click `index.html` to open it in a modern browser (Chrome, Edge, Firefox, Safari).
3. **Option B (recommended):** open the folder in Visual Studio Code, right-click `index.html` → **Open with Live Server**.

No installation or build step is needed.

### Configuration
- **Colours / theme:** edit the variables in `:root` (light) and `[data-theme="dark"]` (dark) at the top of `css/main.css`.
- **Chart data** is set with CSS variables in `index.html`:
  - Bar chart: `<li class="chart__bar" style="--value: 92" data-value="₹18.4k">`. `--value` is the bar height in %, and `data-value` is the tooltip text.
  - Donut: `style="--dosa: 55; --pavbhaji: 25; --pulav: 20;"`, the percentage for each category.
  - Progress bars: `style="--progress: 92"`.
- **Animation speed:** change `--speed` and `--ease` in `:root`.

---

## 3. Code Structure

```text
restaurant-dashboard/
├── index.html              # Dashboard markup with BEM class names
├── css/
│   ├── main.css            # CSS variables (light + dark), base styles, BEM components,
│   │                       #   CSS-only charts, advanced selectors
│   ├── layout.css          # CSS Grid & Flexbox layouts, mobile-first media queries
│   └── animations.css      # @keyframes, staggered entrances, chart animations,
│                           #   transitions, hover effects, reduced motion
├── js/
│   └── theme-switcher.js   # Light/dark theme switch (CSS variables + localStorage)
├── images/                 # png dish images for the gallery + logo (from Week 4)
└── README.md
```

**Separation of concerns:**
- `main.css` decides **how each component looks**.
- `layout.css` decides **where it goes**.
- `animations.css` decides **how it moves**.

They are loaded in that order.

---

## 4. Advanced CSS Techniques Used

### 4.1 CSS Grid (main layout)
| Where | Technique |
|---|---|
| Page (`.dashboard`) | Named areas. Phone: `"sidebar" "topbar" "main" "footer"`. From 1000px: `"sidebar topbar" "sidebar main" "sidebar footer"` with `grid-template-columns: var(--sidebar-width) minmax(0, 1fr)` |
| Widgets (`.widgets`) | Named areas re-arranged per breakpoint: 1 column (phone) → 2 columns (tablet) → 3 columns (desktop), e.g. `"sales sales category" "orders orders bookings" "dishes dishes kitchen"` |
| Stat cards | 2 × 2 on phones/tablets, 4 in a row from 1000px |
| Bar chart | `grid-template-columns: repeat(7, 1fr)` + `align-items: end`, so bars stand on a shared baseline |
| Image gallery | 4-column grid, featured image `grid-column: span 2; grid-row: span 2`, and `:last-child:nth-child(even)` lets a lonely last image span two columns |
| Booking rows | `grid-template-columns: 4.6rem 1fr auto` (time · name · status) |
| Panels | Each panel is a grid (`align-content: start`). The sales panel uses `grid-template-rows: auto 1fr` so the chart fills its height |

`minmax(0, 1fr)` is used for the main columns so wide content (like the table) can never push the page wider than the screen.

### 4.2 Flexbox (components)
- **Responsive navigation:**
  - On phones the sidebar is a horizontal bar: brand on top, nav links wrapping with `flex-wrap`.
  - From 1000px it becomes a **sticky, full-height column** (`flex-direction: column; height: 100vh`), with the party-order card pushed to the bottom.
- **Top bar:** `flex-wrap` + `order` moves the search box onto its own row on phones and between the title and actions on larger screens.
- Panel headers (`justify-content: space-between`), legend rows, profile and progress labels.

### 4.3 CSS variables & theme switching
- **27 custom properties** in `:root`:
  - theme colours
  - chart colours: `--chart-dosa`, `--chart-pavbhaji`, `--chart-pulav`
  - spacing, radius, shadows, sidebar width
  - motion: `--speed`, `--ease`
- **Per-component variables:**
  - `--card-color` sets each stat card's colour
  - `--badge-color` sets each status badge
  - `--legend-color` sets each legend dot
  - `--value`, `--progress` and the donut variables carry the **chart data**
- **Calculations with variables:**
  - `height: calc(var(--value) * 1%)`
  - `width: calc(var(--progress) * 1%)`
  - donut stops `calc((var(--dosa) + var(--pavbhaji)) * 1%)`
  - animation delays `calc(0.4s + var(--i) * 0.07s)`
- **Dark theme:** `[data-theme="dark"]` overrides only the colour variables, so every component, including the charts, updates automatically. `color-mix()` creates the soft badge backgrounds from the same variables.

### 4.4 Animations & transitions
- `@keyframes`: `fadeInUp`, `slideInLeft` (sidebar), `growUp` (chart bars), `growRight` (progress bars), `spinIn` (donut), `pulse` (pending badge).
- **Staggered entrances:** `:nth-child()` gives every stat card, panel and chart bar its own `animation-delay`. The bars use a `--i` variable for this.
- `animation-fill-mode: backwards`, so finished animations don't block hover effects.
- **Hover effects:**
  - cards lift (`translateY(-6px)`) with a deeper shadow
  - chart bars brighten and show a tooltip
  - gallery images zoom
  - sidebar links show an animated indicator (`scaleY`)
  - the theme icon rotates
- **Transitions:** background, text, border and shadow colours transition when the theme changes.
- **Accessibility:** `@media (prefers-reduced-motion: reduce)` switches off all animation.

### 4.5 Advanced selectors & pseudo-elements
| Selector | Used for |
|---|---|
| `.booking-list__item:has(.badge--pending)` | Highlight the booking row that contains a *Pending* badge |
| `.stat-card__trend[data-trend="up"]::before` / `[data-trend="down"]` | Green ▲ or red ▼ from an attribute, no extra classes |
| `.chart__bar::after { content: attr(data-value) }` | Tooltip text read from the HTML attribute |
| `.table__cell::before { content: attr(data-label) }` | Column labels for the stacked mobile table |
| `.table__row:nth-child(even)`, `:not(:last-child)` | Zebra stripes and borders without extra classes |
| `.gallery__item:last-child:nth-child(even)` | Detects a lonely last image and makes it span two columns |
| `.sidebar__link:is(:hover, :focus-visible, .sidebar__link--active)::before` | One rule for mouse, keyboard and active state |
| `.search:focus-within .search__input` | Highlight the search box while typing |
| `[data-theme="dark"] …` | Theme-specific tweaks (e.g. sun icon) |
| `::before` / `::after` | Stat-card corner circles, sidebar indicator, legend dots, chart tooltip, trend arrows, mobile table labels |
| `::selection`, `::placeholder`, `:focus-visible` | Branded selection, placeholder colour, keyboard focus ring |

### 4.6 BEM methodology
- **Blocks:**
  - page frame: `dashboard`, `sidebar`, `topbar`, `widgets`, `footer`, `skip-link`
  - controls: `search`, `theme-switcher`, `profile`
  - widgets and their parts: `stat-card`, `panel`, `chart`, `donut`, `legend`, `table`, `badge`, `booking-list`, `gallery`, `progress-list`
- **Elements:** `sidebar__link`, `topbar__title`, `stat-card__value`, `chart__bar`, `table__cell`, `gallery__caption`, `progress-list__fill` …
- **Modifiers:** `sidebar__link--active`, `stat-card--revenue`, `chart__bar--today`, `badge--pending`, `legend__item--dosa`, `gallery__item--featured` …
- Automated test TC-19 checks that **all 98 class names** follow the `block__element--modifier` pattern.

---

## 5. Layout Decisions

- **Mobile-first:** phones get a single column with the navigation on top. Larger screens progressively add columns:

  | Breakpoint | Change |
  |---|---|
  | 360px | 2×2 stat cards |
  | 700px | 2-column widgets, real table, 4-column gallery |
  | 1000px | fixed sidebar, 4 stat cards in a row, sticky top bar |
  | 1300px | 3-column widget grid |

- **Grid for 2-D, Flexbox for 1-D:**
  - page and widget arrangement use Grid
  - rows of items (nav links, top-bar items, headers, legends) use Flexbox
- **Named grid areas:** the widget order and size can be changed per breakpoint by editing one `grid-template-areas` block, without touching the HTML.
- **Visual hierarchy:**
  - the sales chart and orders table get two columns (the most important data)
  - category, bookings and targets sit in the narrower third column
- **Responsive table:** a 5-column table cannot fit on a phone, so it turns into readable cards labelled by `attr(data-label)`.

---

## 6. Technical Details

### Architecture
- **One HTML page, three stylesheets, one script.** Charts, the responsive table, tooltips and animations are pure CSS.
- **Theme system:** CSS owns all colours as variables, and JavaScript only toggles `data-theme` on `<html>`.

### Algorithm – theme switcher (`js/theme-switcher.js`)
1. On load, choose the theme in this order: **saved choice** in `localStorage["spiceRoute_dashboard_theme"]` → **operating-system setting** (`prefers-color-scheme: dark`) → **light**.
2. Set `data-theme` on `<html>`. The script is loaded in `<head>`, so this happens before the page is drawn, with no flash of the wrong theme.
3. On click: switch `light ↔ dark`, update `aria-pressed`, `aria-label` and the button text, and save the choice.
4. While nothing is saved, follow live changes to the operating-system setting.
5. `localStorage` is wrapped in `try/catch`, so the switcher still works if storage is blocked.

### Data structures
- **Design tokens:** CSS custom properties on `:root`, overridden by `[data-theme="dark"]`.
- **Chart data:** stored on the elements as CSS variables (`--value`, `--progress`, `--dosa`/`--pavbhaji`/`--pulav`) and `data-*` attributes (`data-value`, `data-label`, `data-trend`). CSS reads them with `var()` and `attr()`.
- **localStorage:** one key/value pair, `spiceRoute_dashboard_theme: "light" | "dark"`.

### How the CSS charts are calculated
- **Bar chart:** each bar's `height: calc(var(--value) * 1%)` of the chart's grid row. `transform-origin: bottom` + `scaleY` animates the growth.
- **Donut:** `conic-gradient(dosa 0 → D%, pav bhaji D% → (D+P)%, pulav (D+P)% → 100%)`, where `D = --dosa` and `P = --pavbhaji`. A centred circle (`.donut__center`) turns the pie into a ring.
- **Progress bars:** `width: calc(var(--progress) * 1%)` inside a rounded track. `scaleX` animates the fill.

---

## 7. Performance Optimisations

- **Small total size:** HTML 14.4 KB, CSS 26 KB, JavaScript 2.6 KB, images 4.5 KB (SVG). There are no frameworks, chart libraries or icon fonts.
- **Minified CSS** (comments and whitespace removed):

  | File | Original | Minified | Saved |
  |---|---|---|---|
  | `main.css` | 13.6 KB | 10.3 KB | 24% |
  | `layout.css` | 7.6 KB | 4.8 KB | 38% |
  | `animations.css` | 4.8 KB | 3.3 KB | 32% |

  To produce minified files for production: `npx csso css/main.css -o css/main.min.css` (repeat for each file) and link the `.min.css` files. The readable files are kept in the repository for review.
- **CSS instead of images/scripts:** charts, icons (search icon as an inline SVG data URI, CSS moon/sun), gradients and decorations need no extra downloads.
- **GPU-friendly motion:** only `transform`, `opacity` and `filter` are animated, so the layout is never recalculated during animation.
- **Images:** small SVGs with `width`/`height` set (no layout shift) and `loading="lazy"`.
- **Fonts:** `preconnect` to Google Fonts with `display=swap` and system-font fallbacks.
- **Theme script** is tiny (2.6 KB) and only sets one attribute before the first paint.

---

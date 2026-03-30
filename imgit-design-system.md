# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Imgit  
**Version:** 1.0.0  
**Generated:** 2026-03-30  
**Category:** Gaming / Media Gallery

---

## Global Rules

### Brand Identity

**Tagline:** "Your game. Your moments. One place."  
**Personality:** Dark, immersive, gamer-native — feels like the game, not a dashboard.  
**Audience:** Gamers who want to share in-game screenshots, fan art, and build guides.

---

### Color Palette

| Role           | Hex       | CSS Variable            | Usage                                    |
|----------------|-----------|-------------------------|------------------------------------------|
| Primary        | `#00D4FF` | `--color-primary`       | Logo, links, interactive accents         |
| Background     | `#0D1117` | `--color-background`    | Page base — deep gaming dark             |
| Surface        | `#161B22` | `--color-surface`       | Cards, nav, panels                       |
| Surface Raised | `#1C2128` | `--color-surface-raised`| Hover states, elevated cards             |
| Border         | `#30363D` | `--color-border`        | Dividers, card outlines                  |
| Text Primary   | `#E6EDF3` | `--color-text`          | Headings, body copy                      |
| Text Muted     | `#8B949E` | `--color-text-muted`    | Captions, meta labels                    |
| CTA / Accent   | `#00D4FF` | `--color-cta`           | Primary buttons, focus rings             |
| Danger         | `#F85149` | `--color-danger`        | Destructive actions, errors              |
| Success        | `#3FB950` | `--color-success`       | Upload complete, confirmations           |
| Overlay        | `rgba(13,17,23,0.75)` | `--color-overlay` | Card gradient overlays, modals   |

**Color Notes:** Pure dark gaming palette. No purple gradients. Cyan-on-dark is the only accent — used sparingly. All surfaces are layered shades of near-black so depth reads clearly.

---

### Typography

- **Display / Heading Font:** `Rajdhani` — angular, game-HUD feel, strong weight contrast
- **Body Font:** `Inter` — clean, readable at small sizes, excellent for captions and UI labels
- **Mono Font:** `JetBrains Mono` — used for codes, friend IDs, image metadata
- **Google Fonts:**

```css
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
```

#### Type Scale

| Token          | Size   | Weight | Line Height | Font     | Usage                        |
|----------------|--------|--------|-------------|----------|------------------------------|
| `--text-hero`  | 56px   | 700    | 1.1         | Rajdhani | Hero headline                |
| `--text-h1`    | 36px   | 700    | 1.2         | Rajdhani | Page titles                  |
| `--text-h2`    | 24px   | 600    | 1.3         | Rajdhani | Section headings             |
| `--text-h3`    | 18px   | 600    | 1.4         | Rajdhani | Card titles, sub-headings    |
| `--text-body`  | 16px   | 400    | 1.6         | Inter    | Body copy                    |
| `--text-sm`    | 14px   | 400    | 1.5         | Inter    | Captions, labels             |
| `--text-xs`    | 12px   | 400    | 1.4         | Inter    | Meta, timestamps, tags       |
| `--text-mono`  | 13px   | 400    | 1.4         | JetBrains Mono | IDs, codes            |

**Typography Notes:**
- Minimum body text: **16px** (WCAG AA for readability on dark backgrounds)
- Never use Rajdhani below 14px — weight collapses at small sizes
- All text must meet **4.5:1 contrast ratio** against its background

---

### CSS Custom Properties (Full Set)

```css
:root {
  /* === COLORS === */
  --color-primary:       #00D4FF;
  --color-background:    #0D1117;
  --color-surface:       #161B22;
  --color-surface-raised:#1C2128;
  --color-border:        #30363D;
  --color-text:          #E6EDF3;
  --color-text-muted:    #8B949E;
  --color-cta:           #00D4FF;
  --color-danger:        #F85149;
  --color-success:       #3FB950;
  --color-overlay:       rgba(13, 17, 23, 0.75);

  /* === TYPOGRAPHY === */
  --font-display: 'Rajdhani', sans-serif;
  --font-body:    'Inter', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;

  --text-hero: clamp(36px, 5vw, 56px);
  --text-h1:   clamp(28px, 4vw, 36px);
  --text-h2:   clamp(20px, 3vw, 24px);
  --text-h3:   18px;
  --text-body: 16px;
  --text-sm:   14px;
  --text-xs:   12px;
  --text-mono: 13px;

  /* === SPACING === */
  --space-xs:  4px;
  --space-sm:  8px;
  --space-md:  16px;
  --space-lg:  24px;
  --space-xl:  32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  --space-4xl: 96px;

  /* === LAYOUT === */
  --container-max: 1440px;
  --container-pad: clamp(16px, 4vw, 64px);
  --nav-height:    60px;
  --radius-sm:     6px;
  --radius-md:     8px;
  --radius-lg:     12px;
  --radius-xl:     16px;

  /* === SHADOWS === */
  --shadow-sm:  0 1px 3px rgba(0,0,0,0.4);
  --shadow-md:  0 4px 12px rgba(0,0,0,0.5);
  --shadow-lg:  0 10px 30px rgba(0,0,0,0.6);
  --shadow-xl:  0 20px 50px rgba(0,0,0,0.7);
  --shadow-glow:0 0 20px rgba(0, 212, 255, 0.25);

  /* === TRANSITIONS === */
  --transition-fast:   150ms ease;
  --transition-base:   200ms ease;
  --transition-slow:   300ms ease;

  /* === Z-INDEX LADDER === */
  --z-base:    0;
  --z-card:    10;
  --z-overlay: 100;
  --z-nav:     200;
  --z-modal:   300;
  --z-toast:   400;
}
```

---

### Spacing Variables

| Token        | Value  | Usage                              |
|--------------|--------|------------------------------------|
| `--space-xs` | 4px    | Icon-to-label gaps, tight pairs    |
| `--space-sm` | 8px    | Inline spacing, badge padding      |
| `--space-md` | 16px   | Standard component padding         |
| `--space-lg` | 24px   | Section internal padding           |
| `--space-xl` | 32px   | Between sibling components         |
| `--space-2xl`| 48px   | Section vertical margins           |
| `--space-3xl`| 64px   | Hero and section top/bottom pad    |
| `--space-4xl`| 96px   | Full-bleed section separation      |

---

### Shadow Depths

| Level         | Value                                | Usage                        |
|---------------|--------------------------------------|------------------------------|
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.4)`          | Subtle card lift              |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.5)`         | Standard cards, dropdowns     |
| `--shadow-lg` | `0 10px 30px rgba(0,0,0,0.6)`        | Modals, context menus         |
| `--shadow-xl` | `0 20px 50px rgba(0,0,0,0.7)`        | Full-screen overlays          |
| `--shadow-glow`| `0 0 20px rgba(0,212,255,0.25)`     | Logo, focused CTA elements    |

---

## Responsive Breakpoints

Imgit is **mobile-first**. All base styles target 375px; breakpoints layer upward.

| Name       | Min Width | Target Devices                       |
|------------|-----------|--------------------------------------|
| `mobile`   | 375px     | Phones (default — no query needed)   |
| `tablet`   | 768px     | Tablets, large phones landscape      |
| `desktop`  | 1024px    | Laptops, small monitors              |
| `wide`     | 1280px    | Full desktop monitors                |
| `ultrawide`| 1440px    | Large monitors, max content width    |

```css
/* Usage */
@media (min-width: 768px)  { /* tablet  */ }
@media (min-width: 1024px) { /* desktop */ }
@media (min-width: 1280px) { /* wide    */ }
@media (min-width: 1440px) { /* ultrawide — cap content width, not styles */ }
```

### Container

```css
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-pad);
}
/* --container-pad: clamp(16px, 4vw, 64px) — auto-scales */
```

---

## Component Specs

### Navigation Bar

The navbar is **fixed**, full-width, dark with a subtle bottom border.

```css
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--nav-height);         /* 60px */
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--container-pad);
  z-index: var(--z-nav);
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  text-decoration: none;
  cursor: pointer;
}

.navbar__logo-icon {
  width: 32px;
  height: 32px;
  color: var(--color-primary);      /* Cyan */
}
```

**Nav body offset:** All pages must have `padding-top: var(--nav-height)` (60px) on the main wrapper so content isn't hidden behind the fixed bar.

---

### Buttons

```css
/* ── Primary (Login, Upload) */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  padding: 8px 20px;
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-base);
  min-height: 44px;                  /* Touch target */
}

.btn-primary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  box-shadow: var(--shadow-glow);
}

.btn-primary:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* ── CTA (Upload, Submit) */
.btn-cta {
  background: var(--color-primary);
  color: #0D1117;                    /* Dark text on cyan */
  border: none;
  padding: 10px 24px;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--transition-base);
  min-height: 44px;
}

.btn-cta:hover {
  opacity: 0.85;
  box-shadow: var(--shadow-glow);
}

/* ── Ghost / Destructive */
.btn-ghost {
  background: transparent;
  color: var(--color-text-muted);
  border: 1px solid transparent;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
  min-height: 44px;
}

.btn-ghost:hover {
  background: var(--color-surface-raised);
  color: var(--color-text);
}
```

---

### Cards (Image Gallery)

The masonry card is the core UI unit. Cards use **CSS Grid masonry** (JS-assisted) for dynamic sizing.

```css
/* ── Masonry Grid Container */
.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 8px;
  gap: 10px;
  padding: var(--space-lg);
}

/* Responsive columns */
@media (max-width: 1023px) {
  .gallery { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 767px) {
  .gallery { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 479px) {
  .gallery { grid-template-columns: 1fr; }
}

/* ── Individual Card */
.card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.card:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* ── Image fills card naturally */
.card__image {
  width: 100%;
  display: block;
  object-fit: cover;
}

/* ── Title overlay — gradient from bottom */
.card__overlay {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: var(--space-lg) var(--space-sm) var(--space-sm);
  background: linear-gradient(transparent, rgba(13,17,23,0.85));
  opacity: 0;
  transition: opacity var(--transition-base);
}

.card:hover .card__overlay {
  opacity: 1;
}

.card__title {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── Three-dot Menu Button */
.card__menu-btn {
  position: absolute;
  bottom: var(--space-sm);
  right: var(--space-sm);
  background: rgba(13,17,23,0.6);
  border: none;
  border-radius: var(--radius-sm);
  padding: 4px 6px;
  color: var(--color-text-muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.card:hover .card__menu-btn {
  opacity: 1;
}

/* ── Dynamic span — set via JS after image load */
/* card.style.gridRowEnd = `span ${spans}`; */
```

**JS: Dynamic row span calculation:**

```javascript
function resizeCard(card) {
  const grid = card.closest('.gallery');
  const rowH = parseInt(getComputedStyle(grid).gridAutoRows);    // 8
  const gap  = parseInt(getComputedStyle(grid).gap);             // 10
  const spans = Math.ceil((card.scrollHeight + gap) / (rowH + gap));
  card.style.gridRowEnd = `span ${spans}`;
}

// Run on every image load
document.querySelectorAll('.card').forEach(card => {
  const img = card.querySelector('.card__image');
  if (!img) return;
  if (img.complete) resizeCard(card);
  else img.addEventListener('load', () => resizeCard(card));
});

// Re-run on window resize (debounced)
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.querySelectorAll('.card').forEach(resizeCard);
  }, 150);
});
```

---

### Context Menu (Copy / Share)

The floating context menu appears on right-click or three-dot button tap.

```css
.context-menu {
  position: absolute;
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-xs);
  box-shadow: var(--shadow-lg);
  z-index: var(--z-overlay);
  min-width: 160px;
}

.context-menu__item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 10px var(--space-md);
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.context-menu__item:hover {
  background: var(--color-surface);
}

.context-menu__item svg {
  width: 16px;
  height: 16px;
  color: var(--color-text-muted);
  flex-shrink: 0;
}
```

---

### Inputs & Search

```css
.input {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 10px var(--space-md);
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--color-text);
  width: 100%;
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
  min-height: 44px;
}

.input::placeholder {
  color: var(--color-text-muted);
}

.input:hover {
  border-color: #484F58;
}

.input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.15);
}
```

---

### Modals

```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
}

.modal {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-xl);
  box-shadow: var(--shadow-xl);
  width: 100%;
  max-width: 480px;
  position: relative;
}

.modal__title {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  color: var(--color-text);
  margin-bottom: var(--space-md);
}

.modal__close {
  position: absolute;
  top: var(--space-md);
  right: var(--space-md);
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: var(--space-xs);
  border-radius: var(--radius-sm);
  transition: color var(--transition-fast);
}

.modal__close:hover {
  color: var(--color-text);
}
```

---

### Toast Notifications

```css
.toast-container {
  position: fixed;
  bottom: var(--space-lg);
  right: var(--space-lg);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.toast {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-sm) var(--space-md);
  font-size: var(--text-sm);
  color: var(--color-text);
  box-shadow: var(--shadow-md);
  min-width: 200px;
  max-width: 320px;
  animation: slideInRight 200ms ease;
}

.toast--success { border-left: 3px solid var(--color-success); }
.toast--danger  { border-left: 3px solid var(--color-danger);  }
.toast--info    { border-left: 3px solid var(--color-primary);  }

@keyframes slideInRight {
  from { transform: translateX(20px); opacity: 0; }
  to   { transform: translateX(0);    opacity: 1; }
}
```

---

### Tags / Badges

```css
.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: var(--text-xs);
  font-weight: 500;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  cursor: default;
}

.tag--game {
  background: rgba(0, 212, 255, 0.1);
  color: var(--color-primary);
  border-color: rgba(0, 212, 255, 0.25);
}
```

---

## Page Patterns

### Hero Section

```css
.hero {
  min-height: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--space-3xl) var(--container-pad);
  background:
    /* Subtle tiled gaming icon pattern */
    url('/assets/hero-pattern.svg') repeat,
    var(--color-background);
  background-size: 80px 80px;
  position: relative;
}

/* Dark gradient wash over pattern */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, rgba(13,17,23,0.4) 0%, rgba(13,17,23,0.85) 100%);
  pointer-events: none;
}

.hero__content {
  position: relative;
  z-index: 1;
}

.hero__title {
  font-family: var(--font-display);
  font-size: var(--text-hero);
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--space-sm);
  letter-spacing: -0.5px;
}

.hero__subtitle {
  font-size: var(--text-body);
  color: var(--color-text-muted);
  max-width: 480px;
  margin: 0 auto;
}
```

**Section Order (Home Page):**
`Navbar → Hero → Tag/Filter Bar → Masonry Gallery`

---

### Filter / Tag Bar

```css
.filter-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--container-pad);
  overflow-x: auto;
  scrollbar-width: none;          /* Firefox */
  -ms-overflow-style: none;       /* IE */
  border-bottom: 1px solid var(--color-border);
}

.filter-bar::-webkit-scrollbar { display: none; }

.filter-bar__tab {
  white-space: nowrap;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--transition-base);
  flex-shrink: 0;
  min-height: 36px;
}

.filter-bar__tab:hover,
.filter-bar__tab.active {
  background: var(--color-surface-raised);
  border-color: var(--color-primary);
  color: var(--color-primary);
}
```

---

### Upload Drop Zone

```css
.dropzone {
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  padding: var(--space-3xl) var(--space-xl);
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-base);
}

.dropzone:hover,
.dropzone.drag-active {
  border-color: var(--color-primary);
  background: rgba(0, 212, 255, 0.05);
}

.dropzone__icon {
  width: 48px;
  height: 48px;
  color: var(--color-text-muted);
  margin: 0 auto var(--space-md);
}

.dropzone__label {
  font-size: var(--text-body);
  color: var(--color-text-muted);
}

.dropzone__label span {
  color: var(--color-primary);
  text-decoration: underline;
  cursor: pointer;
}
```

---

## Responsive Layout Behaviour

### Navigation

| Breakpoint | Behaviour                                            |
|------------|------------------------------------------------------|
| Mobile     | Logo left, hamburger icon right; drawer on tap       |
| Tablet     | Logo left, Login button right                        |
| Desktop    | Logo left, optional search bar center, Login right   |

### Gallery Grid Columns

| Breakpoint | Columns | Card Min Width |
|------------|---------|----------------|
| < 480px    | 1       | 100%           |
| 480–767px  | 2       | ~180px         |
| 768–1023px | 3       | ~220px         |
| 1024–1279px| 4       | ~220px         |
| 1280px+    | 4–5     | ~240px         |

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  grid-auto-rows: 8px;
  gap: 10px;
}

/* Hard column caps */
@media (max-width: 767px) {
  .gallery { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 479px) {
  .gallery { grid-template-columns: 1fr; }
}
```

### Card Titles

| Breakpoint | Title behaviour               |
|------------|-------------------------------|
| Mobile     | Always visible (no hover)     |
| Tablet+    | Shown on hover (overlay fade) |

```css
@media (max-width: 767px) {
  .card__overlay { opacity: 1; }
}
```

---

## Iconography

**Icon set:** [Lucide Icons](https://lucide.dev) — consistent stroke weight (1.5px), clean lines.

```html
<!-- Always use SVG icons, never emoji -->
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
     viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <!-- icon path -->
</svg>
```

**Standard icon sizes:**

| Context             | Size  |
|---------------------|-------|
| Inline with text    | 16px  |
| Button icons        | 18px  |
| Navigation          | 20px  |
| Empty states        | 48px  |
| Hero illustrations  | 64px  |

**Core icons used in Imgit:**

| Icon name         | Usage                  |
|-------------------|------------------------|
| `copy`            | Copy image URL         |
| `share-2`         | Share link             |
| `upload`          | Upload button          |
| `more-horizontal` | Card three-dot menu    |
| `x`               | Close modal            |
| `search`          | Search bar             |
| `log-in`          | Login button           |
| `image`           | Empty state            |
| `trash-2`         | Delete image           |
| `download`        | Download original      |

---

## Accessibility (a11y)

Imgit serves a broad gamer audience including users with photosensitivity and visual impairments.

```css
/* ── Focus ring for keyboard navigation */
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* ── Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* ── Skip link */
.skip-link {
  position: absolute;
  top: -100%;
  left: 0;
  padding: var(--space-sm) var(--space-md);
  background: var(--color-primary);
  color: #0D1117;
  font-weight: 600;
  z-index: 9999;
}

.skip-link:focus {
  top: 0;
}
```

**ARIA requirements:**

- All `<img>` tags must have meaningful `alt` text or `alt=""` for decorative images
- Context menus must use `role="menu"` and `role="menuitem"`
- Modals must use `role="dialog"` and `aria-modal="true"`
- Three-dot buttons: `aria-label="More options for [image title]"`
- All touch targets: minimum **44×44px**

---

## Style Guidelines

**Style:** Dark Immersive Gaming

**Keywords:** Atmospheric, high-contrast, community-focused, screenshot-first, gamer-native

**Best For:** Desktop-heavy but mobile-capable; image-dense layouts; gaming communities

**Key Effects:**
- Hover reveals: title overlay fades in on hover
- Subtle glow on focused interactive elements
- Masonry layout with no whitespace between images
- Hero pattern texture (low-opacity game icon tiling)

---

## Anti-Patterns (Do NOT Use)

- ❌ Light backgrounds anywhere — this is a dark-only product
- ❌ Purple/pink gradient aesthetics (common AI aesthetic — banned)
- ❌ Cropped or distorted images — always `object-fit: cover` with natural aspect ratio
- ❌ Fixed image heights — cards must stretch to image content
- ❌ Hover-only content on mobile — everything visible on tap/touch
- ❌ Emoji as icons — use Lucide SVGs exclusively
- ❌ Missing `cursor: pointer` on any clickable element
- ❌ Instant state changes — all transitions must be 150–300ms
- ❌ Low contrast text — muted text `#8B949E` is the floor, never go lower
- ❌ Horizontal scroll on any breakpoint
- ❌ Content hidden behind fixed navbar (always use `padding-top: var(--nav-height)`)
- ❌ Rounded corners on single-sided borders

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (Lucide SVGs only)
- [ ] All icons stroke-width `1.5`, `currentColor`
- [ ] `cursor: pointer` on all interactive elements
- [ ] Hover/focus states with smooth transitions (150–300ms)
- [ ] Dark background contrast: text minimum 4.5:1 ratio
- [ ] Focus states visible (`outline: 2px solid var(--color-primary)`)
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 480px, 768px, 1024px, 1280px, 1440px
- [ ] No content hidden behind `var(--nav-height)` fixed navbar
- [ ] No horizontal scroll on any breakpoint
- [ ] Cards never clip images — height driven by image content
- [ ] Mobile: card titles always visible (not hover-only)
- [ ] Touch targets minimum 44×44px
- [ ] All images have `alt` attributes
- [ ] Masonry grid re-calculates on window resize
- [ ] Context menus close on outside click and `Escape` key
- [ ] Modals trap focus and restore on close

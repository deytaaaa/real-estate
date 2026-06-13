# 🏠 Real Estate Static Website — Agent Prompt

"I already have the Next.js 14 project set up at C:\Users\mrdat\OneDrive\Desktop\real-estate with TypeScript, Tailwind, App Router, and src/ directory. framer-motion, clsx, tailwind-merge, and lucide-react are already installed. Build the real estate website following this prompt — do not reinstall anything, just start creating the files.

---

## PROMPT

You are a senior frontend engineer and UI/UX designer. Build a **modern, animated real estate static website** using **Next.js 14 (App Router)** with **TypeScript**, **Tailwind CSS**, and **Framer Motion**. The site should feel premium, editorial, and distinctly real-estate — not a generic SaaS template.

---

## 🎨 Design Direction

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `--color-stone` | `#F5F2EE` | Page background |
| `--color-ink` | `#1A1A1A` | Primary text, headings |
| `--color-gold` | `#C8A96E` | Accent — CTAs, highlights |
| `--color-mist` | `#E8E4DF` | Card backgrounds, borders |
| `--color-charcoal` | `#3D3D3D` | Secondary text |

### Typography
- **Display / Hero:** `Cormorant Garamond` (Google Font) — large, editorial serif for headings
- **Body / UI:** `Inter` — clean, neutral, readable
- **Accent / Labels:** `Inter` in uppercase tracking-widest for eyebrows and tags

### Signature Element
A **full-viewport hero** with a **slow parallax image**, a vertically-split layout (text left, full-bleed photo right), and a subtle **scroll indicator animation**. This is the one bold moment — everything else is quiet and disciplined.

---

## 🗂️ Folder Structure

Scaffold the project with this exact folder structure:

```
real-estate/
├── public/
│   ├── images/
│   │   ├── hero-property.jpg
│   │   ├── property-1.jpg
│   │   ├── property-2.jpg
│   │   ├── property-3.jpg
│   │   └── logo.svg
│   └── fonts/                    # Self-hosted fallback fonts if needed
│
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout — fonts, metadata, providers
│   │   ├── page.tsx              # Homepage (assembles all sections)
│   │   ├── globals.css           # Tailwind directives + CSS custom properties
│   │   ├── properties/
│   │   │   └── page.tsx          # Property listings page
│   │   └── contact/
│   │       └── page.tsx          # Contact page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # Sticky nav with blur backdrop, scroll-aware
│   │   │   └── Footer.tsx        # Footer with links, socials, copyright
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # Full-viewport split hero with parallax
│   │   │   ├── FeaturedProperties.tsx  # 3-column property card grid
│   │   │   ├── Stats.tsx         # Animated number counters (sold, listings, years)
│   │   │   ├── HowItWorks.tsx    # 3-step process section
│   │   │   ├── Testimonials.tsx  # Client quote carousel
│   │   │   └── CTABanner.tsx     # Full-width CTA with background image
│   │   │
│   │   └── ui/
│   │       ├── PropertyCard.tsx  # Reusable property card with hover effects
│   │       ├── Button.tsx        # Primary / secondary / ghost button variants
│   │       ├── Badge.tsx         # "For Sale", "For Rent", "New" tags
│   │       ├── AnimatedNumber.tsx # Count-up animation component
│   │       └── SectionHeading.tsx # Eyebrow + heading + subtext block
│   │
│   ├── data/
│   │   └── properties.ts         # Static mock property data (TypeScript typed)
│   │
│   ├── hooks/
│   │   ├── useScrollProgress.ts  # Scroll position hook for navbar + animations
│   │   └── useInView.ts          # Intersection observer hook for reveal animations
│   │
│   ├── lib/
│   │   └── utils.ts              # cn() helper (clsx + tailwind-merge)
│   │
│   └── types/
│       └── property.ts           # TypeScript interfaces: Property, Agent, etc.
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .env.local                    # Placeholder for future API keys
```

---

## 📦 Dependencies to Install

```bash
npx create-next-app@latest real-estate --typescript --tailwind --app --src-dir
cd real-estate
npm install framer-motion clsx tailwind-merge lucide-react @next/font
```

---

## 📄 Pages to Build

### 1. `/` — Homepage
Assemble these sections in order:
1. `<Navbar />` — sticky, transparent → frosted glass on scroll
2. `<Hero />` — split layout, parallax image, animated headline
3. `<FeaturedProperties />` — 3 cards with stagger entrance animation
4. `<Stats />` — animated counters: `350+ Properties Sold`, `12 Years Experience`, `98% Client Satisfaction`
5. `<HowItWorks />` — 3 steps: Search → Tour → Close
6. `<Testimonials />` — 2–3 client quotes with fade-in
7. `<CTABanner />` — "Find Your Dream Home" with background image + button
8. `<Footer />`

### 2. `/properties` — Listings Page
- Grid of `<PropertyCard />` components (6–9 items)
- Filter bar: All / For Sale / For Rent (client-side state, no backend)
- Fade-in stagger animation on load

### 3. `/contact` — Contact Page
- Split layout: form left, map/address right
- Static form (no submission required — just UI)
- Subtle floating label inputs

---

## ✨ Animation Specifications

Use **Framer Motion** for all animations. Follow these rules:

| Animation Type | Component | Spec |
|---|---|---|
| Hero headline | `Hero.tsx` | Staggered word reveal, `y: 40 → 0`, `opacity: 0 → 1`, 0.8s ease |
| Section entry | All `sections/` | `useInView` trigger, `y: 30 → 0`, `opacity: 0 → 1`, stagger 0.15s |
| Property cards | `PropertyCard.tsx` | Hover: `scale: 1.02`, image zoom `scale: 1.05`, shadow deepen |
| Navbar | `Navbar.tsx` | `backdrop-blur` + `bg-white/80` transition on scroll > 50px |
| Stat counters | `AnimatedNumber.tsx` | Count-up from 0 on viewport entry, 1.5s ease-out |
| Page transitions | `layout.tsx` | Subtle `opacity: 0 → 1` on route change via `AnimatePresence` |
| Scroll indicator | `Hero.tsx` | Looping bounce arrow at bottom of hero |

Always wrap `motion` components with `will-change: transform` to avoid paint jank.
Respect `prefers-reduced-motion` — wrap all animations with:
```ts
const prefersReducedMotion = useReducedMotion();
```

---

## 🏡 Property Data Shape

Define this in `src/types/property.ts`:

```ts
export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  priceLabel: string;          // e.g. "₱12,500,000" or "$850,000"
  type: "sale" | "rent";
  status: "available" | "sold" | "pending";
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  featured: boolean;
  tags: string[];              // e.g. ["New Listing", "Pool", "City View"]
}
```

Populate `src/data/properties.ts` with **9 mock properties** (mix of sale/rent, varied prices).

---

## 🎯 Key UI Details

- **Navbar:** Logo left, nav links center, "Book a Tour" CTA button right. Mobile: hamburger with slide-down menu animated via Framer Motion.
- **PropertyCard:** Image top (aspect-ratio 4/3, object-cover), badge overlay (sale/rent), price in gold accent, bed/bath/sqft row with Lucide icons, subtle bottom border reveal on hover.
- **Footer:** Three columns — brand + tagline, quick links, contact info. Bottom bar with copyright. Background `--color-ink`, text `--color-mist`.
- **Buttons:** Primary = gold bg + dark text, rounded-none (sharp). Secondary = outlined. Ghost = text only with underline animation.
- All section padding: `py-24` desktop, `py-16` mobile.
- Max content width: `max-w-7xl mx-auto px-6`.

---

## ⚙️ Config Notes

### `tailwind.config.ts`
Extend with:
```ts
fontFamily: {
  display: ['Cormorant Garamond', 'serif'],
  body: ['Inter', 'sans-serif'],
},
colors: {
  stone: '#F5F2EE',
  ink: '#1A1A1A',
  gold: '#C8A96E',
  mist: '#E8E4DF',
  charcoal: '#3D3D3D',
},
```

### `next.config.ts`
Set `output: 'export'` for static site generation (no server). Add image domains if using external URLs.

### `src/app/globals.css`
```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## ✅ Deliverables Checklist

- [ ] All 3 pages built and navigable
- [ ] Framer Motion animations on all sections
- [ ] Fully responsive (mobile, tablet, desktop)
- [ ] `prefers-reduced-motion` respected
- [ ] TypeScript — no `any` types
- [ ] Tailwind only — no inline styles
- [ ] Static export ready (`next build` → `out/` folder)
- [ ] Clean, commented code

---

> **Note to agent:** Use placeholder images from `https://images.unsplash.com` (real estate / architecture queries) for all property images until real assets are provided. Keep all data in the `src/data/` folder — no external APIs needed. This is a fully static site.

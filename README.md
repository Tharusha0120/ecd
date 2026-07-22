# Eco Design Consultancy — Website

A premium, Scandinavian/Japanese-minimalist corporate website for **Eco
Design Consultancy (Pvt) Ltd**, a sustainable architecture, landscape and
interiors practice.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer
Motion and Lucide React.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint the project
```

> **Note on fonts:** the site loads Manrope and Inter via
> `next/font/google`, which fetches font files from Google Fonts at build
> time. This requires an internet connection during `npm run build` /
> `npm run dev`. If you need a fully offline build, download the font
> files and switch to `next/font/local` in `app/layout.tsx`.

## Project structure

```
app/
  layout.tsx           Root layout — fonts, global metadata, Navbar/Footer
  page.tsx              Home
  about/page.tsx         About
  services/page.tsx      Services
  projects/page.tsx      Projects
  process/page.tsx       Our Process
  team/page.tsx           Team
  contact/page.tsx       Contact
  sitemap.ts / robots.ts  SEO routes
  not-found.tsx         Custom 404
  globals.css           Design tokens, base styles

components/
  layout/               Navbar, Footer, NewsletterForm
  sections/             Page sections (Hero, ServicesGrid, ProcessTimeline…)
  ui/                   Reusable primitives (Button, Reveal, GradientPanel, SectionHeading…)

lib/
  constants.ts          Site-wide constants (nav, contact info)
  data.ts                Content: services, projects, process steps, stats, team

types/
  index.ts               Shared TypeScript interfaces
```

## Design system

| Token          | Value                          |
| -------------- | ------------------------------ |
| Primary green  | `#93B52E`                      |
| Charcoal       | `#3E3E40`                      |
| White          | `#FFFFFF`                      |
| Background     | `#FAFAF8`                      |
| Heading font   | Manrope                        |
| Body font      | Inter                          |

All tokens live in `tailwind.config.ts` (colors, font families) and
`app/globals.css` (focus states, reduced motion handling).

### Placeholder imagery

Every "photo" on the site is currently a deterministic elegant gradient
block (`components/ui/GradientPanel.tsx`) rather than a real photograph —
this avoids using anyone else's copyrighted photography. Each instance is
seeded, so the same seed always renders the same gradient.

### Swapping in real photography

To replace a `GradientPanel` placeholder with a real photo:

1. Add your image to `public/images/` (e.g. `public/images/meridian-eco-residence.jpg`).
2. Replace the `<GradientPanel seed="..." ... />` element with Next's `<Image>`:

   ```tsx
   import Image from "next/image";

   <Image
     src="/images/meridian-eco-residence.jpg"
     alt="Meridian Eco Residence, Colombo"
     fill
     className="object-cover"
   />;
   ```

3. Keep the parent element's `relative overflow-hidden` classes so the
   image fills its container correctly.

## Accessibility

- Skip-to-content link, visible focus rings, semantic landmarks (`header`,
  `main`, `footer`, `nav`, `address`).
- `prefers-reduced-motion` is respected globally in `globals.css`.
- Form fields use associated `<label>` elements; the filter buttons on
  the Projects page use `aria-pressed`.

## Editing content

All copy for services, projects, process steps, stats and team members
lives in `lib/data.ts` — edit that file to update content without
touching any component markup. Site-wide details (address, email, phone,
nav links) live in `lib/constants.ts`.

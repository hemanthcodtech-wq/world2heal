# World2Heal — International Medical Tourism Website

Static multi-page website for **World2Heal** (`Angola → India` medical travel facilitation & patient coordination), built with Next.js App Router (`output: "export"`), TypeScript, Tailwind CSS, GSAP, Motion, and Lenis.

## Setup & Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static Production Build

```bash
npm run build
```

The static export is generated in the `out/` directory and can be deployed to Hostinger, Netlify, Vercel, Cloudflare Pages, AWS S3/CloudFront, or any static web host.

To preview the static production build locally:

```bash
npx serve out
```

## Outstanding Client-Supplied Information

- Official World2Heal WhatsApp business number (`src/data/site.ts`)
- Secure form submission endpoint (`src/data/site.ts`)
- Approved hospital & specialist profiles
- Consented patient testimonials (Section 12 hidden until supplied)
- Final legal & medical review of policy/treatment copy

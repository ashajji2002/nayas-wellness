# Naya's Wellness — Premium Wellness Landing Page

A conversion-focused, mobile-first landing page for **Naya's Wellness**, built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## What this site does

Single-page showcase designed to turn visitors into contacts:

- Hero with main promise and dual CTAs
- Problem + audience section
- 4-step method section
- 3 clickable service cards
- Founder bio with credibility markers
- Short testimonial / result
- FAQ accordion (5 questions)
- Contact section with WhatsApp, Calendly, and Stripe
- Footer with link to main website

## Tech stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Playfair Display (headings) + Montserrat (body) via `next/font/google`
- **Deployment:** Vercel (static export)
- **No backend required**

## Visual identity

- Primary: **Royal Blue** `#1E3A8A`
- Accent: **Golden Amber** `#F4B400`
- Background: **Warm Sand** `#F5EFE3`
- Secondary: **Atlas Sage** `#7C9A6D`
- Text: **Deep Ink** `#0F172A`
- Brand tagline: **Longevity · Biohacking · Emotional healing · Moroccan wellness**

## Before going live — update these placeholders

Open `lib/content.ts` and replace:

```ts
const links = {
  whatsapp: "https://wa.me/13212039535?text=...",     // ✅ already set
  calendly: "https://calendly.com/YOUR_USERNAME/discovery", // TODO
  stripe: "https://buy.stripe.com/YOUR_PAYMENT_LINK",        // TODO
  mainWebsite: "https://www.YOUR_DOMAIN.com",                // TODO
  instagram: "https://instagram.com/YOUR_HANDLE",            // optional
  linkedin: "https://linkedin.com/in/YOUR_PROFILE",            // optional
};
```

Also replace the founder photo by adding an image to `public/images/asmae.png`.

## Local installation and commands

```bash
# 1. Enter the project folder
cd /Users/asmaehajji/Documents/Projects/Nayas-Wellness/atlas-longevity

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Build for production
npm run build

# Start the production build locally
npm run start
```

## GitHub repository setup

If you haven't authenticated `gh` yet:

```bash
gh auth login
# Follow the prompts (choose HTTPS, login with a browser)
```

Then create the repository and push:

```bash
cd /Users/asmaehajji/Documents/Projects/Nayas-Wellness/atlas-longevity

# Create the public GitHub repo
gh repo create nayas-wellness --public --source=. --remote=origin --push
```

If the repo already exists on GitHub:

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/nayas-wellness.git
git branch -M main
git push -u origin main
```

## Deploy on Vercel

### Option A — Vercel CLI

```bash
# Install Vercel CLI if needed
npm i -g vercel

# Deploy
vercel --prod
```

### Option B — GitHub + Vercel dashboard

1. Push the code to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the `nayas-wellness` repository.
4. Keep the default framework preset (`Next.js`).
5. Click **Deploy**.

Vercel will automatically detect `next.config.ts` and deploy the static export.

## Project structure

```
atlas-longevity/
├── app/
│   ├── globals.css       # Tailwind v4 theme + custom colors
│   ├── layout.tsx        # Fonts + SEO metadata
│   └── page.tsx            # Landing page composition
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Problem.tsx
│   ├── Method.tsx
│   ├── Services.tsx
│   ├── Bio.tsx
│   ├── Testimonial.tsx
│   ├── FAQ.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── lib/
│   └── content.ts        # All copy, links, and constants
├── public/
│   └── images/             # Founder photo
├── next.config.ts
├── package.json
└── README.md
```

## License

Private — for Naya's Wellness / Asmae Hajji.

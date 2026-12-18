# Sanket Maurya — Personal Developer Portfolio

Personal developer portfolio website for **Sanket Maurya** (`Machine Learning Student & AI Developer`, India), built with Next.js App Router, React, TypeScript, Tailwind CSS v4, and Framer Motion.

## Project Structure

```text
sanket-portfolio/
├── public/
│   ├── images/             # Developer monogram visual (SVG)
│   ├── projects/           # Project architecture schematics (SVG)
│   └── resume/             # Downloadable resume PDF
├── scripts/
│   └── generate-resume-pdf.mjs
├── src/
│   ├── app/                # Next.js App Router pages, API routes, metadata & SEO
│   ├── components/         # Reusable UI primitives, layout shell, and interactive cards
│   ├── sections/           # Page sections (Hero, About, Skills, Projects, Education, GitHub, Contact)
│   ├── data/               # Centralized portfolio content and structured types
│   ├── hooks/              # Custom React hooks (scroll spy, clipboard, Escape handler)
│   └── lib/                # GitHub REST client and site URL utilities
├── package.json
├── tsconfig.json
└── README.md
```

## Key Features

- **Hero & Spotlight Switcher:** Introduces Sanket Maurya with direct actions (`View My Projects`, `Download Resume`, `Contact Me`), GitHub and LinkedIn links, developer emblem framing, and an interactive project spotlight switcher.
- **About & Technical Skills:** Presents core CS/ML interests and 5 categorized skill groups (`Programming`, `Machine Learning & Data`, `AI & Computer Vision`, `Application Frameworks & Tools`, `Tools`) with ARIA-compliant filter tabs.
- **Selected Projects:** Showcases **CINEMATCH** (`SanketMaurya0408/cinematch-movie-recommender`, with live Streamlit demo), **MR. FRIDAY AI** (`SanketMaurya0408/friday-ai`), and **UNKNOWN AI** (`SanketMaurya0408/Claude-open-source-project`) with architecture schematics and an accessible system-flow modal.
- **Education & Live GitHub Integration:** Displays B.Tech (CS — ML specialization, Expected 2027, CGPA: 7) at Shobhit University, Meerut alongside live GitHub REST API repository data and recent public activity for `@SanketMaurya0408` with a verified snapshot fallback.
- **Validated Contact Flow & Printable Resume:** Client- and server-validated contact endpoint (`/api/contact`) with optional Resend delivery and honest `mailto:`/copy-draft fallback, plus a dedicated `/resume` route and downloadable PDF at `/resume/Sanket_Maurya_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Useful Scripts

- `npm run dev` — Start local development server
- `npm run lint` — Run ESLint checks
- `npx tsc --noEmit` — Run TypeScript type checking
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
- `npm run generate:resume` — Regenerate `public/resume/Sanket_Maurya_Resume.pdf`

## Environment Variables (Optional)

- `NEXT_PUBLIC_SITE_URL`: Canonical base URL for SEO metadata, `robots.txt`, `sitemap.xml`, and JSON-LD (defaults to `VERCEL_PROJECT_PRODUCTION_URL` in Vercel production, `VERCEL_URL`, or `http://localhost:3000`).
- `GITHUB_TOKEN`: Optional read-only GitHub personal access token to increase GitHub REST API rate limits on shared serverless IPs.
- `RESEND_API_KEY` & `CONTACT_FROM_EMAIL`: Enable direct email delivery from `POST /api/contact`. Without `RESEND_API_KEY`, the form validates inputs and provides `mailto:` and clipboard copy actions without simulating delivery.

## License

MIT. See [LICENSE](LICENSE).

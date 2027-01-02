# Mohamed Aziz Ben Khalifa: portfolio

My personal portfolio: AI, full-stack and embedded projects.

**Live site:** https://aziz-ben-khalifa.pages.dev

It has four pages: the portfolio, [VoicePilot AI](https://aziz-ben-khalifa.pages.dev/voicepilot) and [Masroufi](https://aziz-ben-khalifa.pages.dev/masroufi/) with their downloads, and a technical tour of [EduBus](https://aziz-ben-khalifa.pages.dev/edubus/).

## Built with

React 19, TypeScript, Vite, Tailwind CSS and Motion. Hosted on Cloudflare Pages.

## Run it

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run build` | Checks types and builds the site into `dist` |
| `npm run preview` | Serves the built site at http://localhost:4173 |
| `npm run deploy` | Builds and publishes to Cloudflare Pages (needs access to the account) |

## Edit it

- Text, projects, skills and links: `src/data/site.ts`
- VoicePilot page: `src/VoicePilotPage.tsx`
- EduBus page: `src/EduBusPage.tsx`, with its images and video in `public/edubus`
- Masroufi page: `src/MasroufiPage.tsx`, with its images and APK in `public/masroufi`
- Technology logos: `scripts/build-logos.mjs`, which generates `src/components/logos.json`
- Screenshots: `public/projects`

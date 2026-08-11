# Mahmoud Mostafa — Portfolio

Personal portfolio website built with Next.js, showcasing my projects, skills, experience, and education. Built with a focus on SEO, performance, and a clean, dynamic content pipeline powered by Firebase.

🔗 **Live:** [mahmoud-elshahat.vercel.app](https://mahmoud-elshahat.vercel.app)

## Features

- **Dynamic content** — Projects, Skills, Experience, Education, and Certifications are all pulled from Firebase/Firestore (same source as my [admin dashboard](#))
- **SEO-optimized** — Per-page metadata, Open Graph/Twitter cards, dynamic `sitemap.xml` and `robots.txt`
- **ISR (Incremental Static Regeneration)** — Pages are statically generated and revalidate on a schedule, keeping things fast while staying up to date
- **Dark/Light mode** toggle
- **Responsive design** with mobile-first layout
- **Contact form** with spam protection (honeypot field) and Telegram delivery
- **Skeleton loading states** and scroll-triggered animations (Framer Motion)
- **Graceful error handling** — Firebase fetch failures degrade gracefully with fallback UI instead of crashing pages

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Firebase / Firestore
- **Animations:** Framer Motion
- **Deployment:** Vercel

## Pages

- `/` — Home (Hero, Featured Projects, Experience/Education timeline, Skills preview, Contact CTA)
- `/about` — Story, Education, Experience, Certifications
- `/projects` — Filterable project listing
- `/projects/[projectId]` — Project details
- `/skills` — Full skills breakdown by category
- `/contact` — Contact form + direct contact info

## Getting Started

```bash
# install dependencies
npm install

# run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

### Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_DOMAIN_URL=
# Firebase config
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
# Telegram (contact form)
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

## License

Personal project — feel free to explore the code for inspiration.

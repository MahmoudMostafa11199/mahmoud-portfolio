# Mahmoud Mostafa — Portfolio

My personal portfolio — a Next.js site that pulls its content (projects, skills, experience) dynamically from Firebase, built with a focus on performance and SEO so it actually gets found. Content is managed through a separate admin dashboard I built, so the site stays up to date without touching the code.

**Live Demo:** [mahmoud-elshahat.vercel.app](https://mahmoud-elshahat.vercel.app)

---

## Features

- Dynamic content pulled from Firebase (Projects, Skills, Experience, Education, Certifications)
- SEO-optimized: per-page metadata, Open Graph/Twitter cards, sitemap, robots.txt
- ISR (Incremental Static Regeneration) for fast, up-to-date pages
- Dark/Light mode
- Contact form with spam protection, delivered via Telegram
- Skeleton loading states and scroll animations
- Graceful error handling for failed data fetches
- Fully responsive, mobile-first design
- 404 page and global error boundary for a polished experience even when things go wrong

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Firebase / Firestore
- **Animations:** Framer Motion
- **Deployment:** Vercel
- **Icons:** Lucide React

---

## Pages

| Route                   | Purpose                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `/`                     | Home page with profile, featured projects, timeline, skills preview, and contact call to action. |
| `/about`                | Profile introduction, education, and experience.                                                 |
| `/projects`             | Filterable, paginated project list. Supports `category` and `page` query parameters.             |
| `/projects/[projectId]` | Individual project details, including notes, technologies, and available live/GitHub links.      |
| `/skills`               | Skills grouped into frontend, backend, databases, and other categories.                          |
| `/contact`              | Contact form, contact details, and social links.                                                 |

---

## Getting Started

```bash
# clone the repo
git clone https://github.com/MahmoudMostafa11199/mahmoud-portfolio.git
cd mahmoud-portfolio

# install dependencies
npm install

# run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

---

## Environment variables

Create a `.env.local` file in the project root. The variables below are the complete set referenced through `process.env` in the codebase.

```env
# Required for Firebase/Firestore data access
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Required to read the portfolio owner's document from the `users` collection
OWNER_DOC_ID=

# Required for successful contact-form delivery
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

# Optional overrides
NEXT_PUBLIC_DOMAIN_URL=
NEXT_PUBLIC_CV_URL=
```

`NEXT_PUBLIC_DOMAIN_URL` falls back to `https://mahmoud-elshahat.vercel.app` when unset. `NEXT_PUBLIC_CV_URL` is used only when the Firebase user document does not provide `resumeUrl`; the app then falls back to its built-in CV URL.

---

## License

Personal project — feel free to explore the code for inspiration.

---

Built by **Mahmoud Mostafa**

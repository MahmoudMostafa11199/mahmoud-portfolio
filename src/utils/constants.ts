export const PAGE_LINKS: { label: string; page: string }[] = [
  { label: 'Home', page: '/' },
  { label: 'About', page: '/about' },
  { label: 'Projects', page: '/projects' },
  { label: 'Skills', page: '/skills' },
];

export const SITE_URL =
  process.env.NEXT_PUBLIC_DOMAIN_URL ?? 'https://mahmoud-elshahat-2.vercel.app';

export const PAGE_SIZE: number = 9;
export const CERTIFICATE_PAGE_SIZE: number = 10;

export const PROJECT_COLLECTION: string = 'projects';
export const CERTIFICATION_COLLECTION: string = 'certifications';
export const EXPERIENCE_COLLECTION: string = 'experiences';
export const EDUCATION_COLLECTION: string = 'educations';
export const SKILL_COLLECTION: string = 'skills';
export const USER_COLLECTION: string = 'users';

export const ICON_CLASS_MAP: Record<string, string> = {
  // ===== Languages =====
  JavaScript: 'devicon-javascript-plain',
  TypeScript: 'devicon-typescript-plain',
  Python: 'devicon-python-plain',
  Java: 'devicon-java-plain-wordmark colored',
  'C++': 'devicon-cplusplus-plain',
  'C#': 'devicon-csharp-plain',
  PHP: 'devicon-php-plain',
  Go: 'devicon-go-original-wordmark',
  Rust: 'devicon-rust-plain',
  Ruby: 'devicon-ruby-plain',
  Kotlin: 'devicon-kotlin-plain',
  Swift: 'devicon-swift-plain',
  Dart: 'devicon-dart-plain',
  C: 'devicon-c-plain',

  // ===== Frontend Frameworks/Libraries =====
  React: 'devicon-react-original',
  'Next.js': 'devicon-nextjs-original-wordmark',
  'Vue.js': 'devicon-vuejs-plain',
  'Nuxt.js': 'devicon-nuxtjs-plain',
  Angular: 'devicon-angularjs-plain',
  Rxjs: 'devicon-rxjs-plain colored',
  Svelte: 'devicon-svelte-plain',
  jQuery: 'devicon-jquery-plain-wordmark colored',
  'Redux Toolkit': 'devicon-redux-original',
  Redux: 'devicon-redux-original',
  'React Router': 'devicon-reactrouter-plain-wordmark colored',
  Zustand: 'devicon-zustand-plain',
  Ngrx: 'devicon-ngrx-plain colored',
  'Chart.js': 'devicon-chartjs-plain-wordmark colored',
  Lodash: 'devicon-lodash-plain',

  // ===== Styling =====
  HTML: 'devicon-html5-plain',
  HTML5: 'devicon-html5-plain',
  CSS: 'devicon-css3-plain',
  CSS3: 'devicon-css3-plain',
  Sass: 'devicon-sass-original',
  Less: 'devicon-less-plain-wordmark',
  'Tailwind CSS': 'devicon-tailwindcss-original',
  Bootstrap: 'devicon-bootstrap-plain',
  Bootstrap5: 'devicon-bootstrap-plain',
  'Material UI': 'devicon-materialui-plain',
  'Framer Motion': 'devicon-framermotion-original-wordmark',
  'Angular Material': 'devicon-apple-original colored',
  'Styled Components': 'devicon-styledcomponents-plain-wordmark colored',

  // ===== Backend Frameworks =====
  'Node.js': 'devicon-nodejs-plain-wordmark colored',
  Node: 'devicon-nodejs-plain-wordmark colored',
  Express: 'devicon-express-original-wordmark',
  NestJS: 'devicon-nestjs-original-wordmark colored',
  Django: 'devicon-django-plain colored',
  Flask: 'devicon-flask-original',
  FastAPI: 'devicon-fastapi-plain',
  Spring: 'devicon-spring-original-wordmark colored',
  Laravel: 'devicon-laravel-original-wordmark colored',
  '.NET': 'devicon-dot-net-plain colored',
  'Ruby on Rails': 'devicon-rails-plain',
  Pug: 'devicon-pug-plain colored',
  Swagger: 'devicon-swagger-plain-wordmark colored',

  // ===== Databases =====
  MongoDB: 'devicon-mongodb-plain-wordmark colored',
  PostgreSQL: 'devicon-postgresql-plain-wordmark colored',
  MySQL: 'devicon-mysql-plain-wordmark colored',
  SQL: 'devicon-sqldeveloper-plain',
  SQLite: 'devicon-mysql-plain-wordmark colored',
  Redis: 'devicon-redis-plain-wordmark colored',
  Firebase: 'devicon-firebase-plain-wordmark colored',
  Supabase: 'devicon-supabase-plain-wordmark colored',
  MariaDB: 'devicon-mariadb-original-wordmark colored',
  Oracle: 'devicon-oracle-original colored',

  // ===== Cloud / DevOps =====
  AWS: 'devicon-amazonwebservices-plain-wordmark colored',
  Azure: 'devicon-azure-plain',
  'Google Cloud': 'devicon-googlecloud-plain-wordmark colored',
  Cloudflare: 'devicon-cloudflare-plain-wordmark colored',
  Docker: 'devicon-docker-plain-wordmark colored',
  Kubernetes: 'devicon-kubernetes-plain-wordmark colored',
  Nginx: 'devicon-nginx-original colored',
  Vercel: 'devicon-vercel-original-wordmark colored',
  Netlify: 'devicon-netlify-plain-wordmark colored',
  Heroku: 'devicon-heroku-plain-wordmark colored',
  Railway: 'devicon-qtest-original',
  Jenkins: 'devicon-jenkins-plain colored',
  Deno: 'devicon-denojs-original-wordmark',

  // ===== Tools / Version Control =====
  Git: 'devicon-git-plain-wordmark colored',
  GitHub: 'devicon-github-original-wordmark',
  GitLab: 'devicon-gitlab-plain-wordmark colored',
  'VS Code': 'devicon-vscode-plain-wordmark colored',
  VSCode: 'devicon-vscode-plain-wordmark colored',
  Postman: 'devicon-postman-plain-wordmark colored',
  Figma: 'devicon-figma-plain colored',
  Jira: 'devicon-jira-plain-wordmark colored',
  NPM: 'devicon-npm-original-wordmark colored',
  Yarn: 'devicon-yarn-original-wordmark colored',
  PNPM: 'devicon-pnpm-plain-wordmark colored',
  Webpack: 'devicon-webpack-plain-wordmark colored',
  Vite: 'devicon-vitejs-plain colored',
  Babel: 'devicon-babel-plain colored',
  ESLint: 'devicon-eslint-plain-wordmark colored',
  Axios: 'devicon-axios-plain-wordmark colored',
  Notion: 'devicon-notion-plain',

  // ===== APIs / Data =====
  GraphQL: 'devicon-graphql-plain-wordmark colored',
  Prisma: 'devicon-prisma-original-wordmark colored',
  Mongoose: 'devicon-mongoose-original-wordmark colored',

  // ===== Testing =====
  Jest: 'devicon-jest-plain colored',
  Jasmine: 'devicon-jasmine-original-wordmark colored',
  Vitest: 'devicon-vitest-plain colored',
  Cypress: 'devicon-cypressio-plain-wordmark colored',

  // ===== Mobile =====
  'React Native': 'devicon-reactnative-original-wordmark colored',
  Flutter: 'devicon-flutter-plain colored',
  Android: 'devicon-android-plain-wordmark colored',
  'iOS/Apple': 'devicon-apple-original',

  Linux: 'devicon-linux-plain',
  Wordpress: 'devicon-wordpress-plain-wordmark colored',
};

export const CATEGORIES_SKILL = {
  frontend: {
    label: 'Frontend',
    dot: 'bg-blue-500',
    pill: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800',
  },
  backend: {
    label: 'Backend',
    dot: 'bg-green-500',
    pill: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-300 dark:border-green-800',
  },
  database: {
    label: 'Databases',
    dot: 'bg-purple-500',
    pill: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
  },
  other: {
    label: 'Other',
    dot: 'bg-orange-500',
    pill: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
  },
} as const;

export type SkillCategory = keyof typeof CATEGORIES_SKILL;

export const CATEGORY_SKILL_ORDER: SkillCategory[] = [
  'frontend',
  'backend',
  'database',
  'other',
];

//
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/mahmoudmostafa99',
  github: 'https://github.com/mahmoudmostafa11199',
  twitter: 'https://x.com/m_elshahat11199',
};

//
export const OWNER = {
  name: 'Mahmoud Mostafa',
  title: 'Full-Stack Developer',
  tagline: 'I build clean, functional, and scalable products',
  bio: `I'm a full-stack developer based in Cairo with experience turning complex problems into elegant, performant web applications. I thrive at the intersection of clean code and great user experience. I care about clean architecture, performance, and the details that make an interface feel polished.`,
  description:
    "I'm a full-stack developer with a strong foundation in the MERN stack, built through Egypt's ITI training program. What started as front-end-focused work with React and TypeScript has grown into a genuine interest in the full picture — designing APIs with Node.js and Express, working with both MongoDB and PostgreSQL (using Prisma), and exploring NestJS for more structured backend architecture.\nI care about writing code that's clean and maintainable, not just code that works. Whether I'm building a pixel-perfect UI or designing a database schema, I try to think about the person who'll use it — and the developer (often future me) who'll maintain it\nOutside of assigned projects, I like exploring new tools and patterns that push my stack forward — most recently, that's meant diving deeper into PostgreSQL and Prisma.",
  email: 'melshahat799@gmail.com',
  phone: '+20 1141316313',
  location: 'Cairo, Egypt',
  cvUrl:
    'https://drive.google.com/uc?export=download&id=1EJMN-KAdExbCU2cAB2Xvh7hcHHpDvwkn',
};

//
export const CURRENTLY_LEARNING = [
  'Rust',
  'WebAssembly',
  'Kubernetes',
  'LLM APIs & AI Agents',
];

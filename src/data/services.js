/**
 * 20 SEO landing pages. Each entry becomes /services/<slug>, is pre-rendered
 * to static HTML at build time, and gets its own title, description,
 * canonical URL, Open Graph tags and Service + FAQ structured data.
 *
 */

export const DEFAULT_PROCESS = [
  { title: "Discovery call", text: "A 20-minute call (or a few WhatsApp messages) to understand the goal, the users and what success looks like." },
  { title: "Proposal & fixed quote", text: "You get a short written scope, timeline and fixed price within 48 hours. No surprises later." },
  { title: "Design & build", text: "Weekly demos on a live preview link. You can react to real screens, not static mockups." },
  { title: "Launch", text: "Deployment, domain, analytics and a hand-over walkthrough recorded as a video." },
  { title: "Support", text: "30 days of free fixes after launch, with optional monthly maintenance after that." },
];

export const services = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "react-developer",
    category: "Development",
    short: "Freelance React Developer",
    metaTitle: "Hire a Freelance React Developer | Vishal Karki",
    metaDescription:
      "Freelance React developer for startups and businesses worldwide. Clean, fast React + Tailwind interfaces, delivered on a fixed quote with weekly demos.",
    eyebrow: "Freelance React Developer · Remote · Worldwide",
    h1: "Hire a freelance React developer who ships clean, fast UI",
    intro:
      "I build React front-ends that feel instant, look modern and are easy for your team to maintain. From a single feature to a complete product UI, you get production-ready code, not a prototype.",
    highlights: ["Reply within 24 hours", "Fixed-price or hourly", "US / UK / EU hours overlap"],
    features: [
      { icon: "layout", title: "Pixel-perfect components", text: "Reusable component libraries built with React, Tailwind CSS and shadcn/ui that match your design system exactly." },
      { icon: "zap", title: "Fast by default", text: "Code-splitting, lazy loading and memoisation where it matters, so pages stay snappy as the app grows." },
      { icon: "smartphone", title: "Responsive & accessible", text: "Works on every screen size and passes keyboard and screen-reader checks." },
      { icon: "code", title: "Typed, tested code", text: "TypeScript, ESLint and sensible tests so refactors don't break things silently." },
      { icon: "link", title: "API integration", text: "REST and GraphQL integration with React Query / SWR, optimistic updates and proper loading and error states." },
      { icon: "refresh", title: "Modernising legacy React", text: "Class components to hooks, CRA to Vite, Redux to lighter state, without stopping feature work." },
    ],
    audience: [
      "Startups that need a front-end developer without a full-time hire",
      "Agencies with overflow React work and tight deadlines",
      "Founders with a Figma design that needs to become a real product",
      "Teams with a legacy React codebase that needs a careful upgrade",
    ],
    deliverables: ["Production-ready React code in your repository", "Component documentation", "Responsive layouts for mobile, tablet and desktop", "Deployment to Vercel, Netlify or your own hosting", "Recorded hand-over walkthrough"],
    stack: ["React 18/19", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vite", "React Router", "React Query", "Zustand"],
    projects: ["repup", "jarvis", "agrogrow"],
    timeline: "1–4 weeks for most features or small apps",
    faqs: [
      { q: "Do you work with existing codebases?", a: "Yes. Most of my work is inside existing repositories. I start with a short code review so the estimate reflects the real state of the project." },
      { q: "Can you work in our time zone?", a: "I'm in India (IST) and keep a 4–5 hour overlap with US East Coast and most of the UK/EU working day. Async updates go out daily." },
      { q: "Hourly or fixed price?", a: "Both. Clear, well-defined scopes get a fixed quote. Ongoing or evolving work is billed hourly with a weekly report. Email me the scope and you get a quote within 48 hours." },
      { q: "Which state management do you use?", a: "Whatever the project already uses. For new work I default to React Query for server state and Zustand or plain context for UI state." },
      { q: "Do you also do the backend?", a: "Yes, with Node.js, PostgreSQL or Supabase. See the full-stack development page for details." },
    ],
    related: ["nextjs-developer", "figma-to-react", "full-stack-developer", "admin-dashboard-development"],
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "nextjs-developer",
    category: "Development",
    short: "Next.js Developer",
    metaTitle: "Next.js Developer for Fast, SEO-Friendly Web Apps | Vishal Karki",
    metaDescription:
      "Hire a Next.js developer for server-rendered, SEO-friendly web apps and marketing sites. App Router, TypeScript, Tailwind, Vercel deployment.",
    eyebrow: "Next.js Developer · App Router · Vercel",
    h1: "Next.js development for web apps that rank and load fast",
    intro:
      "Next.js gives you React with real SEO, fast first loads and simple deployment. I build marketing sites, SaaS dashboards and content platforms on the latest Next.js, the same stack behind my own RepUp app.",
    highlights: ["Next.js 15/16 App Router", "Core Web Vitals in the green", "Deployed on Vercel"],
    features: [
      { icon: "search", title: "SEO built in", text: "Server rendering, metadata API, sitemaps, structured data and Open Graph images generated per page." },
      { icon: "zap", title: "Performance first", text: "Streaming, partial pre-rendering, image optimisation and edge caching tuned for green Core Web Vitals." },
      { icon: "server", title: "Full-stack in one repo", text: "Route handlers, server actions and middleware so you don't need a separate API for most products." },
      { icon: "database", title: "Database & auth", text: "Supabase, Prisma + PostgreSQL, NextAuth or Clerk, with row-level security done properly." },
      { icon: "globe", title: "Programmatic SEO pages", text: "Hundreds of pages generated from data, like the 30+ guide pages on RepUp, each with its own metadata." },
      { icon: "layers", title: "CMS integration", text: "Sanity, Contentful, Notion or MDX so your team can edit content without touching code." },
    ],
    audience: [
      "SaaS founders who want a marketing site and app in one codebase",
      "Content businesses that depend on organic search traffic",
      "Teams migrating from Create React App, Gatsby or WordPress",
      "Agencies that need a reliable Next.js specialist",
    ],
    deliverables: ["Next.js project with App Router and TypeScript", "SEO metadata, sitemap and robots configuration", "Lighthouse report before hand-over", "Vercel deployment with preview environments", "Documentation for content editors"],
    stack: ["Next.js", "React Server Components", "TypeScript", "Tailwind CSS", "Supabase", "Prisma", "Vercel"],
    projects: ["gita-scroll", "repup", "jarvis"],
    timeline: "2–6 weeks depending on pages and features",
    faqs: [
      { q: "App Router or Pages Router?", a: "App Router for all new projects. I can also maintain or migrate Pages Router codebases." },
      { q: "Can you migrate my WordPress or Gatsby site?", a: "Yes. I map every URL, set up redirects so you keep rankings, and move content into MDX or a headless CMS." },
      { q: "Where will the site be hosted?", a: "Vercel is the easiest fit for Next.js, but I also deploy to Netlify, Railway, Cloudflare or a VPS with Docker." },
      { q: "Will my team be able to edit content?", a: "Yes. I connect a CMS or MDX so non-developers can publish pages and posts." },
      { q: "Do you handle the design too?", a: "I design clean, conversion-focused layouts in Tailwind. If you already have Figma files, I implement them exactly." },
    ],
    related: ["react-developer", "saas-mvp-development", "website-performance-optimization", "supabase-developer"],
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "full-stack-developer",
    category: "Development",
    short: "Full-Stack JavaScript Developer",
    metaTitle: "Freelance Full-Stack Developer (React + Node.js) | Vishal Karki",
    metaDescription:
      "Full-stack JavaScript developer for complete web applications: React or Next.js front-end, Node.js API, PostgreSQL or MongoDB, auth, payments and deployment.",
    eyebrow: "Full-Stack Developer · React + Node.js · PostgreSQL",
    h1: "One full-stack developer for the whole web application",
    intro:
      "Front-end, API, database, authentication, deployment. I take a product from an idea to a running, monitored web application, so you don't have to coordinate three freelancers.",
    highlights: ["MERN and PERN stacks", "End-to-end ownership", "Fixed quotes for defined scopes"],
    features: [
      { icon: "layout", title: "Front-end", text: "React or Next.js with Tailwind, responsive and accessible, with real loading, empty and error states." },
      { icon: "server", title: "Backend & APIs", text: "Node.js with Express, Fastify or Next.js route handlers. REST or GraphQL, validated with Zod, documented with OpenAPI." },
      { icon: "database", title: "Database design", text: "PostgreSQL or MongoDB schemas designed for the queries you'll actually run, with migrations and backups." },
      { icon: "lock", title: "Auth & permissions", text: "Email, Google and magic-link login, roles and row-level security so users only see their own data." },
      { icon: "card", title: "Payments & billing", text: "Stripe or Razorpay subscriptions, one-time payments, webhooks and invoices." },
      { icon: "activity", title: "Deployment & monitoring", text: "CI/CD, environment management, error tracking and uptime alerts from day one." },
    ],
    audience: [
      "Founders who need a complete MVP from a single, accountable developer",
      "Small businesses replacing spreadsheets with a proper web app",
      "Teams that need a backend added to an existing front-end, or vice versa",
      "Agencies that want a full-stack partner for client projects",
    ],
    deliverables: ["Complete codebase (front-end + backend) in your Git repository", "Database schema and migration scripts", "API documentation", "Deployed staging and production environments", "Admin access and hand-over video"],
    stack: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "Supabase", "Stripe", "Docker"],
    projects: ["repup", "gita-scroll", "jarvis"],
    timeline: "3–8 weeks for a typical MVP",
    faqs: [
      { q: "MongoDB or PostgreSQL?", a: "PostgreSQL for most products because relational data and reporting get easier later. MongoDB when the data is genuinely document-shaped or your team already runs it." },
      { q: "Who owns the code?", a: "You do, from day one. Everything is committed to a repository you control, and I never hold hosting or domains hostage." },
      { q: "Can you take over a half-finished project?", a: "Yes. I start with a paid 2–3 hour audit that tells you honestly what to keep, fix or rewrite." },
      { q: "How do you handle security?", a: "Parameterised queries, input validation, rate limiting, secure cookies, environment secrets and dependency audits are standard in every project." },
      { q: "What happens after launch?", a: "30 days of free bug fixes, then an optional monthly maintenance plan or hourly support." },
    ],
    related: ["nodejs-backend-development", "saas-mvp-development", "react-developer", "supabase-developer"],
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "nodejs-backend-development",
    category: "Development",
    short: "Node.js Backend & API Development",
    metaTitle: "Node.js Backend & REST API Development | Vishal Karki",
    metaDescription:
      "Node.js backend developer for REST APIs, authentication, databases, background jobs and third-party integrations. Secure, documented and deployed.",
    eyebrow: "Node.js Backend · REST & GraphQL APIs",
    h1: "Node.js APIs and backends your front-end can rely on",
    intro:
      "A good backend is boring in the best way: predictable responses, clear errors, solid auth and no 3 a.m. surprises. I build Node.js services that your web app, mobile app or partners can integrate with confidently.",
    highlights: ["Typed APIs with OpenAPI docs", "PostgreSQL / MongoDB / Redis", "Deployed with CI/CD"],
    features: [
      { icon: "server", title: "REST & GraphQL APIs", text: "Express, Fastify or NestJS services with validation, pagination, filtering and versioning." },
      { icon: "lock", title: "Authentication", text: "JWT, sessions, OAuth (Google, GitHub), API keys and role-based access control." },
      { icon: "database", title: "Data layer", text: "Prisma or Drizzle with PostgreSQL, Mongoose with MongoDB, Redis caching and query optimisation." },
      { icon: "clock", title: "Background jobs", text: "Queues with BullMQ, scheduled tasks, email and webhook delivery with retries." },
      { icon: "link", title: "Integrations", text: "Stripe, Razorpay, Twilio, SendGrid, Google APIs, Supabase and any REST or SOAP service." },
      { icon: "shield", title: "Security & reliability", text: "Rate limiting, helmet, input sanitisation, structured logging, health checks and error tracking." },
    ],
    audience: [
      "Mobile app teams that need a backend and admin API",
      "Front-end-only teams that need a dependable API partner",
      "Businesses connecting several SaaS tools through a custom integration layer",
      "Startups replacing a no-code backend that has hit its limits",
    ],
    deliverables: ["Node.js service with tests", "OpenAPI / Postman documentation", "Database schema and migrations", "Docker setup and CI/CD pipeline", "Monitoring and alerting"],
    stack: ["Node.js", "TypeScript", "Express", "Fastify", "PostgreSQL", "MongoDB", "Redis", "Prisma", "BullMQ", "Docker"],
    projects: ["jarvis", "books-store", "repup"],
    timeline: "1–4 weeks for a typical API",
    faqs: [
      { q: "Can you build the backend for our mobile app?", a: "Yes. I design APIs for iOS, Android, React Native and Flutter clients, including push notifications and file uploads." },
      { q: "Which hosting do you recommend?", a: "Railway, Render or Fly.io for most projects. AWS or a VPS with Docker when you need more control." },
      { q: "Do you write tests?", a: "Yes. Integration tests for every endpoint and unit tests for business logic, run automatically in CI." },
      { q: "How do you document the API?", a: "OpenAPI (Swagger) specs generated from the code, plus a Postman collection your team can import." },
      { q: "Can you optimise our slow database queries?", a: "Yes. Query analysis, indexing, caching and schema changes are a common short engagement." },
    ],
    related: ["full-stack-developer", "supabase-developer", "ai-automation-internal-tools", "saas-mvp-development"],
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "ai-web-app-development",
    category: "AI",
    short: "AI-Powered Web App Development",
    metaTitle: "AI Web App Development with Claude & LLMs | Vishal Karki",
    metaDescription:
      "AI-powered web apps with Claude and other LLMs: assistants, document analysis, smart search and automation, built into a production React + Node app.",
    eyebrow: "AI Web Apps · Claude API · LLM Integration",
    h1: "AI-powered web apps that do real work, not demos",
    intro:
      "I integrate large language models into production web applications: document understanding, assistants that know your data, smart search and workflow automation. The AI is useful because the product around it is solid.",
    highlights: ["Claude API specialist", "Enterprise AI platform shipped", "Evaluation and cost control built in"],
    features: [
      { icon: "cpu", title: "LLM integration", text: "Claude and other models wired into your app with streaming, tool use, structured outputs and fallbacks." },
      { icon: "filetext", title: "Document intelligence", text: "Extract clauses, fields and summaries from PDFs, contracts and reports with human review built in." },
      { icon: "search", title: "RAG & smart search", text: "Retrieval-augmented answers over your own documents using pgvector or a vector database, with citations." },
      { icon: "message", title: "Assistants & chat", text: "Support bots and internal copilots with memory, permissions and hand-off to a human." },
      { icon: "barchart", title: "Evaluation & monitoring", text: "Test sets, prompt versioning, token and cost dashboards so quality stays measurable." },
      { icon: "shield", title: "Privacy & guardrails", text: "PII handling, prompt-injection defences and audit logs for regulated teams." },
    ],
    audience: [
      "Companies drowning in documents that need to be read, classified or extracted",
      "SaaS products adding an AI feature their customers are asking for",
      "Operations teams automating repetitive judgement work",
      "Founders validating an AI product idea with a real MVP",
    ],
    deliverables: ["Production web app with AI features", "Prompt and evaluation suite", "Cost and usage dashboard", "Security review and guardrails", "Documentation and hand-over"],
    stack: ["Claude API", "Anthropic SDK", "Node.js", "Next.js", "PostgreSQL + pgvector", "LangChain (when useful)", "Vercel AI SDK"],
    projects: ["jarvis", "gita-scroll", "repup"],
    timeline: "3–8 weeks for a first AI feature or MVP",
    faqs: [
      { q: "Which AI models do you use?", a: "Mostly Claude, because of its long context and reliability with documents. I pick the model per task and keep the code provider-agnostic where it's cheap to do so." },
      { q: "How do you keep AI costs under control?", a: "Caching, smaller models for simple steps, batching and a usage dashboard. You see cost per feature before scaling it." },
      { q: "Is our data used to train models?", a: "No. API usage with Anthropic and other major providers is not used for training, and I can add redaction before data leaves your system." },
      { q: "How accurate will it be?", a: "We build a test set from your real documents first and measure accuracy before going live. Where accuracy matters, a human-review step is part of the design." },
      { q: "Can you add AI to our existing app?", a: "Yes. Most AI work is a feature inside an existing product, not a new app." },
    ],
    related: ["document-intelligence-apps", "ai-automation-internal-tools", "saas-mvp-development", "nodejs-backend-development"],
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "ai-automation-internal-tools",
    category: "AI",
    short: "AI Automation & Internal Tools",
    metaTitle: "AI Automation & Internal Tools for Small Business | Vishal Karki",
    metaDescription:
      "Custom internal tools and AI automation for small businesses: replace spreadsheets and manual steps with simple web apps that save hours every week.",
    eyebrow: "Internal Tools · Workflow Automation · AI",
    h1: "Internal tools and AI automation that give your team hours back",
    intro:
      "Every business has a spreadsheet that became a system and a process that someone does by hand every day. I turn those into small, focused web tools, with AI where it genuinely removes work.",
    highlights: ["Replace spreadsheets & manual steps", "Pays for itself in weeks", "Built around how your team already works"],
    features: [
      { icon: "tool", title: "Custom internal apps", text: "CRMs, order trackers, inventory, approvals and scheduling tools that fit your process instead of forcing a new one." },
      { icon: "refresh", title: "Workflow automation", text: "Trigger emails, documents, reports and status updates automatically when something changes." },
      { icon: "cpu", title: "AI where it helps", text: "Classify inbound emails, draft replies, extract data from invoices or summarise long threads." },
      { icon: "link", title: "Connects your tools", text: "Google Sheets, Gmail, Slack, WhatsApp, Notion, QuickBooks, Shopify and anything with an API." },
      { icon: "barchart", title: "Reports & dashboards", text: "Live numbers for the owner instead of a Friday spreadsheet exercise." },
      { icon: "users", title: "Roles & audit trail", text: "Who did what and when, with permissions for staff, managers and clients." },
    ],
    audience: [
      "Owner-led businesses with 5–50 staff and growing admin load",
      "Agencies and consultancies managing clients in spreadsheets",
      "Operations managers who want one dashboard instead of five tabs",
      "Teams that outgrew Zapier or Airtable automations",
    ],
    deliverables: ["Web-based internal tool with login", "Automations with logging and retries", "Integrations with your existing tools", "Training session and short video guides", "Monthly support option"],
    stack: ["React", "Node.js", "Supabase", "PostgreSQL", "Claude API", "Google Workspace APIs", "Slack / WhatsApp APIs"],
    projects: ["jarvis", "repup", "agrogreenvibe"],
    timeline: "2–5 weeks for a first tool",
    faqs: [
      { q: "We're not technical. How does this work?", a: "You describe the process in plain words, I map it, and you see a clickable version within the first week. No technical knowledge needed on your side." },
      { q: "Can it start from our existing spreadsheet?", a: "Yes. I import the data you already have so nothing is re-typed." },
      { q: "What does it cost to run every month?", a: "Usually $5–$30 in hosting plus AI usage if you use AI features. I show you the numbers before launch." },
      { q: "Will it work on phones?", a: "Yes. Every tool is responsive and can be installed on a phone home screen like an app." },
      { q: "What if our process changes?", a: "Tools are built to be adjusted. Small changes are covered in the maintenance plan or billed hourly." },
    ],
    related: ["ai-web-app-development", "admin-dashboard-development", "document-intelligence-apps", "website-maintenance-support"],
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "document-intelligence-apps",
    category: "AI",
    short: "AI Document Processing & Contract Analysis",
    metaTitle: "AI Document Processing & Contract Analysis Apps | Vishal Karki",
    metaDescription:
      "Custom AI document processing: contract clause extraction, invoice and form data capture, compliance checks and searchable document libraries, built with Claude.",
    eyebrow: "Document Intelligence · Contract Analysis · Compliance",
    h1: "Turn piles of PDFs into structured, searchable data",
    intro:
      "Contracts, invoices, policies, reports. I build applications that read them, extract what matters, flag risks and make everything searchable, with a reviewer in the loop where the stakes are high. I shipped exactly this for an enterprise client on the Jarvis platform.",
    highlights: ["Enterprise contract-extraction platform delivered", "Human review built into the flow", "Audit trail for every decision"],
    features: [
      { icon: "filetext", title: "Clause & field extraction", text: "Pull parties, dates, obligations, payment terms, renewal clauses and custom fields into structured records." },
      { icon: "checkcircle", title: "Compliance checks", text: "Compare documents against your playbook or regulations and highlight deviations with explanations." },
      { icon: "search", title: "Searchable library", text: "Ask questions across thousands of documents and get answers with page-level citations." },
      { icon: "layers", title: "Process maps & reports", text: "Generate process documentation, summaries and executive reports from raw material automatically." },
      { icon: "users", title: "Review workflow", text: "Confidence scores, side-by-side review, approvals and corrections that improve future results." },
      { icon: "lock", title: "Security", text: "Role-based access, encryption at rest, data residency options and complete audit logs." },
    ],
    audience: [
      "Legal, procurement and compliance teams reviewing contracts at volume",
      "Finance teams processing invoices, receipts and statements",
      "Consultancies producing reports from client documents",
      "Any business with a shared drive nobody can search",
    ],
    deliverables: ["Document processing web app", "Extraction schema tailored to your documents", "Accuracy report on your real files", "Review and approval workflow", "Export to Excel, your CRM or ERP"],
    stack: ["Claude API", "Node.js", "React", "PostgreSQL + pgvector", "OCR pipelines", "S3-compatible storage"],
    projects: ["jarvis"],
    timeline: "4–10 weeks depending on document types",
    faqs: [
      { q: "How accurate is the extraction?", a: "It depends on the documents. We run a pilot on a sample of your real files first and report accuracy per field before you commit to the full build." },
      { q: "Can it handle scanned documents?", a: "Yes. An OCR step handles scans and photos before the AI reads them." },
      { q: "Where is our data stored?", a: "In your own cloud account or region of choice. Nothing is stored by me after the project." },
      { q: "Can it integrate with our DMS or CRM?", a: "Yes. SharePoint, Google Drive, Salesforce, HubSpot and most systems with an API." },
      { q: "Is this a replacement for lawyers or accountants?", a: "No. It removes the reading and re-typing so your experts spend time on judgement, not data entry." },
    ],
    related: ["ai-web-app-development", "ai-automation-internal-tools", "admin-dashboard-development", "full-stack-developer"],
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "saas-mvp-development",
    category: "Startups",
    short: "SaaS MVP Development",
    metaTitle: "SaaS MVP Development for Startups in 4–8 Weeks | Vishal Karki",
    metaDescription:
      "Launch your SaaS MVP in 4–8 weeks with a full-stack developer: auth, billing, dashboard, admin and landing page on Next.js, Supabase and Stripe.",
    eyebrow: "SaaS MVP · Startups · Next.js + Supabase + Stripe",
    h1: "From idea to a paying-customer-ready SaaS MVP",
    intro:
      "You need to put something real in front of users without burning a year of runway. I build lean, production-grade MVPs with the boring parts done right, so you can focus on customers instead of infrastructure.",
    highlights: ["Live in 4–8 weeks", "Auth, billing and admin included", "Built to scale, not throw away"],
    features: [
      { icon: "layout", title: "Core product UI", text: "The two or three screens that deliver your value, built properly with React or Next.js." },
      { icon: "lock", title: "Auth & teams", text: "Sign-up, login, password reset, Google login, organisations and invitations." },
      { icon: "card", title: "Billing", text: "Stripe subscriptions with trials, plans, upgrades, invoices and a customer portal." },
      { icon: "users", title: "Admin panel", text: "See users, usage and payments; impersonate a user to debug; feature flags." },
      { icon: "globe", title: "Landing page & SEO", text: "A conversion-focused marketing page with analytics and the SEO basics done." },
      { icon: "activity", title: "Monitoring", text: "Error tracking, uptime alerts and product analytics so you learn from real usage." },
    ],
    audience: [
      "Non-technical founders who need a technical partner for the first version",
      "Technical founders who want a second pair of hands to launch faster",
      "Agencies productising a service into software",
      "Companies spinning out an internal tool as a product",
    ],
    deliverables: ["Deployed SaaS with auth, billing and admin", "Marketing landing page", "Source code in your repository", "Architecture document", "Launch checklist and hand-over"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Tailwind CSS", "Resend", "Vercel"],
    projects: ["gita-scroll", "repup", "jarvis"],
    timeline: "4–8 weeks",
    faqs: [
      { q: "How do you keep the scope small?", a: "We start with the one workflow a customer would pay for, cut everything else to a backlog, and ship that first. Features earn their way in." },
      { q: "Will I be able to hire a team later?", a: "Yes. The stack is mainstream, typed and documented, so any Next.js developer can continue it." },
      { q: "Do you offer equity deals?", a: "No. Fixed-price or hourly only, which keeps things simple for both of us." },
      { q: "Can you help after launch?", a: "Yes. Many MVP clients continue on a monthly retainer for iteration based on user feedback." },
      { q: "What do I need to prepare?", a: "A clear description of the user, the problem and the one thing the product must do. I help you shape the rest in a scope workshop." },
    ],
    related: ["full-stack-developer", "nextjs-developer", "landing-page-development", "supabase-developer"],
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "admin-dashboard-development",
    category: "Development",
    short: "Dashboards & Admin Panels",
    metaTitle: "Custom Dashboard & Admin Panel Development | Vishal Karki",
    metaDescription:
      "Custom admin panels and analytics dashboards in React: data tables, charts, roles, exports and real-time updates on top of your existing database or API.",
    eyebrow: "Dashboards · Admin Panels · Data Visualisation",
    h1: "Admin panels and dashboards that make your data usable",
    intro:
      "Your data already exists; the problem is seeing and acting on it. I build custom dashboards and admin panels with fast tables, clear charts, filters, roles and exports, connected to your existing database or APIs.",
    highlights: ["Works with your existing data", "Fast tables with 100k+ rows", "Roles, exports and audit logs"],
    features: [
      { icon: "barchart", title: "Charts & KPIs", text: "Recharts or ECharts visualisations with drill-down, date ranges and comparison periods." },
      { icon: "layers", title: "Data tables", text: "Server-side pagination, sorting, filtering, bulk actions and inline editing that stay fast at scale." },
      { icon: "users", title: "Roles & permissions", text: "Admins, managers, staff and client views with field-level control." },
      { icon: "refresh", title: "Real-time updates", text: "Live data via websockets or Supabase Realtime where it matters." },
      { icon: "filetext", title: "Exports & reports", text: "CSV, Excel and PDF exports and scheduled email reports." },
      { icon: "link", title: "Any data source", text: "PostgreSQL, MySQL, MongoDB, REST APIs, Google Sheets or a mix." },
    ],
    audience: [
      "SaaS teams that need an internal admin to support customers",
      "Operations and finance teams tired of manual reporting",
      "Marketplaces and e-commerce stores needing order and vendor management",
      "Agencies building client-facing reporting portals",
    ],
    deliverables: ["Responsive admin / dashboard app", "Role-based access control", "Export and reporting features", "Connection to your data sources", "Documentation and training"],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Table", "Recharts", "Supabase", "PostgreSQL"],
    projects: ["jarvis", "repup", "agrogrow"],
    timeline: "2–5 weeks",
    faqs: [
      { q: "Can you connect to our existing database read-only?", a: "Yes. A read-only connection or a reporting replica is often the safest first step." },
      { q: "Why not use Retool or Metabase?", a: "They're great for quick internal views. A custom build wins when you need client-facing polish, complex permissions, custom workflows or no per-seat pricing." },
      { q: "How fast are the tables?", a: "Server-side pagination and indexing keep tables responsive at hundreds of thousands of rows." },
      { q: "Can clients log in and see only their data?", a: "Yes. Multi-tenant permissions with row-level security are standard." },
      { q: "Do you design the dashboard too?", a: "Yes. I design for clarity first: the right chart for each question and no decoration." },
    ],
    related: ["ai-automation-internal-tools", "full-stack-developer", "react-developer", "supabase-developer"],
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "business-website-development",
    category: "Websites",
    short: "Business Website Design & Development",
    metaTitle: "Business Website Design & Development | Vishal Karki",
    metaDescription:
      "Modern, fast business websites that bring enquiries: custom design, mobile-first, SEO-ready, with contact forms, maps and WhatsApp. Live in 1–3 weeks.",
    eyebrow: "Business Websites · Custom Design · SEO-Ready",
    h1: "A business website that looks premium and brings enquiries",
    intro:
      "Your website is the first thing a potential customer checks. I design and build custom sites that load instantly, look great on phones and make it effortless to call, message or request a quote.",
    highlights: ["Live in 1–3 weeks", "Custom design, no templates", "SEO and analytics included"],
    features: [
      { icon: "layout", title: "Custom design", text: "A design that fits your brand and industry, not a theme a thousand others use." },
      { icon: "smartphone", title: "Mobile-first", text: "Most visitors arrive on a phone. Every page is designed for thumbs first." },
      { icon: "zap", title: "Instant loading", text: "Static-first builds that score 90+ on Google PageSpeed." },
      { icon: "search", title: "SEO foundation", text: "Clean structure, meta tags, structured data, sitemap and Google Business Profile guidance." },
      { icon: "message", title: "Lead capture", text: "Contact forms, WhatsApp click-to-chat, call buttons, quote requests and booking links." },
      { icon: "tool", title: "Easy to update", text: "Simple CMS or a clear hand-over so you can change text and photos yourself." },
    ],
    audience: [
      "Local service businesses: landscaping, clinics, gyms, salons, contractors",
      "Consultants, coaches and professional services",
      "Small manufacturers and B2B suppliers",
      "Restaurants, cafés and hospitality",
    ],
    deliverables: ["5–10 page custom website", "Mobile, tablet and desktop layouts", "Contact / quote forms with email notifications", "SEO setup and Google Search Console", "Hosting, domain and SSL configured"],
    stack: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Vercel", "Getform / Resend"],
    projects: ["agrogreenvibe", "agrogrow", "portfolio"],
    timeline: "1–3 weeks",
    faqs: [
      { q: "What do you need from me to start?", a: "Your logo, a few photos, the services you offer and your contact details. I write or refine the copy with you." },
      { q: "How much does hosting cost?", a: "Usually $0–$20 per month. Many business sites run free on Vercel. The domain is about $10–$15 per year." },
      { q: "Can I edit the website myself?", a: "Yes. I either connect a simple CMS or give you a short video showing how to change text and images." },
      { q: "Will it show up on Google?", a: "The technical SEO is done properly and I guide you on Google Business Profile. Ranking also depends on content and reviews, which I advise on." },
      { q: "Do you redesign existing websites?", a: "Yes. See the website redesign page." },
    ],
    related: ["landing-page-development", "website-redesign", "website-maintenance-support", "website-performance-optimization"],
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "landing-page-development",
    category: "Websites",
    short: "High-Converting Landing Pages",
    metaTitle: "High-Converting Landing Page Development | Vishal Karki",
    metaDescription:
      "Landing pages for ads, product launches and lead generation: persuasive structure, fast load, A/B-test ready, connected to your CRM or email tool.",
    eyebrow: "Landing Pages · Conversion-Focused · Fast",
    h1: "Landing pages built to convert paid traffic into leads",
    intro:
      "If you're paying for clicks, the landing page decides your return. I build focused pages with one clear message, one action and the speed to keep impatient visitors on the page.",
    highlights: ["Delivered in 3–7 days", "Load under 1 second", "Connected to your CRM"],
    features: [
      { icon: "trending", title: "Conversion structure", text: "Headline, proof, offer, objections and CTA in an order that is tested to convert." },
      { icon: "zap", title: "Speed", text: "Sub-second loads, which directly improve Google Ads quality score and conversion rates." },
      { icon: "link", title: "Integrations", text: "HubSpot, Mailchimp, ConvertKit, Google Sheets, Calendly, Stripe checkout or WhatsApp." },
      { icon: "barchart", title: "Tracking", text: "GA4, Meta Pixel, Google Ads conversions and heatmaps configured and tested." },
      { icon: "layers", title: "Variants", text: "A/B variants for headlines and offers, ready for your testing tool." },
      { icon: "smartphone", title: "Mobile-perfect", text: "Thumb-friendly forms and buttons, since most ad clicks come from phones." },
    ],
    audience: [
      "Marketers running Google, Meta or LinkedIn ad campaigns",
      "Startups launching a product or waitlist",
      "Course creators, coaches and newsletter writers",
      "Agencies that need reliable page builds for clients",
    ],
    deliverables: ["Landing page with copy guidance", "Form or checkout integration", "Analytics and conversion tracking", "Thank-you page and email notification", "Deployed on your domain or subdomain"],
    stack: ["React", "Next.js", "Astro", "Tailwind CSS", "Framer Motion", "GA4", "Vercel"],
    projects: ["agrogreenvibe", "repup", "portfolio"],
    timeline: "3–7 days",
    faqs: [
      { q: "Do you write the copy?", a: "I structure the page and refine your copy for conversion. For full copywriting I can bring in a specialist or work from your brief." },
      { q: "Can you build it on Webflow or WordPress instead?", a: "I build in code because it's faster and fully yours. I can hand over to Webflow or WordPress if your team needs to edit frequently." },
      { q: "How quickly can you deliver?", a: "Three to seven days for a single page once I have your content and brand assets." },
      { q: "Can you run A/B tests?", a: "I set up the variants and tracking. You or your marketer run tests in Google Optimize alternatives like VWO or PostHog." },
      { q: "Do you offer multiple pages at a discount?", a: "Yes. Campaign bundles of three or more pages are priced lower per page." },
    ],
    related: ["business-website-development", "website-performance-optimization", "saas-mvp-development", "figma-to-react"],
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "ecommerce-website-development",
    category: "Websites",
    short: "E-commerce Website Development",
    metaTitle: "E-commerce Website Development (Custom & Headless) | Vishal Karki",
    metaDescription:
      "Custom and headless e-commerce websites: fast storefronts, secure checkout with Stripe or Razorpay, inventory and order management, SEO-ready product pages.",
    eyebrow: "E-commerce · Headless Storefronts · Secure Checkout",
    h1: "E-commerce websites that are fast, secure and easy to run",
    intro:
      "Slow stores lose sales. I build custom and headless e-commerce sites with instant product pages, friction-free checkout and an admin that your team actually enjoys using.",
    highlights: ["Stripe, Razorpay or PayPal", "Headless Shopify or fully custom", "Mobile checkout optimised"],
    features: [
      { icon: "package", title: "Product catalogue", text: "Variants, collections, search, filters and SEO-friendly product pages." },
      { icon: "card", title: "Checkout & payments", text: "Stripe, Razorpay, PayPal, UPI, discounts, taxes and shipping rules." },
      { icon: "users", title: "Order & inventory admin", text: "Manage orders, stock, customers and refunds from one clean dashboard." },
      { icon: "zap", title: "Performance", text: "Static product pages and edge caching for instant browsing on mobile data." },
      { icon: "search", title: "SEO & feeds", text: "Structured data for rich results, Google Merchant feeds and clean URLs." },
      { icon: "mail", title: "Emails & notifications", text: "Order confirmations, shipping updates, abandoned-cart reminders." },
    ],
    audience: [
      "D2C brands outgrowing a slow theme-based store",
      "Businesses that need custom pricing, B2B ordering or subscriptions",
      "Shopify stores that want a faster headless storefront",
      "Local retailers going online for the first time",
    ],
    deliverables: ["Storefront with catalogue, cart and checkout", "Admin dashboard for orders and inventory", "Payment gateway and email integration", "SEO and analytics setup", "Training for your team"],
    stack: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe", "Razorpay", "Shopify Storefront API", "Medusa", "Vercel"],
    projects: ["books-store", "agrogreenvibe", "repup"],
    timeline: "3–8 weeks",
    faqs: [
      { q: "Custom build or Shopify?", a: "Shopify (headless) when you want their admin and apps. Fully custom when you need special pricing, workflows or want to avoid platform fees. I'll recommend honestly after a call." },
      { q: "Which payment gateways do you support?", a: "Stripe and PayPal internationally, Razorpay and UPI in India, and most regional gateways with an API." },
      { q: "Can you migrate our products and customers?", a: "Yes. I import products, images, customers and order history, and set up redirects so you keep your Google rankings." },
      { q: "Is it secure?", a: "Payments are handled by the gateway, so card data never touches your server. The rest follows standard security practice with HTTPS, validation and audit logs." },
      { q: "What about ongoing changes?", a: "A monthly maintenance plan covers updates, new features and seasonal campaigns." },
    ],
    related: ["full-stack-developer", "website-performance-optimization", "business-website-development", "website-maintenance-support"],
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "website-redesign",
    category: "Websites",
    short: "Website Redesign & Modernisation",
    metaTitle: "Website Redesign & Modernisation Services | Vishal Karki",
    metaDescription:
      "Redesign an outdated website into a fast, modern, mobile-first site without losing your Google rankings. Includes content migration and 301 redirects.",
    eyebrow: "Website Redesign · Modernisation · Keep Your Rankings",
    h1: "Redesign your outdated website without losing what works",
    intro:
      "An old site costs you trust and customers every day. I redesign and rebuild websites so they look current, load fast and work on every phone, while protecting the search rankings and content you've built up.",
    highlights: ["Rankings protected with redirects", "Modern design & stack", "Typically 2–4 weeks"],
    features: [
      { icon: "search", title: "Audit first", text: "Analytics, Search Console and a page-by-page review so we keep what performs and fix what doesn't." },
      { icon: "layout", title: "Modern design", text: "Fresh visual design, clearer messaging and layouts that guide visitors to act." },
      { icon: "zap", title: "Speed upgrade", text: "Rebuilt on a modern stack to go from 30–50 PageSpeed scores to 90+." },
      { icon: "smartphone", title: "Mobile-first", text: "Designed for the phone screen most of your visitors actually use." },
      { icon: "link", title: "Safe migration", text: "Content moved over, URLs mapped and 301 redirects in place before launch." },
      { icon: "shield", title: "Future-proof", text: "No plugin bloat, no security patches every week, easy hand-over to any developer." },
    ],
    audience: [
      "Businesses with a WordPress, Wix or Squarespace site from 5+ years ago",
      "Companies rebranding and needing the website to match",
      "Sites that look fine on desktop but break on phones",
      "Teams tired of slow pages and plugin breakages",
    ],
    deliverables: ["Redesign of all key pages", "Content and image migration", "URL map and 301 redirects", "Performance and SEO report before/after", "Hosting, domain and SSL moved safely"],
    stack: ["Next.js", "React", "Tailwind CSS", "Astro", "Headless CMS", "Vercel"],
    projects: ["agrogreenvibe", "portfolio", "agrogrow"],
    timeline: "2–4 weeks",
    faqs: [
      { q: "Will we lose our Google rankings?", a: "Not if the migration is done properly. Every old URL is mapped to a new one with a 301 redirect, and I monitor Search Console after launch." },
      { q: "Can we keep WordPress?", a: "If your team depends on it, yes: I can redesign within WordPress or move to a headless setup with a faster front-end." },
      { q: "Do you rewrite the content?", a: "I restructure and tighten it. Full copywriting can be added if needed." },
      { q: "How long will the site be down during switch-over?", a: "Zero downtime. The new site is built in parallel and the domain is switched when everything is verified." },
      { q: "What if we only need a visual refresh?", a: "A lighter 'facelift' option keeps the structure and updates design, typography and performance." },
    ],
    related: ["business-website-development", "website-performance-optimization", "figma-to-react", "website-maintenance-support"],
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "website-performance-optimization",
    category: "Websites",
    short: "Website Speed & Core Web Vitals",
    metaTitle: "Website Speed Optimisation & Core Web Vitals Fixes | Vishal Karki",
    metaDescription:
      "Fix slow websites and failing Core Web Vitals: image, script and font optimisation, caching, code-splitting and server tuning for React, Next.js and WordPress sites.",
    eyebrow: "Performance · Core Web Vitals · PageSpeed",
    h1: "Make your website fast and pass Core Web Vitals",
    intro:
      "Slow pages lose visitors and rank lower. I diagnose exactly what's slowing your site down and fix it, with before-and-after numbers you can verify in Google's own tools.",
    highlights: ["Measured before/after", "React, Next.js, WordPress", "Fixed-price audits"],
    features: [
      { icon: "activity", title: "Performance audit", text: "Lighthouse, WebPageTest and real-user data to find the real bottlenecks, not guesses." },
      { icon: "zap", title: "Core Web Vitals", text: "LCP, INP and CLS fixes: critical CSS, font loading, layout stability and main-thread work." },
      { icon: "package", title: "Asset optimisation", text: "Modern image formats, responsive sizes, lazy loading and video handling." },
      { icon: "code", title: "JavaScript diet", text: "Code-splitting, removing unused libraries, deferring third-party scripts and tag managers." },
      { icon: "server", title: "Caching & CDN", text: "Edge caching, ISR, HTTP headers and database query tuning." },
      { icon: "barchart", title: "Monitoring", text: "Ongoing Core Web Vitals tracking so regressions get caught early." },
    ],
    audience: [
      "E-commerce stores where every 100 ms affects revenue",
      "Content sites losing rankings to Core Web Vitals",
      "React / Next.js apps that got slower as they grew",
      "Marketing teams whose ad landing pages load too slowly",
    ],
    deliverables: ["Written audit with prioritised fixes", "Implementation of the fixes", "Before/after Lighthouse and CrUX report", "Monitoring setup", "Guidelines to keep it fast"],
    stack: ["Next.js", "React", "Vite", "Cloudflare", "Vercel", "WordPress", "Lighthouse", "WebPageTest"],
    projects: ["gita-scroll", "repup", "portfolio"],
    timeline: "Audit in 2–3 days, fixes in 1–2 weeks",
    faqs: [
      { q: "How much faster will my site get?", a: "Most sites go from a 30–60 mobile PageSpeed score to 85–95. I give a realistic target after the audit." },
      { q: "Will optimisation change how the site looks?", a: "No. The goal is identical visuals with far less weight and better loading order." },
      { q: "Do you work on WordPress sites?", a: "Yes. Theme and plugin cleanup, caching, image optimisation and hosting advice." },
      { q: "Does speed really affect SEO?", a: "Yes. Core Web Vitals are a ranking signal, and speed also lowers bounce rate, which affects everything downstream." },
      { q: "Can you just do the audit?", a: "Yes. The audit is a fixed-price standalone deliverable; implementing fixes is optional." },
    ],
    related: ["nextjs-developer", "website-redesign", "ecommerce-website-development", "website-maintenance-support"],
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "figma-to-react",
    category: "Development",
    short: "Figma to React / Tailwind",
    metaTitle: "Figma to React & Tailwind CSS Conversion | Vishal Karki",
    metaDescription:
      "Pixel-perfect Figma to React conversion with Tailwind CSS: responsive, accessible, componentised code with animations, ready to connect to your API.",
    eyebrow: "Figma to Code · React + Tailwind · Pixel-Perfect",
    h1: "Pixel-perfect Figma to React conversion",
    intro:
      "You have the design. I turn it into clean, responsive React components that match it exactly, with the hover states, animations and edge cases designers forget to draw.",
    highlights: ["Matches the design to the pixel", "Componentised and reusable", "Delivered in days, not weeks"],
    features: [
      { icon: "layout", title: "Faithful implementation", text: "Spacing, typography, colours and states exactly as designed, verified side by side." },
      { icon: "smartphone", title: "Responsive behaviour", text: "Sensible breakpoints even when the design only shows desktop and mobile." },
      { icon: "layers", title: "Component architecture", text: "Buttons, cards, forms and layouts as reusable components mapped to your design system." },
      { icon: "zap", title: "Animations", text: "Framer Motion transitions and micro-interactions that feel natural." },
      { icon: "checkcircle", title: "Accessibility", text: "Semantic HTML, focus states, contrast and keyboard support." },
      { icon: "link", title: "Ready for data", text: "Props and hooks structured so connecting your API is straightforward." },
    ],
    audience: [
      "Design agencies that need a trusted front-end partner",
      "Product teams with designs piling up ahead of engineering",
      "Founders who hired a designer and now need a developer",
      "Developers who want a UI specialist for the polish",
    ],
    deliverables: ["React + Tailwind components", "Storybook or demo page (optional)", "Responsive layouts", "Animation and interaction states", "Code in your repository with notes"],
    stack: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Storybook", "TypeScript"],
    projects: ["agrogreenvibe", "portfolio", "repup"],
    timeline: "2–10 days depending on screens",
    faqs: [
      { q: "How do you price Figma conversions?", a: "Per screen or per component set after a quick look at the file. Send the Figma link and you get a quote within 48 hours." },
      { q: "Do you need developer access in Figma?", a: "View access is enough. Dev Mode helps but isn't required." },
      { q: "Can you work with our design system?", a: "Yes. I map tokens and components to your existing system or set one up in Tailwind." },
      { q: "Vue or Angular instead of React?", a: "I specialise in React and Next.js. For other frameworks I can recommend someone." },
      { q: "What if the design is missing states?", a: "I fill in hover, focus, loading, empty and error states following the design language and confirm with you." },
    ],
    related: ["react-developer", "landing-page-development", "nextjs-developer", "website-redesign"],
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "pwa-development",
    category: "Apps",
    short: "Progressive Web App (PWA) Development",
    metaTitle: "Progressive Web App (PWA) Development | Vishal Karki",
    metaDescription:
      "Build installable, offline-capable progressive web apps that work on Android and iPhone without app stores. Push notifications, sync and native-feel UI.",
    eyebrow: "PWA · Offline-First · Installable on Android & iPhone",
    h1: "Progressive web apps that feel native, without the app stores",
    intro:
      "One codebase, installable on any phone, works offline and updates instantly. I built RepUp as a full offline-first PWA with cloud sync and push notifications, and I can do the same for your product.",
    highlights: ["Shipped an offline-first PWA in production", "No app-store fees or review delays", "Works on Android, iPhone and desktop"],
    features: [
      { icon: "smartphone", title: "Installable", text: "Add to home screen on Android and iOS with icons, splash screens and full-screen mode." },
      { icon: "refresh", title: "Offline-first", text: "Service workers and local storage so the app works with no signal and syncs later without conflicts." },
      { icon: "bell", title: "Push notifications", text: "Web push on Android and iOS 16.4+ for reminders and updates." },
      { icon: "cpu", title: "Device features", text: "Camera and barcode scanning, GPS, motion sensors, wake lock and file access." },
      { icon: "zap", title: "Native feel", text: "Bottom tabs, sheets, gestures and 60 fps transitions that match platform expectations." },
      { icon: "lock", title: "Accounts & sync", text: "Login, per-user data and secure sync with Supabase or your backend." },
    ],
    audience: [
      "Startups that want a mobile app without building iOS and Android separately",
      "Field teams and gyms where connectivity is unreliable",
      "Businesses whose customers won't install another store app",
      "Products that need instant updates without app-review cycles",
    ],
    deliverables: ["Installable PWA with offline support", "Push notification setup", "Sync engine and conflict handling", "Lighthouse PWA audit passing", "Deployment and install guides for users"],
    stack: ["Next.js", "React", "Service Workers", "IndexedDB", "Web Push", "Supabase", "Tailwind CSS", "TypeScript"],
    projects: ["repup", "gita-scroll"],
    timeline: "3–8 weeks",
    faqs: [
      { q: "Do PWAs work on iPhone?", a: "Yes. Install from Safari's Share menu, offline support works, and push notifications are supported from iOS 16.4 onwards." },
      { q: "Can it be on the app stores too?", a: "Yes. A PWA can be wrapped for Google Play (TWA) and, with some extra work, for the App Store." },
      { q: "How does offline sync avoid conflicts?", a: "Changes are stored locally with timestamps and soft deletes, then merged on reconnect. RepUp uses this across phone and laptop for the same account." },
      { q: "Is a PWA cheaper than native apps?", a: "Usually significantly, since it's one codebase and one deployment, and there are no store fees." },
      { q: "What can't a PWA do?", a: "Background GPS with the screen off, some Bluetooth features and deep OS integrations. I'll tell you upfront if native is the better fit." },
    ],
    related: ["fitness-app-development", "nextjs-developer", "supabase-developer", "full-stack-developer"],
  },

  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "fitness-app-development",
    category: "Apps",
    short: "Fitness & Workout App Development",
    metaTitle: "Fitness & Workout Tracking App Development | Vishal Karki",
    metaDescription:
      "Custom fitness apps for gyms, coaches and startups: workout logging, progressive overload, run tracking, nutrition and client management, delivered as a PWA.",
    eyebrow: "Fitness Apps · Gyms · Coaches · Startups",
    h1: "Fitness and workout tracking apps, built by someone who shipped one",
    intro:
      "RepUp is my own production fitness app: workout logging with progressive-overload targets, GPS run tracking, food tracking with barcode scanning and offline sync. I bring that experience to gyms, coaches and fitness startups who want their own app.",
    highlights: ["Live fitness product with real users", "Workout, running and nutrition features", "White-label for gyms and coaches"],
    features: [
      { icon: "activity", title: "Workout logging", text: "Plans, sets × reps × weight, last-time comparison, PR detection and plate calculator." },
      { icon: "trending", title: "Progression engine", text: "Progressive-overload targets, estimated 1RM and per-exercise progress charts." },
      { icon: "map", title: "Run & walk tracking", text: "GPS distance, pace, km splits, voice cues and route maps." },
      { icon: "package", title: "Nutrition", text: "Food logging, barcode scanning, calorie and protein targets." },
      { icon: "users", title: "Coach & gym tools", text: "Assign plans to clients, review their logs, manage memberships and send reminders." },
      { icon: "smartphone", title: "Installable PWA", text: "Works offline in the gym, installs on Android and iPhone, syncs across devices." },
    ],
    audience: [
      "Gym chains and independent gyms wanting a branded member app",
      "Online coaches managing clients through spreadsheets and WhatsApp",
      "Fitness startups building a first product",
      "Content creators launching programmes to their audience",
    ],
    deliverables: ["Branded fitness app (PWA or web)", "Workout, progress and optional nutrition modules", "Coach / admin dashboard", "Push reminders and notifications", "Analytics and hand-over"],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "PWA", "Recharts", "Web Push"],
    projects: ["repup"],
    timeline: "4–10 weeks",
    faqs: [
      { q: "Can you white-label RepUp for my gym?", a: "Yes. The fastest route is a branded version of the proven RepUp core with your plans, colours and member management." },
      { q: "Do you build native iOS/Android apps?", a: "I build installable PWAs, which cover most fitness use cases without store fees. For store presence, the PWA can be wrapped." },
      { q: "Can it include payments or memberships?", a: "Yes. Stripe or Razorpay subscriptions for programmes, coaching or gym memberships." },
      { q: "Does it work with wearables?", a: "Apple Health and Google Fit integrations are possible via companion apps; web apps have limited direct access. I'll be honest about what's feasible." },
      { q: "How do coaches see client data?", a: "A coach dashboard shows each client's plan, logs, progress and adherence, with permissions controlled by the client." },
    ],
    related: ["pwa-development", "saas-mvp-development", "supabase-developer", "admin-dashboard-development"],
  },

  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "supabase-developer",
    category: "Development",
    short: "Supabase & PostgreSQL Developer",
    metaTitle: "Supabase Developer: Auth, RLS, Realtime & Sync | Vishal Karki",
    metaDescription:
      "Freelance Supabase developer for auth, row-level security, PostgreSQL schema design, realtime, storage, edge functions and offline sync in React and Next.js apps.",
    eyebrow: "Supabase · PostgreSQL · Row Level Security",
    h1: "Supabase development done properly: auth, RLS and sync",
    intro:
      "Supabase lets small teams ship fast, but security and data design still have to be right. I build Supabase backends with airtight row-level security, clean schemas and offline sync, as in my RepUp app.",
    highlights: ["RLS policies audited and tested", "Offline sync in production", "Migrations, not dashboard clicks"],
    features: [
      { icon: "lock", title: "Auth", text: "Email, magic link, Google and other OAuth providers, with proper redirect handling and session management in Next.js." },
      { icon: "shield", title: "Row Level Security", text: "Policies that guarantee users only see their own data, tested with automated checks." },
      { icon: "database", title: "Schema & migrations", text: "Versioned SQL migrations, indexes, views and functions designed for your queries." },
      { icon: "refresh", title: "Realtime & sync", text: "Live updates and offline-first sync with soft deletes and conflict handling." },
      { icon: "server", title: "Edge functions", text: "Webhooks, scheduled jobs, payments and AI calls running close to your users." },
      { icon: "package", title: "Storage", text: "Secure file uploads with signed URLs, image transforms and per-user access." },
    ],
    audience: [
      "Startups building on Supabase who need security done right",
      "Teams migrating from Firebase to PostgreSQL",
      "Apps that need to work offline and sync later",
      "Developers who want an RLS and schema review before launch",
    ],
    deliverables: ["Supabase project with migrations in Git", "Auth flows and RLS policies with tests", "Realtime or sync implementation", "Edge functions and storage setup", "Security review report"],
    stack: ["Supabase", "PostgreSQL", "Next.js", "React", "TypeScript", "Edge Functions", "pgvector", "Prisma / Drizzle"],
    projects: ["repup", "gita-scroll"],
    timeline: "1–4 weeks",
    faqs: [
      { q: "Can you audit our existing Supabase project?", a: "Yes. A fixed-price security and schema audit covers RLS gaps, exposed keys, missing indexes and migration hygiene." },
      { q: "Firebase to Supabase migration?", a: "Yes. Data model translation, user migration and a cut-over plan with minimal downtime." },
      { q: "How do you test RLS?", a: "Automated tests that sign in as different users and assert exactly which rows they can read and write." },
      { q: "Can Supabase handle offline apps?", a: "With the right sync layer, yes. RepUp keeps a per-user local copy and reconciles with Supabase on reconnect." },
      { q: "Do you use Prisma with Supabase?", a: "When a team prefers a typed ORM, yes. Otherwise the Supabase client plus SQL migrations is simpler." },
    ],
    related: ["full-stack-developer", "nextjs-developer", "pwa-development", "nodejs-backend-development"],
  },

  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "hire-remote-developer-india",
    category: "Hiring",
    short: "Hire a Remote Developer from India",
    metaTitle: "Hire a Remote Web Developer from India (Monthly) | Vishal Karki",
    metaDescription:
      "Hire a dedicated remote React / Node.js developer from India on a monthly basis. Daily updates, US/UK/EU overlap, direct communication, no agency markup.",
    eyebrow: "Dedicated Remote Developer · Monthly · No Agency Markup",
    h1: "Hire a dedicated remote developer from India, without the agency",
    intro:
      "Get a senior-minded full-stack developer embedded in your team for a fixed monthly fee. You talk to me directly, get daily updates, and pay a fraction of a local hire with none of the agency overhead.",
    highlights: ["Monthly, cancel anytime", "4–5 h overlap with US / full UK & EU day", "Direct Slack access"],
    features: [
      { icon: "users", title: "Part of your team", text: "I join your Slack, stand-ups, repo and ticket board like any other team member." },
      { icon: "clock", title: "Reliable availability", text: "Fixed weekly hours, daily written updates, and a shared calendar so you always know what's happening." },
      { icon: "code", title: "Full-stack range", text: "React, Next.js, Node.js, PostgreSQL, Supabase and AI integrations in one person." },
      { icon: "globe", title: "Time-zone friendly", text: "IST gives a full overlap with UK and EU hours and mornings for the US East Coast." },
      { icon: "message", title: "Clear communication", text: "Fluent written and spoken English, documented decisions, no surprises." },
      { icon: "shield", title: "IP and confidentiality", text: "NDA and IP-assignment agreements signed before any access is shared." },
    ],
    audience: [
      "Startups that need a developer now but can't justify a full-time hire",
      "Agencies that want a dependable white-label developer",
      "Product teams extending capacity for a quarter",
      "Founders who want one accountable person instead of a rotating agency bench",
    ],
    deliverables: ["Dedicated weekly hours (20 or 40)", "Daily written updates and weekly demo", "Access to all code and documentation in your systems", "Monthly report of work and time", "Flexible scope within the hours"],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Tailwind CSS", "Claude API"],
    projects: ["jarvis", "repup", "agrogreenvibe"],
    timeline: "Start within one week",
    faqs: [
      { q: "How is this different from hiring through an agency?", a: "No middle layer. You get the same developer every day, direct communication and a lower price because there's no agency margin." },
      { q: "What hours will you work?", a: "A fixed schedule agreed upfront. Typically 1 pm to 10 pm IST, which covers the UK and EU day and US East Coast mornings." },
      { q: "How do we handle contracts and payments?", a: "A simple contractor agreement with NDA and IP assignment. Monthly invoices paid by bank transfer, Wise or PayPal." },
      { q: "Can we start with a trial?", a: "Yes. A paid two-week trial lets both sides check the fit before a monthly commitment." },
      { q: "What if we need more than one developer?", a: "I can bring in trusted collaborators for design, QA or extra capacity and coordinate them for you." },
    ],
    related: ["full-stack-developer", "react-developer", "website-maintenance-support", "saas-mvp-development"],
  },

  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "website-maintenance-support",
    category: "Support",
    short: "Website Maintenance & Support",
    metaTitle: "Website Maintenance & Support Plans | Vishal Karki",
    metaDescription:
      "Monthly website maintenance and support for React, Next.js and WordPress sites: updates, monitoring, backups, security, content changes and small features.",
    eyebrow: "Maintenance · Monitoring · Monthly Plans",
    h1: "Website maintenance so your site stays fast, secure and up to date",
    intro:
      "A website is never finished. Dependencies age, content changes and small features pile up. A monthly plan gives you a developer on call who already knows your site, without hiring one.",
    highlights: ["Response within 1 business day", "Monthly report", "Cancel anytime"],
    features: [
      { icon: "refresh", title: "Updates & patches", text: "Framework, dependency and plugin updates tested before they go live." },
      { icon: "activity", title: "Monitoring", text: "Uptime, error and performance monitoring with alerts to me, not just to you." },
      { icon: "shield", title: "Security & backups", text: "Regular backups, security headers, dependency audits and recovery plans." },
      { icon: "filetext", title: "Content changes", text: "Text, image, page and product updates handled within the plan hours." },
      { icon: "tool", title: "Small features", text: "New sections, forms, integrations and fixes without a new project each time." },
      { icon: "barchart", title: "Monthly report", text: "What was done, performance scores, traffic highlights and recommendations." },
    ],
    audience: [
      "Businesses whose site was built by someone who's no longer available",
      "Teams that want predictable costs instead of ad-hoc developer invoices",
      "E-commerce stores that can't afford downtime",
      "Clients of my own projects who want ongoing improvements",
    ],
    deliverables: ["Agreed monthly hours for changes and fixes", "Monitoring and alerting setup", "Backups and update schedule", "Priority support channel", "Monthly report"],
    stack: ["Next.js", "React", "Node.js", "WordPress", "Vercel", "Cloudflare", "Supabase", "Sentry"],
    projects: ["agrogreenvibe", "agrogrow", "repup"],
    timeline: "Starts immediately",
    faqs: [
      { q: "Can you maintain a site you didn't build?", a: "Yes. I start with a short audit to understand the codebase and hosting, then take over." },
      { q: "What if we need more hours one month?", a: "Extra hours are billed at the standard hourly rate, and you approve them first." },
      { q: "Do you support WordPress?", a: "Yes. Updates, security, performance and content changes for WordPress sites are covered." },
      { q: "Is there a minimum contract?", a: "No. Plans are month to month and can be cancelled anytime." },
      { q: "How do we request changes?", a: "Email, WhatsApp or a shared board, whichever your team prefers. Everything is tracked and reported monthly." },
    ],
    related: ["website-performance-optimization", "business-website-development", "hire-remote-developer-india", "ecommerce-website-development"],
  },
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);
export const servicePath = (slug) => `/services/${slug}`;

export const SERVICE_CATEGORIES = [...new Set(services.map((s) => s.category))];

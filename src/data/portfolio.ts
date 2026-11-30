// Single source of truth for all portfolio content.
// Everything here comes from the résumé — nothing is invented. "Context" fields only
// point to places a technology is already named in the experience or projects below.

export const profile = {
  name: "Dharmik Puri Goswami",
  firstName: "Dharmik",
  role: "Software Engineer · Full Stack & AI",
  /** Plain job title, for structured data and anywhere the short form reads better. */
  title: "Software Engineer",
  location: "India",
  timezone: "IST · UTC+5:30",
  email: "dharmikpuri2004@gmail.com",
  phone: "+91 9352169357",
  phoneHref: "tel:+919352169357",
  whatsapp: "https://wa.me/919352169357?text=Hi%20Dharmik%2C%20I%20found%20your%20portfolio.",
  resume: "/resume/Dharmik_Puri_Goswami_Resume.pdf",
  photo: "/images/profile.webp",
  headline: "I build scalable SaaS platforms and modern web applications.",
  summary:
    "Software Engineer working across the full stack and AI, with 2+ years of experience building SaaS platforms, CRM systems and RAG-based AI features with the MERN stack and Next.js. Delivered 3 production platforms at Sogofy, including a WhatsApp campaign system for 100+ businesses, and 4+ client websites as a freelancer.",
  availability: "Open to full-time roles.",
  availabilityShort: "Full-time roles",
  github: "https://github.com/dharmikpuri",
  linkedin: "https://www.linkedin.com/in/dharmik-puri-goswami-b27272262/",
};

// Ordered for recruiters: proof of professional work first.
export const navItems = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Stack", id: "stack" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
] as const;

export type DiagramNode = { id: string; label: string; sub?: string; col: 0 | 1 | 2; row: 0 | 1; accent?: boolean };
export type Diagram = { nodes: DiagramNode[]; edges: [string, string][] };

// Since leaving Sogofy: self-employed client work, shown as freelance. The four sites are the ones the user
// chose to show (stacks checked on the live sites); other client work is under NDA.
export const freelance = {
  role: "Freelance Software Engineer",
  company: "Self-employed",
  period: "March 2026 – Present",
  start: "Mar 2026",
  location: "Remote · India",
  points: [
    "Delivered 4+ production websites for small businesses in FMCG distribution, retail, real estate and IT hardware, owning the full cycle directly with each client: requirements, estimates, development, deployment and support.",
    "Built them with Next.js, React and Astro; deployed on Vercel, GitHub Pages and shared hosting.",
    "Built CollabDoc, AskMyPDF and Trellis alongside, all live with code on GitHub.",
  ],
  /** Client sites the user chose to show; other client work is under NDA. */
  sites: ["infinitybaytrading.com", "palmvision.in", "jainceramicmart.in", "dhanlaxmiproperty.com"],
};

export const experience = {
  role: "Software Engineer",
  company: "Sogofy Biz Tech Private Limited",
  period: "July 2024 – February 2026",
  start: "Jul 2024",
  end: "Feb 2026",
  location: "Tamil Nadu, India (Hybrid)",
  work: [
    {
      title: "CRM & WhatsApp Campaign Automation Platform",
      short: "CRM & WhatsApp automation",
      tags: ["React.js", "Node.js", "PostgreSQL", "Meta WhatsApp API", "Webhooks"],
      points: [
        "Implemented the Meta WhatsApp Business API for bulk messaging and real-time, webhook-based conversation tracking with React.js, Node.js and PostgreSQL, handling 2,500+ messages per campaign cycle.",
        "Engineered a batching system supporting 1,000+ users per campaign across 100+ businesses, eliminating delivery failures.",
        "Built the CRM modules and WhatsApp template management behind the campaigns.",
      ],
      diagram: {
        nodes: [
          { id: "ui", label: "React CRM", sub: "campaign modules", col: 0, row: 0 },
          { id: "api", label: "Node.js", sub: "campaign logic", col: 1, row: 0, accent: true },
          { id: "wa", label: "WhatsApp API", sub: "templates · bulk send", col: 2, row: 0 },
          { id: "db", label: "PostgreSQL", sub: "contacts · conversations", col: 1, row: 1 },
          { id: "hook", label: "Webhooks", sub: "delivery · responses", col: 2, row: 1 },
        ],
        edges: [
          ["ui", "api"],
          ["api", "wa"],
          ["wa", "hook"],
          ["hook", "db"],
          ["api", "db"],
        ],
      } satisfies Diagram,
    },
    {
      title: "AI-Powered Hiring & Candidate Evaluation Platform",
      short: "AI hiring & evaluation",
      tags: ["AI transcription", "Evaluation workflows", "PDF generation", "Dashboards"],
      points: [
        "Built full-stack modules for 200+ candidate profiles, recruiter dashboards and evaluation workflows.",
        "Cut backend pipeline execution time from 2 minutes to 30 seconds (4x faster) through performance tuning and query optimization.",
        "Implemented AI-powered video-to-transcript processing, automated candidate evaluation and dynamic PDF exports of candidate profiles.",
      ],
      diagram: {
        nodes: [
          { id: "video", label: "Video", sub: "candidate input", col: 0, row: 0 },
          { id: "ai", label: "AI transcript", sub: "video → text", col: 1, row: 0, accent: true },
          { id: "eval", label: "Evaluation", sub: "automated workflow", col: 2, row: 0 },
          { id: "pdf", label: "PDF export", sub: "candidate profiles", col: 1, row: 1 },
          { id: "dash", label: "Dashboard", sub: "recruiters", col: 2, row: 1 },
        ],
        edges: [
          ["video", "ai"],
          ["ai", "eval"],
          ["eval", "dash"],
          ["dash", "pdf"],
        ],
      } satisfies Diagram,
    },
    {
      title: "Server Management & Hosting Automation Platform",
      short: "Server management & hosting",
      tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "Cryptomus"],
      points: [
        "Built automated server provisioning with Next.js, TypeScript, Node.js and PostgreSQL, integrating the Tenetos and LeaseWeb APIs and reducing provisioning time by 80%.",
        "Integrated Stripe and Cryptomus payments (2 methods, 3+ subscription tiers) with RBAC, automated invoicing and notifications.",
        "Developed backend automation to monitor server status and synchronize resources across providers.",
      ],
      diagram: {
        nodes: [
          { id: "pay", label: "Stripe · Cryptomus", sub: "purchase · subscriptions", col: 0, row: 0 },
          { id: "app", label: "Next.js + TS", sub: "provisioning flows", col: 1, row: 0, accent: true },
          { id: "prov", label: "Providers", sub: "hosting resources", col: 2, row: 0 },
          { id: "db", label: "PostgreSQL", sub: "servers · plans", col: 1, row: 1 },
          { id: "sync", label: "Automation", sub: "status · sync", col: 2, row: 1 },
        ],
        edges: [
          ["pay", "app"],
          ["app", "prov"],
          ["prov", "sync"],
          ["app", "db"],
        ],
      } satisfies Diagram,
    },
  ],
};

export const education: { title: string; focus?: string; place: string; period: string }[] = [
  {
    title: "Bachelor of Science (Hons.) in Computer Science",
    focus: "Specialization in Artificial Intelligence & Machine Learning",
    place: "Birla Institute of Technology and Science, Pilani",
    period: "Aug 2023 – Jul 2027",
  },
  {
    title: "Full Stack Web Development Program (Full Time)",
    place: "Masai School, Bengaluru, Karnataka",
    period: "Aug 2022 – Jul 2023",
  },
];

export type Skill = { name: string; context?: string };

// LLM and vector-search APIs: shown in the AI layer, counted with the integrations in the hero facts.
const aiApis: Skill[] = [
  { name: "MongoDB Atlas Vector Search", context: "AskMyPDF" },
  { name: "Google Gemini API", context: "AskMyPDF · CollabDoc" },
  { name: "OpenAI" },
];

export const stack: { layer: string; caption: string; items: Skill[] }[] = [
  {
    layer: "Frontend",
    caption: "Interfaces, dashboards and product UI",
    items: [
      { name: "Next.js", context: "Server management · CollabDoc" },
      { name: "React.js", context: "CRM modules · five of the six projects" },
      { name: "TypeScript", context: "Server management · CollabDoc" },
      { name: "JavaScript", context: "LensKart Clone" },
      { name: "HTML5" },
      { name: "CSS3", context: "LensKart Clone" },
      { name: "Tailwind CSS", context: "CollabDoc · Trellis" },
      { name: "MUI" },
    ],
  },
  {
    layer: "Backend",
    caption: "APIs, data and automation",
    items: [
      { name: "Node.js", context: "CRM · server management · projects" },
      { name: "Express.js", context: "AskMyPDF · Trellis · earlier projects" },
      { name: "PostgreSQL", context: "CRM · server management · CollabDoc" },
      { name: "MongoDB", context: "AskMyPDF · Trellis · earlier projects" },
      { name: "MySQL" },
    ],
  },
  {
    layer: "AI",
    caption: "Retrieval, embeddings and LLM APIs",
    items: [
      { name: "RAG (Retrieval-Augmented Generation)", context: "AskMyPDF · CollabDoc" },
      { name: "Embeddings & semantic search", context: "AskMyPDF · CollabDoc" },
      ...aiApis,
      { name: "LangChain" },
    ],
  },
  {
    layer: "Tools",
    caption: "Workflow, state and delivery",
    items: [
      { name: "Redux", context: "ElectroEmporium" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "VS Code" },
    ],
  },
];

export const integrations: Skill[] = [
  { name: "WhatsApp Business API", context: "CRM platform" },
  { name: "Stripe", context: "Server management" },
  { name: "Cryptomus", context: "Server management" },
  { name: "Google OAuth" },
  { name: "LinkedIn OAuth" },
  { name: "GitHub SSO" },
  { name: "REST APIs" },
  { name: "JWT", context: "AskMyPDF · Trellis" },
  { name: "OAuth 2.0" },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
  /** Optional "how it works" points — only for projects whose code was reviewed in detail. */
  highlights?: string[];
  /** Brand colour of the product; tints the project's hover states, dot and markers. */
  accent?: string;
  /** Short, checkable facts shown as pills above the title. The first one gets a live dot. */
  proof?: string[];
  note?: string;
  /** Smaller early builds, shown under "Earlier projects". `team` and `part` come from the repo's git history. */
  earlier?: { year: string; team?: string; part?: string };
  /** Extra screenshots after `image`, shown in the project's screens folder (six at most). */
  gallery?: string[];
  /** Optional walkthrough video, shown in place of the screenshot. */
  video?: { src: string; poster: string; duration: string; description: string };
};

export const projects: Project[] = [
  {
    title: "CollabDoc",
    subtitle: "Local-first · Real-time · AI",
    accent: "#4F5FF5",
    proof: ["Live", "120 tests", "CI"],
    description:
      "A local-first collaborative document editor. Write together in real time, even offline. Every keystroke is saved on the device first, syncs live when online, and concurrent edits merge automatically with a Yjs CRDT, with no conflict dialogs. On top: version history with safe restore and a word-level compare view, roles and invite links, comments with @mentions, and Gemini-powered AI (summaries, Q&A, rewrite, autocomplete, and semantic Search & Ask across documents with citations).",
    highlights: [
      "Real-time editing with live cursors; works fully offline and syncs on reconnect.",
      "Conflict-free merging (Yjs CRDT) — two people can edit the same paragraph, one offline, and both edits survive.",
      "Named versions, word-level compare, AI \"what changed\" summaries, non-destructive restore.",
      "Owner / Editor / Viewer roles enforced in the API, the sync server and Postgres row-level security.",
      "AI assistant (Gemini): summaries, action items, grounded Q&A, rewrite, ghost-text autocomplete.",
      "Search & Ask: semantic search (pgvector) and cited answers across every document you can access.",
      "Folders, favourites, command palette (Ctrl K), dark mode, PWA, mobile-ready.",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "TipTap",
      "Yjs",
      "Hocuspocus (WebSocket)",
      "PostgreSQL (Supabase) + Prisma",
      "pgvector",
      "Auth.js",
      "Google Gemini",
      "Vercel",
      "Railway",
      "Docker",
      "GitHub Actions",
    ],
    image: "/images/projects/collabdoc.webp",
    gallery: ["/images/projects/collabdoc-2.webp", "/images/projects/collabdoc-3.webp"],
    video: {
      src: "/videos/collabdoc-walkthrough.mp4",
      poster: "/videos/collabdoc-poster.webp",
      duration: "92 s",
      description: "A 92-second narrated walkthrough of CollabDoc.",
    },
    github: "https://github.com/dharmikpuri/collabdoc",
    live: "https://collabdoc-swart.vercel.app/",
  },
  {
    title: "AskMyPDF",
    subtitle: "AI · Retrieval-Augmented Generation",
    accent: "#0F766E",
    proof: ["Live", "Demo, no sign-up", "57 E2E checks"],
    description:
      "Chat with your PDFs. Upload a document and ask questions in plain language — answers are generated by Google Gemini from only the most relevant passages of that PDF, found with MongoDB Atlas Vector Search.",
    highlights: [
      "RAG pipeline: PDF text extraction → 1,000-character chunks → Gemini embeddings (3,072-dim) → cosine vector search over the top 5 passages → grounded answer from a Gemini Flash model.",
      "Says it can't find the answer instead of guessing; verified with 57 end-to-end checks and 18 unit tests.",
      "Every search is filtered by user and document, behind JWT auth with bcrypt-hashed passwords.",
      "Resilient AI calls: a fallback chain across Gemini models and two API keys that skips any whose quota is spent and retries the rest with backoff.",
      "Separate, saved chat sessions per PDF — several documents can be answering at once.",
    ],
    tech: ["React 19", "Vite", "Node.js", "Express 5", "MongoDB Atlas Vector Search", "Gemini API", "JWT"],
    image: "/images/projects/askmypdf.webp",
    gallery: ["/images/projects/askmypdf-2.webp", "/images/projects/askmypdf-3.webp"],
    video: {
      src: "/videos/askmypdf-walkthrough.mp4",
      poster: "/videos/askmypdf-poster.webp",
      duration: "84 s",
      description:
        "An 84-second walkthrough with voice-over: the landing page, the demo, citations, follow-up questions, uploading a PDF, how RAG works, and mobile.",
    },
    github: "https://github.com/dharmikpuri/AskMyPDF_Frontend",
    live: "https://ask-my-pdf-dharmik.vercel.app/",
    note: "The API runs on a free tier — the first request can take ~30 seconds to wake it up.",
  },
  {
    title: "Trellis",
    subtitle: "Academic supervision · Real-time",
    accent: "#4F46E5",
    proof: ["Live", "BITS Pilani capstone", "Team of 4"],
    description:
      "A supervision platform for academic projects and capstones, with separate workspaces for coordinators, supervisors and students. Where a task tracker ends at Done, Trellis puts a review gate in the middle: the student submits, the task waits in Under review, and the supervisor approves it or sends it back with written feedback. Every submission and decision is timestamped, so evaluation day has a record.",
    highlights: [
      "My part: the whole database and backend (15 MongoDB models, the REST API, auth, real-time events, email invites and file uploads), plus about 20% of the frontend.",
      "Review gate: Submitted → Under review → Approved or Revision needed. Feedback is required before either decision, and every attempt is kept.",
      "Role-based access for coordinators, supervisors and students, enforced in the API with JWT and role middleware.",
      "Live notifications over Socket.IO: the student's bell updates the moment the supervisor decides.",
      "CSV import of students and supervisors with a preview step, a shared deadline calendar, and an activity log of every action.",
    ],
    tech: ["React 19", "Vite", "Tailwind CSS v4", "Zustand", "Node.js", "Express", "MongoDB + Mongoose", "Socket.IO", "JWT", "Cloudinary", "Vercel"],
    image: "/images/projects/trellis.webp",
    gallery: ["/images/projects/trellis-2.webp", "/images/projects/trellis-3.webp", "/images/projects/trellis-4.webp"],
    video: {
      src: "/videos/trellis-walkthrough.mp4",
      poster: "/videos/trellis-poster.webp",
      duration: "95 s",
      description:
        "A 95-second narrated walkthrough: importing members, assigning a task, submitting it, the review gate, feedback and resubmission, approval, the activity log, the calendar and mobile.",
    },
    github: "https://github.com/The-Debug-Squad-BITS/Mentor-Mentee",
    live: "https://trellis-beryl.vercel.app/",
  },
  {
    title: "FitnessFuel",
    subtitle: "Health & fitness tracker",
    accent: "#D9480F",
    description:
      "A fitness site for tracking what you eat and how you train: a BMI calculator, a macronutrient calculator, workout routines, and diet and exercise plans for beginner, intermediate and expert levels.",
    tech: ["React", "TypeScript", "Recharts", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/images/projects/fitnessfuel.webp",
    gallery: [
      "/images/projects/fitnessfuel-4.webp",
      "/images/projects/fitnessfuel-2.webp",
      "/images/projects/fitnessfuel-3.webp",
      "/images/projects/fitnessfuel-5.webp",
    ],
    github: "https://github.com/dharmikpuri/FitnessFuel",
    earlier: {
      year: "2024",
      team: "Team project",
      part: "The login and sign-up pages, connected to the team's JWT auth API, plus parts of the dashboard and footer.",
    },
    note: "The API was hosted on Cyclic, which has shut down, so sign-in and the saved plans no longer load. The pages are still live.",
    live: "https://frontend-iota-blond.vercel.app/",
  },
  {
    title: "ElectroEmporium",
    subtitle: "Apple-style electronics store",
    accent: "#455A64",
    description:
      "An Apple-inspired store for Macs, iPhones, iPads, watches, AirPods and TV & home: a home page in Apple's style, a store filtered by category, sign-up and login, and an Express API with cart, address and admin routes for products and users.",
    tech: ["React", "Redux Thunk", "Chakra UI", "React Slick", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/images/projects/electroemporium.webp",
    gallery: [
      "/images/projects/electroemporium-2.webp",
      "/images/projects/electroemporium-4.webp",
      "/images/projects/electroemporium-5.webp",
      "/images/projects/electroemporium-6.webp",
      "/images/projects/electroemporium-3.webp",
    ],
    github: "https://github.com/dharmikpuri/Apple-Clone",
    earlier: {
      year: "2024",
      team: "Team project",
      part: "The home page (banners, the iPhone 14 section and the carousel), the Apple-style navigation bar and footer, the sign-up page, and the iPhone and TV & home product data.",
    },
    note: "The API was hosted on Cyclic, which has shut down, so the store and login no longer load products. The home page and the design are still live.",
    live: "https://electro-emporium.vercel.app/",
  },
  {
    title: "LensKart Clone",
    subtitle: "Eyewear store in plain JavaScript",
    accent: "#1C1C66",
    description:
      "A Lenskart-style eyewear store built with plain HTML, CSS and JavaScript: 45 frames across eyeglasses, sunglasses and kids' glasses, filters by frame type and shape, sorting by price, product pages, a cart kept in localStorage, and checkout and payment screens.",
    tech: ["HTML", "CSS", "JavaScript", "Slick carousel", "localStorage"],
    image: "/images/projects/lenskart.webp",
    gallery: [
      "/images/projects/lenskart-5.webp",
      "/images/projects/lenskart-6.webp",
      "/images/projects/lenskart-7.webp",
      "/images/projects/lenskart-8.webp",
      "/images/projects/lenskart-2.webp",
    ],
    github: "https://github.com/dharmikpuri/LensKart-Clone",
    earlier: { year: "2023" },
    live: "https://eyecare-dharmikpuri.vercel.app/",
  },
];

// Quick facts for the hero — each one is stated directly in the content above.
export const facts = [
  { value: "2+ yrs", label: "Full-stack experience" },
  { value: `0${experience.work.length}`, label: "Platforms built at Sogofy" },
  { value: `${integrations.length + aiApis.length}+`, label: "APIs & integrations" },
  { value: "AI & ML", label: "B.Sc. (Hons.) CS specialization" },
];

// Freelance offer — each line maps to work already listed above (no new claims).
export const services = [
  {
    title: "SaaS & web apps",
    detail: "End-to-end builds with Next.js, React, Node.js and PostgreSQL or MongoDB.",
  },
  {
    title: "CRMs & dashboards",
    detail: "Admin panels, data management modules and internal tools for teams.",
  },
  {
    title: "API & payment integrations",
    detail: "WhatsApp Business API, Stripe, Cryptomus, OAuth sign-in and REST APIs.",
  },
  {
    title: "Automation & backend",
    detail: "Webhooks, real-time processing and background sync between services.",
  },
];

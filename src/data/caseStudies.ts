// Case studies. Every number and claim here is checked against the project's README or source:
// CollabDoc — github.com/dharmikpuri/collabdoc (README: Architecture, Testing, Deployment).
// Trellis — the backend source (status enums, submission routes and controller, models).
//   Note: the API requires feedback on a revision request; on approval it is optional (the form asks for it).
// AskMyPDF — the backend source (pdfController, embeddings, geminiClient, config/demo) and its
//   test scripts: 18 offline unit tests (npm test, passing) and 57 E2E checks (+1 behind E2E_RATE_LIMIT).

export type CaseStudy = {
  slug: string;
  /** Title of the matching entry in `projects`, for its colour, screens, video and links. */
  project: string;
  kicker: string;
  lead: string;
  facts: { label: string; value: string }[];
  problem: { heading: string; body: string[] };
  approach: { heading: string; body: string[]; diagram: "collabdoc" | "askmypdf" | "trellis" };
  part?: { heading: string; body: string[]; chips: string[] };
  decisions: { title: string; why: string }[];
  proof: { heading: string; items: { value: string; label: string }[]; note?: string };
  lesson?: { heading: string; body: string[] };
  next: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "collabdoc",
    project: "CollabDoc",
    kicker: "Local-first collaborative editor",
    lead: "Write together in real time, even offline. Every keystroke is saved on the device first, and concurrent edits merge on their own, with no conflict dialogs.",
    facts: [
      { label: "Role", value: "Design, code and deployment" },
      { label: "Team", value: "Solo build" },
      { label: "Stack", value: "Next.js 16 · Yjs · PostgreSQL" },
      { label: "Quality", value: "120 unit tests · E2E and load tests in CI" },
    ],
    problem: {
      heading: "Most editors wait for the server before an edit counts.",
      body: [
        "Lose the connection and you either stop writing or risk a conflict when you come back. Two people editing the same paragraph usually means one of them loses their work.",
        "I wanted the opposite: the device is the source of truth while you type, and the server's job is to merge.",
      ],
    },
    approach: {
      heading: "Two processes, one CRDT.",
      body: [
        "The browser edits a local Yjs document. A separate Hocuspocus server relays CRDT updates between clients and stores the merged state in PostgreSQL, so someone who joins after everyone has left still loads the latest document.",
        "The Next.js app runs the interface, the REST API, auth, roles, versions and AI. It is a separate process because a Next.js server can't hold long-lived WebSocket connections; the two trust each other through a short-lived, role-scoped token.",
      ],
      diagram: "collabdoc",
    },
    decisions: [
      {
        title: "A CRDT, not locks or last-write-wins",
        why: "Concurrent edits, even from someone offline, merge deterministically. The tests replay random edits across three peers with flaky reconnects and check that they always converge.",
      },
      {
        title: "One permission matrix, enforced three times",
        why: "The REST API checks it, the collab server opens viewers read-only, and Postgres row-level security scopes every row to the caller as a backstop.",
      },
      {
        title: "A durable outbox for everything that isn't text",
        why: "Saving a version or renaming while offline goes into an IndexedDB queue with client-minted ids, so a retry never duplicates. Sharing and permission changes stay online-only on purpose: replaying them hours later could grant access unexpectedly.",
      },
      {
        title: "Limits that fail safe",
        why: "Rate limiting never fails open when Redis is down. WebSocket frames over 4 MB are rejected, and a document past 8 MB stops taking writes while the edits stay on the device.",
      },
    ],
    proof: {
      heading: "Tested the way it's used.",
      items: [
        { value: "120", label: "unit tests: CRDT merging, the role matrix, redirects, diffing" },
        { value: "36–70 ms", label: "p95 for an edit to reach everyone, 50 editors on one document" },
        { value: "0", label: "edits lost in any load-test run, up to 200 editors" },
        { value: "3", label: "CI jobs on every push: verify, Docker image, full-stack E2E" },
      ],
      note: "Load test on one laptop with every client simulated on the same machine (October 2026). Past 100 editors the test machine is the limit; the server's real ceiling needs clients on several machines.",
    },
    lesson: {
      heading: "What production taught me.",
      body: [
        "After launch, pages started failing with EMAXCONNSESSION. Supabase's Session pooler gives every client its own Postgres connection, and each Vercel serverless function opened its own Prisma pool, so a few requests at once used up the small pool.",
        "The fix was two settings: connection_limit=3 on the app's database URL and a larger pool size. Both are now in the README, so the next deployment doesn't have to find out the same way.",
      ],
    },
    next: "askmypdf",
  },
  {
    slug: "askmypdf",
    project: "AskMyPDF",
    kicker: "Retrieval-augmented Q&A over your PDFs",
    lead: "Upload a PDF and ask it questions in plain English. Every answer comes only from that document, with the passages it used attached as sources, and it says so when the answer isn't there.",
    facts: [
      { label: "Role", value: "Design, code and deployment" },
      { label: "Team", value: "Solo build" },
      { label: "Stack", value: "React 19 · Express 5 · MongoDB Atlas · Gemini" },
      { label: "Status", value: "Live, with a no-sign-up demo" },
    ],
    problem: {
      heading: "An answer about a document is only useful if you can check it.",
      body: [
        "A long framework, a contract or a company handbook is slow to search by hand. A general chatbot will happily answer from what it already knows, with nothing to show which part of the document, if any, the answer came from.",
        "I wanted the opposite: answers drawn only from the PDF, the passages they came from shown alongside, and a plain \"not in this document\" when the answer isn't there.",
      ],
    },
    approach: {
      heading: "Find the passages first, then answer from them.",
      body: [
        "On upload, the server checks that the file really is a PDF, extracts its text and splits it into 1,000-character chunks that overlap by 200 and end on a sentence where possible. Gemini embeds them in batches of 20, and the 3,072-dimension vectors go into MongoDB Atlas with a vector index.",
        "On a question, the server embeds it, runs a vector search limited to that user's document, and passes the five closest passages to a Gemini model with one rule: answer only from these. The passages come back with the answer as numbered sources, each with its match score.",
      ],
      diagram: "askmypdf",
    },
    decisions: [
      {
        title: "No answer beats an invented one",
        why: "The prompt allows only the retrieved passages, no outside knowledge. When they don't hold the answer, the model must reply with one exact sentence, \"I couldn't find that in this document.\" The server recognises it and sends no sources, so a miss never looks like a cited answer.",
      },
      {
        title: "Follow-ups search with context",
        why: "\"When did it launch?\" means nothing on its own. The search embeds the previous question together with the new one, and the last six messages go into the prompt, so the model knows what \"it\" is.",
      },
      {
        title: "A free demo that can't be overspent",
        why: "Guests get four sample PDFs, three questions and one 2 MB upload that deletes itself after an hour, with no sign-up. Each slot is taken with a single atomic database update, so parallel requests can't go past the limit, and a failed AI call or upload gives the slot back.",
      },
      {
        title: "Built to survive the free tier",
        why: "The Gemini client walks a chain of models across two API keys and skips any pair whose daily quota is spent. On a per-minute limit it waits the delay Google asks for, so a long PDF indexes slowly instead of failing. The embedding model never changes, so stored vectors stay comparable.",
      },
    ],
    proof: {
      heading: "Checked end to end.",
      items: [
        { value: "57", label: "end-to-end checks on the running API: uploads, answers, follow-ups, access, demo limits" },
        { value: "18", label: "offline unit tests for the model fallback chain and upload pacing" },
        { value: "Top 5", label: "passages behind every answer, each shown with its match score" },
        { value: "3,072", label: "dimensions per embedding, compared by cosine similarity" },
      ],
      note: "The end-to-end suite runs against a live server and makes real Gemini calls. It creates throw-away users and PDFs, races parallel requests against the demo limits, and deletes everything it made.",
    },
    lesson: {
      heading: "What the live services taught me.",
      body: [
        "A question asked right after an upload came back \"not found\". Atlas builds its vector index in the background, and new vectors took about 3 to 10 seconds to become searchable. The upload now reports success only once a search with the document's own first vector finds it.",
        "Batching embeddings hid a second surprise: sending 20 chunks as a plain list of strings returned one embedding, not 20, because the API read the list as a single input. Each chunk now goes as its own item, and if the counts ever differ the server falls back to one call per chunk.",
      ],
    },
    next: "trellis",
  },
  {
    slug: "trellis",
    project: "Trellis",
    kicker: "Supervision platform for academic projects",
    lead: "Coordinator, supervisor and student workspaces built around one rule: a task isn't done when the student says so. It's done when the supervisor approves it.",
    facts: [
      { label: "My role", value: "Database and backend, ~20% of the frontend" },
      { label: "Team", value: "4 · BITS Pilani capstone" },
      { label: "Stack", value: "React 19 · Express · MongoDB · Socket.IO" },
      { label: "Status", value: "Live on Vercel" },
    ],
    problem: {
      heading: "Supervised projects run on five tools that never agree.",
      body: [
        "Plans in a spreadsheet, files on a drive, feedback in email, reminders in chat, deadlines in a calendar. On evaluation day, nobody can say who approved what, or when.",
        "And in an ordinary task tracker, Done is whatever the student clicks.",
      ],
    },
    approach: {
      heading: "A review gate in the middle.",
      body: [
        "Every task moves through six states. The student can take it as far as Submitted; from there only the project's supervisor can move it, to Approved or back to Revision needed. Sending it back always comes with written feedback.",
        "Each submission is its own record with its own link, notes, decision and time, so a task that went back for changes keeps every attempt.",
      ],
      diagram: "trellis",
    },
    part: {
      heading: "My part: the database and the API.",
      body: [
        "I designed the MongoDB schema and wrote the Express API behind all three workspaces: auth and roles, projects, milestones, tasks, submissions and reviews, notifications, invitations and CSV import, the calendar, chat and the activity log. I also built about a fifth of the React frontend.",
        "Requests are scoped to the caller's organization, and supervisor actions check that the project is theirs: another organization's work answers 404, someone else's project 403.",
      ],
      chips: [
        "Organization",
        "User",
        "Project",
        "Milestone",
        "Task",
        "Submission",
        "Comment",
        "Notification",
        "ActivityLog",
        "CalendarEvent",
        "Invitation",
        "Meeting",
        "ChatRoom",
        "ChatMessage",
        "ProjectTemplate",
      ],
    },
    decisions: [
      {
        title: "A request for changes must carry a reason",
        why: "The API rejects a revision request without feedback, so no client can send work back without saying why. Only the supervisor role can call the review routes at all.",
      },
      {
        title: "Submissions kept separate from tasks",
        why: "A task holds its current state; each submission keeps its own link, notes, decision and time. The review history comes straight from those records.",
      },
      {
        title: "Notifications made on the server",
        why: "The API writes the notification the moment a decision is made and pushes it over Socket.IO, so the student's bell updates without a reload.",
      },
      {
        title: "An activity log for the key actions",
        why: "Submissions, decisions and imports are written to an audit log the coordinator can filter by entity and date.",
      },
    ],
    proof: {
      heading: "What it adds up to.",
      items: [
        { value: "6", label: "task states, with the gate between Submitted and Approved" },
        { value: "15", label: "MongoDB models behind three workspaces" },
        { value: "16", label: "route groups in the Express API" },
        { value: "3", label: "roles, each with its own navigation and permissions" },
      ],
    },
    next: "collabdoc",
  },
];

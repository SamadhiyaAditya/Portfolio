export const FEATURED = [
  {
    name: "LEBMS", shape: "scooter", color: "#4b8bff", spin: 0.3,
    for: "an electric-scooter rental business",
    summary: "The system the business runs on. Owners and staff manage the fleet, rentals, battery assembly and a live balance sheet. Riders log in on their phone to see what they owe, send payment proof and ask for maintenance waivers.",
    points: [
      "A rent engine that gets dues right even when a rider's rate changed mid-rental",
      "Staff accounts with owner/staff roles, plus phone + PIN logins for riders",
      "Approvals queue for payments and waivers, with a full audit trail",
      "Migrated the old records in, including 700+ past payments"
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Postgres RLS", "JWT", "Cloudinary"],
    live: "https://lebms.vercel.app", note: "In production. Code is private."
  },
  {
    name: "Chai Adda", shape: "chaiCup", color: "#f0a04b", spin: 0.35,
    for: "the tea shop on our campus",
    summary: "Ordering and shop management for a busy campus chai stall. Students order and track from their phones; the shopkeeper sees every order arrive live, with a sound alert, and runs menu and stock from one screen.",
    points: [
      "Live order stream to the shop over server-sent events",
      "Order tracking: placed, preparing, ready, picked up",
      "Low-stock warnings, sales reports and top-sellers",
      "Built around 7 design patterns, tested with Jest"
    ],
    stack: ["Next.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "JWT", "Zod"],
    live: "https://cabms.vercel.app/", code: "https://github.com/SamadhiyaAditya/CABMS"
  },
  {
    name: "AVA", shape: "heart", color: "#ff4d6d", spin: 0, beat: true,
    for: "anyone wearing a smartwatch",
    summary: "A health assistant that watches your smartwatch data and only speaks when something actually matters. It learns your normal, and it learns how you like to be told.",
    points: [
      "Three agents: a watcher, an analyst and a communicator",
      "Cheap and quiet by design: the LLM only wakes after 3 unusual readings in a row",
      "Remembers past episodes with ChromaDB (“similar spike last week”)",
      "Adapts its tone to you; level 5 alerts reach an emergency contact"
    ],
    stack: ["Python", "LangGraph", "LangChain", "Groq", "ChromaDB", "Streamlit"],
    live: "https://ava-healthagent.streamlit.app/", code: "https://github.com/SamadhiyaAditya/adaptive-health-agent"
  },
  {
    name: "RevFlow AI", shape: "invoices", color: "#3ddc97", spin: 0.22,
    for: "finance teams chasing unpaid invoices",
    summary: "An agent that does the tedious half of accounts receivable. It reads vendor invoices, checks them line by line against purchase orders, and writes follow-ups that remember each vendor's history.",
    points: [
      "Pulls data from messy PDF invoices, with fallbacks when a table won't parse",
      "Fuzzy-matches line items to purchase orders and explains every mismatch",
      "RAG over past disputes, so emails can say “this is the second time”",
      "Overdue invoices move through reminders, payment plans and final notice on their own"
    ],
    stack: ["FastAPI", "React", "Tailwind", "pgvector", "Llama 3.1", "pdfplumber"],
    live: "https://revflowai.vercel.app", code: "https://github.com/SamadhiyaAditya/RevFlow-AI"
  },
  {
    name: "LinguaLink", shape: "globe", color: "#3cc8f2", spin: 0.28,
    for: "people chatting across a language barrier",
    summary: "A chat app where everyone reads the whole conversation in their own language. Messages, voice notes and even the interface are translated by Gemini as they arrive.",
    points: [
      "Real-time chat over WebSockets, with typing indicators and read receipts",
      "Voice notes are transcribed and translated too",
      "Group chats where every member reads in their own language",
      "Friend requests, nicknames, blocking and themes"
    ],
    stack: ["Next.js", "Node.js", "Socket.io", "MongoDB", "Prisma", "Gemini"],
    live: "https://lingua-link-kappa.vercel.app/", code: "https://github.com/SamadhiyaAditya/LinguaLink"
  },
  {
    name: "ChurnGuard", shape: "bars", color: "#a587ff", spin: 0.16,
    for: "teams trying to keep their customers",
    summary: "Predicts which customers are about to leave, then goes further: an agent pulls proven retention strategies and writes a prioritised action plan for each one.",
    points: [
      "Classical ML baseline (logistic regression, decision tree) for the risk score",
      "A 5-step LangGraph agent: analyse, retrieve, reason, report, disclaimer",
      "Retrieval over a retention playbook with FAISS",
      "Dashboard with gauge, radar and bar charts"
    ],
    stack: ["scikit-learn", "LangGraph", "FAISS", "Llama 3.3 70B", "Streamlit", "Plotly"],
    live: "https://offxkavya-customer-churn-prediction.hf.space/", code: "https://github.com/SamadhiyaAditya/customer-churn-prediction", note: "Team project"
  }
];

export const MORE = [
  { name: "MioEmocione PsyTest", kind: "Web app", when: "2025", color: "#ff8fb3",
    desc: "Emotional intelligence and maturity tests (77 questions, some reverse-scored) for the psychology department's research. Results go straight to Firebase for the team.",
    live: "https://mio-emocione-psy-test-kmlf.vercel.app/", code: "https://github.com/SamadhiyaAditya/MioEmocione-PsyTest" },
  { name: "Lithience Energy", kind: "Client website", when: "2026", color: "#4b8bff",
    desc: "Website for a lithium-ion battery maker: product range, a tabbed spec sheet for each battery type, and a contact form that emails the team.", note: "Client site" },
  { name: "IQode", kind: "Web app", when: "2025", color: "#f0a04b",
    desc: "A quiz platform for developers: timed quizzes across 10 topics, community quizzes with admin approval, XP, levels and a global leaderboard.",
    live: "https://i-qode.vercel.app/", code: "https://github.com/SamadhiyaAditya/IQode" },
  { name: "YourBot", kind: "AI chatbot", when: "2025", color: "#3cc8f2",
    desc: "A chatbot you can type or talk to. Gemini answers, it reads replies aloud in voice mode, and every chat is saved per user in Firestore. Still growing.",
    live: "https://your-bot.vercel.app/", code: "https://github.com/SamadhiyaAditya/YourBot" },
  { name: "Socratic Study Buddy", kind: "AI tutor", when: "2026", color: "#a587ff",
    desc: "A tutor that refuses to hand you the answer. It finds the relevant part of your notes and replies only with questions that lead you there.",
    code: "https://github.com/SamadhiyaAditya/SocraticStudyBuddy" },
  { name: "Wi-Fi indoor location", kind: "Machine learning", when: "2026", color: "#3ddc97",
    desc: "Predicts the building, floor and position of a phone from Wi-Fi signal strength alone. My per-building random forest reached 91.3% floor accuracy and a 7 m median error.",
    code: "https://github.com/SamadhiyaAditya/indoor-location-wifi", note: "Team project" },
  { name: "Hidden Rule Reversal", kind: "Psychology experiment", when: "2026", color: "#ff4d6d",
    desc: "A browser-based experiment on how people adapt when a learned rule silently flips, with a Google Sheets backend. 25 participants, written up as a full report.",
    code: "https://github.com/SamadhiyaAditya/cognitive-task-psy", note: "Team project" },
  { name: "FIFA World Cup analytics", kind: "Tableau dashboard", when: "2026", color: "#f0a04b",
    desc: "A dashboard over 84 years of World Cups (37,000+ player records): team dominance, player roles, attendance and goals. I handled the data cleaning.",
    code: "https://github.com/SamadhiyaAditya/SectionD_Group11_FiFa", note: "Team project" },
  { name: "Power station monitoring", kind: "Excel dashboard", when: "2026", color: "#4b8bff",
    desc: "Daily generation performance of NTPC power stations: KPIs, pivot tables and a dashboard of target vs actual output and plant load factor.",
    code: "https://github.com/SamadhiyaAditya/SectionD_Group17_electricityPerformanceMonitoring", note: "Team project" }
];

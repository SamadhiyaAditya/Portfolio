// The three projects that get the full 3D treatment
export const FEATURED = [
  {
    id: "ava", name: "AVA", shape: "heart", color: "#ff4d6d", spin: 0, beat: true,
    for: "anyone wearing a smartwatch",
    summary: "A health assistant that watches your smartwatch data and only speaks when something actually matters. It learns your normal, and it learns how you like to be told.",
    points: [
      "Three agents: a watcher, an analyst and a communicator",
      "Cheap and quiet by design: the LLM only wakes after 3 unusual readings in a row",
      "Remembers past episodes with ChromaDB (“similar spike last week”)",
      "Adapts its tone to you; level 5 alerts reach an emergency contact"
    ],
    stack: ["Python", "LangGraph", "LangChain", "Groq", "ChromaDB", "Streamlit"],
    code: "https://github.com/SamadhiyaAditya/adaptive-health-agent"
  },
  {
    id: "revflow", name: "RevFlow AI", shape: "invoices", color: "#3ddc97", spin: 0.22,
    for: "finance teams chasing unpaid invoices",
    summary: "An agent that does the tedious half of accounts receivable. It reads vendor invoices, checks them line by line against purchase orders, and writes follow-ups that remember each vendor's history.",
    points: [
      "Pulls data from messy PDF invoices, with fallbacks when a table won't parse",
      "Fuzzy-matches line items to purchase orders and explains every mismatch",
      "RAG over past disputes, so emails can say “this is the second time”",
      "Overdue invoices move through reminders, payment plans and final notice on their own"
    ],
    stack: ["FastAPI", "React", "Tailwind", "pgvector", "Llama 3.1", "pdfplumber"],
    code: "https://github.com/SamadhiyaAditya/RevFlow-AI"
  },
  {
    id: "lingualink", name: "LinguaLink", shape: "globe", color: "#3cc8f2", spin: 0.28,
    for: "people chatting across a language barrier",
    summary: "A chat app where everyone reads the whole conversation in their own language. Messages, voice notes and even the interface are translated by Gemini as they arrive.",
    points: [
      "Real-time chat over WebSockets, with typing indicators and read receipts",
      "Voice notes are transcribed and translated too",
      "Group chats where every member reads in their own language",
      "Friend requests, nicknames, blocking and themes"
    ],
    stack: ["Next.js", "Node.js", "Socket.io", "MongoDB", "Prisma", "Gemini"],
    code: "https://github.com/SamadhiyaAditya/LinguaLink"
  }
];

// Kinds of work, used for colour and the filter
export const CATS = {
  ai: { name: "AI agents", color: "#ff7a8f" },
  web: { name: "Full-stack", color: "#f0a04b" },
  data: { name: "Data & ML", color: "#a587ff" },
  systems: { name: "Systems", color: "#3cc8f2" },
  early: { name: "First steps", color: "#7fd1c7" }
};

// Every project, oldest period first (the page shows them newest first).
// what = plain explanation, why = the problem, how = how it works, role = my part
export const TIMELINE = [
  { period: "Late 2024", note: "First semester", items: [
    { name: "NeonPortfolio", shape: "nebula", when: "Dec 2024", cat: "early", line: "A neon, cyberpunk-style personal portfolio page.",
      what: "A one-page personal portfolio website with a dark, neon-lit 'futuristic city' look, made using only HTML and CSS.",
      how: ["Sections for projects, about, services, testimonials and contact", "Neon glow effects and the whole look done in plain CSS, no frameworks", "The names and testimonials on it are placeholder content"],
      stack: ["HTML", "CSS"], code: "https://github.com/SamadhiyaAditya/Capstone-Project-sem1" }
  ]},
  { period: "Early 2025", note: "Learning by building", items: [
    { name: "TicTacToe", shape: "nebula", when: "Feb 2025", cat: "early", line: "Tic-tac-toe in the terminal, against the computer.",
      what: "The classic tic-tac-toe game, played in the terminal (no graphics) against the computer, on a board of any size you choose.",
      how: ["You pick the board size, then take turns with the computer", "The computer picks a random free square", "After every move it checks rows, columns and both diagonals for a winner or a draw"],
      stack: ["Python"], code: "https://github.com/SamadhiyaAditya/TicTacToe" },
    { name: "YourBot", shape: "network", when: "Mar 2025", cat: "ai", tag: "In progress", line: "A personal AI chatbot you can type or talk to.",
      what: "A website where you chat with an AI, like a personal ChatGPT. You can type, or switch to voice mode and simply talk to it, and it talks back.",
      why: "Most chatbots need you at a keyboard and forget you between sessions. This one works hands-free and keeps every conversation.",
      how: ["Sign up with email or Google", "Your message goes to Google's Gemini AI, and the reply appears in the chat", "In voice mode the browser listens to you and reads the reply out loud", "Every conversation is saved to your account, so you can reopen old chats from the sidebar"],
      stack: ["React", "Firebase", "Gemini", "Web Speech API"], code: "https://github.com/SamadhiyaAditya/YourBot" },
    { name: "Memory Lane", shape: "nebula", when: "Apr 2025", cat: "early", tag: "Unfinished", line: "An online diary where each memory is a little story.",
      what: "A simple diary app. Each memory is saved as a short story with a title, the story itself and an optional photo, and you can come back to read or edit it.",
      how: ["Sign in with your name and email", "Write, read, edit and delete your stories", "Everything is stored in your own browser for now"],
      stack: ["React", "React Router"], code: "https://github.com/SamadhiyaAditya/Memory-Lane" }
  ]},
  { period: "Mid 2025", note: "Real users, first time", items: [
    { name: "TravelStory", shape: "globe", when: "May 2025", cat: "early", tag: "Unfinished", line: "A scrapbook for your trip that you can export as a PDF.",
      what: "A digital scrapbook for a trip. You drop your photos and captions onto a blank page, drag them wherever you like, and download the page as a PDF.",
      how: ["Upload photos and add text boxes", "Drag anything anywhere on the page", "Export the finished page as a PDF"],
      stack: ["React", "html2canvas", "jsPDF", "Remotion"], code: "https://github.com/SamadhiyaAditya/TravelStory" },
    { name: "IQode", shape: "bars", when: "Jun 2025", cat: "web", line: "A quiz website for developers, with levels and a leaderboard.",
      what: "A quiz website for programmers. You take timed quizzes on topics like JavaScript, React, Python or databases, create your own quizzes for others, and climb a global leaderboard.",
      how: ["Timed quizzes in 10 categories, with explanations after each answer", "Anyone can create a quiz; admins approve it before it goes public", "You earn XP and level up as you play", "Login with email or Google"],
      stack: ["React", "Vite", "Firebase"], code: "https://github.com/SamadhiyaAditya/IQode" }
  ]},
  { period: "Late 2025", note: "Building for other people", items: [
    { name: "LinguaLink", shape: "globe", color: "#3cc8f2", feat: "1", when: "Nov 2025", cat: "web", line: "A chat app where everyone reads in their own language.",
      what: "A chat app for people who don't share a language. You write in yours, they read it in theirs. Every message, voice note and even the app's buttons are translated automatically, so each person sees the whole conversation in their own language.",
      how: ["Sign up and pick your language", "Chat in real time, with typing indicators and read receipts", "Each message is translated by Google's Gemini AI before the other person sees it", "Voice notes are transcribed and translated too, and group chats work the same way"],
      stack: ["Next.js", "Node.js", "Socket.io", "MongoDB", "Prisma", "Gemini"], code: "https://github.com/SamadhiyaAditya/LinguaLink" },
    { name: "MioEmocione PsyTest", shape: "heart", when: "Nov 2025", cat: "web", line: "An emotional-intelligence questionnaire used for psychology research.",
      what: "An online questionnaire that measures your emotional intelligence or emotional maturity. The university psychology department used it to collect research data at its Mio-Emocione event, and anyone can take it.",
      how: ["Pick a test: emotional intelligence (33 statements) or emotional maturity (44)", "Enter your initials, age and gender for the research data", "Rate each statement from 'strongly disagree' to 'strongly agree'; some are reverse-scored so you can't game it", "See your score and what band it falls in; every result is saved for the research team"],
      stack: ["Next.js", "TypeScript", "Firebase"], code: "https://github.com/SamadhiyaAditya/MioEmocione-PsyTest" },
    { name: "LEBMS", shape: "scooter", feat: "1", when: "Dec 2025 to now", cat: "web", tag: "In use daily", line: "The internal software Lithience Energy runs its business on.",
      what: "The internal web app that Lithience Energy uses every day to run the business. Lithience makes lithium-ion battery packs and also rents out electric scooters, and LEBMS handles both.",
      why: "Lithience was a new business with gaps in how day-to-day work was tracked. The owner needed one place to see batteries, rentals and money.",
      how: ["Batteries: logs every battery pack assembled, tracks raw component stock, and records which batteries were dispatched where", "Scooter rentals: tracks every scooter and rental, and calculates what each rider owes, even when their rate changed halfway", "Riders get their own phone login to see their dues, upload a payment screenshot and ask for maintenance days off", "The owner approves payments and requests, sees a live balance sheet, and every action is logged", "700+ old payment records were moved over from the previous system"],
      stack: ["Next.js 16", "TypeScript", "Supabase", "JWT", "Cloudinary"], note: "Private: only company staff can log in" }
  ]},
  { period: "Jan to Feb 2026", note: "Into AI agents", items: [
    { name: "Socratic Study Buddy", shape: "network", when: "Jan 2026", cat: "ai", line: "An AI tutor that answers your questions with questions.",
      what: "An AI tutor that helps you study without handing you the answer. Ask it something about your notes and it replies with hints and guiding questions, so you work it out yourself.",
      how: ["You give it your study notes as a text file", "When you ask a question, it finds the paragraph of your notes that matches best", "It sends that paragraph to Google's Gemini with strict rules: never give answers, facts or summaries, only guiding questions", "You keep chatting until you get there", "Runs as a Google Colab notebook"],
      stack: ["Python", "Colab", "Gemini"], code: "https://github.com/SamadhiyaAditya/SocraticStudyBuddy" },
    { name: "AeroPrep", shape: "network", when: "Jan 2026", cat: "ai", line: "Practise job interviews out loud with an AI interviewer.",
      what: "A website for practising job interviews. An AI interviewer reads your resume, interviews you out loud for about fifteen minutes, and then gives you a detailed scorecard.",
      how: ["Upload your resume or describe the role you're preparing for", "The AI asks about your own projects and asks follow-ups when an answer is thin, like a real interviewer", "Answer by speaking or typing; there's an optional coding question", "At the end you get scores, strengths, weaknesses and feedback on every answer"],
      stack: ["Next.js 16", "Express 5", "Socket.IO", "Prisma", "PostgreSQL"], code: "https://github.com/SamadhiyaAditya/AeroPrep" },
    { name: "ChurnGuard AI", shape: "bars", when: "Feb 2026", cat: "ai", line: "Spots customers about to cancel, and plans how to keep them.",
      what: "A tool for businesses that predicts which customers are likely to cancel their subscription, and then writes a specific plan to keep each of them.",
      how: ["Enter a customer's details (plan, usage, complaints and so on)", "A machine-learning model estimates how likely they are to leave", "An AI agent looks up proven retention strategies from a knowledge base", "It writes three prioritised actions for that customer, shown on a dashboard with charts"],
      stack: ["scikit-learn", "LangGraph", "FAISS", "Groq", "Streamlit"], code: "https://github.com/SamadhiyaAditya/customer-churn-prediction" },
    { name: "Power station monitoring", shape: "bars", when: "Feb 2026", cat: "data", line: "A dashboard of how NTPC power stations performed against target.",
      what: "An Excel and Google Sheets dashboard showing how much electricity NTPC's power stations actually generated each day compared with their targets.",
      how: ["Cleans the raw daily generation data", "Calculates KPIs like target vs actual output and plant load factor", "Pivot tables and an interactive dashboard compare stations side by side"],
      stack: ["Excel", "Google Sheets"], code: "https://github.com/SamadhiyaAditya/SectionD_Group17_electricityPerformanceMonitoring" }
  ]},
  { period: "Mar 2026", note: "A very busy month", items: [
    { name: "Finance Reconciliation Agent", shape: "invoices", when: "Mar 2026", cat: "ai", line: "Checks supplier invoices and emails the supplier when something's off.",
      what: "A Python program that checks supplier invoices against what the company actually ordered, and drafts an email to the supplier when the numbers don't match. It was the prototype that later became RevFlow AI.",
      how: ["Reads the item table out of PDF invoices", "Compares each line's quantity and price with the company's own records", "Matches item names even when they're written differently (“MBP 14” vs “MacBook Pro”)", "Writes a polite email about any mismatch and logs every decision it makes"],
      stack: ["Python", "pdfplumber", "pandas", "LangChain"], code: "https://github.com/SamadhiyaAditya/AI-Finance-Reconciliation-Agent" },
    { name: "RevFlow AI", shape: "invoices", color: "#3ddc97", feat: "1", when: "Mar 2026", cat: "ai", line: "An AI agent that checks invoices and chases unpaid bills.",
      what: "An AI assistant for a company's finance team. It reads the invoices suppliers send, checks them against what was actually ordered, and handles the follow-up emails and payment reminders on its own.",
      why: "Checking invoices line by line and chasing late payments is slow, repetitive work that finance teams do by hand.",
      how: ["Reads invoice PDFs, even messy ones, and pulls out every line item", "Matches each item to the original purchase order and flags any wrong quantity or price, with a clear reason", "Writes emails to suppliers that remember past disputes (\u201cthis is the second time this has happened\u201d), which you can edit before sending", "Moves overdue invoices through polite reminders, a payment-plan offer and a final notice automatically"],
      stack: ["FastAPI", "React", "Tailwind", "PostgreSQL + pgvector", "Llama 3.1", "pdfplumber"], code: "https://github.com/SamadhiyaAditya/RevFlow-AI" },
    { name: "Chai Adda", shape: "chaiCup", when: "Mar 2026", cat: "web", line: "Online ordering for a campus tea stall.",
      what: "An online ordering system for Chai Adda, a tea stall on a college campus. Students order from their phones, and the shopkeeper manages everything from one screen.",
      how: ["Students browse the menu, place an order and watch its status: placed, preparing, ready", "The shopkeeper's screen shows new orders instantly, with a sound alert", "The shop can update stock and gets low-stock warnings and sales reports", "Built around proper design patterns, with automated tests"],
      stack: ["Next.js", "Express", "TypeScript", "Prisma", "PostgreSQL"], code: "https://github.com/SamadhiyaAditya/CABMS" },
    { name: "Lithience Energy website", shape: "battery", when: "Mar 2026", cat: "web", tag: "Client", line: "The public website for a lithium-ion battery maker.",
      what: "The company website for Lithience Energy, which makes lithium-ion batteries for e-rickshaws, e-scooters, solar storage and small devices.",
      how: ["Shows the product range by category", "Technical spec tables for every battery type: capacity, voltage, size", "A contact form that emails enquiries straight to the team"],
      stack: ["Next.js", "Tailwind", "Nodemailer"], note: "Client site" }
  ]},
  { period: "Apr 2026", note: "Agents that think first", items: [
    { name: "AVA", shape: "heart", color: "#ff4d6d", feat: "1", when: "Apr 2026", cat: "ai", line: "A smartwatch health assistant that only speaks when it matters.",
      what: "A health assistant that watches the data from your smartwatch (heart rate, oxygen, stress, sleep) and only messages you when something is genuinely off. It learns what's normal for you, and how you like to be talked to.",
      why: "Most health apps either stay silent or nag constantly. AVA is meant to behave like an attentive friend who knows when to speak up.",
      how: ["Three AI agents work together: one watches the readings, one judges how serious a change is, one decides how to tell you", "It compares every reading with your personal normal, and only wakes the AI after three unusual readings in a row, so it stays quiet and cheap", "It remembers past episodes, so it can say things like \u201cyou had a similar spike last week\u201d", "Its tone adapts to how you reply, and the most serious alerts reach an emergency contact"],
      stack: ["Python", "LangGraph", "LangChain", "Groq", "ChromaDB", "Streamlit"], code: "https://github.com/SamadhiyaAditya/adaptive-health-agent" },
    { name: "FIFA World Cup analytics", shape: "globe", when: "Apr 2026", cat: "data", line: "An interactive dashboard of 84 years of World Cups.",
      what: "An interactive Tableau dashboard about FIFA World Cup history from 1930 to 2014: which teams dominated, how goals and attendance changed, and what roles players had.",
      how: ["Combines three datasets: players (37,000+ records), matches and tournaments", "Cleans and joins them so they can be compared", "Built a set of linked charts you can click through"],
      stack: ["Tableau", "Python", "pandas"], code: "https://github.com/SamadhiyaAditya/SectionD_Group11_FiFa" }
  ]},
  { period: "Late 2026", note: "Going deeper", items: [
    { name: "Private network platform", shape: "network", when: "Oct 2026", cat: "systems", line: "A mini internet built from three laptops on college Wi-Fi.",
      what: "A small, working copy of how the internet serves a website, spread across three laptops: its own DNS server (the internet's address book), a secure HTTPS website, and a load balancer that shares visitors between two servers.",
      how: ["You type app.teamx.test, and the platform's own DNS server tells your laptop where that is", "The connection goes over HTTPS to an nginx 'edge' server using a self-signed security certificate", "The edge sends each visitor to one of two backend servers in turn", "Wireshark captures of the traffic prove every step works"],
      stack: ["nginx", "TLS", "dnsmasq", "Wireshark"], code: "https://github.com/SamadhiyaAditya/CN_Phase1" },
    { name: "RISC-V processor", shape: "chip", when: "Nov 2026", cat: "systems", line: "A simple computer processor, designed in hardware code.",
      what: "A small computer processor (CPU) designed in Verilog, a language for describing hardware chips. It runs real RISC-V machine code, the same instruction set used in many modern chips.",
      how: ["Handles ten basic instructions: maths, logic, memory reads and writes, and branches", "Built from separate parts: program counter, registers, ALU, memory, control unit", "Passes 169 automated checks across 8 test benches", "Synthesised for a real FPGA chip, running at up to 52.8 MHz"],
      stack: ["Verilog", "Yosys", "nextpnr"], code: "https://github.com/SamadhiyaAditya/riscv-single-cycle-processor" },
    { name: "Wi-Fi indoor location", shape: "wifi", when: "Nov 2026", cat: "data", line: "Finding where a phone is indoors using only Wi-Fi signals.",
      what: "GPS doesn't work well indoors, so this predicts where a phone is inside a building (which building, which floor, and where on that floor) using only the Wi-Fi signals the phone can hear.",
      how: ["Trained on 21,000 Wi-Fi scans from a university campus with 520 Wi-Fi access points", "Compares classic machine-learning models: linear models, k-nearest neighbours, random forests", "Then one neural network that predicts building, floor and position together", "The best random-forest model gets the floor right 91.3% of the time, with a 7 m median position error"],
      stack: ["scikit-learn", "PyTorch", "pandas"], code: "https://github.com/SamadhiyaAditya/indoor-location-wifi" },
    { name: "Hidden Rule Reversal", shape: "galaxy", when: "Nov 2026", cat: "data", line: "A psychology experiment on how quickly people unlearn a rule.",
      what: "An online psychology experiment that tests how fast people adapt when a rule they've learned secretly changes.",
      how: ["A shape flashes, then a square appears left or right; you press a key as fast as you can", "The shape usually predicts the side, so people learn the rule without being told", "Halfway through, the rule silently flips, and the experiment measures how reaction times and accuracy change", "25 people took part; results went straight to a Google Sheet and into a full research report"],
      stack: ["JavaScript", "Google Apps Script", "Statistics"], code: "https://github.com/SamadhiyaAditya/cognitive-task-psy" }
  ]}
];

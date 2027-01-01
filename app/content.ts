const github = "https://github.com/rishu072"

export const profile = {
  name: "Rishu Rajan",
  greeting: "Hello, I’m",
  headline: ["AI/ML student. Full-stack builder.", "Solving real problems."],
  aim: "My goal is to become an AI/ML engineer who turns AI into useful products for real people.",
  location: "Vadodara, India",
  portrait: "/profile.webp",
  email: "rishurajan102030@gmail.com",
  resume: "/Rishu-Rajan-Resume.pdf",
  navigation: ["Home", "About", "Work", "Skills", "Journey", "Contact"],
  about: [
    "I’m Rishu, a B.Tech Computer Science student at Parul University in Vadodara, specialising in AI and machine learning. I build web and mobile apps and practise competitive programming.",
    "I’ve worked on both sides of a checkout. I built and run a Shopify fashion store, and I built DukaanSaathi for shopkeepers who have their hands full. Instead of filling in a form during a sale, they can say what happened and check the entry before saving it.",
    "I’m learning how to build AI agents and check whether their answers match the evidence. I want to bring that reliability to the tools people use every day."
  ],
  education: ["Parul University", "B.Tech CSE · AI/ML", "Class of 2028"],
  socials: [
    { name: "GitHub", handle: "rishu072", url: github, icon: "github" },
    { name: "LinkedIn", handle: "Rishu Rajan", url: "https://www.linkedin.com/in/rishu-rajan/", icon: "linkedin" },
    { name: "LeetCode", handle: "RISHU_072", url: "https://leetcode.com/u/RISHU_072/", icon: "leetcode" },
    { name: "Codeforces", handle: "rishu_072", url: "https://codeforces.com/profile/rishu_072", icon: "codeforces" }
  ],
  projects: [
    {
      name: "AI-Agent-Framework",
      art: "agent",
      status: "In progress",
      problem: "Each new agent needs a way to choose a tool, run it and use the result.",
      solution: "I’m designing a reusable Python framework for that loop so I can try new agent ideas without rebuilding it each time.",
      stack: ["Python"],
      url: github + "/AI-Agent-Framework"
    },
    {
      name: "DukaanSaathi AI",
      art: "voice",
      status: "Hackathon MVP",
      problem: "Typing up sales and customer credit slows shopkeepers down at the counter.",
      solution: "A shopkeeper can speak in Hinglish, check a draft entry, then confirm it. They can also ask for the day’s sales total.",
      stack: ["React", "FastAPI", "SQLite", "Web Speech API"],
      url: github + "/dukaansaathi-ai"
    },
    {
      name: "TripBank AI",
      art: "travel",
      status: "Group travel",
      problem: "Trip budgets, contributions and expenses get lost in group chats.",
      solution: "Gemini drafts a shared budget. A ledger records verified PayPal Sandbox contributions so everyone can follow the trip fund.",
      stack: ["React", "FastAPI", "MongoDB", "Gemini", "PayPal Sandbox"],
      url: github + "/TripBank-AI"
    },
    {
      name: "Truth Guardian X",
      art: "truth",
      status: "Misinformation detection",
      problem: "It’s easy to share a misleading claim before checking it.",
      solution: "I’m using Django and Next.js to help readers flag potential misinformation for closer review before they share it.",
      stack: ["Django", "Next.js"],
      url: ""
    }
  ],
  more: [
    { name: "NeuroAI", icon: "brain", url: "" },
    { name: "GitHub Analytics Dashboard", icon: "chart", url: "" },
    { name: "DSA Revision Tracker", icon: "list", url: "" }
  ],
  skills: [
    { name: "AI / ML", icon: "brain", items: ["Python", "NLP", "Deep learning", "RAG", "LangChain", "LangGraph"] },
    { name: "Frontend", icon: "window", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
    { name: "Backend", icon: "server", items: ["FastAPI", "Django", "Node.js", "Express", "MongoDB", "MySQL", "Redis"] },
    { name: "DSA", icon: "code", items: ["Java", "Python", "Data structures", "Algorithms", "Competitive programming"] }
  ],
  journey: [
    { date: "Now", title: "Building AI agents", detail: "I’m working on AI-Agent-Framework in Python and practising algorithms on LeetCode and Codeforces." },
    { date: "Dec 2026", title: "Enterprise RAG System", detail: "I combined keyword search, embeddings and reranking to find relevant documents for answers." },
    { date: "Mar 2026", title: "Founded VAHAM.store", detail: "I built and launched a Shopify fashion store, then worked on mobile layouts, performance and search visibility." },
    { date: "2024 – 2028", title: "Parul University", detail: "B.Tech in Computer Science and Engineering, specialising in AI and machine learning." }
  ],
  hackathons: [
    ["Scaler × Wispr", "DukaanSaathi AI · Voice-first bookkeeping MVP"],
    ["Clash of Campus", "IIIT Naya Raipur"],
    ["Neurathon", "2026"],
    ["Smart India Hackathon", "2025"]
  ],
  labels: {
    skip: "Skip to content", resume: "Resume", download: "Download resume", menu: "Menu",
    motion: "Reduce motion", work: "View work", contact: "Contact", scroll: "Scroll to explore",
    about: "About me", projects: "Featured projects", more: "More projects", problem: "Problem",
    solution: "Solution", code: "GitHub", skills: "Skills", profiles: "Coding profiles",
    journey: "My journey", hackathons: "Hackathons", getInTouch: "Get in touch", invitation: "Let’s build something useful.",
    copy: "Copy email", copied: "Email copied", fallback: "Select and copy the email address", top: "Back to top"
  }
} as const

export const { labels, socials } = profile


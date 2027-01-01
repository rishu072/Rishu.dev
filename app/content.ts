const github = "https://github.com/rishu072"

export const profile = {
  name: "Rishu Rajan",
  greeting: "Hello, I’m",
  headline: ["AI/ML student. Full-stack builder.", "Solving real problems."],
  aim: ["I’m an aspiring", "AI/ML engineer", "building tools that make everyday work easier."],
  location: "Vadodara, India",
  portrait: "/profile.webp",
  campus: { src: "/parul-university.webp", alt: "Main entrance to Parul University in Vadodara" },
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
    { name: "LeetCode", handle: "RISHU072", url: "https://leetcode.com/u/RISHU072/", icon: "leetcode" },
    { name: "Codeforces", handle: "RISHU_R72", url: "https://codeforces.com/profile/RISHU_R72", icon: "codeforces" }
  ],
  projects: [
    {
      name: "AI Career Copilot",
      art: "agent",
      status: "Résumé analysis",
      problem: "Job seekers often struggle to see which skills their résumé demonstrates and where it needs more detail.",
      solution: "Upload a PDF or paste text to get feedback on skills, suggested edits and career paths. Saved reports make it easy to revisit earlier feedback.",
      stack: ["Python", "Flask", "OpenAI", "SQLAlchemy"],
      url: github + "/Career-Copilot"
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
      name: "BrandGuard AI",
      art: "truth",
      status: "Content review",
      problem: "Reviewers have to check a draft’s claims and terminology against scattered brand guidelines.",
      solution: "BrandGuard flags passages for review and shows the approved sources behind each AI finding. A human reviewer decides what can be published.",
      stack: ["React", "FastAPI", "MongoDB", "Gemini", "Qdrant"],
      url: github + "/BrandGuard_AI"
    }
  ],
  more: [
    { name: "Gesture-Controlled 3D Particles", icon: "brain", url: github + "/Interactive-3D-Particles" },
    { name: "Food Delivery Time Prediction", icon: "chart", url: github + "/Food-Delivery-Time-Prediction" },
    { name: "Credichain LoR", icon: "list", url: github + "/Credichain-LoR" }
  ],
  skills: [
    { name: "AI / ML", icon: "brain", items: ["Python", "NLP", "Deep learning", "RAG", "LangChain", "LangGraph"] },
    { name: "Frontend", icon: "window", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
    { name: "Backend", icon: "server", items: ["FastAPI", "Django", "Node.js", "Express", "MongoDB", "MySQL", "Redis"] },
    { name: "DSA", icon: "code", items: ["Java", "Python", "Data structures", "Algorithms", "Competitive programming"] }
  ],
  journey: [
    { date: "Now", title: "Learning to build AI agents", detail: "I’m exploring how agents choose tools and practising algorithms on LeetCode and Codeforces." },
    { date: "Dec 2026", title: "Food Delivery Time Prediction", detail: "I used linear regression to estimate delivery times and logistic regression to flag orders likely to be delayed." },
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


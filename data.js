/* ==========================================================================
   Praveen Chowdary Simhadri — Portfolio Data
   Verified baseline snapshot. GitHub & LeetCode auto-refresh live on load.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Praveen Chowdary Simhadri",
    shortName: "Praveen Simhadri",
    eyebrow: "B.TECH CSE · DATA SCIENCE & AI · CLASS OF 2027",
    tagline: "Building intelligent systems and reliable backend applications.",
    bio: "Computer Science undergraduate interested in backend engineering, applied AI, and building practical software solutions using Python, FastAPI, Java, and modern web tooling.",
    location: "India",
    email: "praveenchowdary.simhadri.23cse@bmu.edu.in",
    github: "https://github.com/praveen4398",
    githubHandle: "@praveen4398",
    linkedin: "https://www.linkedin.com/in/praveen-chowdary-simhadri-2005b4293/",
    linkedinHandle: "praveen-chowdary-simhadri",
    huggingface: "https://huggingface.co/Praveen6090",
    huggingfaceHandle: "Praveen6090",
    resumeUrl: "assets/Praveen-Simhadri-Resume.pdf",
    leetcode: "https://leetcode.com/u/WeZwNuGTwW/",
    leetcodeHandle: "WeZwNuGTwW",
    codeforces: "https://codeforces.com/profile/praveen169",
    codeforcesHandle: "praveen169",
    stockshieldLive: "https://stockshield-ucs1.onrender.com/#home",
    cgpa: "7.08",
    cgpaNote: "BML Munjal · ’27"
  },

  about: {
    paragraphs: [
      "I’m a Computer Science student at BML Munjal University, specializing in Data Science and Artificial Intelligence (2023–2027). I enjoy developing backend applications, working with APIs, and exploring how AI can solve practical problems.",
      "I’ve worked on projects involving FastAPI, NLP, multi-agent systems, and Android development, and interned as a backend developer at Swecha Telangana. I’m continuously improving my programming, problem-solving, and software engineering fundamentals."
    ],
    facts: [
      { key: "University", value: "BML Munjal University" },
      { key: "Degree", value: "B.Tech CSE (DS & AI) · 2023–2027" },
      { key: "Current CGPA", value: "7.08" },
      { key: "Focus", value: "Backend, Applied AI & SWE" }
    ],
    pillars: [
      {
        num: "01",
        title: "Backend Engineering",
        desc: "Designing structured REST APIs with FastAPI, request validation, error handling, and SQL/NoSQL databases."
      },
      {
        num: "02",
        title: "Applied AI & NLP",
        desc: "Building multi-agent pipelines (Google ADK, CrewAI), OCR + FAISS search, and fine-tuning small models like Phi-2."
      },
      {
        num: "03",
        title: "Software Fundamentals",
        desc: "Consistent practice in DSA, OOP, DBMS, and SQL using Java and Python for clean, maintainable code."
      }
    ]
  },

  themes: [
    {
      id: "botanical",
      name: "Botanical Editorial",
      short: "Light",
      mode: "light"
    },
    {
      id: "espresso",
      name: "Espresso Archive",
      short: "Dark",
      mode: "dark"
    }
  ],

  projects: [
    {
      id: "stockshield",
      index: "01",
      title: "StockShield",
      subtitle: "Multi-Agent Stock Analysis System",
      period: "Aug 2026 – Nov 2026",
      category: "ai",
      categoryLabel: "AI & Agents",
      summary: "Multi-agent stock analysis system for Indian NSE equities using Google ADK, CrewAI, and a shared Blackboard state, with a FastAPI backend, SQLite storage, and live Render deployment.",
      tech: ["Python", "FastAPI", "Google ADK", "CrewAI", "SQLite", "JavaScript", "Yahoo Finance", "Render"],
      liveUrl: "https://stockshield-ucs1.onrender.com/#home",
      repoUrl: "https://github.com/praveen4398/StockShield3",
      highlights: [
        "Coordinates 6 specialized agents (Technical Analysis, News & Sentiment, Risk Assessment, Forecasting, Scenario Simulation, and Gemini Judge) over a shared Blackboard state.",
        "Computes SMA/EMA/MACD/RSI-14 indicators, cited news sentiment, 0–100 composite risk scores, ARIMA/ETS/LightGBM forecasts, and 1,000+ Monte Carlo stress tests.",
        "Persists analysis history in SQLite behind FastAPI endpoints with the GENI Q&A assistant, deployed live on Render."
      ],
      mediaLayout: "desktop",
      screenshots: [
        { src: "assets/projects/stockshield/agents.jpg", caption: "Six Specialized AI Agents Grid" },
        { src: "assets/projects/stockshield/risk.jpg", caption: "RELIANCE.NS Risk Score & Recommendation" },
        { src: "assets/projects/stockshield/forecast.jpg", caption: "Future Price Forecast & Ask GENI" },
        { src: "assets/projects/stockshield/report.jpg", caption: "Equity Research Report & Traceability" }
      ]
    },
    {
      id: "medchat",
      index: "02",
      title: "MedChat GenAI",
      subtitle: "Medical Report Analyzer",
      period: "Jan 2026 – May 2026",
      category: "ai",
      categoryLabel: "AI & Agents",
      summary: "Document analysis app that extracts structured lab parameters from PDF/image reports using OCR, indexes entries with FAISS semantic search, and pairs a fine-tuned Microsoft Phi-2 model.",
      tech: ["Python", "OCR", "Microsoft Phi-2", "FAISS", "Streamlit", "SQLite", "QLoRA"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/MedChat_GenAI",
      highlights: [
        "Built PDF/image ingestion and OCR extraction to parse medical parameters into structured tables with range checks and verification notices.",
        "Implemented FAISS semantic search and SQLite storage for fast local lookup of extracted report data.",
        "Fine-tuned Microsoft Phi-2 on MedQuAD with QLoRA and integrated both chat and report analysis inside Streamlit."
      ],
      mediaLayout: "desktop",
      screenshots: [
        { src: "assets/projects/medchat/chat.jpg", caption: "Fine-Tuned Phi-2 Medical Chat Assistant" },
        { src: "assets/projects/medchat/report.jpg", caption: "OCR Lab Report Parameter Extraction" }
      ]
    },
    {
      id: "reddit-crawler",
      index: "03",
      title: "Reddit Sentiment Crawler",
      subtitle: "Reddit API · NLP Data Pipeline",
      period: "2025",
      category: "fullstack",
      categoryLabel: "Backend / Data",
      summary: "Data ingestion and NLP pipeline using the Reddit API to collect, process, and analyze 100K+ Reddit posts for trend and sentiment tracking stored in MongoDB.",
      tech: ["Python", "Reddit API", "MongoDB", "NLP"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/Reddit_API",
      highlights: [
        "Ingests and processes over 100,000 Reddit posts via the Reddit API through a structured Python pipeline.",
        "Stores cleaned records and sentiment outputs in MongoDB for trend querying and analysis."
      ]
    },
    {
      id: "veduka",
      index: "04",
      title: "VEDUKA",
      subtitle: "Android Event Booking App",
      period: "2025",
      category: "mobile",
      categoryLabel: "Android",
      summary: "Native Java Android application for event planning and booking featuring an animated splash screen, swipeable onboarding, category browsing, and separate User and Organizer flows.",
      tech: ["Java", "Android", "XML UI"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/Veduka",
      highlights: [
        "Implemented animated splash sequence, swipeable onboarding, and role selection for Users and Organizers.",
        "Built event category discovery, planner booking details, schedule/price selection, and an organizer dashboard with calendar view."
      ],
      mediaLayout: "mobile",
      screenshots: [
        { src: "assets/projects/veduka/01-splash.jpg", caption: "Animated Splash Screen" },
        { src: "assets/projects/veduka/02-onboarding.jpg", caption: "Swipeable Onboarding" },
        { src: "assets/projects/veduka/03-role.jpg", caption: "User / Organizer Role Picker" },
        { src: "assets/projects/veduka/04-categories.jpg", caption: "Event Categories Home" },
        { src: "assets/projects/veduka/05-planners.jpg", caption: "Planner Discovery" },
        { src: "assets/projects/veduka/06-booking.jpg", caption: "Booking Details" },
        { src: "assets/projects/veduka/07-schedule.jpg", caption: "Date/Time & Price Summary" },
        { src: "assets/projects/veduka/08-profile.jpg", caption: "Organizer Profile & Overview" },
        { src: "assets/projects/veduka/09-dashboard.jpg", caption: "Calendar & Earnings Dashboard" }
      ]
    },
    {
      id: "safe-ai",
      index: "05",
      title: "Safe AI",
      subtitle: "Cosmetic Ingredient Text Classifier",
      period: "2025 – 2026",
      category: "ai",
      categoryLabel: "AI & Agents",
      summary: "OCR-based label reader that extracts cosmetic ingredient lists and groups entries into safe, caution, or harmful categories with readable plain-language summaries.",
      tech: ["Python", "OCR", "NLP", "Classification"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/cosmetic_ingredient",
      highlights: [
        "Reads ingredient lists directly from product label images using OCR preprocessing.",
        "Maps extracted ingredients into structured risk tiers accompanied by concise explanatory notes."
      ]
    }
  ],

  /* Verified baseline snapshot — LeetCode & GitHub sync live when reachable */
  leetcode: {
    username: "WeZwNuGTwW",
    displayName: "Praveen Simhadri",
    solved: 176,
    total: 4157,
    easy: { solved: 94, total: 983 },
    medium: { solved: 77, total: 2168 },
    hard: { solved: 5, total: 1006 },
    contestRating: "1,345",
    contestsAttended: 19,
    activeDays: 76,
    submissions: 205,
    maxStreak: 8,
    badge: "50 Days Badge 2026",
    languages: [
      { name: "Java", count: 161 },
      { name: "MySQL", count: 15 }
    ],
    recentAC: [
      "Can Place Flowers",
      "Find Center of Star Graph",
      "Kids With the Greatest Number of Candies",
      "Kth Distinct String in an Array",
      "Maximum Reachable Level"
    ]
  },

  github: {
    username: "praveen4398",
    publicRepos: 16,
    contributions: 62,
    pinned: ["StockShield3", "MedChat_GenAI", "Reddit_API", "Veduka", "cosmetic_ingredient"]
  },

  skills: [
    { group: "Languages", items: ["Java", "Python", "SQL", "JavaScript"] },
    { group: "Backend", items: ["FastAPI", "REST APIs", "JSON"] },
    { group: "Databases", items: ["MySQL", "MongoDB", "SQLite"] },
    { group: "AI & ML", items: ["NLP", "FAISS", "CrewAI", "Google ADK", "OCR", "Microsoft Phi-2 (QLoRA)"] },
    { group: "Tools", items: ["Git", "GitHub", "Docker", "Render", "VS Code"] }
  ],

  experience: [
    {
      role: "Backend Developer Intern",
      org: "Swecha Telangana",
      period: "Jun 2025 – Jul 2025",
      points: [
        "Developed RESTful APIs using FastAPI for the Swecha Corpus backend, supporting communication between frontend and backend components.",
        "Implemented structured API workflows with request handling, data validation, and error management for consistent data processing.",
        "Built an OTP-based login flow inside the Streamlit admin dashboard connected to the FastAPI backend."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      institution: "BML Munjal University (DS & AI)",
      period: "2023 – 2027",
      score: "CGPA 7.08"
    }
  ],

  achievements: [
    {
      tag: "1st Place",
      title: "Ad Mad Contest",
      org: "Start-up & Entrepreneurship Club, BML Munjal University",
      detail: "Created the winning advertisement video for an Augmented Reality (AR) VUE XR app."
    },
    {
      tag: "Simulation",
      title: "Data Analytics Job Simulation",
      org: "Deloitte (Forage)",
      detail: "Completed practical industry tasks in data analysis and forensic technology."
    },
    {
      tag: "Hackathon",
      title: "Hack BMU 6.0 Participant",
      org: "BML Munjal University",
      detail: "Collaborated in a team sprint to design and build technical solutions."
    }
  ]
};

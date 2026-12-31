/* ==========================================================================
   Praveen Chowdary Simhadri — Portfolio Data
   Verified baseline snapshot. GitHub & LeetCode auto-refresh live on load
   (with silent fallback to these verified figures if offline/rate-limited).
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Praveen Chowdary Simhadri",
    shortName: "Praveen Simhadri",
    eyebrow: "B.Tech CSE · AI & Data Science · Class of 2027",
    bio: "Computer Science student at BML Munjal University focused on multi-agent AI, applied NLP, and FastAPI backends — building practical systems from idea to working deployment.",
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
      "I’m a Computer Science & Engineering undergraduate specializing in Data Science & Artificial Intelligence at BML Munjal University (2023–2027). I enjoy turning ambiguous real-world problems into dependable, well-structured software — especially where multi-agent AI, applied NLP, and clean FastAPI backends meet.",
      "Outside coursework, I sharpen problem-solving skills through regular DSA practice on LeetCode and competitive programming, explore fine-tuning small open models like Microsoft Phi-2, and enjoy collaborating on fast-paced builds like Hack BMU 6.0 and my backend internship at Swecha Telangana."
    ],
    facts: [
      { key: "University", value: "BML Munjal University" },
      { key: "Degree", value: "B.Tech CSE (DS & AI) · 2023–2027" },
      { key: "Current CGPA", value: "7.08" },
      { key: "Focus Areas", value: "Multi-Agent AI, NLP, FastAPI" }
    ],
    pillars: [
      {
        num: "01",
        title: "Applied AI & Agents",
        desc: "Designing multi-agent workflows (Google ADK, CrewAI), OCR + RAG pipelines (FAISS), and efficient fine-tuning (QLoRA)."
      },
      {
        num: "02",
        title: "Backend Engineering",
        desc: "Building validated REST APIs with FastAPI, SQLite/MySQL/MongoDB storage, structured error handling, and clean deployment."
      },
      {
        num: "03",
        title: "Algorithmic Thinking",
        desc: "Practicing data structures, algorithms, and SQL regularly in Java and Python to write fast, maintainable code."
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
      summary: "Multi-agent stock intelligence system for Indian NSE equities built on Google ADK, CrewAI, and a shared Blackboard Architecture, deployed live with FastAPI and SQLite.",
      tech: ["Python", "FastAPI", "Google ADK", "CrewAI", "SQLite", "JavaScript", "Yahoo Finance", "Render"],
      liveUrl: "https://stockshield-ucs1.onrender.com/#home",
      repoUrl: "https://github.com/praveen4398/StockShield3",
      highlights: [
        "Coordinates 6 specialized AI agents (Technical Analysis, News & Sentiment, Risk Assessment, Forecasting, Scenario Simulation, and Gemini LLM-as-a-Judge) over a shared Blackboard state.",
        "Computes SMA/EMA/MACD/RSI-14 indicators, cited financial sentiment, 0–100 composite risk scores, ARIMA/ETS/LightGBM forecasts, and 1,000+ Monte Carlo stress tests.",
        "Includes saved result history in SQLite and the interactive GENI assistant deployed live on Render."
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
      summary: "GenAI-based medical report analyzer extracting lab parameters via PDF/OCR pipelines, indexing records with FAISS semantic search, and fine-tuning Microsoft Phi-2 on MedQuAD.",
      tech: ["Python", "OCR", "Microsoft Phi-2", "FAISS", "Streamlit", "SQLite", "QLoRA"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/MedChat_GenAI",
      highlights: [
        "Built end-to-end PDF and OCR document ingestion to extract structured medical parameters from lab reports.",
        "Implemented FAISS-based vector semantic search paired with SQLite persistence for reliable querying.",
        "Fine-tuned Microsoft Phi-2 on MedQuAD using QLoRA to power readable explanations in Streamlit."
      ],
      mediaLayout: "desktop",
      screenshots: [
        { src: "assets/projects/medchat/chat.jpg", caption: "Fine-Tuned Phi-2 Medical Chat Assistant" },
        { src: "assets/projects/medchat/report.jpg", caption: "OCR Lab Report Parameter Extraction" }
      ]
    },
    {
      id: "safe-ai",
      index: "03",
      title: "Safe AI",
      subtitle: "Cosmetic Ingredient Risk Predictor",
      period: "2025 – 2026",
      category: "ai",
      categoryLabel: "AI & Agents",
      summary: "OCR-driven label scanner that reads cosmetic product ingredients and classifies each entry as safe, caution, or harmful with AI-generated health explanations.",
      tech: ["Python", "OCR", "NLP", "Classification"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/cosmetic_ingredient",
      highlights: [
        "Extracts ingredient lists straight from product label scans using optical character recognition.",
        "Classifies each ingredient into clear safe, caution, and harmful tiers paired with readable explanations."
      ]
    },
    {
      id: "reddit-crawler",
      index: "04",
      title: "Reddit Sentiment Crawler",
      subtitle: "Reddit API · Large-Scale NLP Pipeline",
      period: "2025",
      category: "fullstack",
      categoryLabel: "Full-Stack",
      summary: "Automated NLP pipeline using the Reddit API to pull and process 100K+ Reddit posts for longitudinal trend and sentiment analysis stored in MongoDB.",
      tech: ["Python", "Reddit API", "MongoDB", "NLP"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/Reddit_API",
      highlights: [
        "Ingests, cleans, and processes over 100,000 Reddit posts via the Reddit API into structured MongoDB collections.",
        "Surfaces community trend shifts and sentiment breakdowns at scale."
      ]
    },
    {
      id: "veduka",
      index: "05",
      title: "VEDUKA",
      subtitle: "Android Application",
      period: "2025",
      category: "mobile",
      categoryLabel: "Mobile",
      summary: "Java-based Android application featuring an animated splash screen and swipeable onboarding focused on clean UI and smooth transitions.",
      tech: ["Java", "Android", "XML UI"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/Veduka",
      highlights: [
        "Crafted a custom animated splash sequence and swipeable onboarding flow.",
        "Prioritizes fluid mobile navigation, minimal visual clutter, and clean Java architecture."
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
    }
  ],

  /* Verified baseline snapshot — refreshed live via public APIs when reachable */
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
    followers: 1,
    pinned: ["StockShield3", "MedChat_GenAI", "cosmetic_ingredient", "Reddit_API", "Veduka"]
  },

  codeforces: {
    handle: "praveen169",
    rating: 657,
    maxRating: 657,
    rank: "Newbie"
  },

  skills: [
    { group: "Languages", items: ["Python", "Java", "SQL", "JavaScript", "TypeScript"] },
    { group: "AI & Frameworks", items: ["Google ADK", "CrewAI", "FastAPI", "Streamlit", "Pandas", "FAISS", "Microsoft Phi-2 (QLoRA)", "OCR"] },
    { group: "Web & Data", items: ["HTML", "CSS", "REST APIs", "JSON", "SQLite", "MySQL", "MongoDB"] },
    { group: "Tools & Cloud", items: ["GitHub", "Docker", "Render", "VS Code", "MATLAB Simulink"] },
    { group: "Core CS", items: ["DSA", "OOP", "DBMS", "Machine Learning", "Software Engineering"] }
  ],

  experience: [
    {
      role: "Backend Developer Intern",
      org: "Swecha Telangana",
      period: "Jun 2025 – Jul 2025",
      points: [
        "Developed RESTful APIs using FastAPI for the Swecha Corpus backend, enabling reliable communication between frontend and backend services.",
        "Implemented structured API workflows with request handling, data validation, and error management for consistent data processing."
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
      detail: "Collaborated in a team sprint to design and build innovative technical solutions."
    }
  ]
};

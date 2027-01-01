/* ==========================================================================
   Praveen Chowdary Simhadri — Portfolio Data
   Verified baseline snapshot. GitHub & LeetCode auto-refresh live on load.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Praveen Chowdary Simhadri",
    shortName: "Praveen Simhadri",
    eyebrow: "B.Tech CSE · Data Science & AI · Class of 2027",
    tagline: "I work on backend applications, APIs, and AI projects.",
    bio: "I'm a Computer Science student with hands-on experience in Python, FastAPI, Java, NLP, and databases. I enjoy figuring out how things work and turning ideas into working projects.",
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
      "I'm pursuing my B.Tech in Computer Science and Engineering at BML Munjal University, specializing in Data Science and Artificial Intelligence.",
      "I spend most of my time working on backend development and exploring different areas of AI and software engineering. I've built projects involving APIs, databases, NLP, and multi-agent workflows, and have also worked with Java and Android development.",
      "Outside academics, I practice DSA, explore new tools, and focus on building projects that I can genuinely explain and stand behind."
    ],
    facts: [
      { key: "Location", value: "India" },
      { key: "Primary Stack", value: "Python, FastAPI, Java, SQL" },
      { key: "Looking For", value: "Internships & 2027 Roles" },
      { key: "Interests", value: "Backend, Applied AI & DSA" }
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

  experience: [
    {
      role: "Backend Development Intern",
      org: "Swecha Telangana",
      period: "June – July 2025",
      tech: ["Python", "FastAPI", "REST APIs", "Streamlit", "OTP Auth"],
      points: [
        "Developed RESTful APIs using FastAPI for the Swecha Corpus backend, supporting communication between frontend and backend services.",
        "Implemented request handling, data validation, and structured error management to keep data processing consistent.",
        "Built an OTP-based login flow inside the Streamlit admin dashboard connected to the FastAPI backend."
      ]
    }
  ],

  projects: [
    {
      id: "stockshield",
      index: "01",
      title: "StockShield",
      subtitle: "Multi-Agent Stock Analysis Platform",
      period: "Aug 2026 – Nov 2026",
      category: "ai",
      categoryLabel: "AI & Agents",
      summary: "A multi-agent web app for analysing Indian NSE stocks using market indicators, news sentiment, risk scoring, and price forecasting.",
      tech: ["Python", "FastAPI", "Google ADK", "CrewAI", "SQLite", "JavaScript", "Yahoo Finance", "Render"],
      liveUrl: "https://stockshield-ucs1.onrender.com/#home",
      repoUrl: "https://github.com/praveen4398/StockShield3",
      highlights: [
        "Developed the FastAPI backend with SQLite storage for saving and retrieving past analysis runs.",
        "Coordinated six specialized agents (technical analysis, news sentiment, risk assessment, forecasting, scenario simulation, and a Gemini judge) over a shared Blackboard state using Google ADK and CrewAI.",
        "Integrated Yahoo Finance OHLCV market data, ARIMA/ETS/LightGBM forecasting, and Monte Carlo stress tests, then deployed the dashboard live on Render."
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
      summary: "A tool that reads medical lab report PDFs and images via OCR, checks parameter ranges, and lets users ask questions against a fine-tuned Phi-2 model.",
      tech: ["Python", "OCR", "Microsoft Phi-2", "FAISS", "Streamlit", "SQLite", "QLoRA"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/MedChat_GenAI",
      highlights: [
        "Built the PDF/image upload and OCR extraction flow to parse lab parameters into tables with verification notices for low-confidence values.",
        "Added FAISS semantic search and SQLite storage so extracted report entries can be queried locally.",
        "Fine-tuned Microsoft Phi-2 on MedQuAD with QLoRA and wired both the chat and report analysis tabs into a Streamlit app."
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
      subtitle: "Reddit API · Data Pipeline",
      period: "2025",
      category: "fullstack",
      categoryLabel: "Backend / Data",
      summary: "A Python data pipeline that collects and processes 100K+ Reddit posts via the Reddit API for trend and sentiment analysis stored in MongoDB.",
      tech: ["Python", "Reddit API", "MongoDB", "NLP"],
      liveUrl: null,
      demoUrl: "assets/videos/reddit-demo.mp4",
      demoDriveUrl: "https://drive.google.com/file/d/11iuWEYtN6c9rP0YWUJuw0Ot9L0ZVjvdj/view?usp=drivesdk",
      repoUrl: "https://github.com/praveen4398/Reddit_API",
      highlights: [
        "Pulled and cleaned over 100,000 Reddit posts using the Reddit API in a repeatable Python pipeline.",
        "Stored structured post records and sentiment outputs in MongoDB so trends could be queried easily."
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
      summary: "A Java Android app for event planning and booking with separate flows for users browsing planners and organizers managing bookings.",
      tech: ["Java", "Android", "XML UI"],
      liveUrl: null,
      repoUrl: "https://github.com/praveen4398/Veduka",
      highlights: [
        "Built the animated splash screen, swipeable onboarding, and role selection between User and Organizer views.",
        "Designed category browsing, planner details, date/time and package summary screens, plus an organizer dashboard with a calendar."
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
      subtitle: "Cosmetic Ingredient Classifier",
      period: "2025 – 2026",
      category: "ai",
      categoryLabel: "AI & Agents",
      summary: "An OCR-based label reader that extracts ingredient text from cosmetic product photos and groups entries into safe, caution, or harmful categories.",
      tech: ["Python", "OCR", "NLP", "Classification"],
      liveUrl: null,
      demoUrl: "assets/videos/safe-ai-demo.mp4",
      demoDriveUrl: "https://drive.google.com/file/d/16Q4Uu1d1C11ZmmfqgmgSYuMpAUBMrlpB/view?usp=drivesdk",
      repoUrl: "https://github.com/praveen4398/cosmetic_ingredient",
      highlights: [
        "Used OCR preprocessing to pull ingredient lists directly from scanned product labels.",
        "Grouped parsed ingredients into three categories with short plain-language notes."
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
    activeDays: 76,
    submissions: 205,
    badge: "50 Days Badge 2026",
    languages: [
      { name: "Java", count: 161 },
      { name: "MySQL", count: 15 }
    ]
  },

  github: {
    username: "praveen4398",
    publicRepos: 16,
    contributions: 62,
    pinned: ["StockShield3", "MedChat_GenAI", "Reddit_API", "Veduka", "cosmetic_ingredient"]
  },

  skills: [
    { group: "Programming", items: ["Java", "Python", "SQL", "JavaScript"] },
    { group: "Backend", items: ["FastAPI", "REST APIs", "JSON"] },
    { group: "Databases", items: ["MySQL", "MongoDB", "SQLite"] },
    { group: "AI & ML", items: ["NLP", "FAISS", "CrewAI", "Google ADK", "OCR"] },
    { group: "Tools", items: ["Git", "GitHub", "Docker", "VS Code"] }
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
      detail: "Completed practical tasks in data analysis and forensic technology."
    },
    {
      tag: "Hackathon",
      title: "Hack BMU 6.0",
      org: "BML Munjal University",
      detail: "Worked in a team sprint to design and build a project prototype."
    }
  ]
};

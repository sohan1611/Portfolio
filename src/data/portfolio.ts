export const portfolioData = {
  personal: {
    name: "Sohan Mandal",
    headline: "Building AI Systems, Data-Driven Products & Modern Web Applications",
    subheadline: "B.Tech CSE student at KIIT University with a strong interest in Artificial Intelligence, Data Architecture, and Cybersecurity. I enjoy building intelligent systems that combine AI, data, and software engineering to solve practical, real-world problems.",
    siteUrl: "https://sohan16.com",
    email: "sohanmandal1611@gmail.com",
    phone: "+91 9830322351",
    github: "https://github.com/sohan1611",
    linkedin: "https://www.linkedin.com/in/sohanm16",
    cgpa: "8.75",
    resumeUrl: "/resume/Sohan_Mandal_Resume.pdf",
    openToInternship: true,
  },
  highlights: [
    { title: "Education", value: "B.Tech CSE @ KIIT University" },
    { title: "Academic Standing", value: "CGPA: 8.75" },
    { title: "Focus Areas", value: "AI Systems & Data-Driven Applications" },
    { title: "Availability", value: "Open to Internship Opportunities" }
  ],
  about: {
    content: "I am a B.Tech Computer Science and Engineering student at KIIT University focused on Artificial Intelligence, Data Architecture, and Cybersecurity. I enjoy designing intelligent systems that combine AI, data, and software engineering to solve practical problems. Through projects like Apex Intel, SentinelIQ, and Reality Drift, I am building a strong foundation in creating scalable, data-driven applications while continuously expanding my knowledge of modern AI and software engineering."
  },
  education: [
    {
      institution: "KIIT University",
      degree: "B.Tech CSE",
      duration: "2024–2028",
      cgpa: "8.75"
    }
  ],
  skills: {
    programmingLanguages: ["Python", "TypeScript", "JavaScript", "Java", "C", "SQL"],
    frameworks: ["Next.js", "React", "FastAPI", "Express.js", "Tailwind CSS", "LangGraph", "Streamlit", "Pydantic", "pandas", "NumPy", "scikit-learn", "NetworkX", "OR-Tools", "MapLibre GL"],
    databases: ["PostgreSQL", "Supabase", "Neon", "pgvector", "Redis", "ChromaDB", "DuckDB", "Prisma ORM", "SQLAlchemy", "Alembic"],
    ai: ["OpenAI API", "Gemini API", "Groq API", "LangChain", "Model Context Protocol", "Serper API", "Vector Embeddings", "Semantic Search"],
    auth: ["Google OAuth", "Resend", "Razorpay", "Stripe", "Telegram Bot API"],
    cloud: ["Vercel", "Render", "DigitalOcean", "Railway", "Cloudflare", "Cloudflare R2", "Google Cloud Run", "Upstash"],
    tools: ["Git", "GitHub", "GitHub Actions", "Docker", "Pytest", "Vitest", "Playwright", "Sentry"],
    aiDev: ["Claude Code", "OpenAI Codex", "AI-Augmented Engineering", "Rapid Prototyping", "Workflow Automation"],
    interests: ["Artificial Intelligence", "Data Architecture", "Cybersecurity", "AI-Assisted Full Stack Development"],
    currentlyLearning: ["Data Structures & Algorithms (DSA)", "Data Architecture", "Artificial Intelligence", "Generative AI", "Cybersecurity", "AI-Assisted Full Stack Development"]
  },
  futureGoals: [
    "Building practical AI applications",
    "Learning Data Architecture concepts and systems",
    "Strengthening Cybersecurity fundamentals",
    "Developing Full Stack Applications using AI-assisted development workflows",
    "Improving Data Structures & Algorithms problem-solving skills"
  ],
  // Temporary: the live demos hosted on Vercel are paused until January 2, 2027. Delete this
  // block and every `liveDemoPaused: true` below once they are back online.
  liveDemoNotice: {
    heading: "Some live demos are temporarily offline",
    message: "Projects deployed on Vercel are paused because of an account issue and will be back on January 2, 2027. Aspirova is not affected and remains live. The source code for every project is on GitHub, so feel free to explore any repository.",
    linkLabel: "Browse all repositories on GitHub",
    pausedLabel: "Paused until Jan 2",
  },
  projects: [
    {
      title: "Aspirova",
      slug: "aspirova",
      problemStatement: "Student opportunities — internships, fellowships, research programmes and competitions — are scattered across hundreds of separate company career pages, so the ones that matter are easy to miss entirely.",
      solution: "Built an opportunity almanac that crawls company ATS endpoints daily and indexes every listing into one searchable platform, linking each application back to its original source.",
      keyFeatures: [
        "26,000+ opportunities indexed across 4,700+ companies",
        "Automated daily crawlers across 16 live sources",
        "Full-text and vector-based semantic search",
        "AI resume matching with no per-query LLM calls",
        "Human-verified recurring programmes and fellowships"
      ],
      technologies: ["Career Intelligence", "Vector Search", "Data Aggregation"],
      githubUrl: "https://github.com/sohan1611/Aspirova",
      liveUrl: "https://www.aspirova.org",
      docs: [
        { label: "Technical Docs", url: "/docs/aspirova-technical-overview.pdf" }
      ],
      status: "Live"
    },
    {
      title: "NetCoop AI",
      slug: "netcoop-ai",
      team: "BloodCoded",
      event: "Built in 24 hours · Agentic AI Hackathon Grand Finale, Tech Zephyr 4.0 · IIT Bhubaneswar",
      problemStatement: "Campus network faults — congestion, weak Wi-Fi, failing interfaces, DNS and DHCP outages — surface as overlapping symptoms in telemetry that arrives incomplete, stale and in inconsistent formats, so alerting tools flag every symptom and nobody names the cause.",
      solution: "Built on-site in 24 hours at the Tech Zephyr 4.0 Grand Finale, IIT Bhubaneswar: specialist agents read the telemetry from different angles, exchange typed messages over a documented protocol, and agree on one evidence-backed root-cause report — or answer insufficient evidence instead of guessing.",
      keyFeatures: [
        "Five specialist agents coordinated over a validating message bus",
        "Interoperable JSON protocol: TASK, FINDING, QUERY, RESPONSE, ERROR",
        "Weighted confidence scoring with an explicit insufficient-evidence verdict",
        "Normalises renamed fields, mixed units and legacy schema versions",
        "524 tests and 16/16 labelled fault scenarios passing"
      ],
      technologies: ["Multi-Agent AI", "Network Diagnostics", "Interoperability"],
      githubUrl: "https://github.com/sohan1611/NetCoop-AI",
      liveUrl: "https://netcoop-ai.vercel.app",
      liveDemoPaused: true,
      status: "Live"
    },
    {
      title: "CogniFlow",
      slug: "cogniflow",
      team: "BloodCoded",
      event: "Qualifying round · Agentic AI Hackathon, Tech Zephyr 4.0 · IIT Bhubaneswar — earned the team a Grand Finale place",
      problemStatement: "When a student fails the same exercise twice, most AI tutors hand them an easier version of it — but the real gap is often a missing prerequisite, so they fail again for the same invisible reason.",
      solution: "Built an agentic tutor that traces repeated failure to its cause: it walks a prerequisite graph using live Bayesian mastery estimates, reassigns its own objective to the weakest unmastered skill, teaches it, then returns to the original goal.",
      keyFeatures: [
        "Prerequisite-aware redirects over a skill dependency graph",
        "Bayesian Knowledge Tracing for live mastery estimates",
        "LLM decisions validated by a deterministic policy guard",
        "Infrastructure faults can never move a student's mastery",
        "19% fewer attempts to mastery across 80 simulated students"
      ],
      technologies: ["Agentic AI", "Knowledge Tracing", "Adaptive Learning"],
      githubUrl: "https://github.com/sohan1611/BloodCoded_Agentic",
      liveUrl: "https://cogniflow-nine.vercel.app/",
      liveDemoPaused: true,
      additionalLinks: [
        { label: "Streamlit Demo", url: "https://cogni-flow.streamlit.app/" }
      ],
      status: "Live"
    },
    {
      title: "OptiVoyage",
      slug: "optivoyage",
      team: "CodeSageX",
      event: "Hackathon entry · VoyageHack 4.0 by TBO.com · Prototype round",
      problemStatement: "Travel distributors like TBO.com pre-buy hotel and flight inventory months ahead. Buy too little and peak demand goes unserved; buy too much and unsold rooms and seats become losses — and sell-outs hide how much demand there really was.",
      solution: "Built an inventory optimizer that, given a budget, recommends which hotel and flight inventory to pre-buy — destinations, travel weeks, units and selling price — to maximize risk-adjusted profit, and explains the reasoning behind every line of the buy plan.",
      keyFeatures: [
        "Seeded market simulator: 36 destinations, 540 products, 3.13M bookings",
        "Calibrated demand forecasts: 10.5% WAPE vs 38.7% for a seasonal baseline",
        "Portfolio optimizer that maximizes profit minus a CVaR risk penalty",
        "About 2.3× the profit of buying last year's volume in a simulated backtest",
        "Planning console for buy plans, pricing, buy timing and what-if analysis"
      ],
      technologies: ["Inventory Optimization", "Demand Forecasting", "Risk Modeling"],
      githubUrl: "https://github.com/sohan1611/OptiVoyage",
      liveUrl: "https://optivoyage-web.onrender.com",
      docs: [
        { label: "Technical Docs", url: "/docs/optivoyage-technical-guide.pdf" },
        { label: "User Guide", url: "/docs/optivoyage-user-guide.pdf" }
      ],
      status: "In Progress"
    },
    {
      title: "Agamani",
      slug: "agamani",
      problemStatement: "A Durga Puja day out in Kolkata means juggling hours-long pandal queues, crowd surges, lunch rushes, Metro timings and getting a whole group home late at night — and there is no open dataset of pandals or bus routes to plan any of it from.",
      solution: "Built a mobile-first PWA that plans the complete outing — meetup, pandals, a well-timed lunch, a Ganga ghat, an old-Kolkata cabin and a way home for everyone — using a deterministic optimizer instead of an LLM, so every itinerary can be read, tested and explained.",
      keyFeatures: [
        "Deterministic itinerary optimizer — no LLM-generated routes",
        "92 pandals, 487 restaurants, 33 cabins and 18 ghats, each sourced",
        "Crowd-, queue- and Metro-aware timing for groups",
        "Return-home routes for every member of the group",
        "Interactive map built on MapLibre and open map tiles"
      ],
      technologies: ["Route Optimization", "Geospatial", "Progressive Web App"],
      liveUrl: "https://agamani.vercel.app",
      liveDemoPaused: true,
      status: "Live"
    },
    {
      title: "Apex Intel",
      slug: "apex-intel",
      problemStatement: "Startup due diligence requires extensive research across markets, competitors, risks, and business viability, making investment analysis time-consuming and fragmented.",
      solution: "Built an autonomous multi-agent platform that analyzes startups and generates structured investment memos for investors and analysts.",
      keyFeatures: [
        "Multi-agent startup evaluation",
        "Market and competitor analysis",
        "Risk assessment workflows",
        "Investment scoring engine",
        "Structured investment memo generation"
      ],
      technologies: ["Multi-Agent AI", "Due Diligence", "Investment Analysis"],
      githubUrl: "https://github.com/sohan1611/apex-intel",
      liveUrl: "https://apex-intel-nine.vercel.app",
      liveDemoPaused: true,
      status: "In Progress"
    },
    {
      title: "SentinelIQ",
      slug: "sentineliq",
      problemStatement: "Analyzing public company filings and transcripts to detect inconsistencies and governance risks is a dense, fragmented, and time-consuming process.",
      solution: "Built an institutional-grade financial forensics engine that analyzes public data to detect potential fraud and governance risks.",
      keyFeatures: [
        "Institutional financial forensics",
        "Fraud and inconsistency detection",
        "Public filings and transcript analysis",
        "Analyst-style report generation",
        "Editorial and monospaced data visualization"
      ],
      technologies: ["Financial Forensics", "Risk Detection", "AI Analysis"],
      githubUrl: "https://github.com/sohan1611/SentinelIQ",
      liveUrl: "https://frontend-mocha-three-o2mz4ia300.vercel.app",
      liveDemoPaused: true,
      status: "In Progress"
    },
    {
      title: "Reality Drift",
      slug: "reality-drift",
      problemStatement: "People often struggle to understand long-term behavioral patterns and the future impact of their daily habits.",
      solution: "Built an AI-powered life pattern simulator that analyzes habits and predicts future behavioral trends over a 30-day horizon.",
      keyFeatures: [
        "Habit tracking and analysis",
        "AI-powered future simulations",
        "Personalized coaching insights",
        "Behavioral trend prediction",
        "Interactive analytics dashboard"
      ],
      technologies: ["AI Simulation", "Behavior Analytics", "Habit Tracking"],
      githubUrl: "https://github.com/sohan1611/reality-drift",
      liveUrl: "https://frontend-rho-ten-59.vercel.app",
      liveDemoPaused: true,
      status: "Active Development"
    }
  ],
  achievements: [
    {
      title: "Agentic AI Hackathon — Tech Zephyr 4.0",
      issuer: "IIT Bhubaneswar",
      programType: "Certificate of Merit · 24-hour Grand Finale",
      verificationUrl: "https://www.techzephyr.org/verify/TZ4-AAI-C0620E6E",
      verificationNote: "Certificate ID TZ4-AAI-C0620E6E. The QR code on the digital certificate opens the same page.",
      status: "Completed",
      certificateFile: "/certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-digital-certificate.pdf",
      versions: [
        {
          label: "Digital",
          file: "/certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-digital-certificate.pdf",
        },
        {
          label: "Physical",
          file: "/certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-certificate.jpg",
          width: 2048,
          height: 1564,
        },
      ],
      showViewButton: true,
      showDownloadButton: true,
    },
    {
      title: "Machine Learning & Agentic AI",
      issuer: "E&ICT Academy, IIT Roorkee",
      programType: "Summer Training & Internship Program",
      verificationUrl: "https://eict.iitr.ac.in/?certificate=verification",
      verificationNote: "Enter the certificate ID printed in the top-right corner of the certificate.",
      status: "Completed",
      certificateFile: "/certificates/eict-iitr-ml-agentic-ai-certificate.jpg",
      certificateWidth: 2048,
      certificateHeight: 1583,
      showViewButton: true,
      showDownloadButton: true,
    },
    {
      title: "Build with AI Certification",
      issuer: "GeeksforGeeks",
      status: "Completed",
      certificateFile: "/certificates/gfg-build-with-ai-certificate.pdf",
      showViewButton: true,
      showDownloadButton: true,
    },
    {
      title: "Adobe University Hackathon",
      issuer: "Adobe",
      programType: "Certificate of Participation",
      status: "Completed",
      certificateFile: "/certificates/adobe-university-hackathon-certificate.pdf",
      showViewButton: true,
      showDownloadButton: true,
    },
  ]
};

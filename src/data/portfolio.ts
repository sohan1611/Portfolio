export const projectDomains = ["AI systems", "Data & optimization", "Web products"] as const;
export const projectMaturities = ["Production", "Prototype", "In development", "Archived"] as const;

export type ProjectDomain = (typeof projectDomains)[number];
export type ProjectMaturity = (typeof projectMaturities)[number];
export type DemoAvailability = "Available" | "Temporarily unavailable" | "Private" | "Not published";

type ProjectLink = { label: string; url: string };

export type Project = {
  title: string;
  slug: string;
  maturity: ProjectMaturity;
  demo: DemoAvailability;
  summary: string;
  proofPoint?: string;
  domains: ProjectDomain[];
  featured?: true;
  team?: string;
  event?: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  additionalLinks?: ProjectLink[];
  docs?: ProjectLink[];
};

export const homeLink = { name: "Home", href: "/" } as const;
export const navigation = [
  { name: "Work", href: "/projects/", description: "Explore Sohan Mandal’s projects in AI systems, data and optimization, and web products." },
  { name: "About", href: "/about/", description: "Learn about Sohan Mandal’s education, engineering skills, current focus and GitHub activity." },
  { name: "Credentials", href: "/credentials/", description: "Browse Sohan Mandal’s certificates, training and hackathon credentials." },
  { name: "Resume", href: "/resume/", description: "View or download Sohan Mandal’s resume and read a summary of his projects, skills and education." },
  { name: "Contact", href: "/contact/", description: "Find Sohan Mandal’s email, LinkedIn and GitHub." },
] as const;

export const siteCopy = {
  exploreWork: "Explore work",
  viewResume: "View resume",
  downloadResume: "Download Resume",
  downloadPdf: "Download PDF",
  updated: "Updated",
  selectedWork: "Selected work",
  viewAllProjects: (count: number) => `View all ${count} projects`,
  viewAllCredentials: "View all credentials",
  connect: "Let's connect",
  contactPage: "Contact page",
  copyEmail: "Copy email",
  copied: "Copied!",
  copyFailed: "Copy failed",
  copyFallback: "Copying is unavailable. Select this address instead.",
  github: "GitHub",
  linkedIn: "LinkedIn",
  email: "Email",
  workIntro: "Explore projects in AI systems, data and optimization, and web products.",
  workFilters: "Filter projects",
  domain: "Domain",
  type: "Type",
  maturity: "Maturity",
  projectTypes: ["Hackathon", "Team", "Solo"],
  clearFilters: "Clear filters",
  resultsCount: (shown: number, total: number) => `Showing ${shown} of ${total} projects`,
  emptyWork: "No projects match these filters.",
  readCaseStudy: "Read case study",
  readCaseStudyLabel: (title: string) => `Read case study: ${title}`,
  teamProject: "Team project",
  backToWork: "Back to Work",
  breadcrumb: "Breadcrumb",
  onThisPage: "On this page",
  overview: "Overview",
  features: "Features",
  links: "Links",
  problemStatement: "Problem Statement",
  solution: "Solution",
  demo: "Demo",
  team: "Team",
  event: "Event",
  source: "Source",
  notPublished: "Not published",
  sourceCode: "Source Code",
  liveDemo: "Live Demo",
  nextProject: "Next project",
  sourceCodeLabel: (title: string) => `Source Code for ${title}`,
  projectLinkLabel: (label: string, title: string) => `${label} for ${title}`,
  closeProjectDocument: (title: string, label: string) => `Close ${title} ${label.toLowerCase()} viewer`,
  education: "Education",
  cgpa: "CGPA",
  engineeringSkills: "Engineering skills",
  currentFocus: "Current focus",
  selectedProjects: "Selected projects",
  skills: "Skills",
  programmingLanguages: "Programming languages",
  frameworks: "Frameworks",
  databases: "Databases",
  ai: "AI",
  pageNotFound: "Page not found",
  missingPage: "The page you are looking for doesn't exist or has been moved.",
  searchTheSite: "Search the site",
  search: "Search",
  primaryNavigation: "Primary",
  siteNavigation: "Site navigation",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  footer: "Footer",
  rightsReserved: "All rights reserved.",
  searchPlaceholder: "Search projects, skills, pages…",
  searchGroups: ["Pages", "Projects", "Credentials", "Skills", "Actions"],
  siteSearch: "Site search",
  searchResults: "Search results",
  noSearchResults: (query: string) => `No results for “${query}”.`,
  downloadResumeAction: "Download resume",
  emailAction: "Email Sohan",
  copyEmailAction: "Copy email address",
  githubAction: "GitHub profile",
  linkedinAction: "LinkedIn profile",
} as const;

export const portfolioData = {
  personal: {
    name: "Sohan Mandal",
    headline: "I build AI systems that solve real problems.",
    subheadline: "Computer science student at KIIT building reliable AI workflows, data products and full-stack applications. Explore the systems, experiments and engineering decisions behind my work.",
    siteUrl: "https://sohan16.com",
    email: "sohanmandal1611@gmail.com",
    phone: "+91 9830322351",
    github: "https://github.com/sohan1611",
    linkedin: "https://www.linkedin.com/in/sohanm16",
    resumeUrl: "/resume/Sohan_Mandal_Resume.pdf",
    availability: "Open to internship opportunities",
    resumeUpdated: "2026-11-22",
  },
  about: {
    content: "I am a B.Tech Computer Science and Engineering student at KIIT University (2024–2028). Most of my work sits where AI, data and software engineering meet: agent systems that have to justify their answers, data pipelines that keep a large index fresh, and optimizers whose output can be explained line by line. Aspirova, NetCoop AI and OptiVoyage are where I have practised that most; each project page covers what was built and how it was tested."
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
  },
  futureGoals: [
    "Building practical AI applications",
    "Learning Data Architecture concepts and systems",
    "Strengthening Cybersecurity fundamentals",
    "Developing Full Stack Applications using AI-assisted development workflows",
    "Improving Data Structures & Algorithms problem-solving skills"
  ],
  // Temporary: the live demos hosted on Vercel are paused until January 2, 2027. Delete this
  // notice after updating each affected project's demo availability.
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
      maturity: "Production",
      demo: "Available",
      featured: true,
      domains: ["Web products", "Data & optimization"],
      summary: "One searchable index of student opportunities, crawled daily from company career pages.",
      proofPoint: "26,000+ opportunities indexed across 4,700+ companies",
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
    },
    {
      title: "NetCoop AI",
      slug: "netcoop-ai",
      maturity: "Prototype",
      demo: "Temporarily unavailable",
      featured: true,
      domains: ["AI systems"],
      summary: "Specialist agents that agree on one evidence-backed root cause for campus network faults.",
      proofPoint: "524 tests and 16/16 labelled fault scenarios passing",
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
    },
    {
      title: "CogniFlow",
      slug: "cogniflow",
      maturity: "Prototype",
      demo: "Temporarily unavailable",
      featured: true,
      domains: ["AI systems"],
      summary: "An agentic tutor that traces repeated failure back to the missing prerequisite.",
      proofPoint: "19% fewer attempts to mastery across 80 simulated students",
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
      additionalLinks: [
        { label: "Streamlit Demo", url: "https://cogni-flow.streamlit.app/" }
      ],
    },
    {
      title: "OptiVoyage",
      slug: "optivoyage",
      maturity: "Prototype",
      demo: "Available",
      featured: true,
      domains: ["Data & optimization", "AI systems"],
      summary: "An optimizer that recommends which travel inventory to pre-buy within a budget, and explains each line.",
      proofPoint: "10.5% forecast WAPE vs 38.7% for a seasonal baseline, on simulated data",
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
    },
    {
      title: "Agamani",
      slug: "agamani",
      maturity: "Production",
      demo: "Temporarily unavailable",
      domains: ["Data & optimization", "Web products"],
      summary: "A deterministic planner for a whole group's Durga Puja day out in Kolkata.",
      proofPoint: "92 pandals, 487 restaurants, 33 cabins and 18 ghats, each sourced",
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
    },
    {
      title: "Apex Intel",
      slug: "apex-intel",
      maturity: "In development",
      demo: "Temporarily unavailable",
      domains: ["AI systems"],
      summary: "A multi-agent platform that turns startup research into a structured investment memo.",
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
    },
    {
      title: "SentinelIQ",
      slug: "sentineliq",
      maturity: "In development",
      demo: "Temporarily unavailable",
      domains: ["AI systems"],
      summary: "A prototype that analyses public filings and transcripts for governance and inconsistency risks.",
      problemStatement: "Analyzing public company filings and transcripts to detect inconsistencies and governance risks is a dense, fragmented, and time-consuming process.",
      solution: "Built a financial forensics engine that analyzes public filings and earnings transcripts to flag potential fraud and governance risks.",
      keyFeatures: [
        "Financial forensics on public company data",
        "Fraud and inconsistency detection",
        "Public filings and transcript analysis",
        "Analyst-style report generation",
        "Editorial and monospaced data visualization"
      ],
      technologies: ["Financial Forensics", "Risk Detection", "AI Analysis"],
      githubUrl: "https://github.com/sohan1611/SentinelIQ",
      liveUrl: "https://frontend-mocha-three-o2mz4ia300.vercel.app",
    },
    {
      title: "Reality Drift",
      slug: "reality-drift",
      maturity: "In development",
      demo: "Temporarily unavailable",
      domains: ["AI systems"],
      summary: "A habit simulator that projects 30-day behavioural trends from daily patterns.",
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
    }
  ] satisfies Project[] as Project[],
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

const featuredOrder = ["aspirova", "netcoop-ai", "optivoyage", "cogniflow"];

export const featuredProjects = portfolioData.projects
  .filter((project) => project.featured)
  .sort((a, b) => featuredOrder.indexOf(a.slug) - featuredOrder.indexOf(b.slug));

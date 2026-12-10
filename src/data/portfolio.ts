export const projectDomains = ["AI systems", "Data & optimization", "Web products"] as const;
export const projectMaturities = ["Production", "Prototype", "In development", "Archived"] as const;

export type ProjectDomain = (typeof projectDomains)[number];
export type ProjectMaturity = (typeof projectMaturities)[number];
export type DemoAvailability = "Available" | "Temporarily unavailable" | "Private" | "Not published";

type ProjectLink = { label: string; url: string };
type EvidenceLink = ProjectLink & { revision?: { commit: string; date: string } };

export type ProjectResults =
  | {
      kind: "comparison";
      metric: string;
      lowerIsBetter: boolean;
      bars: { label: string; value: number }[];
      unit?: string;
      note: string;
      asOf?: string;
      evidence?: EvidenceLink[];
    }
  | {
      kind: "stats";
      items: { value: string; label: string }[];
      note: string;
      asOf?: string;
      evidence?: EvidenceLink[];
    };

export type DiagramSide = "top" | "right" | "bottom" | "left";
export type DiagramNodeKind = "client" | "service" | "worker" | "store" | "queue" | "external";
export type DiagramNode = {
  id: string;
  label: string;
  sub?: string[];
  kind: DiagramNodeKind;
  x: number;
  y: number;
  w?: number;
  h?: number;
  dormant?: true;
};
export type DiagramGroup = { id: string; label: string; x: number; y: number; w: number; h: number };
export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  async?: true;
  fromSide?: DiagramSide;
  toSide?: DiagramSide;
  fromAt?: number;
  toAt?: number;
  via?: [number, number][];
  bend?: number;
  labelAt?: [number, number];
};
export type SystemDiagram = {
  width: number;
  height: number;
  groups: DiagramGroup[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};
export type SystemDesign = {
  overview: string;
  diagram: SystemDiagram;
  flows?: { name: string; steps: string[] }[];
  decisions: { title: string; detail: string }[];
};

export type Project = {
  title: string;
  slug: string;
  maturity: ProjectMaturity;
  demo: DemoAvailability;
  summary: string;
  tagline: string;
  // 1200x750 screenshot of the project's own home page, shown on the home page cards.
  previewImage?: string;
  // ISO date the preview image was captured.
  previewImageDate?: string;
  // Extra real product screenshots shown after the home page in the case-study gallery.
  screenshots?: { src: string; width: number; height: number; caption: string; alt: string; date?: string }[];
  // A recorded walkthrough, used as the archived demo while a live demo is paused. Chapter times were checked against the video's frames.
  demoVideo?: {
    src: string;
    poster: string;
    width: number;
    height: number;
    duration: string; // ISO 8601, for JSON-LD
    durationLabel: string;
    sizeLabel: string; // download size shown before loading, e.g. 7.4 MB
    // WebVTT captions in public/, transcribed with Whisper and checked line by line against the recording.
    captions?: { src: string; srclang: string; label: string };
    date: string; // ISO date it was recorded
    caption: string;
    sourceUrl: string; // Original file in the project's repository
    chapters: { start: number; label: string }[]; // Start in seconds
  };
  systemDesign?: SystemDesign;
  proofPoint?: string;
  // The owner's own role and the parts they built, in their words. Leave unset rather than guess.
  contribution?: { role: string; points: string[] };
  results?: ProjectResults;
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


export type Publication = {
  title: string;
  slug: string;
  type: "Research paper" | "Article" | "Technical note" | "Experiment";
  date: string;
  summary: string;
  topics: string[];
  url?: string;
  codeUrl?: string;
  authors?: string[];
  venue?: string;
  status?: string;
  abstract?: string;
  // The owner's own role and the parts they built, in their words. Leave unset rather than guess.
  contribution?: { role: string; points: string[] };
  results?: ProjectResults;
  method?: string[];
  limitations?: string[];
  figures?: { src: string; width: number; height: number; caption: string; alt: string }[];
  citation?: string;
};

export const publicationTypes = [
  { key: "Research paper", label: "Research papers" },
  { key: "Article", label: "Articles" },
  { key: "Technical note", label: "Technical notes" },
  { key: "Experiment", label: "Experiments" },
] as const;

export const certificateCategories = ["Awards", "Course completion", "Participation"] as const;
export type CertificateCategory = (typeof certificateCategories)[number];

export const navigation = [
  { name: "Home", href: "/", icon: "home", description: "I study computer science at KIIT and build practical AI systems, data products and full-stack applications. This is my personal engineering library." },
  { name: "About", href: "/about/", icon: "user", description: "Learn about Sohan Mandal’s education, engineering skills, achievements and recent GitHub activity." },
  { name: "Now", href: "/now/", icon: "clock", description: "See what Sohan Mandal is learning and exploring in AI, data architecture and computer science." },
  { name: "Projects", href: "/projects/", icon: "grid", description: "Software, experiments and systems I have built, individually or with teams." },
  { name: "Publications", href: "/publications/", icon: "file", description: "One library for research papers, technical articles, notes and reproducible findings." },
  { name: "Certifications", href: "/certifications/", icon: "certificate", description: "Certificates, training programmes and hackathon evidence — organized and easy to verify." },
  { name: "Resume", href: "/resume/", icon: "file", description: "A concise professional overview, with the original PDF always available." },
  { name: "Contact", href: "/contact/", icon: "mail", description: "For internships, research collaborations and conversations about engineering." },
] as const;

export const [homeLink, aboutLink, nowLink, projectsLink, publicationsLink, certificationsLink, resumeLink, contactLink] = navigation;

export const projectTabs = [
  { key: "", label: "All projects" },
  { key: "ai-systems", label: projectDomains[0] },
  { key: "data-optimization", label: projectDomains[1] },
  { key: "web-products", label: projectDomains[2] },
  { key: "team", label: "Team" },
  { key: "solo", label: "Solo" },
] as const;

export const siteCopy = {
  skipLink: "Skip to main content",
  introLabel: "Welcome animation",
  skipIntro: "Skip intro",
  homeTitle: "Hey, I’m Sohan.",
  homeMetadataTitle: "Sohan Mandal | Software Engineering Portfolio",
  portfolioMetadataTitle: "Sohan Mandal | Portfolio",
  homeSubtitle: "Engineer, builder & lifelong learner.",
  sidebarTagline: "AI, data & software engineering.",
  mobileWordmark: "sohan16.",
  exploreWork: "Explore projects",
  viewResume: "View resume",
  openResume: "Open full resume",
  resumePreviewAlt: "First page of Sohan Mandal’s resume",
  resumePreviewCaption: "First page of the PDF. Select it to read the full resume.",
  downloadResume: "Download resume",
  downloadPdf: "Download PDF",
  updated: "Updated",
  lastUpdated: "Last updated",
  selectedProjects: "Selected projects",
  featuredLabel: "Featured",
  rightsReserved: "All rights reserved.",
  allProjects: "All projects",
  latestPublication: "Latest publication",
  recentCertifications: "Recent certifications",
  viewAll: "View all",
  introduction: "Introduction",
  connect: "Let’s connect",
  openProfile: "Open profile",
  interestedInWork: "Interested in the work?",
  contactPrompt: "Explore projects and technical evidence before reaching out, or download the resume for a quick overview.",
  copyEmail: "Copy email",
  sendEmail: "Send email",
  openInGmail: "Open in Gmail",
  copied: "Copied!",
  copyFailed: "Copy failed",
  copyFallback: "Copying is unavailable. Select the text instead.",
  github: "GitHub",
  linkedIn: "LinkedIn",
  email: "Email",
  workFilters: "Filter projects",
  workSearch: "Search projects, technologies, problems…",
  workView: "Project view",
  listView: "List",
  galleryView: "Gallery",
  project: "Project",
  maturity: "Maturity",
  demo: "Demo",
  clearFilters: "Clear search and filters",
  resultsCount: (count: number) => count === 1 ? "1 project" : `${count} projects`,
  emptyWork: "No projects match these filters.",
  teamSuffix: " · team",
  conceptGraphic: "Concept graphic",
  previewAlt: (title: string) => `${title} home page screenshot`,
  screenshotCaption: (title: string) => `${title} home page`,
  enlargeScreenshot: (title: string) => `Enlarge ${title} screenshot`,
  enlarge: "Enlarge",
  closeScreenshot: (title: string) => `Close ${title} screenshot`,
  openScreenshot: (caption: string) => `Open screenshot: ${caption}`,
  capturedOn: "Captured",
  tallScreenshotHint: "Scroll to see the whole screenshot.",
  previousScreenshot: "Previous",
  nextScreenshot: "Next",
  screenshotPosition: (i: number, n: number) => `${i} of ${n}`,
  onThisPage: "On this page",
  overview: "Overview",
  myContribution: "My contribution",
  results: "Results",
  asOf: "As of",
  evidence: "Evidence:",
  evidenceCommit: (commit: string) => "commit " + commit.slice(0, 7),
  evidencePinned: "Links point to a fixed commit. Figures are as reported there and were not re-run for this page.",
  lowerIsBetter: "Lower is better.",
  problem: "Problem",
  systemDesign: "System design",
  systemDesignFlows: "How data moves",
  systemDesignDecisions: "Design decisions",
  systemDiagramCaption: "Architecture as built. Solid arrows are requests and writes; dashed arrows run in the background.",
  systemDiagramScrollHint: "Scroll sideways to see the whole diagram.",
  systemDiagramLabel: "System diagram",
  enlargeDiagram: "Enlarge diagram",
  enlargeDiagramFor: (title: string) => `Enlarge ${title} system diagram`,
  downloadSvg: "Download SVG",
  downloadSvgFor: (title: string) => `Download ${title} system diagram as SVG`,
  systemDiagramTitle: (title: string) => `${title} · system diagram`,
  closeDiagram: "Close diagram",
  systemDiagramComponents: "Components",
  systemDiagramConnections: "Connections",
  diagramTextVersion: "Text version of this diagram",
  systemDiagramLegend: {
    client: "Client",
    service: "Service",
    worker: "Worker or agent",
    store: "Data store",
    queue: "Queue",
    external: "External service",
    call: "Request or write",
    async: "Background",
    dormant: "Built, switched off",
  },
  features: "Key features",
  relatedWork: "Related work",
  team: "Team",
  sourceCode: "Source code",
  sourceNotPublished: "Source not published",
  liveWebsite: "Live website",
  liveWebsitePaused: (pausedLabel: string) => `Live website (${pausedLabel.charAt(0).toLowerCase()}${pausedLabel.slice(1)})`,
  liveDemo: "Live demo",
  liveDemoPaused: (pausedLabel: string) => `Live demo (${pausedLabel.charAt(0).toLowerCase()}${pausedLabel.slice(1)})`,
  demoVideo: "Demo video",
  watchRecordedDemo: (duration: string) => `Watch the recorded demo (${duration})`,
  demoVideoName: (title: string) => `${title} demo`,
  videoChapters: "Chapters",
  videoRecorded: "Recorded",
  videoNoCaptions: "Narrated. Captions aren’t available yet; the chapters summarise each part.",
  videoCaptionsNote: "Narrated, with English captions (switch them off with CC in the player).",
  videoTranscript: "Read the transcript",
  videoSource: "Original video on GitHub",
  playDemo: (title: string, duration: string, size: string) => `Play the ${title} demo (${duration}, ${size} download)`,
  playDemoShort: "Play demo",
  videoLoading: (percent: number | null) => percent === null ? "Loading video…" : `Loading video… ${percent}%`,
  videoLoadError: "The video couldn’t load here.",
  videoDownloadFile: (size: string) => `Download the MP4 (${size})`,
  demoAvailable: "Demo available",
  demoPaused: (pausedLabel: string) => `Demo ${pausedLabel.charAt(0).toLowerCase()}${pausedLabel.slice(1)}`,
  demoPrivate: "Demo private",
  demoNotPublished: "Demo not published",
  nextProject: "Next project",
  projectLinkLabel: (label: string, title: string) => `${label} for ${title}`,
  closeProjectDocument: (title: string, label: string) => `Close ${title} ${label.toLowerCase()} viewer`,
  aboutTitle: "About me",
  education: "Education",
  cgpa: "CGPA",
  engineeringSkills: "Engineering skills",
  skillsInPractice: "Where these skills show up",
  skillsInPracticeNote: "Each linked case study names the tool in its system design or overview.",
  interestsAndLearning: "Interests & learning",
  areasOfInterest: "Areas of interest",
  currentlyLearning: "Currently learning",
  achievements: "Achievements",
  githubActivity: {
    heading: "GitHub activity",
    repositoryCount: (count: number) => `${count} public repositories`,
    profile: "View profile",
    fallback: "View my open-source work and recent activity directly on GitHub.",
    noDescription: "No description provided.",
    recentRepositories: "Recent repositories",
    lastUpdated: "Last updated",
    contributions: "Contributions",
    contributionTotal: (total: number) => `${total.toLocaleString("en-US")} contributions in the last year`,
    contributionDay: (count: number | null, date: string) =>
      count === null ? date : `${count === 0 ? "No" : count} contribution${count === 1 ? "" : "s"} on ${date}`,
    weekdayLabels: ["", "Mon", "", "Wed", "", "Fri", ""],
    less: "Less",
    more: "More",
  },
  nowTitle: "What I’m focusing on",
  recentWork: "Recent work",
  currentFocus: "Current focus",
  currentInterest: "Current interest",
  lookingAhead: "Looking ahead",
  publicationSearch: "Search publications, authors, topics…",
  publicationFilters: "Filter publications",
  readPaper: "Read paper (PDF)",
  allPublications: "All publications",
  copyCitation: "Copy citation",
  abstract: "Abstract",
  method: "Method",
  figures: "Figures",
  limitations: "Limitations",
  topics: "Topics",
  enlargeFigure: (caption: string) => `Enlarge ${caption}`,
  closeFigure: "Close figure",
  viewCode: "View code",
  newestFirst: "Newest first",
  all: "All",
  noPublications: "No publications listed yet.",
  publicationEmptyDetail: "When work is ready to share, it will appear here with its type, date, abstract or summary, topic tags and links to the original material.",
  noFilteredPublications: "No publications match these filters.",
  researchInterests: "Research & writing interests",
  interest: "Interest",
  certificateFilters: "Filter certifications",
  allCertificates: "All certificates",
  certificateCount: (count: number) => count === 1 ? "1 certificate" : `${count} certificates`,
  certificate: "Certificate",
  preview: "Preview",
  download: "Download",
  verify: "Verify",
  close: "Close",
  escape: "Esc",
  documentActions: "Document actions",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  downloadOriginal: "Download original",
  verifyCertificate: "Verify certificate",
  certificateIdLabel: "Certificate ID",
  copyId: "Copy ID",
  copyCertificateId: (title: string) => `Copy certificate ID for ${title}`,
  verifyWithId: "Verify with ID",
  openVerificationPage: "Open verification page",
  verificationLookupNote: "The issuer checks certificates by ID. Copy the ID above and paste it into the verification form on the page that opens.",
  noOnlineVerification: "No online verification",
  certificateVariants: "Certificate variants",
  variant: (label: string) => `${label} variant`,
  openNewTab: "Open in new tab",
  resumeViewerTitle: (name: string) => `Resume – ${name}`,
  closeCertificateViewer: (title: string) => `Close certificate viewer for ${title}`,
  closeResumeViewer: "Close resume viewer",
  technicalSkills: "Technical skills",
  getInTouch: "Get in touch",
  resumeContact: "For internships, research opportunities and engineering collaborations.",
  pageNotFound: "Page not found",
  notFoundMetadataTitle: "Page Not Found | Sohan Mandal",
  missingPage: "The page you are looking for doesn't exist or has been moved.",
  searchTheSite: "Search the site",
  search: "Search",
  searchAnything: "Search anything",
  shortcut: "Ctrl K",
  macShortcut: "⌘K",
  siteNavigation: "Site navigation",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  searchPlaceholder: "Search anything",
  searchGroups: ["Pages", "Projects", "Certifications", "Publications", "Skills", "Actions"],
  siteSearch: "Site search",
  searchResults: "Search results",
  noSearchResults: (query: string) => `No results for “${query}”.`,
  noMatchingPublications: "No matching publications",
  paletteInstructions: ["Up / Down navigate", "Enter open", "Esc close"],
  downloadResumeAction: "Download resume",
  emailAction: "Email Sohan",
  copyEmailAction: "Copy email address",
  githubAction: "GitHub profile",
  linkedinAction: "LinkedIn profile",
} as const;

export const portfolioData = {
  personal: {
    name: "Sohan Mandal",
    siteUrl: "https://sohan16.com",
    email: "sohanmandal1611@gmail.com",
    phone: "+91 9830322351",
    github: "https://github.com/sohan1611",
    linkedin: "https://www.linkedin.com/in/sohanm16",
    resumeUrl: "/resume/Sohan_Mandal_Resume.pdf",
    // Rendered from the PDF by scripts/render-pdf-previews.py; regenerate when the PDF changes.
    resumePreview: { file: "/resume/resume-preview.webp", width: 1275, height: 1650 },
    availability: "Open to internship opportunities",
    resumeUpdated: "2026-11-22",
  },

  // Home introduction: who I am, what I'm doing now and what I'm looking for, in one short
  // paragraph (the owner asked for no labelled rows).
  home: {
    lead: "I’m a B.Tech Computer Science student at KIIT University, graduating in 2028. I build practical AI systems, data products and full-stack applications, and I care about software that is useful and explainable. Right now I’m running Aspirova, a live index of student opportunities crawled daily from company career pages, while learning how to make agentic workflows reliable. My projects span multi-agent diagnosis, adaptive tutoring, forecasting and route planning; NetCoop AI, built in 24 hours, earned a Certificate of Merit at the Tech Zephyr 4.0 Agentic AI Hackathon Grand Finale, IIT Bhubaneswar. I’m looking for internships and research collaborations in AI and data engineering.",
  },

  about: {
    intro: "Computer science student, engineer and lifelong learner.",
    content: "I study computer science and engineering at KIIT and enjoy building useful, explainable systems at the intersection of AI, data and software engineering.",
  },
  education: [
    {
      institution: "KIIT University",
      degree: "B.Tech CSE",
      fullDegree: "B.Tech Computer Science & Engineering",
      discipline: "Computer Science & Engineering",
      duration: "2024–2028",
      cgpa: "8.75",
    },
  ],
  // The previous site's eight skill cards, restored at the owner's request (2026-12-05), plus
  // Node.js and Antigravity from the resume. Names with a brand mark are mapped in
  // components/sections/EngineeringSkills.tsx; any other name shows as a plain chip.
  skillGroups: {
    "Programming languages": ["Python", "TypeScript", "JavaScript", "Java", "C", "SQL"],
    "Frameworks & libraries": ["Next.js", "React", "Node.js", "Express.js", "FastAPI", "Tailwind CSS", "LangGraph", "Streamlit", "Pydantic", "pandas", "NumPy", "scikit-learn", "NetworkX", "OR-Tools", "MapLibre GL"],
    "Databases & ORM": ["PostgreSQL", "Supabase", "Neon", "pgvector", "Redis", "ChromaDB", "DuckDB", "Prisma ORM", "SQLAlchemy", "Alembic"],
    "AI & APIs": ["OpenAI API", "Gemini API", "Groq API", "LangChain", "Model Context Protocol", "Serper API", "Vector Embeddings", "Semantic Search"],
    "Authentication & integrations": ["Google OAuth", "Resend", "Razorpay", "Stripe", "Telegram Bot API"],
    "Cloud & deployment": ["Vercel", "Render", "Cloudflare", "Cloudflare R2", "DigitalOcean", "Railway", "Google Cloud Run", "Upstash"],
    "Engineering tools": ["Git", "GitHub", "GitHub Actions", "Docker", "Pytest", "Vitest", "Playwright", "Sentry"],
    "AI-assisted development": ["Claude Code", "OpenAI Codex", "Antigravity", "AI-Augmented Engineering", "Rapid Prototyping", "Workflow Automation"],
  },
  // Selected skills and the case studies that name them in their system design, overview or features.
  // Only list a project whose page actually names the tool; re-check when a case study changes.
  skillsInPractice: [
    { skill: "FastAPI", projects: ["aspirova", "netcoop-ai", "cogniflow", "optivoyage", "apex-intel", "sentineliq"] },
    { skill: "Next.js", projects: ["aspirova", "cogniflow", "agamani", "apex-intel", "sentineliq", "reality-drift"] },
    { skill: "React", projects: ["optivoyage"] },
    { skill: "PostgreSQL", projects: ["aspirova", "optivoyage", "apex-intel", "reality-drift"] },
    { skill: "Supabase", projects: ["aspirova", "agamani"] },
    { skill: "LangGraph", projects: ["cogniflow"] },
    { skill: "Model Context Protocol", projects: ["netcoop-ai"] },
    { skill: "Gemini API", projects: ["netcoop-ai", "apex-intel", "sentineliq", "reality-drift"] },
    { skill: "DuckDB", projects: ["optivoyage"] },
    { skill: "Prisma ORM", projects: ["reality-drift"] },
    { skill: "MapLibre GL", projects: ["agamani"] },
    { skill: "Docker", projects: ["optivoyage"] },
    { skill: "GitHub Actions", projects: ["aspirova"] },
    { skill: "Cloudflare", projects: ["aspirova"] },
  ] satisfies { skill: string; projects: Project["slug"][] }[],
  // The previous site's "Interests & Learning" cards.
  interests: ["Artificial Intelligence", "Data Architecture", "Cybersecurity", "Finance", "AI-Assisted Full Stack Development"],
  currentlyLearning: ["Data Structures & Algorithms (DSA)", "Data Architecture", "Artificial Intelligence", "Generative AI", "Cybersecurity", "AI-Assisted Full Stack Development"],
  aboutAchievements: [
    {
      title: "Certificate of Merit — Agentic AI Hackathon Grand Finale, Tech Zephyr 4.0, IIT Bhubaneswar (NetCoop AI, built in 24 hours)",
      href: certificationsLink.href,
    },
    {
      title: "Grand Finale qualification — Tech Zephyr 4.0 qualifying round with CogniFlow",
      href: "/projects/cogniflow/",
    },
  ],
  now: {
    intro: "A living page about what I'm learning, building and exploring next.",
    updated: "2026-12-10",
    recent: [
      {
        title: "Pedestrian-aware traffic signal control paper",
        detail: "Accepted and presented at a conference with five co-authors; not yet published.",
        href: "/publications/pedestrian-aware-traffic-signal-control-ml-fpga/",
        date: "2026-11-23",
      },
    ],
    focus: [
      { title: "Practical AI applications", detail: "Reliable agentic workflows and evaluation." },
      { title: "Data architecture", detail: "Data modelling, pipelines and infrastructure." },
      { title: "Computer science fundamentals", detail: "Algorithms, cybersecurity and systems knowledge." },
    ],
    lookingAhead: "More research papers and experiments will be added to Publications as they become shareable.",
  },
  publications: [
    {
      title: "Safety-Preserving Pedestrian-Aware Traffic Signal Control using Machine Learning and FPGA",
      slug: "pedestrian-aware-traffic-signal-control-ml-fpga",
      type: "Research paper",
      date: "2026-11-23",
      authors: [
        "Ahan Bhattacharjee",
        "Ariv Bhattacharya",
        "Sohan Mandal",
        "Aradhya Biswas",
        "Swapneel Dutta",
        "Pravin Kumar Samanta",
      ],
      summary: "A team paper proposing an FPGA-based adaptive traffic signal controller in Verilog HDL. FMCW radar or camera sensing detects waiting pedestrians and vehicle queues, a reinforcement learning agent tunes green time and offsets, and a fuzzy-rule safety layer checks every decision before it reaches the signals. In simulation (SUMO traffic scenarios, with the Verilog design synthesised and verified in Vivado) it cut average pedestrian waiting time from 34.2 s (fixed-time) to 12.6 s with zero safety violations, compared against fixed-time, max-pressure and RL-only controllers.",
      topics: ["Reinforcement learning", "Fuzzy logic", "FPGA", "Verilog HDL", "FMCW radar", "Traffic signal control", "SUMO"],
      url: "/papers/pedestrian-aware-traffic-signal-control-ml-fpga.pdf",
      status: "Accepted and presented at a conference · not yet published",
      abstract: "The paper proposes an FPGA-based adaptive traffic signal controller written in Verilog HDL. FMCW radar or camera sensors detect waiting pedestrians and estimate vehicle queues. A reinforcement learning agent adjusts green time and signal offsets, and a fuzzy-logic safety layer checks and corrects every decision before it reaches the signals, enforcing minimum green time, pedestrian crossing time and safe phase transitions. The hardware is organised into modules for sensor processing, traffic estimation, pedestrian phases, fuzzy-rule evaluation, timing control and signal generation.",
      results: {
        kind: "comparison",
        metric: "Average pedestrian waiting time",
        unit: "s",
        lowerIsBetter: true,
        bars: [
          { label: "Fixed-time controller", value: 34.2 },
          { label: "Proposed hybrid controller", value: 12.6 },
        ],
        note: "Reported in the paper from simulation: about 63.1% lower. Not independently reproduced. The RL-only controller occasionally violated pedestrian safety constraints; the hybrid controller kept zero violations in the tested scenarios.",
      },
      method: [
        "Traffic behaviour and all controller comparisons simulated in SUMO.",
        "Signal logic written in Verilog HDL as a four-state machine (Green, Yellow, Walk, Blink), then synthesised, RTL-verified and timing-analysed in Vivado, with a testbench simulation (Fig. 3).",
        "Compared against fixed-time, max-pressure, pedestrian-aware max-pressure and RL-only controllers without a safety layer.",
        "The RL agent uses two hidden layers of 256 units.",
        "The controller minimises a weighted cost of vehicle delay, pedestrian delay and a safety-violation penalty.",
      ],
      limitations: [
        "Results come from simulation. The paper reports synthesis and RTL simulation of the controller, not a run on a physical FPGA board or at a real intersection.",
        "Prototype sensors are noisy, and camera sensing raises privacy concerns.",
      ],
      figures: [
        { src: "/papers/figures/pedestrian-signal-fig1-flowchart.webp", width: 960, height: 664, caption: "Fig. 1 · Flow of the architecture: sensor model, state estimator, fuzzy safety layer, RL agent, signal actuation.", alt: "Flowchart with five stacked stages from the hybrid sensor model to signal actuation" },
        { src: "/papers/figures/pedestrian-signal-fig2-rtl-schematic.webp", width: 662, height: 347, caption: "Fig. 2 · RTL schematic of the Verilog controller.", alt: "Register-transfer-level schematic of the controller's timer, state register and output multiplexers" },
        { src: "/papers/figures/pedestrian-signal-fig3-testbench-waveform.webp", width: 698, height: 387, caption: "Fig. 3 · Testbench waveform over 1,000 ns: clock, reset, north–south and east–west signal states and the pedestrian request.", alt: "Simulation waveform showing clk, rst, NS, EW and ped signals from 0 to 1,000 ns" },
        { src: "/papers/figures/pedestrian-signal-fig4-signal-states.webp", width: 576, height: 368, caption: "Fig. 4 · Controller inputs, states and outputs: clk, rst and ped_request in; green, yellow, walk and blink states; traffic, walk and dont_walk out.", alt: "Block diagram of the controller state machine with its inputs, four states and outputs" },
      ],
      citation: "A. Bhattacharjee, A. Bhattacharya, S. Mandal, A. Biswas, S. Dutta and P. K. Samanta, “Safety-Preserving Pedestrian-Aware Traffic Signal Control using Machine Learning and FPGA,” conference paper, accepted and presented, 2026; not yet published.",
    },
  ] as Publication[],
  publicationInterests: [
    { title: "Agentic AI", detail: "Multi-agent collaboration, evaluation and reliability" },
    { title: "Data engineering", detail: "Data quality, retrieval systems and scalable pipelines" },
    { title: "Applied optimization", detail: "Forecasting, decision systems and explainability" },
  ],
  resumeSkills: "Python, TypeScript, SQL, AI workflows, data pipelines",
  githubRepoDescriptions: {
    aspirova: "Opportunity almanac indexing internships, jobs, fellowships, and research programmes from across the web.",
    "reality-drift": "AI-powered life pattern simulator for habit analysis and behavioral forecasting.",
    "apex-intel": "Autonomous multi-agent due diligence platform for startup evaluation and investment analysis.",
    sentineliq: "Financial forensics engine to detect potential fraud, inconsistencies, and governance risks.",
  } as Record<string, string>,
  // Temporary: the live demos hosted on Vercel are paused until January 2, 2027. Delete this
  // notice after updating each affected project's demo availability.
  liveDemoNotice: {
    heading: "Some live demos are temporarily offline",
    message: "Projects deployed on Vercel are paused because of an account issue and are expected back on January 2, 2027. Aspirova is not affected and remains live. Browse the published project repositories on GitHub.",
    linkLabel: "Browse all repositories on GitHub",
    pausedLabel: "Paused, expected back Jan 2",
  },
  projects: [
    {
      title: "Aspirova",
      slug: "aspirova",
      previewImage: "/project-previews/aspirova.webp",
      previewImageDate: "2026-12-05",
      screenshots: [
        { src: "/project-screens/aspirova-search.webp", date: "2026-12-10", width: 1440, height: 900, caption: "Searching internships for “machine learning”: filters, location and best matches", alt: "Aspirova internships page with a machine learning search, filter chips and matching listings" },
        { src: "/project-screens/aspirova-calendar.webp", date: "2026-12-10", width: 1440, height: 900, caption: "Hiring calendar: official and tentative registration windows, with programmes open now", alt: "Aspirova hiring calendar with category filters and cards for programmes closing soon" },
        { src: "/project-screens/aspirova-listing.webp", date: "2026-12-10", width: 1440, height: 900, caption: "A listing links back to the employer’s own careers page, with its source and verification shown", alt: "Aspirova listing page for an Apple machine learning internship with an Apply at the source button" },
      ],
      tagline: "Career intelligence · opportunity discovery",
      systemDesign: {
        overview: "A modular monolith with a hard split between a batch write path on free scheduled compute and a cached read path on one small always-on API. Postgres is the store, the search index and the email queue, so no heavy work ever runs inside a user’s request.",
        diagram: {
          width: 740,
          height: 632,
          groups: [
            { id: "g-sources", label: "Source crawlers", x: 4, y: 76, w: 160, h: 324 },
            { id: "g-write", label: "Write path · cron", x: 188, y: 76, w: 160, h: 418 },
            { id: "g-read", label: "Read path", x: 576, y: 76, w: 160, h: 324 },
            { id: "g-out", label: "Delivery & ops", x: 188, y: 518, w: 548, h: 106 },
          ],
          nodes: [
            { id: "browser", label: "Student browser", kind: "client", x: 584, y: 16 },
            { id: "ats", label: "ATS boards", sub: ["Greenhouse, Lever,", "Ashby, Workday"], kind: "external", x: 12, y: 104 },
            { id: "agg", label: "Aggregators", sub: ["Unstop, Devpost,", "Devfolio and", "remote-job boards"], kind: "external", x: 12, y: 208 },
            { id: "pub", label: "Public & curated", sub: ["ISRO, DRDO, MeitY,", "GitHub lists"], kind: "external", x: 12, y: 312 },
            { id: "adapters", label: "Source adapters", sub: ["concurrent fetch,", "isolated failures"], kind: "worker", x: 196, y: 104 },
            { id: "ingest", label: "Ingest & dedup", sub: ["trigram ≥ 0.90 +", "same location"], kind: "worker", x: 196, y: 208 },
            { id: "life", label: "Lifecycle", sub: ["retire, liveness,", "enrich skills, pay"], kind: "worker", x: 196, y: 312 },
            { id: "notify", label: "Notifications", sub: ["digests, alerts,", "Telegram posts"], kind: "worker", x: 196, y: 416 },
            { id: "pg", label: "Postgres 17", sub: ["DigitalOcean, SGP", "", "canonical listings", "+ provenance", "tsvector + pg_trgm", "pgvector (off)"], kind: "store", x: 400, y: 104, h: 262 },
            { id: "outbox", label: "Email outbox", sub: ["Postgres table,", "leased sends"], kind: "queue", x: 400, y: 416 },
            { id: "next", label: "Next.js", sub: ["Cloudflare Workers,", "ISR pages in R2"], kind: "service", x: 584, y: 104 },
            { id: "api", label: "FastAPI", sub: ["Render, 512 MB", "L1 cache, fail-open", "rate limits"], kind: "service", x: 584, y: 208 },
            { id: "supa", label: "Supabase", sub: ["auth and résumé", "storage"], kind: "external", x: 584, y: 320 },
            { id: "tg", label: "Telegram", sub: ["channel posts +", "Google Indexing API"], kind: "external", x: 196, y: 546 },
            { id: "resend", label: "Resend", sub: ["digest and alert", "email"], kind: "external", x: 400, y: 546 },
            { id: "r2", label: "Cloudflare R2", sub: ["nightly backups,", "restore drill"], kind: "external", x: 584, y: 546 },
          ],
          edges: [
            { from: "g-sources", to: "adapters", fromAt: 63 },
            { from: "adapters", to: "ingest", label: "raw listings" },
            { from: "ingest", to: "pg", toAt: 139, label: "upsert" },
            { from: "life", to: "pg", toAt: 243, label: "update" },
            { from: "notify", to: "outbox", label: "enqueue" },
            { from: "outbox", to: "resend", label: "leased send" },
            { from: "notify", to: "tg", fromAt: 124, toAt: 124, label: "daily posts" },
            { from: "adapters", to: "next", fromSide: "top", fromAt: 132, toSide: "left", toAt: 28, via: [[328, 62], [560, 62], [560, 132]], label: "revalidate changed pages", async: true },
            { from: "browser", to: "next", label: "HTTPS", labelAt: [656, 68] },
            { from: "next", to: "api", label: "REST" },
            { from: "api", to: "pg", fromAt: 42, toAt: 146, label: "SQL" },
            { from: "api", to: "supa", label: "verify JWT" },
            { from: "pg", to: "r2", fromSide: "right", fromAt: 230, toSide: "left", via: [[560, 334], [560, 581]], async: true },
          ],
        },
        flows: [
          { name: "Daily ingestion", steps: ["Cron at 01:19 UTC", "Fetch boards and feeds", "Store raw listings", "Dedup to canonical", "Retire and liveness checks", "Revalidate changed pages", "Instant alerts"] },
          { name: "Reading a listing", steps: ["Browser", "Cloudflare edge (cached HTML)", "FastAPI", "In-process cache", "Postgres full-text query", "JSON"] },
          { name: "Keeping pages fresh", steps: ["Crawl compares nine rendered fields", "Batch of changed slugs", "Signed revalidate call", "Worker regenerates only those pages"] },
        ],
        decisions: [
          { title: "The write path never shares a request with the read path", detail: "Crawling, dedup and enrichment run on free scheduled GitHub Actions compute. The paid API instance only serves cached reads and never runs a crawl or a headless browser." },
          { title: "One Postgres does four jobs", detail: "Relational store, full-text search, vector index and email queue. Elasticsearch, Pinecone and a message broker each wait for a measured trigger instead of being added up front." },
          { title: "False splits over false merges", detail: "The 0.90 trigram threshold was measured on real titles, and location must agree: GitLab posts ten genuinely different “Senior Solutions Architect” roles that title-only matching collapsed into one." },
          { title: "Absence is evidence only when the crawl could have seen the listing", detail: "Only sources that enumerate their full inventory may retire listings on absence, behind a 50% coverage guard — added after a rolling-window feed wrongly closed about 2,000 live jobs, all 1,981 of which were reopened." },
          { title: "Regenerate pages on visible change, not on a timer", detail: "Comparing the nine rendered fields instead of the raw payload hash cut false regenerations from 31% to 12% of listings per crawl; the earlier cost spike came from a 60-second fetch window silently capping a 7-day page cache." },
          { title: "Best-effort dependencies fail open", detail: "When Upstash hit its 500,000-request cap, every cache call failed quietly and all traffic fell through to Postgres. An in-process first cache tier now serves hits with no network call." },
          { title: "AI is a seam, not a dependency", detail: "A single AI client with a daily spend cap backs embeddings and generation, but stays off until it pays for itself. Deterministic summaries are tagged by provenance so AI output can replace them later." },
        ],
      },
      maturity: "Production",
      demo: "Available",
      featured: true,
      domains: ["Web products", "Data & optimization"],
      summary: "One searchable index of student opportunities, crawled daily from company career pages.",
      proofPoint: "57,000+ open opportunities across 5,100+ companies (10 Dec 2026)",
      results: {
        kind: "stats",
        items: [
          { value: "57,000+", label: "open opportunities" },
          { value: "5,100+", label: "companies" },
          { value: "18", label: "sources" },
        ],
        asOf: "2026-12-10",
        note: "Rounded down from aspirova.org on 10 Dec 2026: 57,331 open listings, 5,125 companies with open listings and 18 sources. The site refreshes these counts daily, so live numbers will differ.",
        evidence: [{ label: "Live counts on aspirova.org", url: "https://www.aspirova.org" }],
      },
      problemStatement: "Student opportunities — internships, fellowships, research programmes and competitions — are scattered across hundreds of separate company career pages, so the ones that matter are easy to miss entirely.",
      solution: "Built an opportunity almanac that crawls company ATS endpoints daily and indexes every listing into one searchable platform, linking each application back to its original source.",
      keyFeatures: [
        "Automated daily crawlers across 18 sources",
        "Postgres full-text search with a typo-tolerant trigram fallback",
        "Daily digests plus company, closing-soon and saved-search email alerts",
        "Human-verified recurring programmes and fellowships"
      ],
      technologies: ["Career Intelligence", "Full-Text Search", "Data Aggregation"],
      githubUrl: "https://github.com/sohan1611/Aspirova",
      liveUrl: "https://www.aspirova.org",
      docs: [
        { label: "Technical Docs", url: "/docs/aspirova-technical-overview.pdf" }
      ],
    },
    {
      title: "NetCoop AI",
      slug: "netcoop-ai",
      previewImage: "/project-previews/netcoop-ai.webp",
      screenshots: [
        {
          src: "/project-screens/netcoop-ai-console.webp",
          date: "2026-10-31",
          width: 1280,
          height: 2300,
          caption: "Live console after a congestion run: agent pipeline, unified report and the agents’ message bus",
          alt: "NetCoop AI console with the five-agent pipeline, a diagnostic report concluding link congestion on CORE_RTR_01 at 94% confidence, evidence tiles, the telemetry table, hypotheses, corrective actions and the inter-agent message log",
        },
        {
          src: "/project-screens/netcoop-ai-report.webp",
          date: "2026-10-31",
          width: 1555,
          height: 990,
          caption: "The same congestion run exported with Print / Save PDF",
          alt: "Two pages of the exported NetCoop AI root-cause report: root cause, limitations, affected device, evidence, telemetry table, hypothesis confidence and recommended corrective actions",
        },
      ],
      demoVideo: {
        src: "/project-media/netcoop-ai-demo.mp4",
        poster: "/project-media/netcoop-ai-demo-poster.webp",
        width: 1280,
        height: 720,
        duration: "PT4M48S",
        durationLabel: "4:48",
        sizeLabel: "7.4 MB",
        captions: { src: "/project-media/netcoop-ai-demo.en.vtt", srclang: "en", label: "English" },
        date: "2026-11-01",
        caption: "Narrated walkthrough of the live console, recorded while the demo was online",
        sourceUrl: "https://github.com/sohan1611/NetCoop-AI/blob/685145e032becfb073cc5f0ac6a6d06343705a7a/docs/demo/NetCoop-AI-demo.mp4",
        chapters: [
          { start: 0, label: "Architecture in the README" },
          { start: 27, label: "Congestion run on the live console" },
          { start: 60, label: "Diagnostic report: root cause, evidence and hypotheses" },
          { start: 110, label: "Topology view" },
          { start: 130, label: "Renamed fields and units are still diagnosed" },
          { start: 170, label: "Malformed JSON is rejected with a reason" },
          { start: 180, label: "DNS failure with the infrastructure agent forced to fail" },
          { start: 220, label: "Insufficient evidence instead of a guess" },
          { start: 249, label: "16/16 labelled scenarios in the terminal" },
        ],
      },
      tagline: "Multi-agent network diagnosis",
      systemDesign: {
        overview: "An asyncio orchestrator runs a fixed pipeline of specialist agents that talk only through a validating message bus. Diagnosis is rule-based and deterministic: an optional LLM may map unknown fields and write a narrative, but it can never change the cause or the confidence.",
        diagram: {
          width: 740,
          height: 552,
          groups: [],
          nodes: [
            { id: "console", label: "Live console", sub: ["Vercel static UI,", "streams the bus"], kind: "client", x: 12, y: 16 },
            { id: "quar", label: "Quarantine", sub: ["bad values listed,", "never analysed"], kind: "store", x: 204, y: 16, h: 78 },
            { id: "ext", label: "Other agents", sub: ["call its tools", "over MCP"], kind: "external", x: 588, y: 16 },
            { id: "api", label: "FastAPI", sub: ["Render, upload", "≤ 5 MB, run state"], kind: "service", x: 12, y: 128 },
            { id: "norm", label: "Normalizer", sub: ["aliases, units,", "schema upgrades"], kind: "worker", x: 204, y: 128 },
            { id: "mcp", label: "MCP server", sub: ["list_scenarios,", "get_telemetry,", "diagnose"], kind: "service", x: 396, y: 128 },
            { id: "ckpt", label: "Checkpoints", sub: ["state after each", "stage; resumable"], kind: "store", x: 588, y: 128, h: 78 },
            { id: "bus", label: "Validating message bus", sub: ["TASK · FINDING · QUERY · RESPONSE envelopes, schema-checked; 10 s timeout and one retry per agent"], kind: "queue", x: 12, y: 250, w: 716 },
            { id: "perf", label: "Performance", sub: ["latency, jitter,", "loss vs baselines"], kind: "worker", x: 12, y: 345 },
            { id: "infra", label: "Infrastructure", sub: ["CPU, memory,", "interface errors"], kind: "worker", x: 204, y: 345 },
            { id: "conn", label: "Connectivity", sub: ["networkx topology,", "blast radius, DNS"], kind: "worker", x: 396, y: 345 },
            { id: "corr", label: "Correlator", sub: ["scores hypotheses,", "≤ 2 query rounds"], kind: "worker", x: 588, y: 345 },
            { id: "remed", label: "Simulated fix", sub: ["patch a copy,", "re-diagnose,", "verified true/false"], kind: "service", x: 396, y: 455 },
            { id: "rep", label: "Reporter", sub: ["JSON + Markdown,", "playbook actions,", "LLM text advisory"], kind: "worker", x: 588, y: 455 },
          ],
          edges: [
            { from: "console", to: "api", fromSide: "bottom", fromAt: 45, toSide: "top", toAt: 45, label: "upload" },
            { from: "api", to: "console", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 100, label: "SSE" },
            { from: "ext", to: "mcp", label: "MCP tools" },
            { from: "mcp", to: "norm", fromAt: 35, toAt: 35 },
            { from: "api", to: "norm", label: "raw" },
            { from: "norm", to: "quar", label: "reject" },
            { from: "norm", to: "bus", fromSide: "bottom", fromAt: 70, toSide: "top", toAt: 262, label: "TASK" },
            { from: "bus", to: "api", fromSide: "top", fromAt: 95, toSide: "bottom", toAt: 95, label: "stream" },
            { from: "bus", to: "ckpt", fromSide: "top", fromAt: 646, toSide: "bottom", label: "each stage" },
            { from: "bus", to: "perf", fromSide: "bottom", fromAt: 33, toSide: "top", toAt: 45, label: "TASK" },
            { from: "perf", to: "bus", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 100, label: "FINDING" },
            { from: "bus", to: "infra", fromSide: "bottom", fromAt: 237, toSide: "top", toAt: 45 },
            { from: "infra", to: "bus", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 292 },
            { from: "bus", to: "conn", fromSide: "bottom", fromAt: 429, toSide: "top", toAt: 45 },
            { from: "conn", to: "bus", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 484 },
            { from: "bus", to: "corr", fromSide: "bottom", fromAt: 621, toSide: "top", toAt: 45, label: "FINDING" },
            { from: "corr", to: "bus", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 676, label: "QUERY" },
            { from: "corr", to: "rep", label: "scored" },
            { from: "rep", to: "remed" },
            { from: "remed", to: "bus", fromSide: "left", fromAt: 15, toSide: "bottom", toAt: 358, via: [[370, 470]], label: "re-diagnose", labelAt: [370, 435] },
          ],
        },
        flows: [
          { name: "Diagnosis run", steps: ["Upload telemetry", "Normalise and quarantine", "TASK to three agents", "FINDING messages", "Correlator scores hypotheses", "QUERY / RESPONSE if unsure", "Report"] },
          { name: "Degraded run", steps: ["Agent misses its 10 s timeout", "One retry", "Skipped and recorded as a limitation", "Correlator uses the remaining findings", "Valid report or insufficient evidence"] },
          { name: "Simulated fix", steps: ["Approve remediation", "Patch a telemetry copy", "Re-diagnose", "verified: true / false"] },
        ],
        decisions: [
          { title: "Agents talk only through typed envelopes", detail: "Five message types — TASK, FINDING, QUERY, RESPONSE and ERROR — are pydantic models. An invalid message becomes an ERROR envelope instead of crashing the run, and every envelope is logged so a run can be replayed." },
          { title: "A confidence formula anyone can check", detail: "confidence = match × (0.5 + 0.5 · coverage) × data quality × agreement. Below 0.3 the system answers insufficient evidence rather than naming a cause." },
          { title: "Ask before guessing", detail: "If confidence is under 0.5 or the top two hypotheses are within 0.15, the correlator asks agents to widen the window, check upstream neighbours or pull device detail, up to two rounds." },
          { title: "Bad data is quarantined, not guessed at", detail: "Out-of-range percentages, negative counts, NaN and Infinity, samples outside the collection window and conflicting aliases are listed as limitations instead of being silently repaired." },
          { title: "Every failure still returns a valid report", detail: "Each agent gets a 10-second timeout and one retry. If the correlator or reporter itself fails, the orchestrator builds a degraded insufficient-evidence report from the findings it has." },
          { title: "The LLM is optional and advisory", detail: "Gemini only maps unknown field names and writes a narrative. The whole pipeline runs offline with --no-llm, and the cause and confidence never depend on it." },
          { title: "Bounded for a public demo", detail: "Runs are scoped to a browser session, capped at two concurrent runs and 5 MB uploads, and served by one uvicorn worker because run state lives in memory." },
        ],
      },
      maturity: "Prototype",
      demo: "Temporarily unavailable",
      featured: true,
      domains: ["AI systems"],
      summary: "Specialist agents that agree on one evidence-backed root cause for campus network faults.",
      proofPoint: "524 tests and 16/16 labelled fault scenarios passing",
      results: {
        kind: "stats",
        items: [
          { value: "524", label: "automated tests passing" },
          { value: "16/16", label: "labelled fault scenarios passed" },
        ],
        note: "From the project’s own test suite and labelled fault scenarios.",
        evidence: [
          {
            label: "Test commands and results (README)",
            url: "https://github.com/sohan1611/NetCoop-AI/blob/685145e032becfb073cc5f0ac6a6d06343705a7a/README.md?plain=1#L90-L95",
            revision: { commit: "685145e032becfb073cc5f0ac6a6d06343705a7a", date: "2026-11-13" },
          },
          {
            label: "117-check QA matrix",
            url: "https://github.com/sohan1611/NetCoop-AI/blob/685145e032becfb073cc5f0ac6a6d06343705a7a/docs/qa/TEST_MATRIX.md",
            revision: { commit: "685145e032becfb073cc5f0ac6a6d06343705a7a", date: "2026-11-13" },
          },
        ],
      },
      team: "BloodCoded",
      event: "Built in 24 hours · Agentic AI Hackathon Grand Finale, Tech Zephyr 4.0 · IIT Bhubaneswar",
      problemStatement: "Campus network faults — congestion, weak Wi-Fi, failing interfaces, DNS and DHCP outages — surface as overlapping symptoms in telemetry that arrives incomplete, stale and in inconsistent formats, so alerting tools flag every symptom and nobody names the cause.",
      solution: "Built on-site in 24 hours at the Tech Zephyr 4.0 Grand Finale, IIT Bhubaneswar: specialist agents read the telemetry from different angles, exchange typed messages over a documented protocol, and agree on one evidence-backed root-cause report — or answer insufficient evidence instead of guessing.",
      keyFeatures: [
        "Five specialist agents coordinated over a validating message bus",
        "Interoperable JSON protocol: TASK, FINDING, QUERY, RESPONSE, ERROR",
        "Weighted confidence scoring with an explicit insufficient-evidence verdict",
        "Normalises renamed fields, mixed units and legacy schema versions",
      ],
      technologies: ["Multi-Agent AI", "Network Diagnostics", "Interoperability"],
      githubUrl: "https://github.com/sohan1611/NetCoop-AI",
      liveUrl: "https://netcoop-ai.vercel.app",
    },
    {
      title: "CogniFlow",
      slug: "cogniflow",
      tagline: "Adaptive learning",
      systemDesign: {
        overview: "One LangGraph agent over one coherent state, not a multi-agent swarm. An LLM proposes what to teach next, a deterministic guard decides whether it may, and a Bayesian model of the student decides what the LLM gets to see. Only three of the graph’s eleven nodes call a model.",
        diagram: {
          width: 740,
          height: 456,
          groups: [],
          nodes: [
            { id: "app", label: "Next.js app", sub: ["on Vercel"], kind: "client", x: 12, y: 16, w: 104 },
            { id: "st", label: "Streamlit", sub: ["live replay"], kind: "client", x: 128, y: 16, w: 104 },
            { id: "cli", label: "CLI demo", sub: ["run.py demo"], kind: "client", x: 244, y: 16, w: 104 },
            { id: "engine", label: "LangGraph engine", sub: ["FastAPI on Render · 11 nodes, conditional edges", "halts for the student; any process can resume"], kind: "service", x: 12, y: 112, w: 336 },
            { id: "ckpt", label: "Checkpoints", sub: ["SQLite saver,", "resumable threads"], kind: "store", x: 396, y: 112, h: 78 },
            { id: "llm", label: "Model chain", sub: ["Anthropic + Groq,", "repair, failover,", "replay cache"], kind: "external", x: 588, y: 112 },
            { id: "diag", label: "Diagnose & plan", sub: ["graph traversal:", "skill, level, mode"], kind: "worker", x: 12, y: 240 },
            { id: "gen", label: "Generate", sub: ["problem from cited", "course material"], kind: "worker", x: 204, y: 240 },
            { id: "grade", label: "Grade", sub: ["runs the code on", "hidden test cases"], kind: "worker", x: 396, y: 240 },
            { id: "adapt", label: "Misconceptions", sub: ["rules first, model", "names the rest"], kind: "worker", x: 588, y: 240 },
            { id: "student", label: "Student model", sub: ["BKT per skill,", "prereq DAG, SQLite"], kind: "store", x: 12, y: 352, h: 78 },
            { id: "chroma", label: "Chroma", sub: ["local MiniLM", "embeddings"], kind: "store", x: 204, y: 352, h: 78 },
            { id: "sandbox", label: "Sandbox", sub: ["static allowlist", "before any process"], kind: "service", x: 396, y: 352 },
            { id: "guard", label: "Policy guard", sub: ["8 hard invariants,", "vetoes violations"], kind: "service", x: 588, y: 352 },
          ],
          edges: [
            { from: "app", to: "engine", fromSide: "bottom", toSide: "top", toAt: 52, label: "HTTP" },
            { from: "st", to: "engine", fromSide: "bottom", toSide: "top", toAt: 168, label: "replay" },
            { from: "cli", to: "engine", fromSide: "bottom", toSide: "top", toAt: 284, label: "local" },
            { from: "engine", to: "ckpt", toAt: 35, label: "save" },
            { from: "engine", to: "diag", fromSide: "bottom", fromAt: 70, toSide: "top", toAt: 70, label: "turn" },
            { from: "student", to: "diag", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 100, label: "mastery" },
            { from: "diag", to: "gen", label: "plan" },
            { from: "gen", to: "grade", label: "answer" },
            { from: "grade", to: "adapt", label: "result" },
            { from: "gen", to: "chroma", fromSide: "bottom", fromAt: 72, toSide: "top", toAt: 72, label: "retrieve" },
            { from: "grade", to: "sandbox", label: "run tests" },
            { from: "adapt", to: "guard", label: "proposal" },
            { from: "gen", to: "llm", fromSide: "top", fromAt: 110, toSide: "bottom", toAt: 32, via: [[314, 218], [620, 218]], label: "generate" },
            { from: "adapt", to: "llm", fromSide: "top", fromAt: 100, toSide: "bottom", toAt: 100, label: "classify" },
            { from: "grade", to: "student", fromSide: "left", fromAt: 60, toSide: "bottom", toAt: 70, via: [[372, 300], [372, 446], [82, 446]], label: "update mastery" },
          ],
        },
        flows: [
          { name: "One teaching turn", steps: ["Load mastery", "Diagnose", "Plan action", "Retrieve material", "Generate problem", "Checkpoint and halt", "Student submits", "Execute and grade", "Update mastery", "Guarded adaptation"] },
          { name: "Prerequisite redirect", steps: ["Recursion fails twice", "Misconception implicates functions", "Guard confirms an unmastered prerequisite", "Teach functions", "Reassess", "Return to recursion"] },
          { name: "Infrastructure fault", steps: ["Sandbox or model fails", "Classified as a system fault", "Recover node", "Mastery untouched", "Retry, fail over or deterministic fallback"] },
        ],
        decisions: [
          { title: "The model proposes; the policy guard disposes", detail: "The LLM emits a structured adaptation decision and a deterministic guard validates it — no advancing below 0.6 mastery, no prerequisite detour without a real unmastered prerequisite. The override rate becomes measurable, and the learning path holds even when the model says something odd." },
          { title: "Infrastructure failure can never move mastery", detail: "Student outcomes and system faults are disjoint types, and the mastery updater raises if handed a fault. A timeout counts against the student only if their process actually started; 30 adversarial tests pin this down." },
          { title: "Bayesian Knowledge Tracing over a running score", detail: "BKT models slips and guesses and yields a certainty, so three attempts and thirty at the same mastery are not trusted equally. A fitted-parameter study improved log-likelihood but not AUC, so it was reported and not adopted." },
          { title: "Persistence split by lifetime", detail: "Session state lives in the LangGraph checkpointer, keyed by thread. Mastery is keyed by student and written through immediately, so abandoning or crashing a session never loses learning." },
          { title: "One agent, deliberately", detail: "No multi-agent orchestration and no fuzzy retrieval over rules: prerequisite relations and thresholds must be applied exactly, and splitting one goal across agents would only add coordination failures." },
          { title: "Measured against ablations", detail: "A three-arm study over 80 simulated students with planted gaps compares no prerequisites, rules and the full agent. Adding an evidence gate cut unnecessary detours from 25% to 7.5% of students." },
          { title: "Untrusted code is refused before it runs", detail: "Visitor submissions pass a static allowlist before any process is created, and a canary API key in the parent process proves student code cannot read secrets." },
        ],
      },
      maturity: "Prototype",
      demo: "Temporarily unavailable",
      domains: ["AI systems"],
      summary: "An agentic tutor that traces repeated failure back to the missing prerequisite.",
      proofPoint: "19% fewer attempts to mastery across 80 simulated students",
      results: {
        kind: "stats",
        items: [
          { value: "19%", label: "fewer attempts to mastery" },
          { value: "80", label: "simulated students" },
        ],
        note: "Measured on 80 simulated students with planted prerequisite gaps, not with real students.",
        evidence: [
          {
            label: "Study design and results (README)",
            url: "https://github.com/sohan1611/BloodCoded_Agentic/blob/078612bdd979c16c20fac1527b2df05fe581a093/README.md?plain=1#L167-L187",
            revision: { commit: "078612bdd979c16c20fac1527b2df05fe581a093", date: "2026-09-16" },
          },
          {
            label: "Ablation report",
            url: "https://github.com/sohan1611/BloodCoded_Agentic/blob/078612bdd979c16c20fac1527b2df05fe581a093/docs/ABLATION.md",
            revision: { commit: "078612bdd979c16c20fac1527b2df05fe581a093", date: "2026-09-16" },
          },
        ],
      },
      team: "BloodCoded",
      event: "Qualifying round · Agentic AI Hackathon, Tech Zephyr 4.0 · IIT Bhubaneswar — earned the team a Grand Finale place",
      problemStatement: "When a student fails the same exercise twice, most AI tutors hand them an easier version of it — but the real gap is often a missing prerequisite, so they fail again for the same invisible reason.",
      solution: "Built an agentic tutor that traces repeated failure to its cause: it walks a prerequisite graph using live Bayesian mastery estimates, reassigns its own objective to the weakest unmastered skill, teaches it, then returns to the original goal.",
      keyFeatures: [
        "Prerequisite-aware redirects over a skill dependency graph",
        "Bayesian Knowledge Tracing for live mastery estimates",
        "LLM decisions validated by a deterministic policy guard",
        "Infrastructure faults can never move a student's mastery",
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
      previewImage: "/project-previews/optivoyage.webp",
      tagline: "Forecasting & inventory optimization",
      systemDesign: {
        overview: "Engine first: all data science and optimisation live in a framework-free Python package, and the FastAPI service and React console are thin adapters over it. Everything runs against a seeded market simulator with hidden ground truth, so forecast accuracy and profit are measured, not asserted.",
        diagram: {
          width: 740,
          height: 540,
          groups: [
            { id: "g-data", label: "Data & demand", x: 4, y: 8, w: 732, h: 110 },
            { id: "g-dec", label: "Decisions", x: 4, y: 150, w: 732, h: 125 },
            { id: "g-svc", label: "Service · Docker on Render", x: 188, y: 300, w: 548, h: 227 },
          ],
          nodes: [
            { id: "twin", label: "Market Twin", sub: ["seeded simulator,", "3.13M bookings"], kind: "worker", x: 12, y: 36 },
            { id: "store", label: "Parquet + DuckDB", sub: ["pandera contracts,", "manifests"], kind: "store", x: 204, y: 32, h: 78 },
            { id: "feat", label: "Features", sub: ["point-in-time,", "unconstrained"], kind: "worker", x: 396, y: 36 },
            { id: "fc", label: "Forecast", sub: ["Prophet → LightGBM", "quantile, conformal"], kind: "worker", x: 588, y: 36 },
            { id: "greedy", label: "Fast allocator", sub: ["greedy Lagrangian,", "milliseconds"], kind: "worker", x: 12, y: 178 },
            { id: "plan", label: "Pricing & risk", sub: ["sell price, buy", "week, exposure"], kind: "worker", x: 204, y: 178 },
            { id: "milp", label: "Exact optimizer", sub: ["scenario MILP on", "HiGHS: profit", "minus CVaR"], kind: "worker", x: 396, y: 178 },
            { id: "scen", label: "Scenarios", sub: ["Gaussian copula,", "weeks × places"], kind: "worker", x: 588, y: 178 },
            { id: "console", label: "Console", sub: ["React, Vite,", "ECharts"], kind: "client", x: 12, y: 328 },
            { id: "api", label: "FastAPI", sub: ["typed OpenAPI", "contract"], kind: "service", x: 204, y: 328 },
            { id: "jobs", label: "Job queue", sub: ["bounded, progress", "over SSE"], kind: "queue", x: 396, y: 328 },
            { id: "pg", label: "Postgres", sub: ["Neon, SQLite", "fallback"], kind: "store", x: 588, y: 324, h: 78 },
            { id: "assist", label: "Assistant", sub: ["optional chat,", "≤ 4 tool rounds,", "6/min, 300/day caps"], kind: "service", x: 204, y: 430 },
            { id: "llm", label: "Chat endpoints", sub: ["OpenAI-compatible,", "primary + fallback"], kind: "external", x: 12, y: 430 },
          ],
          edges: [
            { from: "twin", to: "store", toAt: 39, label: "write" },
            { from: "store", to: "feat", fromAt: 39, label: "DuckDB" },
            { from: "feat", to: "fc", label: "train" },
            { from: "fc", to: "scen", label: "quantiles" },
            { from: "scen", to: "milp", fromAt: 35, toAt: 35, label: "draws" },
            { from: "milp", to: "plan", fromAt: 35, label: "plan" },
            { from: "greedy", to: "plan", label: "fast" },
            { from: "console", to: "api", label: "REST" },
            { from: "api", to: "greedy", fromSide: "top", fromAt: 26, toSide: "bottom", via: [[230, 290], [82, 290]], label: "what-if" },
            { from: "plan", to: "api", fromSide: "bottom", fromAt: 96, toSide: "top", toAt: 96, label: "results" },
            { from: "api", to: "jobs", label: "solve" },
            { from: "jobs", to: "milp", label: "background", async: true },
            { from: "jobs", to: "pg", toAt: 39, label: "runs" },
            { from: "api", to: "pg", fromSide: "bottom", fromAt: 120, toSide: "bottom", via: [[324, 416], [658, 416]], label: "plans, accounts" },
            { from: "api", to: "assist", fromSide: "bottom", fromAt: 46, toSide: "top", toAt: 46, label: "chat" },
            { from: "assist", to: "llm", fromAt: 35, toAt: 35, label: "ask" },
            { from: "assist", to: "pg", fromSide: "right", fromAt: 35, toSide: "bottom", toAt: 100, label: "read-only tools" },
          ],
        },
        flows: [
          { name: "Building a buy plan", steps: ["Set budget and season", "Features as of the decision week", "Forecast demand distributions", "Generate correlated scenarios", "Optimise profit − CVaR", "Re-check on fresh scenarios", "Explained buy plan"] },
          { name: "What-if", steps: ["Change budget or caps", "Greedy allocator", "Updated plan in milliseconds"] },
          { name: "Backtest", steps: ["Six peak seasons", "Decide 12 weeks before travel", "Buy only offers still open", "Realised profit vs baselines and perfect foresight"] },
        ],
        decisions: [
          { title: "Engine first, adapters thin", detail: "The engine never imports a web or database library, so it can be tested, benchmarked and backtested without the API or the console." },
          { title: "Distributions, not point forecasts", detail: "The optimizer needs uncertainty to price risk. Forecasts are calibrated quantiles: 10.5% WAPE against 38.7% for a seasonal baseline, with 78.5% of actual demand inside the 80% interval." },
          { title: "Unconstrain before forecasting", detail: "A sold-out week records sales, not demand. Training on raw sales would teach the model to under-buy exactly where demand was highest." },
          { title: "Risk is part of the objective", detail: "Plans maximise expected profit minus a CVaR penalty. Across 10,000 simulated demand scenarios per season, the worst 5% average ₹1.58–2.60 lakh more profit than the newsvendor benchmark in all six seasons." },
          { title: "Two solve speeds, kept consistent", detail: "A greedy allocator answers interactive what-ifs and a MILP produces final plans. Property tests check that neither ever breaks the budget or caps and that the MILP never scores below greedy on its own objective." },
          { title: "An honest backtest", detail: "Each season is decided 12 weeks out and may buy only supplier offers still open that week — a fix that lowered every strategy’s profit. OptiVoyage reaches 67.1% of perfect-foresight profit, about 2.3× buying last year’s volume." },
          { title: "Sized for a free instance", detail: "One job worker, one queued job, single-threaded BLAS and baked artifacts. Work beyond the free profile gets a clear 503 instead of an out-of-memory kill." },
        ],
      },
      maturity: "Prototype",
      demo: "Available",
      featured: true,
      domains: ["Data & optimization", "AI systems"],
      summary: "An optimizer that recommends which travel inventory to pre-buy within a budget, and explains each line.",
      proofPoint: "10.5% forecast WAPE vs 38.7% for a seasonal baseline, on simulated data",
      results: {
        kind: "comparison",
        metric: "Demand forecast WAPE (weighted absolute percentage error)",
        lowerIsBetter: true,
        bars: [
          { label: "Seasonal baseline", value: 38.7 },
          { label: "OptiVoyage", value: 10.5 },
        ],
        note: "Measured on the seeded market simulator, not on real sales data.",
        evidence: [
          {
            label: "Evaluation summary (README)",
            url: "https://github.com/sohan1611/OptiVoyage/blob/5177f25866118c2cdee7ca5d6e1ebb3ac8cc8693/README.md?plain=1#L28",
            revision: { commit: "5177f25866118c2cdee7ca5d6e1ebb3ac8cc8693", date: "2026-12-05" },
          },
        ],
      },
      team: "CodeSageX",
      event: "Hackathon entry · VoyageHack 4.0 by TBO.com · Prototype round",
      problemStatement: "Travel distributors like TBO.com pre-buy hotel and flight inventory months ahead. Buy too little and peak demand goes unserved; buy too much and unsold rooms and seats become losses — and sell-outs hide how much demand there really was.",
      solution: "Built an inventory optimizer that, given a budget, recommends which hotel and flight inventory to pre-buy — destinations, travel weeks, units and selling price — to maximize risk-adjusted profit, and explains the reasoning behind every line of the buy plan.",
      keyFeatures: [
        "Seeded market simulator: 36 destinations, 540 products, 3.13M bookings",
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
      previewImage: "/project-previews/agamani.webp",
      tagline: "Geospatial route planning",
      systemDesign: {
        overview: "The optimizer runs in the visitor’s browser, not on a server, and never asks an LLM. Each festival edition ships as one immutable data bundle with precomputed travel matrices, so planning costs nothing per run, makes no external routing call and keeps working on a crowded street with no signal.",
        diagram: {
          width: 740,
          height: 512,
          groups: [
            { id: "g-build", label: "Offline build", x: 4, y: 8, w: 544, h: 118 },
            { id: "g-sb", label: "Supabase", x: 580, y: 8, w: 156, h: 118 },
            { id: "g-pwa", label: "Next.js PWA · Vercel", x: 4, y: 150, w: 732, h: 334 },
            { id: "g-opt", label: "Optimizer", x: 8, y: 272, w: 724, h: 106 },
          ],
          nodes: [
            { id: "data", label: "Sourced data", sub: ["92 pandals, 487", "restaurants, ghats"], kind: "store", x: 12, y: 36, h: 78 },
            { id: "mat", label: "Travel matrices", sub: ["~400 × 400 walking,", "OpenRouteService"], kind: "worker", x: 204, y: 40 },
            { id: "bundle", label: "Edition bundle", sub: ["300–500 KB,", "versioned artifact"], kind: "store", x: 396, y: 36, h: 78 },
            { id: "pg", label: "Postgres + RLS", sub: ["deny by default,", "provider quotas"], kind: "store", x: 588, y: 36, h: 78 },
            { id: "wizard", label: "Planner wizard", sub: ["group, timings,", "mobility, Zod"], kind: "service", x: 12, y: 178 },
            { id: "cache", label: "Offline cache", sub: ["IndexedDB +", "service worker"], kind: "store", x: 396, y: 174, h: 78 },
            { id: "acct", label: "Accounts", sub: ["anonymous-first,", "locality-level home"], kind: "service", x: 588, y: 178 },
            { id: "feas", label: "Feasibility", sub: ["conflict report,", "never a bad plan"], kind: "worker", x: 12, y: 300 },
            { id: "skel", label: "Clusters", sub: ["beam search over", "10–25 areas"], kind: "worker", x: 204, y: 300 },
            { id: "sim", label: "Time simulation", sub: ["crowd model sets", "queue at arrival"], kind: "worker", x: 396, y: 300 },
            { id: "ls", label: "Local search", sub: ["2-opt, Or-opt,", "150 ms budget"], kind: "worker", x: 588, y: 300 },
            { id: "puja", label: "Puja Mode", sub: ["freeze completed,", "re-plan the rest"], kind: "service", x: 12, y: 402 },
            { id: "map", label: "MapLibre map", sub: ["OpenFreeMap tiles,", "list fallback"], kind: "service", x: 396, y: 402 },
            { id: "timeline", label: "Itinerary", sub: ["timeline + reasons,", "return-home split"], kind: "service", x: 588, y: 402 },
          ],
          edges: [
            { from: "data", to: "mat", fromAt: 35, label: "geo" },
            { from: "mat", to: "bundle", toAt: 39, label: "pack" },
            { from: "pg", to: "bundle", label: "model" },
            { from: "bundle", to: "cache", label: "fetch new edition" },
            { from: "acct", to: "pg", label: "RLS" },
            { from: "wizard", to: "feas", fromSide: "bottom", fromAt: 120, toSide: "top", toAt: 120, label: "request" },
            { from: "cache", to: "sim", label: "bundle" },
            { from: "feas", to: "skel" },
            { from: "skel", to: "sim" },
            { from: "sim", to: "ls" },
            { from: "ls", to: "timeline", label: "plan" },
            { from: "timeline", to: "map", label: "draw" },
            { from: "timeline", to: "puja", fromSide: "bottom", toSide: "bottom", toAt: 70, via: [[658, 500], [82, 500]], label: "live day" },
            { from: "puja", to: "feas", fromSide: "top", fromAt: 110, toSide: "bottom", toAt: 110, label: "replan" },
          ],
        },
        flows: [
          { name: "Planning a day", steps: ["Wizard input", "Cached edition bundle", "Feasibility check", "Cluster skeleton", "Order stops", "Simulate queues by hour", "Insert lunch, ghat and cabin", "Local improvement", "Return-home split", "Explained itinerary"] },
          { name: "Live replan in Puja Mode", steps: ["“Too crowded” or “Hungry now”", "Freeze completed stops", "Re-optimise the rest of the day", "Show what changed and the time saved"] },
          { name: "Correcting data", steps: ["Fix a sourced record", "Rebuild the edition bundle", "Clients fetch the new version", "No redeploy"] },
        ],
        decisions: [
          { title: "The optimizer runs in the browser", detail: "Planning costs zero serverless invocations, avoids the 10-second function timeout, replans instantly in Puja Mode and still works when festival crowds overload the cell towers. Launch traffic scales as a CDN fetch, not compute." },
          { title: "Zero routing calls at runtime", detail: "The set of places is fixed per edition, so 64 batched OpenRouteService calls build the walking matrix once, shipped as a compact Uint16Array of seconds." },
          { title: "A pure domain core, enforced by lint", detail: "The planner imports no React, Next.js or Supabase code; an ESLint boundary rule keeps every dependency pointing inwards, so the planner is fast and fully unit-testable." },
          { title: "Optimise the experience, not the pandal count", detail: "The utility rewards meals, ghats, heritage and route continuity and penalises queues, walking and backtracking. A unit test enforces that eight great pandals with an early lunch beat twelve with an 80-minute queue; weights live in the database, tunable without a deploy." },
          { title: "Decompose an NP-hard problem, then time-box it", detail: "The day is a team orienteering problem with time windows. Solving clusters first and then improving locally under a fixed budget keeps a full plan under 300 ms on a phone." },
          { title: "Explainable models and honest data", detail: "Crowd and restaurant-wait estimates are multiplicative models with coefficients in the database, returning a bucket and a confidence. Nothing is labelled live without a real live feed, and no bus number is ever guessed." },
          { title: "Fair to the worst-off member", detail: "The return-home split adds a fairness term for the member with the hardest journey. Wording is constrained by type, and a lint rule bans calling a route “safe”." },
        ],
      },
      maturity: "Production",
      demo: "Temporarily unavailable",
      domains: ["Data & optimization", "Web products"],
      summary: "A deterministic planner for a whole group's Durga Puja day out in Kolkata.",
      proofPoint: "92 pandals, 487 restaurants, 33 cabins and 18 ghats, each sourced",
      results: {
        kind: "stats",
        items: [
          { value: "92", label: "pandals" },
          { value: "487", label: "restaurants" },
          { value: "33", label: "cabins" },
          { value: "18", label: "ghats" },
        ],
        note: "Every listing is sourced.",
      },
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
      tagline: "Multi-agent due diligence",
      systemDesign: {
        overview: "A supervisor-orchestrated pipeline of structured agents rather than chat agents: each reads a shared pipeline context, calls the model, validates its output against a Pydantic schema and appends the result. Runs happen in the background while the console polls progress through five phases.",
        diagram: {
          width: 740,
          height: 446,
          groups: [
            { id: "g-an", label: "Five analysts · in parallel", x: 4, y: 224, w: 732, h: 93 },
          ],
          nodes: [
            { id: "console", label: "Console", sub: ["Next.js on Vercel,", "NextAuth, polling"], kind: "client", x: 12, y: 16 },
            { id: "api", label: "Analyze API", sub: ["FastAPI on Render,", "quota reserved"], kind: "service", x: 12, y: 124 },
            { id: "orch", label: "Orchestrator", sub: ["5 phases, 300 s", "timeout, refunds"], kind: "worker", x: 204, y: 124 },
            { id: "struct", label: "Structuring", sub: ["scrape, strip hype,", "company brief"], kind: "worker", x: 396, y: 124 },
            { id: "serper", label: "Serper search", sub: ["live evidence,", "TTL cache"], kind: "external", x: 588, y: 124 },
            { id: "mkt", label: "Market", sub: ["size and timing"], kind: "worker", x: 12, y: 252, w: 128 },
            { id: "comp", label: "Competitor", sub: ["who else wins"], kind: "worker", x: 150, y: 252, w: 128 },
            { id: "skep", label: "Skeptic", sub: ["what breaks it"], kind: "worker", x: 288, y: 252, w: 128 },
            { id: "asm", label: "Assumptions", sub: ["claims to test"], kind: "worker", x: 462, y: 252, w: 128 },
            { id: "exec", label: "Execution", sub: ["can they ship"], kind: "worker", x: 600, y: 252, w: 128 },
            { id: "audit", label: "Contradictions", sub: ["cross-checks the", "five, flags gaps"], kind: "worker", x: 12, y: 356 },
            { id: "synth", label: "Synthesis", sub: ["memo, red flags,", "0–100 score"], kind: "worker", x: 204, y: 356 },
            { id: "neon", label: "Neon Postgres", sub: ["raw JSON + tables,", "score breakdown"], kind: "store", x: 396, y: 352, h: 78 },
            { id: "gemini", label: "Gemini", sub: ["structured JSON,", "backoff, cost log"], kind: "external", x: 588, y: 356 },
          ],
          edges: [
            { from: "console", to: "api", label: "POST · poll" },
            { from: "api", to: "orch", label: "start" },
            { from: "orch", to: "struct", label: "run" },
            { from: "struct", to: "g-an", fromSide: "bottom", fromAt: 120, toSide: "top", toAt: 512, label: "brief" },
            { from: "g-an", to: "serper", fromSide: "top", fromAt: 654, toSide: "bottom", label: "search" },
            { from: "g-an", to: "gemini", fromSide: "bottom", fromAt: 654, toSide: "top", label: "LLM calls" },
            { from: "g-an", to: "audit", fromSide: "bottom", fromAt: 78, toSide: "top", label: "5 reports" },
            { from: "audit", to: "synth", label: "merge" },
            { from: "synth", to: "neon", toAt: 39, label: "store" },
            { from: "api", to: "neon", fromSide: "bottom", fromAt: 108, toSide: "top", toAt: 36, via: [[120, 214], [432, 214]], label: "reserve quota", labelAt: [200, 214] },
            { from: "orch", to: "neon", fromSide: "bottom", fromAt: 116, toSide: "top", toAt: 50, via: [[320, 204], [446, 204]], label: "refund", labelAt: [383, 204], async: true },
          ],
        },
        flows: [
          { name: "One analysis", steps: ["Submit URL or text", "Reserve quota", "Scrape and structure", "Five analysts in parallel", "Contradiction audit", "Synthesis", "Weighted score", "Stored memo"] },
          { name: "Failure path", steps: ["Agent returns invalid JSON", "Retry with backoff", "Record the error and continue", "Run exceeds 300 s", "Marked failed and quota refunded"] },
        ],
        decisions: [
          { title: "A pipeline, not a conversation", detail: "Each agent is a typed stage with a Pydantic boundary schema. Output that fails validation is retried or recorded as an error; it is never passed downstream as if it were valid." },
          { title: "Parallel analysts, then a contradiction audit", detail: "Five specialist analysts run concurrently, and a dedicated agent checks them against each other before anything reaches the memo." },
          { title: "Two execution modes for cost", detail: "Optimised mode combines the analysts and the synthesis and scoring into three model calls; full mode runs nine separate calls. Feature gates choose per user, which keeps runs inside a free-tier rate limit." },
          { title: "Scoring the model cannot game", detail: "The model rates each dimension within a fixed cap — market 30, competition 25, execution 20, risk 25 — and code sums them: 75+ is STRONG, 50+ MODERATE, anything lower WEAK." },
          { title: "Keep the raw output and the queryable shape", detail: "Every agent’s raw output stays on the report as JSON for audit, while competitors, assumptions, risks and score breakdowns are extracted into tables for comparison across reports." },
          { title: "A failed run costs the user nothing", detail: "Quota is reserved up front and refunded when a run fails or times out, and rate limits are keyed by user and plan rather than by IP." },
        ],
      },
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
      tagline: "Financial risk analysis",
      systemDesign: {
        overview: "One FastAPI service runs a seven-stage forensic pipeline as a background task. Most of the Corporate Integrity Score is deterministic arithmetic on financial statements; a model is used only where text must be read, at temperature 0 with every prompt and response stored.",
        diagram: {
          width: 752,
          height: 664,
          groups: [
            { id: "g-for", label: "Forensic modules", x: 196, y: 232, w: 160, h: 290 },
            { id: "g-txt", label: "Text modules", x: 388, y: 232, w: 160, h: 290 },
          ],
          nodes: [
            { id: "console", label: "Console", sub: ["Next.js on Vercel,", "polls every 3 s"], kind: "client", x: 12, y: 16 },
            { id: "yahoo", label: "Yahoo Finance", sub: ["statements via", "yfinance"], kind: "external", x: 204, y: 16 },
            { id: "rss", label: "News RSS", sub: ["Google, Yahoo,", "Reuters headlines"], kind: "external", x: 396, y: 16 },
            { id: "edgar", label: "SEC EDGAR", sub: ["XBRL, every filed", "value, no key"], kind: "external", x: 588, y: 16 },
            { id: "api", label: "FastAPI", sub: ["on Render, starts", "and serves runs"], kind: "service", x: 12, y: 128 },
            { id: "worker", label: "Run worker", sub: ["fetch → modules → score → report, each stage in its own DB session", "a reaper marks runs stuck over 10 minutes as interrupted"], kind: "worker", x: 204, y: 128, w: 524 },
            { id: "guards", label: "Guards", sub: ["JWT revocation,", "rate limits,", "5 free runs/month"], kind: "service", x: 12, y: 240 },
            { id: "pg", label: "Postgres", sub: ["results, red flags,", "audit trail"], kind: "store", x: 12, y: 372, h: 78 },
            { id: "rev", label: "Revenue quality", sub: ["growth vs cash flow"], kind: "worker", x: 204, y: 260 },
            { id: "cash", label: "Cash integrity", sub: ["Sloan accruals"], kind: "worker", x: 204, y: 325 },
            { id: "earn", label: "Earnings", sub: ["margin, volatility"], kind: "worker", x: 204, y: 390 },
            { id: "debt", label: "Debt stress", sub: ["leverage, coverage"], kind: "worker", x: 204, y: 455 },
            { id: "tone", label: "News tone", sub: ["VADER, rule-based"], kind: "worker", x: 396, y: 260 },
            { id: "narr", label: "Narrative", sub: ["zero weight until", "transcripts exist"], kind: "worker", x: 396, y: 330, dormant: true },
            { id: "gov", label: "Governance", sub: ["news events via", "Gemini, temp 0"], kind: "worker", x: 396, y: 415 },
            { id: "asf", label: "As-filed score", sub: ["modules re-run on", "first-filed values"], kind: "worker", x: 588, y: 260 },
            { id: "rest", label: "Restatements", sub: ["values a later", "amendment changed"], kind: "worker", x: 588, y: 360 },
            { id: "gemini", label: "Gemini", sub: ["2.5 Flash, capped", "at 200 calls/day"], kind: "external", x: 588, y: 450 },
            { id: "score", label: "Integrity score", sub: ["weighted over modules with signal + confidence tier"], kind: "worker", x: 204, y: 560, w: 336 },
            { id: "report", label: "Analyst report", sub: ["from stored scores", "and red flags"], kind: "worker", x: 588, y: 560 },
          ],
          edges: [
            { from: "console", to: "api", label: "REST" },
            { from: "api", to: "worker", label: "start" },
            { from: "api", to: "guards", label: "check" },
            { from: "guards", to: "pg", label: "tokens, quota" },
            { from: "yahoo", to: "worker", toAt: 70, label: "statements" },
            { from: "rss", to: "worker", toAt: 262, label: "headlines" },
            { from: "edgar", to: "worker", toAt: 454, label: "XBRL" },
            { from: "worker", to: "g-for", fromSide: "bottom", fromAt: 70, toSide: "top", toAt: 78 },
            { from: "worker", to: "g-txt", fromSide: "bottom", fromAt: 262, toSide: "top", toAt: 78 },
            { from: "worker", to: "asf", fromSide: "bottom", fromAt: 454, toSide: "top", label: "filing history" },
            { from: "asf", to: "rest", label: "compare" },
            { from: "worker", to: "pg", fromSide: "left", fromAt: 55, toSide: "right", toAt: 39, via: [[180, 183], [180, 411]] },
            { from: "g-for", to: "score", fromSide: "bottom", fromAt: 78, toSide: "top", toAt: 70, label: "4 signals" },
            { from: "g-txt", to: "score", fromSide: "bottom", fromAt: 78, toSide: "top", toAt: 262, label: "2 signals" },
            { from: "rest", to: "report", fromSide: "right", fromAt: 35, toSide: "right", toAt: 35, via: [[742, 395], [742, 595]] },
            { from: "score", to: "report", fromAt: 27, toAt: 27, label: "score" },
            { from: "report", to: "pg", fromSide: "bottom", toSide: "bottom", via: [[658, 650], [82, 650]], label: "stored" },
            { from: "gov", to: "gemini", fromAt: 50, toAt: 15, label: "calls" },
            { from: "report", to: "gemini", fromSide: "top", toSide: "bottom", label: "write-up" },
          ],
        },
        flows: [
          { name: "Analysing a ticker", steps: ["Enter a ticker", "Auth, quota and cache check", "Fetch statements", "Four forensic modules", "Governance and news tone", "Renormalised score", "Report", "Console polls every 3 s"] },
          { name: "As-filed check", steps: ["Pull EDGAR filing history", "Earliest-filed value per period", "Re-run forensic modules", "Score delta and restatement flags"] },
          { name: "Interrupted run", steps: ["Free instance restarts mid-analysis", "Reaper finds a run stuck over 10 minutes", "Marked interrupted", "User re-runs"] },
        ],
        decisions: [
          { title: "Arithmetic where arithmetic is enough", detail: "Four of the five weighted modules are deterministic formulas on financial statements. The model only reads text, where rules cannot." },
          { title: "Reproducible AI scores", detail: "Score-bearing model calls run at temperature 0 on a pinned model ID, and the prompt and raw response are stored with the result as provenance." },
          { title: "No dilution by neutral fill", detail: "A module that fails is dropped from both sides of the weighted average instead of being filled with 50, and a confidence tier states how many modules had real signal." },
          { title: "Honest about what it cannot measure", detail: "The narrative module reads news mood, not management transcripts, so it carries zero weight. Thin news coverage yields a neutral, low-confidence governance score rather than a clean 100." },
          { title: "As-filed and restated, side by side", detail: "EDGAR keeps every amendment, so the forensic modules also run on the numbers as first filed. That score never moves the headline; the gap between the two is itself a warning sign." },
          { title: "The pipeline never aborts", detail: "Each stage has its own error handling and database session, so the run always completes, and an in-process reaper cleans up after free-tier restarts." },
          { title: "Built to run for $0", detail: "No Redis and no job queue: a single process with an in-memory cache. Re-opening a cached analysis is logged for the audit trail but does not use up the monthly free quota." },
        ],
      },
      maturity: "In development",
      demo: "Temporarily unavailable",
      domains: ["AI systems"],
      summary: "A prototype that scores public companies for fraud and governance risk from financial statements, SEC filings and news.",
      problemStatement: "Spotting accounting red flags and governance risk in a public company means cross-checking years of financial statements, amended filings and news coverage — dense, fragmented and slow work.",
      solution: "Built a financial forensics engine that runs deterministic checks on financial statements and SEC EDGAR filings, reads the news for governance events, and combines them into a 0–100 Corporate Integrity Score with an analyst-style report.",
      keyFeatures: [
        "Corporate Integrity Score (0–100) from five weighted modules",
        "Four deterministic forensic checks on financial statements",
        "As-filed SEC EDGAR check that flags restated figures",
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
      tagline: "Behaviour analytics & simulation",
      systemDesign: {
        overview: "A Next.js dashboard over an Express API that runs as a Vercel serverless function. Daily habit logs live in PostgreSQL through Prisma. Deterministic engines compute the scores, correlations and what-if projections; Gemini only turns them into 30-day narratives, coaching and weekly reports.",
        diagram: {
          width: 752,
          height: 460,
          groups: [
            { id: "g-an", label: "Deterministic", x: 196, y: 112, w: 160, h: 192 },
          ],
          nodes: [
            { id: "web", label: "Web app", sub: ["Next.js on Vercel,", "Recharts charts"], kind: "client", x: 12, y: 16 },
            { id: "api", label: "Express API", sub: ["Vercel serverless,", "JWT on each route"], kind: "service", x: 12, y: 128 },
            { id: "pg", label: "PostgreSQL", sub: ["Prisma: logs, goals,", "insights per day"], kind: "store", x: 12, y: 344, h: 78 },
            { id: "stats", label: "Stats engine", sub: ["score, drift,", "correlations"], kind: "worker", x: 204, y: 140 },
            { id: "decision", label: "Decision engine", sub: ["what-if over 30", "synthetic days"], kind: "worker", x: 204, y: 226 },
            { id: "prompt", label: "Prompt builder", sub: ["recent logs and", "stats into a", "JSON prompt"], kind: "worker", x: 396, y: 140, h: 156 },
            { id: "gemini", label: "Gemini", sub: ["five-model chain,", "retry on 429"], kind: "external", x: 588, y: 140 },
            { id: "parser", label: "Response parser", sub: ["checks the", "JSON shape"], kind: "worker", x: 588, y: 250 },
            { id: "fallback", label: "Fallback state", sub: ["offline or", "empty-data answer"], kind: "worker", x: 396, y: 344 },
          ],
          edges: [
            { from: "web", to: "api", label: "REST + JWT" },
            { from: "api", to: "pg", label: "Prisma" },
            { from: "api", to: "g-an", fromSide: "right", toSide: "left", toAt: 51, label: "logs" },
            { from: "stats", to: "prompt", toAt: 35 },
            { from: "decision", to: "prompt", toAt: 121 },
            { from: "prompt", to: "gemini", fromAt: 35, toAt: 35 },
            { from: "gemini", to: "parser", label: "JSON" },
            { from: "parser", to: "fallback", fromSide: "bottom", fromAt: 40, toSide: "right", via: [[628, 379]], label: "on failure" },
            { from: "parser", to: "pg", fromSide: "bottom", fromAt: 110, toSide: "bottom", via: [[698, 444], [84, 444]], label: "cached by day + log hash" },
          ],
        },
        flows: [
          { name: "30-day simulation", steps: ["Load the last 14 daily logs", "Hash them", "Same day and hash cached? Return it", "Score past forecasts against what followed", "Gemini writes best, worst and current paths", "Valid JSON cached; failures get a fallback"] },
          { name: "What-if decision", steps: ["Choose habit adjustments", "Baseline from up to 60 logs", "Apply personal correlations, else heuristics", "Project 30 synthetic days", "Projected score with a confidence level", "Gemini explains the reasoning"] },
        ],
        decisions: [
          { title: "Numbers are computed, not generated", detail: "The reality score, drift, correlations and what-if projections are plain arithmetic in the stats and decision engines. Gemini only writes the narrative around them." },
          { title: "Cache keyed by day and log hash", detail: "A simulation is stored per user per day with a hash of the logs behind it, so the model is called again only when the logs change." },
          { title: "Forecasts are checked against what happened", detail: "Once a simulation is 30 days old, its projected focus is compared with the logs that actually followed, and that accuracy is returned with each new simulation." },
          { title: "Confidence is stated", detail: "A what-if projection is labelled low, medium or high confidence from how many days were logged and how much of it rests on personal correlations rather than heuristics." },
          { title: "A model chain, not one model", detail: "Calls walk a chain of five Gemini models with retries on rate limits. If all of them fail, the user sees an explicit offline state, which is never cached." },
        ],
      },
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
      category: "Awards" as CertificateCategory,
      shortTitle: "Tech Zephyr 4.0 · Certificate of Merit",
      shortDetail: "IIT Bhubaneswar / Agentic AI Hackathon",
      issuer: "IIT Bhubaneswar",
      programType: "Certificate of Merit · 24-hour Grand Finale",
      verificationUrl: "https://www.techzephyr.org/verify/TZ4-AAI-C0620E6E",
      certificateId: "TZ4-AAI-C0620E6E",
      verification: "record" as const,
      status: "Completed",
      certificateFile: "/certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-digital-certificate.pdf",
      thumbnail: {
        file: "/certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-digital-certificate-preview.webp",
        width: 1600,
        height: 1132,
      },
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
      category: "Course completion" as CertificateCategory,
      shortDetail: "E&ICT Academy, IIT Roorkee / Summer Training & Internship",
      issuer: "E&ICT Academy, IIT Roorkee",
      programType: "Completed · Summer Training & Internship Program",
      verificationUrl: "https://eict.iitr.ac.in/?certificate=verification",
      certificateId: "EICTIITR-STP-MLAI-26-48N2Y",
      verification: "lookup" as const,
      verificationSteps: "The issuer’s form opens on its home page: choose Short Term Training as the course category, then paste the certificate ID.",
      dateLabel: "1 Jun – 15 Jul 2026",
      status: "Completed",
      certificateFile: "/certificates/eict-iitr-ml-agentic-ai-certificate.jpg",
      certificateWidth: 2048,
      certificateHeight: 1583,
      showViewButton: true,
      showDownloadButton: true,
    },
    {
      title: "Build with AI Agent Builder Camp",
      category: "Participation" as CertificateCategory,
      issuer: "GeeksforGeeks × Google for Developers",
      programType: "Certificate of Participation",
      status: "Completed",
      certificateFile: "/certificates/gfg-build-with-ai-certificate.pdf",
      thumbnail: {
        file: "/certificates/gfg-build-with-ai-certificate-preview.webp",
        width: 1600,
        height: 1131,
      },
      showViewButton: true,
      showDownloadButton: true,
    },
    {
      title: "Adobe University Hackathon",
      category: "Participation" as CertificateCategory,
      issuer: "Adobe",
      programType: "Certificate of Participation",
      dateLabel: "9 Aug 2026",
      status: "Completed",
      certificateFile: "/certificates/adobe-university-hackathon-certificate.pdf",
      thumbnail: {
        file: "/certificates/adobe-university-hackathon-certificate-preview.webp",
        width: 1600,
        height: 1131,
      },
      showViewButton: true,
      showDownloadButton: true,
    },
  ]
};

const featuredOrder = ["aspirova", "netcoop-ai", "optivoyage"];

export const featuredProjects = portfolioData.projects
  .filter((project) => project.featured)
  .sort((a, b) => featuredOrder.indexOf(a.slug) - featuredOrder.indexOf(b.slug));

// Home page "Selected projects", in this order. The first one is the featured project.
const homeProjectOrder = ["aspirova", "optivoyage", "agamani", "netcoop-ai"];

export const homeProjects = homeProjectOrder.map((slug) => {
  const project = portfolioData.projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown home project: ${slug}`);
  return project;
});

// The home page always shows the two most recent certifications (achievements run newest first).
export const recentCertifications = portfolioData.achievements.slice(0, 2);

export interface NavChapter {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
  theme: "blue" | "light" | "navy" | "yellow";
}

export interface LearningMilestone {
  number: string;
  title: string;
  stage: string;
  note: string;
  codeSnippet: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  type: "TEAM PROJECT" | "SOLO PROJECT";
  category?: string;
  summary: string;
  description: string;
  technologies?: string[];
  liveUrl: string | null;
  previewImageSrc: string | null;
  visualVariant: "nocap" | "buildora" | "alpha";
  layoutVariant: "featured" | "vertical" | "contrast";
}

export interface ToolkitTool {
  name: string;
  iconKey:
    | "python"
    | "html"
    | "css"
    | "javascript"
    | "git"
    | "github"
    | "figma"
    | "vscode"
    | "antigravity"
    | "powershell"
    | "bash"
    | "ollama"
    | "genai";
}

export interface ToolkitCategory {
  number: string;
  title: string;
  focus: string;
  tools: ToolkitTool[];
  spanClass: string;
}

export interface ContactLinksConfig {
  /** Genuine email address, e.g. "your.email@domain.com". Keep null until provided. */
  email: string | null;
  /** Genuine public GitHub profile URL. Keep null until provided. */
  githubUrl: string | null;
  /** Genuine public LinkedIn profile URL. Keep null until provided. */
  linkedinUrl: string | null;
  /** Genuine public Instagram profile URL. Only rendered when non-null. */
  instagramUrl: string | null;
}

export const PORTFOLIO_CHAPTERS: NavChapter[] = [
  { id: "hero", number: "00", label: "HERO", shortLabel: "Intro", theme: "blue" },
  { id: "beginning", number: "01", label: "THE BEGINNING", shortLabel: "Beginning", theme: "light" },
  { id: "developer", number: "02", label: "THE DEVELOPER", shortLabel: "Developer", theme: "navy" },
  { id: "builder", number: "03", label: "THE BUILDER", shortLabel: "Builder", theme: "light" },
  { id: "toolkit", number: "04", label: "THE TOOLKIT", shortLabel: "Toolkit", theme: "navy" },
  { id: "whats-next", number: "05", label: "WHAT'S NEXT", shortLabel: "What's Next", theme: "light" },
  { id: "connect", number: "06", label: "LET'S CONNECT", shortLabel: "Connect", theme: "yellow" },
];

export const HERO_DATA = {
  chapterNumber: "00",
  chapterLabel: "HERO",
  topMetaRight: "PORTFOLIO / 2026",
  firstName: "ASHISH S.",
  lastName: "PODUVAL",
  role: "ASPIRING SOFTWARE PRODUCT ENGINEER",
  tagline: "Building products. Learning every day.",
  statusLine: "THE STORY IS STILL BEING WRITTEN.",
  scrollLabel: "Scroll to explore",
  /**
   * Drop your transparent cutout or editorial portrait in /public/images/portrait.png
   * and set this to "/images/portrait.png". Leave null to render the structured placeholder.
   */
  portraitImageSrc: "/images/portrait.png" as string | null,
};

export const BEGINNING_DATA = {
  chapterNumber: "01",
  chapterLabel: "THE BEGINNING",
  headingLine1: "WHERE IT",
  headingLine2: "ALL STARTED.",
  paragraphs: [
    "I was curious about how the things I used were made. Websites and applications made me wonder what happened behind the screen. Eventually, I wanted to create things like them myself.",
    "That curiosity led me to choose Computer Science during my Higher Secondary Education.",
    "Outside the classroom, athletics taught me consistency, patience, and how to stay composed when pushing through tough challenges—lessons that carried straight into how I approach learning to build software.",
  ],
  ctaLabel: "Read Next Chapter",
  visualFrames: [
    {
      id: "education",
      tag: "HIGHER SECONDARY",
      caption: "Computer Science Track",
      imageSrc: "/images/beginning-education.jpg" as string | null,
    },
    {
      id: "athletics",
      tag: "ATHLETICS",
      caption: "Focus, Pace & Consistency",
      imageSrc: "/images/beginning-athletics.jpg" as string | null,
    },
  ],
};

export const DEVELOPER_DATA = {
  chapterNumber: "02",
  chapterLabel: "THE DEVELOPER",
  headingLine1: "LEARNING",
  headingLine2: "TO BUILD.",
  paragraphs: [
    "Python was my first step into programming. Starting from scratch wasn't easy, but gradually I began understanding it and pushing myself to improve.",
    "My first semester introduced me to Git, GitHub, frontend development, Generative AI and the fundamentals of System Design. I also worked on improving my communication alongside my technical skills.",
  ],
  milestones: [
    {
      number: "01",
      title: "Python",
      stage: "FIRST STEP",
      note: "Started from scratch—learning core syntax, loops, functions, and structured problem solving.",
      codeSnippet: [
        "def dream():",
        "    learn('python_fundamentals')",
        "    practice('daily_logic')",
        "    return 'foundation_built'",
      ],
    },
    {
      number: "02",
      title: "Git & GitHub",
      stage: "FIRST SEMESTER",
      note: "Learning version control, branching, commits, and collaborating cleanly on shared repositories.",
      codeSnippet: [
        "$ git checkout -b feature/first-build",
        "$ git add .",
        "$ git commit -m 'iterate and improve'",
        "$ git push origin feature/first-build",
      ],
    },
    {
      number: "03",
      title: "Frontend Development",
      stage: "BUILDING INTERFACES",
      note: "Turning ideas into interactive web pages with HTML, CSS, JavaScript, and modern UI structure.",
      codeSnippet: [
        "const interfaceState = {",
        "  clarity: true,",
        "  responsive: true,",
        "  craft: 'learning_every_day',",
        "};",
      ],
    },
    {
      number: "04",
      title: "Generative AI",
      stage: "EXPLORING",
      note: "Exploring how AI models and prompts can power useful workflows and real product features.",
      codeSnippet: [
        "const workflow = await exploreAI({",
        "  goal: 'solve_real_problems',",
        "  curiosity: 'active',",
        "});",
      ],
    },
    {
      number: "05",
      title: "System Design Fundamentals",
      stage: "LEARNING",
      note: "Understanding how clients, APIs, services, and data pipelines fit together reliably.",
      codeSnippet: [
        "// client -> api_gateway -> service",
        "// learning how components talk,",
        "// fail gracefully, and scale.",
      ],
    },
    {
      number: "06",
      title: "Communication Development",
      stage: "ONGOING GROWTH",
      note: "Sharpening how I explain technical ideas, collaborate with teammates, and listen actively.",
      codeSnippet: [
        "function collaborate(team, idea) {",
        "  return align(clarify(idea), team);",
        "}",
      ],
    },
  ] satisfies LearningMilestone[],
};

export const BUILDER_DATA = {
  chapterNumber: "03",
  chapterLabel: "THE BUILDER",
  headingLine1: "IDEAS INTO",
  headingLine2: "PRODUCTS.",
  subheading: "NOCAP • BUILDORA • PROJECT ALPHA",
  supportingText:
    "Three projects built along my learning journey — turning curiosity, teamwork and experimentation into real products.",
  projects: [
    {
      id: "nocap",
      number: "01",
      title: "NOCAP",
      type: "TEAM PROJECT",
      summary:
        "A social rumour network with an accountable verification desk and live AI assessment.",
      description:
        "NOCAP was my first project, built with a friend. We brainstormed an idea and worked together to turn it into a product. Our biggest challenge was fetching APIs and getting services to work properly. It taught me teamwork, debugging and the importance of solving real development problems.",
      liveUrl: null,
      previewImageSrc: "/images/nocap-preview.jpg",
      visualVariant: "nocap",
      layoutVariant: "featured",
    },
    {
      id: "buildora",
      number: "02",
      title: "BUILDORA",
      type: "SOLO PROJECT",
      category: "IMAGE SEARCH WEBSITE",
      summary:
        "A responsive image search website with dynamic search results and smooth browsing interactions.",
      description:
        "Buildora is a responsive image search website I built using HTML, CSS and JavaScript. It allows users to discover images through a clean interface, dynamic search results and smooth browsing interactions.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://buildora-sigma-six.vercel.app",
      previewImageSrc: null,
      visualVariant: "buildora",
      layoutVariant: "vertical",
    },
    {
      id: "project-alpha",
      number: "03",
      title: "PROJECT ALPHA",
      type: "TEAM PROJECT",
      category: "HIGH-STAKES DECISION INTELLIGENCE",
      summary:
        "An AI-powered decision intelligence platform that challenges assumptions and delivers structured verdicts.",
      description:
        "Project Alpha is an AI-powered decision intelligence platform designed for high-stakes decisions. It challenges assumptions, identifies weak points, explores possible outcomes and delivers structured verdicts.",
      liveUrl: null,
      previewImageSrc: null,
      visualVariant: "alpha",
      layoutVariant: "contrast",
    },
  ] satisfies ProjectItem[],
};

export const TOOLKIT_DATA = {
  chapterNumber: "04",
  chapterLabel: "THE TOOLKIT",
  headingLine1: "TOOLS OF",
  headingLine2: "THE TRADE.",
  subtitle: "Languages, environments, and tools I actively learn and build with.",
  categories: [
    {
      number: "01",
      title: "PROGRAMMING",
      focus: "Core logic and building responsive web experiences from scratch.",
      spanClass: "lg:col-span-5",
      tools: [
        { name: "Python", iconKey: "python" },
        { name: "HTML", iconKey: "html" },
        { name: "CSS", iconKey: "css" },
        { name: "JavaScript", iconKey: "javascript" },
      ],
    },
    {
      number: "02",
      title: "VERSION CONTROL",
      focus: "Tracking changes, branching safely, and building with teammates.",
      spanClass: "lg:col-span-4",
      tools: [
        { name: "Git", iconKey: "git" },
        { name: "GitHub", iconKey: "github" },
      ],
    },
    {
      number: "03",
      title: "DESIGN",
      focus: "Structuring visual hierarchy, typography, and screen layouts.",
      spanClass: "lg:col-span-3",
      tools: [{ name: "Figma", iconKey: "figma" }],
    },
    {
      number: "04",
      title: "DEVELOPMENT ENVIRONMENT",
      focus: "Daily workspaces for writing, debugging, and iterating fast.",
      spanClass: "lg:col-span-4",
      tools: [
        { name: "VS Code", iconKey: "vscode" },
        { name: "Antigravity", iconKey: "antigravity" },
      ],
    },
    {
      number: "05",
      title: "COMMAND LINE",
      focus: "Navigating files, running tools, and automating dev workflows.",
      spanClass: "lg:col-span-4",
      tools: [
        { name: "PowerShell", iconKey: "powershell" },
        { name: "Bash", iconKey: "bash" },
      ],
    },
    {
      number: "06",
      title: "AI & EXPLORATION",
      focus: "Experimenting with local models and generative AI capabilities.",
      spanClass: "lg:col-span-4",
      tools: [
        { name: "Ollama", iconKey: "ollama" },
        { name: "Generative AI", iconKey: "genai" },
      ],
    },
  ] satisfies ToolkitCategory[],
};

export const WHATS_NEXT_DATA = {
  chapterNumber: "05",
  chapterLabel: "WHAT'S NEXT",
  headlineLines: ["THE FUTURE", "IS STILL", "UNWRITTEN."],
  paragraphs: [
    "As a first-semester student, I'm exploring different fields in technology, learning new things and discovering where my interests take me.",
    "I aspire to secure an internship at Morgan Stanley, learn from industry experts, gain real-world experience and work towards earning a full-time placement.",
  ],
  aspirationEyebrow: "ASPIRATION // FUTURE CAREER GOAL",
  aspirationTitle: "MORGAN STANLEY.",
  aspirationCopy: "An internship. Industry experience. A future built through learning.",
  aspirationDisclaimer: "Personal career goal — not a current affiliation or employment.",
  journeyImageSrc: "/images/whats-next-journey.jpg" as string | null,
};

export const CONNECT_DATA = {
  chapterNumber: "06",
  chapterLabel: "LET'S CONNECT",
  headlineLine1: "HAVE AN IDEA?",
  headlineLine2: "LET'S BUILD IT.",
  supportingCopy: "Let's connect and create something amazing together.",
  ctaLabel: "LET'S TALK",
  /**
   * Supply your real public contact URLs/email here.
   * No placeholder or invented personal contact details are hardcoded.
   */
  links: {
    email: "ashish.s.poduval@gmail.com",
    githubUrl: "https://github.com/ashh-x",
    linkedinUrl: "https://www.linkedin.com/in/ashish-s-poduval-2b31a3419/",
    instagramUrl: "https://www.instagram.com/_a__shishhh/",
  } satisfies ContactLinksConfig,
};

export const FOOTER_DATA = {
  name: "ASHISH S. PODUVAL",
  subtitle: "PORTFOLIO",
  motto: "DREAM • CODE • CREATE",
};

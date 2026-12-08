export const projects = [
  {
    name: "GroundworkAI",
    tagline: "AI-powered road damage detection · DubHacks 2026",
    desc: "Helps reviewers find road damage and prioritize repairs. I built the React and FastAPI app, connected Mapillary street imagery to an interactive map, and fine-tuned YOLO11 on US road images from RDD2022 to detect potholes and cracks.",
    stack: ["React", "Python", "YOLO", "FastAPI", "React-Leaflet"],
    github: "https://github.com/jacheun/DubHacks2026",
    demo: "https://ground-work-ai.vercel.app/",
    devpost: "https://devpost.com/software/groundwork-ai",
    video: "https://youtu.be/Ywb3-EA2uNw",
  },
  {
    name: "3D Room",
    tagline: "Visualize your space before you move in",
    desc: "A room-planning app that takes you from floor plan to finished space. Upload a plan or enter your room's dimensions, then arrange real-size furniture in an interactive 2D and 3D editor, try wall and floor colors, and save layouts to revisit—so you can test a space before you move in.",
    stack: ["React", "Three.js", "Vite", "JavaScript", "CSS"],
    github: "https://github.com/samanthaoh/3d-room",
    demo: "https://plan-your-3d-room.vercel.app/#home",
  },
  {
    name: "Sip",
    tagline: "Café-based social connection app",
    desc: "A social app built around cafés and community. I built the Updates and Profile pages with live Firebase data, mobile navigation, and interactive maps with friend filtering.",
    stack: ["React", "Firebase", "React-Leaflet", "JavaScript", "CSS"],
    github: "#",
    demo: "#",
  },
  {
    name: "Streetlight",
    status: "Coming soon",
    tagline: "Road safety research, with receipts",
    desc: "A corridor research workspace for understanding what has already been investigated on a road, what changed, and what remains unresolved. Streetlight pairs source-grounded findings with an editable investigation brief—starting with Blake Lane in Fairfax County, Virginia.",
    stack: ["Source-grounded answers", "Page-level citations", "Investigation briefs"],
    github: "#",
    demo: "#",
  },
]

export const experience = [
  {
    role: "Agentic AI Engineering Intern",
    org: "CACI International Inc. · Chantilly, VA",
    period: "Jun 2026 - Aug 2026",
    highlights: [
      "Built LLM-powered agents in Python using the Agno framework and packaged via Docker containerization to automate government contract analysis.",
      "Designed custom MCP tools and RAG pipelines backed by a vector knowledge base - cutting contract review time from days to 1-2 hours.",
      "Also designed UX frameworks for chat interfaces.",
    ],
  },
  {
    role: "Information Systems Researcher",
    org: "George Mason University · Remote",
    period: "Jun 2025 - Aug 2025",
    highlights: [
      "Collaborated with Dr. Xie to improve UI features on an Asian grocery app, applying A/B testing, regression analysis, and Python-based marketing analytics (Jieba, Requests).",
      "Published abstract in GMU's Journal of Student-Scientists' Research.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "NT Concepts · Vienna, VA",
    period: "Jun 2024 - Aug 2024",
    highlights: [
      "Developed and enhanced 5 UI features for an Electron web app using React, Redux, JavaScript, and CSS.",
      "Managed software delivery and tracked sprint progress using Jira within an Agile Scrum framework.",
      "Authored 15+ Jest unit tests to maintain code stability, and presented live feature walkthroughs to 90+ stakeholders during sprint demos.",
    ],
  },
]


export const skills = [
  { label: "Python", cat: "lang" },
  { label: "Java", cat: "lang" },
  { label: "JavaScript", cat: "lang" },
  { label: "SQL", cat: "lang" },
  { label: "R", cat: "lang" },
  { label: "Swift", cat: "lang" },
  { label: "HTML/CSS", cat: "lang" },
  { label: "React", cat: "frame" },
  { label: "FastAPI", cat: "frame" },
  { label: "React Leaflet", cat: "frame" },
  { label: "YOLO", cat: "frame" },
  { label: "Agno", cat: "frame" },
  { label: "Electron", cat: "frame" },
  { label: "JUnit", cat: "frame" },
  { label: "Jest", cat: "frame" },
  { label: "Firebase", cat: "tool" },
  { label: "SQLite", cat: "tool" },
  { label: "AWS", cat: "tool" },
  { label: "Docker", cat: "tool" },
  { label: "Vite", cat: "tool" },
  { label: "Vercel", cat: "tool" },
  { label: "Google Colab", cat: "tool" },
  { label: "REST APIs", cat: "tool" },
  { label: "Git", cat: "dev" },
  { label: "GitHub", cat: "dev" },
  { label: "GitLab", cat: "dev" },
  { label: "VS Code", cat: "dev" },
  { label: "Xcode", cat: "dev" },
  { label: "Claude Code", cat: "dev" },
  { label: "Codex", cat: "dev" },
  { label: "Jira", cat: "dev" },
  { label: "Figma", cat: "dev" },
  { label: "Agile/Scrum", cat: "dev" },
]

export const catLabels: Record<string, string> = {
  lang: "Languages",
  frame: "Frameworks / Libraries",
  tool: "Platforms / Tools",
  dev: "Development / Design",
}

export const portfolioData = {
  name: "Great-Anthony Umukoro",
  title: "Software Developer | AI Systems | Backend & DevOps",
  location: "Baltimore, MD",
  email: "greatanthony12@gmail.com",
  github: "https://github.com/GreatlyDev",
  linkedin: "https://www.linkedin.com/in/greatops/",
  resume: "/assets/Great-Anthony_Umukoro_Resume.pdf",
  
  summary: "DevOps-oriented software developer building backend and full-stack systems that connect APIs, databases, containers, CI/CD workflows, and operational dashboards. Computer Science major at Morgan State University.",
  
  education: {
    school: "Morgan State University",
    degree: "B.S. Computer Science",
    graduation: "Expected Dec 2026",
    honors: ["Dean's List", "GPA 3.3"],
  },

  heroProof: [
    {
      label: "Profile",
      title: "Professional Presence",
      description: "Software developer focused on backend, DevOps, AI systems, and polished product experiences.",
      image: "/assets/hero/profile.jpg",
    },
    {
      label: "Hackathon",
      title: "MorganHacks Runner-Up",
      description: "Second-place MorganHacks recognition for a technical build under competition constraints.",
      image: "/assets/hero/morganhacks-runner-up.jpg",
    },
    {
      label: "Leadership",
      title: "SACS Membership",
      description: "Inducted through SACS (Society for the Advancement of Computer Science) at Morgan State University.",
      image: "/assets/hero/sacs-membership.jpg",
    },
    {
      label: "Community",
      title: "SACS Recognition",
      description: "Computer science community, mentorship, and student leadership at Morgan State.",
      image: "/assets/hero/sacs-recognition.jpg",
    },
  ],
  
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "HTML/CSS", "C++"],
    frameworks: ["FastAPI", "React", "Next.js", "Vite", "Tailwind CSS", "Three.js"],
    databases: ["PostgreSQL", "MySQL", "SQLite", "Redis"],
    devops: ["Docker", "Docker Compose", "GitHub Actions", "Linux", "Git"],
    cloud: ["Google Cloud", "Vercel", "AWS"],
    ai: ["Google Gemini", "Google ADK", "Vertex AI", "OpenAI", "Pinecone", "pgvector"],
    other: ["SQLAlchemy", "Pydantic", "REST APIs", "WebSockets", "Semantic Extraction", "Agentic Workflows"],
  },
  
  projects: [
    {
      name: "Kairos",
      tagline: "AI Knowledge Graph & Multi-Agent Reasoning Platform",
      award: "First Runner-Up, Morgan 2026 Hackathon",
      description: "File-connected knowledge system that scans notes, code, PDFs, Markdown, and research files; extracts semantic concepts and relationships with Gemini; visualizes the graph as an interactive 3D galaxy in Three.js.",
      features: [
        "Graph-grounded reasoning with up to 20 cognitive agents",
        "Sub-question decomposition with Gemini Flash/Pro routing",
        "WebSocket streaming with persistent memory",
        "PostgreSQL 17 with pgvector for semantic search",
        "RRF fusion for keyword and vector search",
        "Docker Compose deployment with Python CLI",
      ],
      tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Three.js", "WebSockets", "Docker"],
      color: "cyan",
    },
    {
      name: "ADFA",
      tagline: "Automated Deployment Feedback Assistant",
      description: "DevOps API/dashboard that ingests CI/CD logs, stores deployment history, and classifies failed, timeout, and permission-denied deployment patterns.",
      features: [
        "CI/CD log ingestion and analysis",
        "Deployment pattern classification",
        "Real-time deployment status tracking",
        "Automated failure detection",
      ],
      tech: ["Python", "FastAPI", "SQLAlchemy", "Docker", "GitHub Actions", "PostgreSQL"],
      color: "green",
    },
    {
      name: "StudyFlow",
      tagline: "AI Study Optimization Platform",
      description: "Full-stack student productivity app with JWT auth, course and assignment CRUD, study schedules, reminders, saved materials, flashcards, practice quizzes, score tracking, and AI-supported recommendation cards.",
      features: [
        "JWT authentication system",
        "Course and assignment management",
        "AI-powered study recommendations",
        "Flashcards and practice quizzes",
        "Score tracking and analytics",
      ],
      tech: ["FastAPI", "React", "Vite", "SQLite", "JWT"],
      color: "purple",
    },
    {
      name: "Cerebro OSRS",
      tagline: "Account-Aware OSRS Advisor",
      description: "Account-aware OSRS advisor combining structured game knowledge with natural-language recommendations for skills, quests, gear, teleports, and routing.",
      features: [
        "Natural language game recommendations",
        "Account-aware suggestions",
        "Quest and skill routing optimization",
        "Gear and teleport recommendations",
      ],
      tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Redis"],
      color: "amber",
    },
  ],
  
  experience: [
    {
      role: "Founder & President",
      company: "DevOps for the Future",
      location: "Morgan State University",
      type: "leadership",
    },
    {
      role: "SACS (Society for the Advancement of Computer Science) Board Member - Mentorship Coordinator",
      company: "Morgan State University",
      location: "Baltimore, MD",
      type: "leadership",
    },
    {
      role: "Amnesty Associate",
      company: "Amazon",
      location: "Baltimore, MD",
      type: "work",
    },
    {
      role: "Armed Transport Officer",
      company: "Brink's",
      location: "Baltimore, MD",
      type: "work",
    },
  ],
  
  skillCategories: [
    { name: "DevOps", skills: ["Docker", "Docker Compose", "GitHub Actions", "Linux", "Git"], color: "cyan" },
    { name: "Cloud", skills: ["Google Cloud", "Vercel", "AWS"], color: "purple" },
    { name: "Backend", skills: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "REST APIs"], color: "green" },
    { name: "Frontend", skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Three.js"], color: "amber" },
    { name: "Databases", skills: ["PostgreSQL", "MySQL", "SQLite", "Redis", "pgvector"], color: "cyan" },
    { name: "AI/ML", skills: ["Google Gemini", "Vertex AI", "OpenAI", "Pinecone", "Semantic Extraction"], color: "purple" },
    { name: "Languages", skills: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "C++"], color: "green" },
  ],
}

export type PortfolioData = typeof portfolioData

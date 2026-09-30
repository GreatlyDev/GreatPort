export const portfolioData = {
  name: "Great-Anthony Umukoro",
  title: "Early-Career DevOps & Cloud Engineer | CI/CD & Automation",
  location: "Baltimore, MD",
  email: "greatanthony12@gmail.com",
  github: "https://github.com/GreatlyDev",
  linkedin: "https://www.linkedin.com/in/greatops/",
  resume: "/assets/Great-Anthony_Umukoro_Resume.pdf",
  resumeView: "/resume",
  resumeDownload: "/resume/download",
  
  summary: "Early-career DevOps and cloud engineering candidate completing a B.S. in Computer Science in December 2026. Built a FastAPI deployment-feedback service, containerized applications, and CI/CD workflows; brings operations experience monitoring alerts and troubleshooting robotics workflows at Amazon.",
  
  education: {
    school: "Morgan State University",
    degree: "B.S. Computer Science",
    graduation: "Expected Dec 2026",
    honors: ["Dean's List", "GPA 3.3"],
    coursework: ["Operating Systems", "Computer Networks", "Computer Architecture", "Data Structures & Algorithms"],
  },

  certifications: [
    { name: "AWS Certified Solutions Architect - Associate", status: "In progress" },
    { name: "HashiCorp Certified: Terraform Associate", status: "In progress" },
  ],

  heroProof: [
    {
      label: "Profile",
      title: "Professional Presence",
      description: "Computer Science major building deployment tooling, APIs, and containerized applications.",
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
      title: "Computer Science Community",
      description: "Inducted through SACS (Society for the Advancement of Computer Science) at Morgan State University.",
      image: "/assets/hero/sacs-membership.jpg",
    },
    {
      label: "Community",
      title: "Student Leadership",
      description: "Computer science community, mentorship, and student leadership at Morgan State.",
      image: "/assets/hero/sacs-recognition.jpg",
    },
  ],
  
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "HTML/CSS", "C++"],
    frameworks: ["FastAPI", "React", "Next.js", "Vite", "Tailwind CSS", "Three.js"],
    databases: ["PostgreSQL", "MySQL", "SQLite", "Redis"],
    devops: ["Docker", "Docker Compose", "GitHub Actions", "Linux shell (basic)", "Git"],
    cloud: ["AWS (SAA study)", "Terraform (Associate study)"],
    ai: ["Google Gemini", "Google ADK", "Vertex AI", "OpenAI Responses API", "Pinecone", "pgvector"],
    other: ["SQLAlchemy", "Pydantic", "REST APIs", "WebSockets", "Alembic", "pytest"],
  },
  
  projects: [
    {
      name: "Kairos",
      tagline: "AI Knowledge Graph & Multi-Agent Reasoning Platform",
      award: "First Runner-Up, Morgan 2026 Hackathon",
      role: "Contributor on a four-person hackathon team",
      repo: null,
      description: "Team-built platform that turns research files into an interactive knowledge graph with Gemini, agent reasoning, WebSockets, and PostgreSQL/pgvector.",
      features: [
        "Research files transformed into a knowledge graph",
        "Multi-agent reasoning with Gemini",
        "WebSocket communication",
        "PostgreSQL and pgvector-backed data layer",
      ],
      tech: ["Google Gemini", "PostgreSQL", "pgvector", "WebSockets"],
      color: "cyan",
    },
    {
      name: "ADFA",
      tagline: "Automated Deployment Feedback Assistant",
      role: "API, dashboard, containerization, and CI implementation",
      repo: "https://github.com/GreatlyDev/adfa-devops-assistant",
      award: null,
      description: "DevOps API/dashboard that ingests CI/CD logs, stores deployment history, and classifies failed, timeout, and permission-denied deployment patterns.",
      features: [
        "CI/CD log ingestion and analysis",
        "Deployment pattern classification",
        "REST endpoints and Alembic migrations",
        "Docker Compose stack and GitHub Actions CI with pytest coverage",
      ],
      tech: ["Python", "FastAPI", "SQLAlchemy", "Docker", "GitHub Actions", "PostgreSQL"],
      color: "green",
    },
    {
      name: "StudyFlow",
      tagline: "AI Study Optimization Platform",
      role: "Product Owner and AI recommendations implementation",
      repo: "https://github.com/GreatlyDev/StudyFlow",
      award: null,
      description: "Full-stack student productivity app with JWT auth, course and assignment CRUD, study schedules, reminders, saved materials, flashcards, practice quizzes, score tracking, and AI-supported recommendation cards.",
      features: [
        "JWT authentication system",
        "Course and assignment management",
        "OpenAI-backed recommendations with a rule-based fallback",
        "Flashcard generation from saved study materials",
        "Team-built prototype with quizzes and score tracking",
      ],
      tech: ["FastAPI", "React", "Vite", "SQLite", "JWT"],
      color: "purple",
    },
    {
      name: "Cerebro OSRS",
      tagline: "Account-Aware OSRS Advisor",
      role: "Account-aware advisor and RuneLite companion scaffold",
      repo: null,
      award: null,
      description: "Account-aware advisor combining structured game knowledge, OSRS Hiscores sync, and natural-language recommendations, with a RuneLite companion scaffold for richer account context.",
      features: [
        "Natural language game recommendations",
        "Account-aware suggestions",
        "OSRS Hiscores synchronization",
        "RuneLite companion scaffold for account context",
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
      dates: "Nov 2024 - Present",
      description: "Lead a student organization focused on DevOps, cloud, automation, software delivery, and technical career preparation.",
    },
    {
      role: "SACS (Society for the Advancement of Computer Science) Board Member - Mentorship Coordinator",
      company: "Morgan State University",
      location: "Baltimore, MD",
      type: "leadership",
      dates: "Present",
      description: "Plan and organize career and technical events for Morgan State University's Computer Science organization.",
    },
    {
      role: "Amnesty Associate",
      company: "Amazon",
      location: "Baltimore, MD",
      type: "work",
      dates: "Oct 2016 - Dec 2018",
      description: "Monitored alerts in automated robotics operations, troubleshot issues, and helped restore workflow efficiency in a high-throughput environment.",
    },
    {
      role: "Armed Transport Officer",
      company: "Brink's",
      location: "Baltimore, MD",
      type: "work",
      dates: "Jun 2021 - Feb 2023",
      description: "Executed secure asset transport while following strict safety, operational security, communication, and risk-management protocols.",
    },
  ],
  
  skillCategories: [
    { name: "DevOps", skills: ["Docker", "Docker Compose", "GitHub Actions", "Linux shell (basic)", "Git"], color: "cyan" },
    { name: "Cloud / Certification Study", skills: ["AWS (SAA study)", "Terraform (Associate study)"], color: "purple" },
    { name: "Backend", skills: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "REST APIs", "WebSockets", "Alembic", "pytest"], color: "green" },
    { name: "Frontend", skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Three.js"], color: "amber" },
    { name: "Databases", skills: ["PostgreSQL", "MySQL", "SQLite", "Redis", "pgvector"], color: "cyan" },
    { name: "AI Systems", skills: ["Google Gemini", "Google ADK", "Vertex AI", "OpenAI Responses API", "Pinecone"], color: "purple" },
    { name: "Languages", skills: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "C++"], color: "green" },
  ],
}

export type PortfolioData = typeof portfolioData

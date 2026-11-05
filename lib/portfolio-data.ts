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
  
  summary: "Early-career DevOps and cloud engineering candidate completing a B.S. in Computer Science in December 2026. Hands-on project work includes AWS EKS deployment, CI/CD release checks, infrastructure analysis, and AI application integration.",
  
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
    cloud: ["AWS EKS", "AWS ECR", "CloudFormation", "Kubernetes", "Terraform (certification study)"],
    ai: ["Google Gemini", "Google ADK", "Vertex AI", "OpenAI Responses API", "Pinecone", "pgvector"],
    other: ["SQLAlchemy", "Pydantic", "REST APIs", "WebSockets", "Alembic", "pytest"],
  },
  
  projects: [
    {
      name: "StrawHats MLOps",
      tagline: "Containerized ML Delivery on AWS EKS",
      role: "Deployment & integration contributor on a three-person course team",
      repo: "https://github.com/GreatlyDev/StrawHats-MLOps",
      award: null,
      description: "Deployed a containerized ML service to a temporary AWS EKS stack; verified scaling, rollback, and inference before removing the stack. The public browser demo does not run a live cluster.",
      features: ["CloudFormation and ECR integration", "Kubernetes readiness and rollback", "Prometheus and Grafana monitoring", "GitHub Actions release checks"],
      tech: ["AWS EKS", "Docker", "GitHub Actions", "CloudFormation", "Grafana"],
      color: "green",
    },
    {
      name: "ADIA",
      tagline: "Deployment Risk & IaC Analysis",
      role: "Project developer",
      repo: "https://github.com/GreatlyDev/ADIA",
      award: null,
      description: "Terraform-plan and Checkov JSON parsers surface IAM, networking, and public-exposure findings with traceable evidence. The dashboard reads seeded records; webhook ingestion stores event metadata.",
      features: ["Deterministic infrastructure parsers", "Source-linked evidence", "Signed GitHub Actions webhook", "Idempotent Supabase persistence"],
      tech: ["TypeScript", "Next.js", "Supabase", "Terraform JSON"],
      color: "cyan",
    },
    {
      name: "Kairos",
      tagline: "AI Research Platform",
      role: "Deployment & frontend AI integration on a four-person team",
      repo: null,
      award: "First Runner-Up, Morgan 2026 Hackathon",
      description: "A Gemini-powered research platform that connects research files in an interactive knowledge graph. The public website currently opens to the waitlist.",
      features: ["Research knowledge graph", "Gemini integration", "Frontend AI integration", "Team deployment"],
      tech: ["Google Gemini", "React", "PostgreSQL", "WebSockets"],
      color: "purple",
    },
    {
      name: "Cerebro OSRS",
      tagline: "Account-Aware OSRS Advisor",
      role: "In-development project",
      repo: null,
      award: null,
      description: "React and FastAPI application with account context, saved conversations, knowledge retrieval, and planning tools. Not publicly deployed.",
      features: ["Saved conversations and knowledge retrieval", "PostgreSQL-backed request limits", "Isolated local staging and readiness checks", "Backend, frontend, and database CI checks"],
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
      description: "Lead a Morgan State student organization focused on DevOps, cloud, automation and technical career preparation.",
    },
    {
      role: "SACS (Society for the Advancement of Computer Science) - Mentorship Coordinator & Board Member",
      company: "Morgan State University",
      location: "Baltimore, MD",
      type: "leadership",
      dates: "Dec 2025 - Present",
      description: "Plan and organize career and technical events for Morgan State's Computer Science organization.",
    },
    {
      role: "Amnesty Associate",
      company: "Amazon",
      location: "Baltimore, MD",
      type: "work",
      dates: "Oct 2016 - Dec 2018",
      description: "Monitored alerts, troubleshot issues and helped restore workflow efficiency in automated robotics operations.",
    },
    {
      role: "Armed Transport Officer",
      company: "Brink's",
      location: "Baltimore, MD",
      type: "work",
      dates: "Jun 2021 - Feb 2023",
      description: "Executed secure asset transport under strict safety, security and communication protocols.",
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

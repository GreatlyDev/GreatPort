import type { Metadata } from "next"
import { ArrowLeft, Download, FileText, Github, Linkedin, Mail } from "lucide-react"
import { portfolioData } from "@/lib/portfolio-data"
import styles from "./resume.module.css"

export const metadata: Metadata = {
  title: "Resume | Great-Anthony Umukoro",
  description: "Great-Anthony Umukoro's education, DevOps projects, technical skills, and experience.",
}

// These highlights follow the supplied PDF; the portfolio has fuller project descriptions.
const projects = [
  {
    name: "ADFA",
    title: "ADFA - Automated Deployment Feedback Assistant",
    tech: "Python, FastAPI, SQLAlchemy, PostgreSQL, Docker, GitHub Actions",
    bullets: [
      "Built a FastAPI API and dashboard that ingests CI/CD logs, stores deployment history, and classifies failed, timed-out, and permission-denied deployment patterns.",
      "Implemented REST endpoints and Alembic migrations; containerized the FastAPI/PostgreSQL stack with Docker Compose and added GitHub Actions CI plus pytest coverage for core API behavior.",
    ],
  },
  {
    name: "Kairos",
    title: "Kairos - Multi-Agent AI Knowledge Graph (4-person team)",
    tech: "Morgan 2026 Hackathon - First Runner-Up",
    bullets: [
      "Team-built platform uses Gemini to turn research files into an interactive knowledge graph, with agent reasoning, WebSockets, and PostgreSQL/pgvector.",
    ],
  },
  {
    name: "StudyFlow",
    title: "StudyFlow - AI Study Optimization Platform (Team Project)",
    tech: "FastAPI, React, Vite, SQLite, JWT",
    bullets: [
      "Implemented OpenAI-backed recommendations and flashcard generation using saved study materials. Retained rule-based recommendations as the API fallback and served as Product Owner for the team prototype.",
    ],
  },
  {
    name: "Cerebro OSRS",
    title: "Cerebro OSRS - Account-Aware Recommendation Platform",
    tech: "React, TypeScript, FastAPI, PostgreSQL, Redis",
    bullets: [
      "Built an account-aware advisor combining structured game knowledge, OSRS Hiscores sync, and natural-language recommendations; designed a RuneLite companion scaffold for richer account context.",
    ],
  },
]

const skills = [
  { label: "Programming", values: portfolioData.skills.languages },
  { label: "Cloud / DevOps", values: [...portfolioData.skills.cloud, ...portfolioData.skills.devops] },
  { label: "Backend / Data", values: ["FastAPI", ...portfolioData.skills.other, ...portfolioData.skills.databases, "pgvector"] },
  { label: "AI / Frontend", values: [...portfolioData.skills.ai.filter((skill) => skill !== "pgvector"), ...portfolioData.skills.frameworks.filter((skill) => skill !== "FastAPI")] },
]

export default function ResumePage() {
  return (
    <main className={styles.reader}>
      <nav className={styles.toolbar} aria-label="Resume actions">
        <div className={styles.toolbarInner}>
          <a href="/" className={styles.backLink}>
            <ArrowLeft size={18} aria-hidden="true" />
            Portfolio
          </a>
          <div className={styles.actions}>
            <a href={portfolioData.resume} target="_blank" rel="noopener noreferrer" className={styles.pdfLink} aria-label="View original resume PDF" title="View original resume PDF">
              <FileText size={18} aria-hidden="true" />
            </a>
            <a href={portfolioData.resumeDownload} download="Great-Anthony_Umukoro_Resume.pdf" className={styles.downloadLink}>
              <Download size={18} aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </nav>

      <article className={styles.document} aria-labelledby="resume-name">
        <header className={styles.identity}>
          <h1 id="resume-name">{portfolioData.name}</h1>
          <p className={styles.position}>{portfolioData.title}</p>
          <p className={styles.location}>{portfolioData.location}</p>
          <div className={styles.contacts}>
            <a href={`mailto:${portfolioData.email}`}><Mail size={16} aria-hidden="true" />{portfolioData.email}</a>
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</a>
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          <h3>{portfolioData.education.school}</h3>
          <p>{portfolioData.education.degree}, expected December 2026</p>
          <p>GPA: 3.3 | Dean&apos;s List</p>
          <p><strong>Relevant coursework:</strong> {portfolioData.education.coursework.join(", ")}</p>
        </section>

        <section className={styles.section} aria-labelledby="resume-summary">
          <h2 id="resume-summary">Summary</h2>
          <p>{portfolioData.summary}</p>
        </section>

        <section className={styles.section} aria-labelledby="resume-certifications">
          <h2 id="resume-certifications">Certifications in progress</h2>
          <ul className={styles.list}>
            {portfolioData.certifications.map((certification) => <li key={certification.name}>{certification.name}</li>)}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical skills</h2>
          <dl className={styles.skills}>
            {skills.map((category) => (
              <div key={category.label}>
                <dt>{category.label}</dt>
                <dd>{category.values.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section} aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected projects</h2>
          <div className={styles.entries}>
            {projects.map((project) => {
              const repo = portfolioData.projects.find((entry) => entry.name === project.name)?.repo
              return (
                <div key={project.name} className={styles.entry}>
                  <h3>{project.title}</h3>
                  <p className={styles.detail}>{project.tech}</p>
                  <ul className={styles.list}>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  {repo && <a href={repo} target="_blank" rel="noopener noreferrer" className={styles.codeLink}><Github size={16} aria-hidden="true" />{project.name} on GitHub</a>}
                </div>
              )
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="resume-experience">
          <h2 id="resume-experience">Leadership &amp; experience</h2>
          <div className={styles.entries}>
            {portfolioData.experience.map((experience) => (
              <div key={experience.role} className={styles.entry}>
                <h3>{experience.role}</h3>
                <p className={styles.detail}>{experience.company} | {experience.location}</p>
                <p className={styles.dates}>{experience.dates}</p>
                <p>{experience.description}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  )
}

import type { Metadata } from "next"
import { Download, FileText, Github, Linkedin, Mail } from "lucide-react"
import { archivo, HorizonMark } from "../brand"
import { portfolioData } from "@/lib/portfolio-data"
import styles from "./resume.module.css"

export const metadata: Metadata = {
  title: "Resume | Great-Anthony Umukoro",
  description: "Great-Anthony Umukoro's education, DevOps projects, technical skills, and experience.",
}

// These highlights follow the supplied PDF; the portfolio has fuller project descriptions.
const projects = [
  {
    name: "StrawHats MLOps",
    title: "StrawHats MLOps",
    tech: "Deployment & Integration Contributor | 3-person course team",
    repo: "https://github.com/GreatlyDev/StrawHats-MLOps",
    bullets: [
      "Deployed a containerized ML service to AWS EKS with CloudFormation/ECR; verified scaling, rollback and inference, then removed the temporary stack.",
      "Implemented Kubernetes readiness and rollback logic, Prometheus/Grafana monitoring, and GitHub Actions release gates with verified container image digests.",
    ],
  },
  {
    name: "Kairos",
    title: "Kairos - AI Research Platform",
    tech: "Deployment & Frontend AI Integration",
    repo: null,
    bullets: [
      "Handled deployment and integrated AI into the frontend of a Gemini-powered research platform with an interactive knowledge graph.",
      "Our four-person team took 2nd place at MorganHacks 2026.",
    ],
  },
  {
    name: "ADIA",
    title: "ADIA - Deployment Risk & IaC Analysis",
    tech: "Project Developer | TypeScript, Next.js, Supabase",
    repo: "https://github.com/GreatlyDev/ADIA",
    bullets: [
      "Built TypeScript parsers for Terraform-plan and Checkov JSON, flagging IAM, networking and public-exposure changes with traceable evidence.",
      "Implemented signed GitHub Actions webhook ingestion, idempotent Supabase persistence and a Next.js dashboard for seeded deployment-risk records.",
    ],
  },
  {
    name: "Cerebro OSRS",
    title: "Cerebro OSRS",
    tech: "In-development project | FastAPI, PostgreSQL, React",
    repo: null,
    bullets: [
      "Added shared PostgreSQL-backed request limits and optional AI quotas to a FastAPI account-advisor backend with saved conversations and knowledge retrieval.",
      "Built isolated local staging with database migrations and readiness checks; added backend, frontend and PostgreSQL checks in GitHub Actions.",
    ],
  },
]

const skills = [
  { label: "Cloud / Infrastructure", values: ["AWS EKS and ECR", "CloudFormation", "Kubernetes", "Terraform (certification study)"] },
  { label: "Containers / Delivery", values: ["Docker", "Docker Compose", "GitHub Actions", "Git"] },
  { label: "Monitoring / Operations", values: ["Prometheus", "Grafana", "Linux shell (basic)"] },
  { label: "Programming / Backend", values: ["Python", "TypeScript", "JavaScript", "SQL", "FastAPI", "PostgreSQL", "pytest"] },
  { label: "AI / Frontend", values: ["OpenAI", "Gemini", "LangChain", "React", "Next.js", "Vite"] },
]

export default function ResumePage() {
  return (
    <main className={`${styles.reader} ${archivo.className}`}>
      <nav className={styles.toolbar} aria-label="Resume actions">
        <div className={styles.toolbarInner}>
          <a href="/" className={styles.backLink} aria-label="GreatOps portfolio home">
            <HorizonMark />GreatOps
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
          <p className={styles.position}>DevOps &amp; Cloud Engineering</p>
          <p className={styles.location}>{portfolioData.location}</p>
          <div className={styles.contacts}>
            <a href={`mailto:${portfolioData.email}`}><Mail size={16} aria-hidden="true" />{portfolioData.email}</a>
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</a>
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected projects</h2>
          <div className={styles.entries}>
            {projects.map((project) => {
              const repo = project.repo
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

        <section className={styles.section} aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          <h3>{portfolioData.education.school}</h3>
          <p>{portfolioData.education.degree}</p>
          <p className={styles.dates}>{portfolioData.education.graduation}</p>
          <p>GPA: 3.3 | Dean&apos;s List</p>
          <p>M.S. in Advanced Computing</p>
          <p className={styles.dates}>Spring 2027 start | Expected May 2028</p>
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

import { Archivo, IBM_Plex_Mono } from "next/font/google"
import { ArrowUpRight, ArrowDownRight, CodeXml, Plus, FileJson, ShieldCheck, ArrowDown, ScanLine, Database, ArrowRight, PanelsTopLeft, Download, ArrowUp } from "lucide-react"
import { ProjectGallery, CommunityGallery } from "./studio-galleries"
import { StarField } from "./studio-star-field"
import "./studio.css"

const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--studio-sans" })
const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap", variable: "--studio-mono" })

export function StudioPortfolio() {
  return (
    <div className={`studio ${archivo.variable} ${mono.variable}`}>
      <StarField />
      <main id="main-content" tabIndex={-1}>
  <a className="skip-link" href="#main-content">Skip to main content</a>
  <div className="opening" id="top">
    <header className="site-header wrap">
      <a href="#top" className="wordmark" aria-label="GreatOps home">GreatOps<span className="brand-period">.</span></a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a><a href="#about">About</a><a href="/resume" target="_blank" rel="noopener">Resume <ArrowUpRight aria-hidden="true" /></a><a href="#contact">Contact</a>
      </nav>
    </header>
    <div>
      <section className="intro wrap" aria-labelledby="name">
        <div className="intro-copy">
          <p className="eyebrow">DevOps &amp; cloud engineering</p>
          <h1 id="name">Great-Anthony<br /><span>Umukoro</span><span className="name-period">.</span></h1>
          <p className="intro-description">I build applications and the systems that run them. Computer science at Morgan State, with hands-on work in cloud deployment, automation, and AI.</p>
          <div className="hero-actions"><a href="#work" className="primary-link">Explore my work <ArrowDownRight aria-hidden="true" /></a><a href="/resume" className="text-link" target="_blank" rel="noopener">Read my resume <ArrowUpRight aria-hidden="true" /></a></div>
        </div>
        <figure className="portrait">
          <img src="/assets/hero/profile.jpg" width="1189" height="1272" alt="Great-Anthony Umukoro in a gray suit" fetchPriority="high" />
          <figcaption><span>Baltimore, Maryland</span><span>CS '26 / Morgan State</span></figcaption>
        </figure>
      </section>
      <div className="hero-bottom wrap">
        <p>Cloud infrastructure <span>/</span> Software engineering <span>/</span> Applied AI</p>
        <div className="social-links"><a href="https://github.com/GreatlyDev" target="_blank" rel="noopener">GitHub <ArrowUpRight aria-hidden="true" /></a><a href="https://www.linkedin.com/in/greatops/" target="_blank" rel="noopener">LinkedIn <ArrowUpRight aria-hidden="true" /></a></div>
      </div>
    </div>
  </div>
  <section id="work" className="work-section section-band" aria-labelledby="work-title">
    <div className="wrap">
      <div className="section-heading"><div><p className="eyebrow">01 / Project index</p><h2 id="work-title">Selected work</h2></div><p>Cloud deployments, infrastructure analysis,<br />and AI applications.</p></div>
      <article className="featured-project" id="strawhats">
<ProjectGallery project="strawhats" />
        <div className="project-copy"><p className="eyebrow">01 / Cloud &amp; delivery</p><h3>StrawHats MLOps</h3><p className="project-description">From a containerized model to an AWS EKS deployment.</p><p>I contributed deployment and integration work on a three-person course team: ECR images, CloudFormation, Kubernetes readiness, and release checks.</p><dl className="project-facts"><div><dt>My role</dt><dd>Deployment &amp; integration contributor</dd></div><div><dt>Stack</dt><dd>AWS EKS / Docker / GitHub Actions / Grafana</dd></div></dl><div className="project-links"><a href="https://strawhats-mlops.vercel.app" target="_blank" rel="noopener">Explore demo <ArrowUpRight aria-hidden="true" /></a><a href="https://github.com/GreatlyDev/StrawHats-MLOps" target="_blank" rel="noopener">Repository <CodeXml aria-hidden="true" /></a></div><details><summary>Engineering notes <Plus aria-hidden="true" /></summary><p>Verified scaling, rollback, and inference in a temporary AWS stack, then removed that stack. The public demo runs browser predictions and Kubernetes configuration previews; it does not operate a live cluster.</p></details></div>
      </article>
      <article className="featured-project second-project" id="adia">
        <figure className="project-figure architecture-figure"><div className="architecture"><div className="diagram-heading"><strong>ADIA</strong><span>Evidence flow</span></div><div className="diagram-inputs"><div><FileJson aria-hidden="true" /><span>Terraform plan</span><small>Resource changes</small></div><div><ShieldCheck aria-hidden="true" /><span>Checkov JSON</span><small>Security findings</small></div></div><div className="diagram-connector" aria-hidden="true"><ArrowDown aria-hidden="true" /></div><div className="parser-node"><ScanLine aria-hidden="true" /><div><strong>Deterministic parsers</strong><span>Findings linked to source evidence</span></div></div><div className="diagram-connector" aria-hidden="true"><ArrowDown aria-hidden="true" /></div><div className="diagram-output"><Database aria-hidden="true" /><span>Supabase</span><ArrowRight aria-hidden="true" /><PanelsTopLeft aria-hidden="true" /><span>Next.js</span></div></div><figcaption><span>Architecture overview</span><span>Based on implemented fixture-analysis workflow</span></figcaption></figure>
        <div className="project-copy"><p className="eyebrow">02 / Infrastructure analysis</p><h3>ADIA</h3><p className="project-description">Deployment risk, with evidence you can trace.</p><p>I built Terraform plan and Checkov parsers to surface IAM, networking, and public-exposure findings, plus a signed GitHub Actions webhook and Supabase persistence.</p><dl className="project-facts"><div><dt>My role</dt><dd>Project developer</dd></div><div><dt>Stack</dt><dd>TypeScript / Next.js / Supabase / Terraform JSON</dd></div></dl><div className="project-links"><a href="https://github.com/GreatlyDev/ADIA" target="_blank" rel="noopener">Explore repository <ArrowUpRight aria-hidden="true" /></a></div><details><summary>Engineering notes <Plus aria-hidden="true" /></summary><p>The current public demo reads seeded anomaly and evidence records. Parsers work on validated fixture data. Webhook ingestion stores event metadata; it does not execute infrastructure or automatically run the parsers.</p></details></div>
      </article>

      <article className="featured-project" id="kairos">
        <ProjectGallery project="kairos" />
        <div className="project-copy">
          <p className="eyebrow">03 / AI research</p><h3>Kairos</h3>
          <p className="project-description">Research files, connected in a knowledge graph.</p>
          <p>A Gemini-powered research platform built with a four-person team. I worked on deployment and frontend AI integration.</p>
          <dl className="project-facts"><div><dt>My role</dt><dd>Deployment &amp; frontend AI integration</dd></div><div><dt>Milestone</dt><dd>First runner-up, Morgan 2026 Hackathon</dd></div></dl>
          <div className="project-links"><a href="https://askkairos.ai" target="_blank" rel="noopener">Visit Kairos <ArrowUpRight aria-hidden="true" /></a></div>
          <p className="project-state-note">The public site currently opens to the Kairos waitlist. The second image is our team award photo.</p>
        </div>
      </article>
      <article className="featured-project" id="cerebro">
        <ProjectGallery project="cerebro" />
        <div className="project-copy">
          <p className="eyebrow">04 / Software engineering</p><h3>Cerebro OSRS</h3>
          <p className="project-description">An account-aware advisor for Old School RuneScape.</p>
          <p>A React and FastAPI application with account context, saved conversations, knowledge retrieval, and planning tools.</p>
          <dl className="project-facts"><div><dt>Status</dt><dd>In development</dd></div><div><dt>Stack</dt><dd>React / FastAPI / PostgreSQL / Redis</dd></div></dl>
          <div className="project-links"><a href="mailto:greatanthony12@gmail.com?subject=Cerebro%20OSRS">Ask about Cerebro <ArrowUpRight aria-hidden="true" /></a></div>
          <details><summary>About these screenshots <Plus aria-hidden="true" /></summary><p>Captured from the existing GitHub code running locally. The screenshot environment uses a separate SQLite test database and an empty test account. No live player data or AI provider is connected. The application is not publicly deployed.</p></details>
        </div>
      </article>
    </div>
  </section>
  <section id="about" className="about-section section-band" aria-labelledby="about-title"><div className="wrap about-grid"><div><p className="eyebrow">02 / A little context</p><h2 id="about-title">The person<br />behind the work.</h2><a className="text-link" href="/resume" target="_blank" rel="noopener">Full experience &amp; education <ArrowUpRight aria-hidden="true" /></a></div><div className="about-copy"><p className="large-copy">I'm completing my B.S. in Computer Science at Morgan State University, expected December 2026.</p><p>My recent work connects application development with deployment: containers, CI/CD checks, cloud infrastructure, and interfaces that make technical systems easier to understand.</p><div className="about-line"><span>Community</span><p>Founder &amp; President, DevOps for the Future<br />Mentorship Coordinator &amp; Board Member, SACS (Society for the Advancement of Computer Science)</p></div><div className="about-line"><span>In progress</span><p>AWS Certified Solutions Architect - Associate<br />HashiCorp Certified Terraform Associate</p></div></div></div></section>
  <CommunityGallery />
  <footer id="contact" className="contact-section section-band"><div className="wrap"><div className="contact-main"><div><p className="eyebrow">04 / Contact</p><h2>Have something<br />in mind?</h2><p>DevOps, cloud, software engineering,<br />and thoughtful collaborations.</p></div><a className="email-link" href="mailto:greatanthony12@gmail.com">greatanthony12@gmail.com <ArrowUpRight aria-hidden="true" /></a></div><div className="footer-bottom"><span>Great-Anthony Umukoro / GreatOps</span><div><a href="https://github.com/GreatlyDev" target="_blank" rel="noopener">GitHub <ArrowUpRight aria-hidden="true" /></a><a href="https://www.linkedin.com/in/greatops/" target="_blank" rel="noopener">LinkedIn <ArrowUpRight aria-hidden="true" /></a><a href="/resume/download">Resume PDF <Download aria-hidden="true" /></a><a href="#top" className="icon-button" title="Back to top" aria-label="Back to top"><ArrowUp aria-hidden="true" /></a></div></div></div></footer>
      </main>
    </div>
  )
}

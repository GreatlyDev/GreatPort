import type { Metadata } from "next"
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google"
import { ArrowUp, ArrowUpRight, ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react"
import { CommunityGallery } from "@/components/portfolio/studio-galleries"
import { portfolioData as profile } from "@/lib/portfolio-data"
import { Navigation } from "./sky/navigation"
import { CloudLayer } from "./sky/cloud-layer"
import { Project, ViewProjects } from "./sky/project"
import { ProjectMark } from "./sky/project-diagram"
import { BaltimoreTime, CopyEmail } from "./sky/contact"
import "./orbit/orbit.css"
import "./cloud/cloud.css"
import "./sky/sky.css"
import "./sky/nightfall.css"
import "./sky/sky-framing.css"

const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--orbit-sans" })
const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--orbit-mono" })
const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], variable: "--cloud-serif" })

export const metadata: Metadata = {
  title: "Great-Anthony Umukoro | GreatOps Cloud",
  alternates: { canonical: "https://www.greatops.cloud/" },
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={profile.github} aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer">
        <Github aria-hidden="true" /> GitHub
      </a>
      <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
        <Linkedin aria-hidden="true" /> LinkedIn
      </a>
    </div>
  )
}

function HorizonMark() {
  return (
    <svg className="horizon-mark" viewBox="0 0 42 32" fill="none" aria-hidden="true">
      <path d="M6.75 17.5a14.25 14.25 0 0 1 28.5 0" stroke="currentColor" strokeWidth="2.3" />
      <path d="M1.5 18h39M6 23.2h30M13 28.3h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="21" cy="14" r="4.3" fill="currentColor" />
    </svg>
  )
}

export default function Home() {
  return (
    <div id="top" className={`orbit cloud skyscape nightfall ${archivo.variable} ${mono.variable} ${serif.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <CloudLayer />
      <header className="wrap masthead">
        <a className="monogram" href="#top" aria-label="GreatOps home"><HorizonMark />GreatOps</a>
        <Navigation />
        <a className="contact-link" href="#contact">Get in touch <ArrowDownRight aria-hidden="true" /></a>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="panorama" aria-label="Introduction">
          <div className="wrap hero-copy">
            <div className="byline">
              <a href="#about" aria-label="About Great-Anthony Umukoro">
                <img src={profile.heroProof[0].image} width="52" height="52" alt={profile.name} />
              </a>
              <p>DevOps &amp; Cloud Engineer</p>
            </div>
            <h1>Great-Anthony<br /><em>Umukoro</em></h1>
            <div className="actions">
              <ViewProjects />
              <a className="quick-resume" href={profile.resumeView} target="_blank" rel="noopener">
                Resume <ArrowUpRight aria-hidden="true" />
              </a>
              <SocialLinks />
            </div>
          </div>
          <div className="wrap bearing">
            <p><MapPin aria-hidden="true" />{profile.location}</p>
            <BaltimoreTime />
          </div>
        </section>

        <section id="work" className="wrap" tabIndex={-1} aria-labelledby="work-title">
          <h2 id="work-title">Selected projects</h2>
          <Project id="strawhats" />
          <Project id="adia" />
          <Project id="kairos" />
          <Project id="cerebro" />
        </section>

        <section id="about" className="wrap closing" aria-labelledby="about-title">
          <div className="biography">
            <h2 id="about-title">About me</h2>
            <p>I like the part of a deployment where you find out what breaks and how to get it running again.</p>
            <p>I founded DevOps for the Future at {profile.education.school}, where I earned my {profile.education.degree}.</p>
            <div className="links">
              <a href={profile.resumeView} target="_blank" rel="noopener">Read resume <ArrowUpRight aria-hidden="true" /></a>
              <a href={profile.resumeDownload} download>Download PDF <Download aria-hidden="true" /></a>
            </div>
          </div>
          <CommunityGallery />
        </section>
      </main>

      <footer id="contact" tabIndex={-1} aria-label="Contact">
        <div className="moonlight" aria-hidden="true" />
        <div className="night-chart" aria-hidden="true">
          <ProjectMark id="strawhats" />
          <ProjectMark id="adia" />
          <ProjectMark id="kairos" />
          <ProjectMark id="cerebro" />
        </div>
        <div className="wrap invitation">
          <h2><a href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight aria-hidden="true" /></a></h2>
          <div className="address">
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
        <div className="wrap colophon">
          <a className="signature" href="#top"><HorizonMark />{profile.name}</a>
          <SocialLinks />
          <a className="icon-button" href="#top" aria-label="Back to top" title="Back to top"><ArrowUp aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}

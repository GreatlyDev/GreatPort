import type { Metadata } from "next"
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google"
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { CommunityGallery } from "@/components/portfolio/studio-galleries"
import { portfolioData as profile } from "@/lib/portfolio-data"
import { Navigation } from "./sky/navigation"
import { CloudLayer } from "./sky/cloud-layer"
import { Project, ViewProjects } from "./sky/project"
import "./orbit/orbit.css"
import "./cloud/cloud.css"
import "./sky/sky.css"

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

export default function Home() {
  return (
    <div id="top" className={`orbit cloud skyscape ${archivo.variable} ${mono.variable} ${serif.variable}`}>
      <CloudLayer />
      <a className="skip" href="#main">Skip to content</a>
      <header className="wrap masthead">
        <Navigation />
        <a className="contact-link" href="#contact">Get in touch <ArrowUpRight aria-hidden="true" /></a>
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
            <h1>Great-Anthony<br /><em>Umukoro</em><span>.</span></h1>
            <div className="actions">
              <ViewProjects />
              <a className="quick-resume" href={profile.resumeView} target="_blank" rel="noopener">
                Resume <ArrowUpRight aria-hidden="true" />
              </a>
              <SocialLinks />
            </div>
          </div>
          <p className="wrap location"><MapPin aria-hidden="true" /> {profile.location}</p>
        </section>

        <section id="work" tabIndex={-1} aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title">Selected <em>projects<span>.</span></em></h2>
            <div className="pair">
              <Project id="strawhats" />
              <Project id="kairos" />
            </div>
          </div>
          <div className="passage" aria-hidden="true" />
          <div className="wrap pair">
            <Project id="adia" />
            <Project id="cerebro" />
          </div>
        </section>

        <section id="about" className="wrap closing" aria-labelledby="about-title">
          <div className="biography">
            <h2 id="about-title">About <em>me<span>.</span></em></h2>
            <p>I earned my {profile.education.degree} from {profile.education.school}.</p>
            <p>I enjoy the creative side of software engineering, especially turning an idea into something people can use. What draws me to DevOps and cloud engineering is the challenge of keeping that software reliable as it grows.</p>
            <div className="links">
              <a href={profile.resumeView} target="_blank" rel="noopener">Read resume <ArrowUpRight aria-hidden="true" /></a>
              <a href={profile.resumeDownload} download>Download PDF <Download aria-hidden="true" /></a>
            </div>
          </div>
          <CommunityGallery />
        </section>
      </main>
      <footer id="contact">
        <div className="wrap sign-off">
          <a className="email" href={`mailto:${profile.email}`}><Mail aria-hidden="true" />{profile.email}</a>
          <SocialLinks />
          <a href="#top" className="icon-button" aria-label="Back to top" title="Back to top"><ArrowUp aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}

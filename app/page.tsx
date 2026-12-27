import type { Metadata } from "next"
import { IBM_Plex_Mono, Instrument_Serif } from "next/font/google"
import { archivo, HorizonMark } from "./brand"
import { ArrowUp, ArrowUpRight, ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react"
import { CommunityGallery } from "@/components/portfolio/studio-galleries"
import { portfolioData as profile } from "@/lib/portfolio-data"
import { Navigation } from "./sky/navigation"
import { CloudLayer } from "./sky/cloud-layer"
import { Project, ViewProjects } from "./sky/project"
import { BaltimoreTime, CopyEmail } from "./sky/contact"
import "./orbit/orbit.css"
import "./cloud/cloud.css"
import "./sky/sky.css"
import "./sky/nightfall.css"
import "./sky/sky-framing.css"

const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--orbit-mono" })
const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], variable: "--cloud-serif" })

const title = "Great-Anthony Umukoro | GreatOps Cloud"
const shareImage = "https://www.greatops.cloud/greatops.jpg"

// Seven bright points from the centered 1800 × 400 star map.
// x, y, radius, cycle and starting offset in seconds
const twinklingStars = [
  [282, 211, 7, 6.4, 2.3],
  [507, 138, 8, 7.2, 5.1],
  [786, 172, 5, 4.9, 1.6],
  [933, 134, 6, 5.8, 4.4],
  [1004, 220, 8, 7.6, 0.5],
  [1267, 234, 5, 5.3, 3.1],
  [1478, 168, 7, 6.9, 1.2],
]

export const metadata: Metadata = {
  title,
  alternates: { canonical: "https://www.greatops.cloud/" },
  openGraph: {
    title,
    url: "https://www.greatops.cloud/",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "Great-Anthony Umukoro, DevOps and Cloud Engineer" }],
  },
  twitter: { card: "summary_large_image", title, images: [shareImage] },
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
            <p>At Amazon in Baltimore, I helped keep robots moving. Now I build tools for the people who keep software running.</p>
            <p>I earned my computer science degree at Morgan State, where I started DevOps for the Future so students could learn cloud engineering together.</p>
            <div className="links">
              <a href={profile.resumeView} target="_blank" rel="noopener">Read resume <ArrowUpRight aria-hidden="true" /></a>
              <a href={profile.resumeDownload} download>Download PDF <Download aria-hidden="true" /></a>
            </div>
          </div>
          <CommunityGallery />
        </section>
      </main>

      <footer id="contact" tabIndex={-1} aria-label="Contact">
        <div className="moonlight" aria-hidden="true">
          <CloudLayer night />
          <div className="night-stars">
            {twinklingStars.map(([x, y, radius, cycle, offset]) => (
              <span key={x} style={{
                marginLeft: x - 900, marginTop: y - 200, width: radius * 2,
                animationDuration: `${cycle}s`, animationDelay: `-${offset}s`,
              }} />
            ))}
          </div>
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

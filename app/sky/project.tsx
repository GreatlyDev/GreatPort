"use client"

import { useState, type MouseEvent } from "react"
import { ArrowDown, ArrowUpRight, ChevronDown, FileCheck2, Github, Layers, Map, Network } from "lucide-react"
import { ProjectGallery } from "@/components/portfolio/studio-galleries"
import { portfolioData } from "@/lib/portfolio-data"
import { projectMedia } from "@/lib/studio-media"

const adia = portfolioData.projects.find(p => p.name === "ADIA")!
const strawHats = portfolioData.projects.find(p => p.name === projectMedia.strawhats.title)!

const projects = {
  strawhats: {
    icon: Layers,
    title: strawHats.name,
    description: "I deployed an ML service on AWS EKS and tested scaling and rollback.",
    action: "Open browser demo",
    href: projectMedia.strawhats.href,
    notes: "On a three-person team, I tested how the service handled changes in demand and verified predictions. We removed the temporary AWS stack after testing. The demo runs in your browser.",
  },
  kairos: {
    icon: Network,
    title: projectMedia.kairos.title,
    description: "I integrated Gemini into a research tool that connects files in a knowledge graph.",
    action: "Visit waitlist",
    href: projectMedia.kairos.href,
    notes: "I handled deployment and connected the frontend to Gemini. Our four-person team took second place at the Morgan 2026 Hackathon.",
  },
  adia: {
    icon: FileCheck2,
    title: adia.name,
    description: "I built a tool that flags risky Terraform changes and shows the evidence behind each finding.",
    action: "View code on GitHub",
    href: adia.repo,
    notes: "I wrote parsers for Terraform plans and Checkov reports. They trace findings back to the source, including networking changes and public access. The dashboard uses sample records.",
  },
  cerebro: {
    icon: Map,
    title: projectMedia.cerebro.title,
    description: "I'm building a quest planner that uses your Old School RuneScape account data.",
    action: "View build screenshots",
    href: null,
    notes: "These screens show a local build with an empty test account. No live player data or AI provider is connected.",
  },
}

export function ViewProjects() {
  function goToWork(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!matchMedia("(pointer: coarse)").matches) return
    const work = document.getElementById("work")
    if (!work) return

    // Keep the fragment shareable without starting a second scroll for navigation or focus.
    event.preventDefault()
    const top = window.scrollY + work.getBoundingClientRect().top
    const hash = event.currentTarget.hash
    if (location.hash !== hash) history.pushState(null, "", hash)
    work.focus({ preventScroll: true })
    window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
  }

  return (
    <a href="#work" className="primary" onClick={goToWork}>
      View projects <ArrowDown aria-hidden="true" />
    </a>
  )
}

export function Project({ id }: { id: keyof typeof projects }) {
  const [expanded, setExpanded] = useState(false)
  const { title, icon: Icon, description, action, href, notes } = projects[id]
  const toggle = href ? "Notes" : action
  return (
    <article id={id} aria-labelledby={`${id}-title`}>
      <div className="project-intro">
        <h3 id={`${id}-title`}>
          <Icon aria-hidden="true" />{title}
          {id === "cerebro" && <small>In development</small>}
        </h3>
        <p>{description}</p>
        <div className="project-actions">
          {href && (
            <a href={href} className="destination" aria-label={`${action}: ${title}`} target="_blank" rel="noopener noreferrer">
              {action} <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          <button type="button" className={href ? "notes-toggle" : "destination"}
            aria-label={`${toggle}: ${title}`} aria-controls={`${id}-proof`} aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}>
            {toggle} <ChevronDown aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id={`${id}-proof`} className="proof" hidden={!expanded}>
        {expanded && (
          <>
            <p>{notes}</p>
            {id === "adia" ? (
              <figure className="evidence">
                <figcaption>Terraform plan + Checkov report</figcaption>
                <ArrowDown aria-hidden="true" />
                <span>Parse and match findings to source</span>
                <ArrowDown aria-hidden="true" />
                <span>Review evidence in the Next.js dashboard</span>
              </figure>
            ) : <ProjectGallery project={id} />}
            {id === "strawhats" && strawHats.repo && (
              <a href={strawHats.repo} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" /> Deployment code <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </>
        )}
      </div>
    </article>
  )
}

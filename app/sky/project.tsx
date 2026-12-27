"use client"

import { useLayoutEffect, useRef, useState, type MouseEvent } from "react"
import { ArrowDown, ArrowUpRight, ChevronDown, RotateCcw } from "lucide-react"
import { ProjectGallery } from "@/components/portfolio/studio-galleries"
import { portfolioData } from "@/lib/portfolio-data"
import { projectMedia } from "@/lib/studio-media"
import { ProjectDiagram, ProjectMark, type ProjectId } from "./project-diagram"
import "./walkthrough.css"

const adia = portfolioData.projects.find(p => p.name === "ADIA")!
const strawHats = portfolioData.projects.find(p => p.name === projectMedia.strawhats.title)!

const projects = {
  strawhats: {
    title: strawHats.name,
    description: "I deployed a machine learning service on AWS. When a rollback failed, I restored the saved version while both Kubernetes pods stayed ready.",
    action: "Live demo",
    href: projectMedia.strawhats.href,
    toggle: "Replay rollback",
    context: "EKS test · Oct 17, 2026",
    source: [`${strawHats.repo}/blob/main/README.md#verified-aws-demonstration--october-17-2026`, "Test log"],
    gallery: "Demo screens",
    start: 2,
    stages: [
      ["Deploy", "One pod serving", "The first generation handled a prediction for Iris setosa. That told me the service could reach the model."],
      ["Scale", "Two healthy pods", "After scaling up, I checked that the two ready pods each had a matching service endpoint."],
      ["Rollback", "503 on rollback", "The request failed before the model changed. Generation 2 stayed ready. How many replicas would the snapshot restore?"],
    ],
  },
  adia: {
    title: adia.name,
    description: "I built a tool that shows engineers which change in a Terraform plan triggered a security warning.",
    action: "View code",
    href: adia.repo,
    toggle: "Trace the finding",
    context: "Sample finding · seed.sql",
    source: [`${adia.repo}/blob/main/supabase/seed.sql#L272-L277`, "Inspect sample data"],
    start: 1,
    stages: [
      ["Plan", "A new security group", "My parser kept this address from the first planned change. The same address appears in the scan, tying the finding to this group."],
      ["Finding", "SSH open to anyone", "Checkov found a rule allowing any IP to reach port 22. ADIA matched the finding to the web security group."],
      ["Review", "Would you ship it?", "The sample records the rule, the affected resource and its file. Decide whether this change is ready."],
    ],
  },
  kairos: {
    title: projectMedia.kairos.title,
    description: "I deployed our app and added Gemini to help people explore links between research files. We won Best Use of Gemini API.",
    action: "Team write-up",
    href: "https://devpost.com/software/kairos-kos",
    toggle: "Trace duplicate events",
    gallery: "View award & screenshots",
  },
  cerebro: {
    title: projectMedia.cerebro.title,
    description: "I’m building a RuneScape advisor that helps players plan quests. I use a shared counter to enforce request limits.",
    action: null,
    href: null,
    toggle: "Test the limit",
    context: "Interactive example · Two requests",
    gallery: "Local screens",
  },
} as const satisfies Record<ProjectId, unknown>

function Walkthrough({ id }: { id: ProjectId }) {
  if (id === "cerebro") return <QuotaDemo />
  if (id === "kairos") return <ResearchDemo />
  return <ProjectStory id={id} />
}

function ProjectStory({ id }: { id: "strawhats" | "adia" }) {
  const story = projects[id]
  const [step, select] = useState<number>(story.start)
  const [retried, retry] = useState(false)
  const rollback = id === "strawhats" && step === 2
  return (
    <section className="walkthrough" aria-label={`${story.title} walkthrough`}>
      <div className="story">
        <p className="story-context">{story.context}</p>
        <div className="stage-detail" id={`${id}-detail`} aria-live="polite" aria-atomic="true">
          {story.stages.map(([label, title, text], index) => (
            <div key={label} aria-hidden={index !== step}>
              {retried && index === 2 ? (
                <>
                  <h4>Snapshot restored</h4>
                  <p>The retry restored the saved snapshot as generation 3. It already contained two replicas. We removed the stack after the test.</p>
                </>
              ) : (
                <>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </>
              )}
              {id === "adia" && <FindingRecord step={index} />}
            </div>
          ))}
        </div>
      </div>
      <div className="support">
        <ProjectDiagram id={id} step={step} retried={retried} />
        <div className="stage-buttons" role="group" aria-label={`${story.title} steps`}>
          {story.stages.map(([label], index) => (
            <button key={label} type="button" aria-pressed={step === index}
              aria-controls={`${id}-detail`} onClick={() => { select(index); retry(false) }}>
              {label}
            </button>
          ))}
        </div>
        {id === "strawhats" ? (
          <div className="run-control">
            <span>{["Generation 1", "Generation 2", retried ? "Generation 3" : "HTTP 503"][step]}</span>
            <button type="button" className="retry" onClick={() => {
              if (rollback) retry(!retried)
              else select(step + 1)
            }} aria-controls="strawhats-detail">
              {rollback && <RotateCcw aria-hidden />}
              {rollback ? (retried ? "Replay 503" : "Retry rollback") : step ? "Attempt rollback" : "Scale to two"}
            </button>
          </div>
        ) : <ReviewDecision step={step} />}
      </div>
      <div className="sources">
        <a href={story.source[0]} target="_blank" rel="noopener noreferrer">{story.source[1]} <ArrowUpRight aria-hidden /></a>
        {id === "strawhats" && <ProjectGallery project={id} trigger={projects.strawhats.gallery} />}
      </div>
    </section>
  )
}

// Verbatim values, in source order, from ADIA's public supabase/seed.sql.
const findingLines = [
  "CKV_AWS_24",
  "Ensure no security groups allow ingress from all IPs to port 22",
  "aws_security_group.web",
  "infra/demo/security_group.tf",
]

function FindingRecord({ step }: { step: number }) {
  return (
    <div className="record" aria-label="Checkov sample in seed.sql">
      {findingLines.map((value, i) => (
        <code key={value} data-emphasis={(step === 0 ? i === 2 : step === 1 ? i < 2 : i === 3) || undefined}>
          <span aria-hidden="true">{272 + i}</span>{value}
        </code>
      ))}
    </div>
  )
}

// A local review exercise based on the seeded Checkov finding. No deployment is touched.
function ReviewDecision({ step }: { step: number }) {
  const [hold, decide] = useState<boolean>()
  const result = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    if (step === 2 && hold !== undefined) result.current?.scrollIntoView({ block: "nearest" })
  }, [hold, step])

  return (
    <div className="decision" hidden={step !== 2}>
      <div className="run-control" role="group" aria-label="Sample review decision">
        <span>Your call</span>
        <button type="button" aria-pressed={hold === false} onClick={() => decide(false)}>Approve</button>
        <button type="button" aria-pressed={hold === true} onClick={() => decide(true)}>Hold</button>
      </div>
      <p ref={result} role="status">{hold === undefined ? "" : hold
        ? "On hold. Ask the author to restrict SSH access and run the check again."
        : "This would leave port 22 open to every IP. Check the rule before approving."}</p>
    </div>
  )
}

// Small local reproduction of the duplicate socket incident in the team write-up.
// A single event travels once per connection. No network or model call is needed.
const socketSteps = [
  ["Sockets", "Two sockets open", "React Strict Mode exposed a duplicate WebSocket connection in development. Follow one sample update to our 1,000-node research graph through both sockets."],
  ["Duplicate", "One sent, two received", "Each connection carries a copy of the same update. Follow the two paths to the browser, then try the fix."],
  ["Single", "One update arrives", "Our team used a React ref to manage the connection. With only one active socket, the same event reaches the browser once."],
] as const

function ResearchDemo() {
  const [step, select] = useState(0)
  const [sequence, send] = useState(0)
  const sockets = step === 2 ? 1 : 2
  function advance() {
    if (step < 2) {
      select(step + 1)
      send(1)
    } else send(n => n + 1)
  }
  return (
    <section className="walkthrough" aria-label="Kairos WebSocket replay">
      <div className="story">
        <p className="story-context">WebSocket incident · Local replay</p>
        <div className="stage-detail" id="kairos-detail" aria-live="polite" aria-atomic="true">
          {socketSteps.map(([label, title, body], i) => (
            <div key={label} aria-hidden={step !== i}>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="support">
        <ProjectDiagram id="kairos" step={step} sequence={sequence} />
        <div className="stage-buttons" role="group" aria-label="WebSocket replay steps">
          {socketSteps.map(([label], i) => (
            <button key={label} type="button" aria-pressed={step === i}
              aria-controls="kairos-detail" onClick={() => { select(i); send(i ? 1 : 0) }}>{label}</button>
          ))}
        </div>
        <div className="run-control">
          <span role="status">{step ? `Event ${sequence} · ${sockets} received` : "2 sockets"}</span>
          <button type="button" className="retry" onClick={advance} aria-controls="kairos-detail">
            {step === 0 ? "Send one event" : step === 1 ? "Fix & resend" : "Send again"}
          </button>
        </div>
      </div>
      <div className="sources">
        <a href={projectMedia.kairos.href} target="_blank" rel="noopener noreferrer">Join waitlist <ArrowUpRight aria-hidden /></a>
        <ProjectGallery project="kairos" trigger={projects.kairos.gallery} initialSlide={1} />
      </div>
    </section>
  )
}

// A deliberately tiny, local illustration of a shared budget. No API calls or real usage data.
function QuotaDemo() {
  const [history, setHistory] = useState<string[]>([])
  const [blocked, setBlocked] = useState("")
  const used = history.length
  function request(worker: string) {
    if (used === 2) setBlocked(worker)
    else setHistory([...history, worker])
  }
  const titles = ["Two slots to share", "One request left", "No slots left"]
  const messages = [
    "Send a request to either FastAPI worker. They both read the same count from PostgreSQL.",
    `Worker ${history[0]} used the first slot. Send the next request to either worker and watch the shared count.`,
    `Request order was ${history.join(" then ")}. Send one more request to see how the shared limit works.`,
  ]
  return (
    <section className="walkthrough" aria-label="Cerebro request limit simulator">
      <div className="story">
        <p className="story-context">{projects.cerebro.context}</p>
        <div className="stage-detail" id="cerebro-detail" aria-live="polite" aria-atomic="true">
          <div>
            <h4>{blocked ? "Request blocked" : titles[used]}</h4>
            <p>{blocked ? `Worker ${blocked} found both slots in use. The count stays at two, even when the next request switches workers.` : messages[used]}</p>
          </div>
        </div>
      </div>
      <div className="support">
        <ProjectDiagram id="cerebro" step={used} worker={blocked || history[used - 1]} blocked={!!blocked} />
        <div className="stage-buttons quota" role="group" aria-label="Send a request or reset the example">
          {["A", "B"].map(worker => (
            <button key={worker} type="button" aria-controls="cerebro-detail" onClick={() => request(worker)}>
              Send to {worker}
            </button>
          ))}
          <button type="button" disabled={!used} onClick={() => { setHistory([]); setBlocked("") }}>
            <RotateCcw aria-hidden /> Reset
          </button>
        </div>
      </div>
      <div className="sources">
        <ProjectGallery project="cerebro" trigger={projects.cerebro.gallery} initialSlide={1} />
      </div>
    </section>
  )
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

export function Project({ id }: { id: ProjectId }) {
  const article = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [seen, setSeen] = useState(false)
  const { title, description, action, href, toggle } = projects[id]

  useLayoutEffect(() => {
    const row = article.current
    if (!expanded || !row) return

    // Leave the reader in place if the interactive part already fits.
    const controls = row.querySelector(".support")
    const toggle = row.querySelector(".notes-toggle")
    if (!controls || !toggle || controls.getBoundingClientRect().bottom <= window.innerHeight - 8) return

    // Reveal the whole story when possible. On short screens keep Close story in reach.
    const overflow = row.getBoundingClientRect().bottom - window.innerHeight
    const distance = Math.min(overflow, toggle.getBoundingClientRect().top - 16)
    if (distance > 0) {
      window.scrollBy({ top: distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
    }
  }, [expanded])

  return (
    <article ref={article} id={id} data-seen={seen || undefined} aria-labelledby={`${id}-title`}>
      <div className="project-intro">
        <h3 id={`${id}-title`}>
          <ProjectMark id={id} /><span>{title}</span>
          {id === "kairos" && <small>2nd place · MorganHacks 2026</small>}
          {id === "cerebro" && <small>In development</small>}
        </h3>
        <p>{description}</p>
        <div className="project-actions">
          <button type="button" className="notes-toggle"
            aria-label={`${expanded ? "Close story" : toggle}: ${title}`} aria-controls={`${id}-proof`} aria-expanded={expanded}
            onClick={() => { setExpanded(!expanded); setSeen(true) }}>
            {expanded ? "Close story" : toggle} <ChevronDown aria-hidden="true" />
          </button>
          {href && (
            <a href={href} className="destination" aria-label={`${action}: ${title}`} target="_blank" rel="noopener noreferrer">
              {action} <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <div id={`${id}-proof`} className="proof" hidden={!expanded}>
        {expanded && <Walkthrough id={id} />}
      </div>
    </article>
  )
}

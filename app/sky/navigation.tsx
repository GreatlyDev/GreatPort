"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { portfolioData as profile } from "@/lib/portfolio-data"

const navigation = [
  { href: "#work", label: "Projects" },
  { href: "#about", label: "About" },
  { href: profile.resumeView, label: "Resume" },
]

export function Navigation() {
  const [expanded, setExpanded] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = panel.current?.closest<HTMLElement>(".nightfall")
    if (!root) return
    // WebKit can mark fragment targets :focus-visible after a tap. Keyboard and
    // assistive activations have zero clicks. Record that before the link moves focus.
    const markJump = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
        root.toggleAttribute("data-keyboard-jump", event.detail === 0)
      }
    }
    root.addEventListener("click", markJump, true)
    return () => root.removeEventListener("click", markJump, true)
  }, [])

  useEffect(() => {
    if (!expanded) return
    function close(event: Event) {
      if (!panel.current?.contains(event.target as Node)) setExpanded(false)
    }
    document.addEventListener("pointerdown", close)
    document.addEventListener("focusin", close)
    return () => {
      document.removeEventListener("pointerdown", close)
      document.removeEventListener("focusin", close)
    }
  }, [expanded])
  return (
    <nav ref={panel} aria-label="Main" onKeyDown={event => {
      if (event.key === "Escape") { setExpanded(false); button.current?.focus() }
    }}>
      <button type="button" className="menu" ref={button} aria-controls="nav-links"
        aria-expanded={expanded} aria-label={expanded ? "Close menu" : "Open menu"}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? <X /> : <Menu />}
      </button>
      <div className="nav-links" id="nav-links" data-open={expanded}>
        {navigation.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => setExpanded(false)}
            target={href === profile.resumeView ? "_blank" : undefined} rel="noopener">
            {label}{href === profile.resumeView && <ArrowUpRight aria-hidden="true" />}
          </a>
        ))}
      </div>
    </nav>
  )
}

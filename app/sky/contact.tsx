"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

export function CopyEmail({ email }: { email: string }) {
  const [feedback, setFeedback] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback("Copied")
    } catch {
      setFeedback("Select the email to copy it")
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFeedback(""), 2200)
  }

  return (
    <button type="button" className="copy-mail" title="Copy email" aria-label="Copy email address" onClick={copy}>
      {feedback === "Copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span role="status">{feedback}</span>
    </button>
  )
}

export function BaltimoreTime() {
  const [clock, setClock] = useState("")
  useEffect(() => {
    const time = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", hour: "numeric", minute: "2-digit", timeZoneName: "short",
    })
    function tick() { setClock(time.format(new Date())) }
    tick()
    const timer = setInterval(tick, 10000)
    return () => clearInterval(timer)
  }, [])
  return <span className="clock">{clock}</span>
}

"use client"

import { useEffect, useRef } from "react"

export function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let cancelled = false
    let dispose: (() => void) | undefined
    async function start() {
      try {
        const THREE = await import("three")
        const { createStarScene } = await import("@/lib/studio-star-scene")
        if (!cancelled && canvas.current) dispose = createStarScene(canvas.current, THREE)
      } catch {
        if (!cancelled && canvas.current) canvas.current.hidden = true
      }
    }
    void start()
    return () => { cancelled = true; dispose?.() }
  }, [])
  return <canvas ref={canvas} id="starfield" aria-hidden="true" />
}

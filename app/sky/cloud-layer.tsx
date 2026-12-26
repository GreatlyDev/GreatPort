"use client"

import { useEffect, useRef } from "react"

export function CloudLayer() {
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const img = image.current!
    const surface = canvas.current!
    const motion = matchMedia("(prefers-reduced-motion: no-preference)")
    let dispose: (() => void) | undefined
    let generation = 0

    function stop() {
      generation++
      dispose?.()
      dispose = undefined
      surface.hidden = true
    }

    function contextLost(event: Event) {
      // Opt in to restoration before disposing Three's own listeners.
      event.preventDefault()
      stop()
    }

    async function start() {
      stop()
      if (!motion.matches || !img.naturalWidth) return
      const current = generation
      try {
        const { animateSky } = await import("./sky-motion")
        if (current !== generation) return
        dispose = animateSky(surface, img)
      } catch {
        // The same artwork remains available without WebGL or the animation bundle.
        surface.hidden = true
      }
    }

    img.addEventListener("load", start)
    motion.addEventListener("change", start)
    surface.addEventListener("webglcontextlost", contextLost)
    surface.addEventListener("webglcontextrestored", start)
    if (img.complete) void start()
    return () => {
      img.removeEventListener("load", start)
      motion.removeEventListener("change", start)
      surface.removeEventListener("webglcontextlost", contextLost)
      surface.removeEventListener("webglcontextrestored", start)
      stop()
    }
  }, [])

  return (
    <div className="cloud-scene" aria-hidden="true">
      <picture>
        <source media="(max-width: 760px)" srcSet="/assets/hero/sky-mobile.webp" />
        <img ref={image} alt="" src="/assets/hero/sky-desktop.webp" fetchPriority="high" />
      </picture>
      <canvas hidden ref={canvas} />
    </div>
  )
}

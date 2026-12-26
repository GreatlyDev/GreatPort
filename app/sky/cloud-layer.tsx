"use client"

import { useEffect, useRef } from "react"
import type { Point } from "./cloud-field"
import type { animateSky } from "./sky-motion"

export function CloudLayer({ night = false }: { night?: boolean }) {
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const img = image.current!
    const surface = canvas.current!
    const motion = matchMedia("(prefers-reduced-motion: no-preference)")
    let sky: ReturnType<typeof animateSky> | undefined
    let pointer: Point | null = null
    let generation = 0

    // Track the cursor even while the footer art is still lazy-loading.
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !motion.matches) return
      pointer = { x: event.clientX, y: event.clientY }
      sky?.setPointer(pointer)
    }
    function release() {
      pointer = null
      sky?.setPointer(null)
    }
    function stop() {
      generation++
      sky?.dispose()
      sky = undefined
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
        sky = animateSky(surface, img, night)
        sky.setPointer(pointer)
      } catch {
        // The same artwork remains available without WebGL or the animation bundle.
        surface.hidden = true
      }
    }

    img.addEventListener("load", start)
    motion.addEventListener("change", start)
    surface.addEventListener("webglcontextlost", contextLost)
    surface.addEventListener("webglcontextrestored", start)
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointercancel", release)
    window.addEventListener("blur", release)
    document.documentElement.addEventListener("pointerleave", release)
    document.addEventListener("visibilitychange", release)
    if (img.complete) void start()
    return () => {
      img.removeEventListener("load", start)
      motion.removeEventListener("change", start)
      surface.removeEventListener("webglcontextlost", contextLost)
      surface.removeEventListener("webglcontextrestored", start)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointercancel", release)
      window.removeEventListener("blur", release)
      document.documentElement.removeEventListener("pointerleave", release)
      document.removeEventListener("visibilitychange", release)
      stop()
    }
  }, [night])

  return (
    <div className={night ? "night-clouds" : "cloud-scene"} aria-hidden="true">
      <picture>
        {!night && <source media="(max-width: 760px)" srcSet="/assets/hero/sky-mobile.webp" />}
        <img ref={image} alt="" src={night ? "/assets/hero/cloud-night.webp" : "/assets/hero/sky-desktop.webp"}
          loading={night ? "lazy" : "eager"} fetchPriority={night ? "low" : "high"} />
      </picture>
      <canvas hidden ref={canvas} />
    </div>
  )
}

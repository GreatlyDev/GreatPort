// Match Nightfall's phone layout, including a phone turned sideways.
export const phoneLayout = "(pointer: coarse) and (hover: none) and (max-width: 760px), " +
  "(pointer: coarse) and (hover: none) and (max-width: 960px) and (max-height: 500px)"

// Observe a completed tap. The browser owns panning, zooming and navigation.
export function listenForSkyTap(night: boolean, onTap: (x: number, y: number) => void) {
  const controller = new AbortController()
  const options = { signal: controller.signal, passive: true, capture: true }
  let start: PointerEvent | null = null

  function cancel() { start = null }
  function down(event: PointerEvent) {
    cancel()
    if (!event.isPrimary || event.pointerType !== "touch") return
    const target = event.target
    if (!(target instanceof Element) || !target.closest(night ? "#contact" : ".panorama")) return
    if (target.closest("a, button, h1, h2, p, dialog") || document.querySelector(".menu[aria-expanded=true]")) return
    start = event
  }
  function move(event: PointerEvent) {
    if (start && (event.pointerId !== start.pointerId ||
      Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) > 10)) cancel()
  }
  function up(event: PointerEvent) {
    move(event)
    if (start && event.timeStamp - start.timeStamp < 350) onTap(event.clientX, event.clientY)
    cancel()
  }

  window.addEventListener("pointerdown", down, options)
  window.addEventListener("pointermove", move, options)
  window.addEventListener("pointerup", up, options)
  window.addEventListener("pointercancel", cancel, options)
  window.addEventListener("scroll", cancel, options)
  window.addEventListener("blur", cancel, options)
  document.addEventListener("visibilitychange", cancel, options)
  return () => controller.abort()
}

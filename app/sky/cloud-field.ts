// Mouse physics run in CSS pixels, independently of the canvas resolution.
export type Point = { x: number; y: number }
type Cloud = Point & {
  dx: number; dy: number
  flowX: number; flowY: number
  reach: number; angle: number
}

const maxStepSeconds = 1 / 90
const maxStepPixels = 18

export function createField(width: number, height: number, radius: number) {
  const cols = Math.ceil(width / (radius * .4))
  const rows = Math.ceil(height / (radius * .29))
  const stepX = width / cols
  const stepY = height / rows
  const clouds: Cloud[] = []
  // Include the outer vertices so the pressure grid matches the sky mesh.
  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= cols; col++) {
      const angle = (row * 13 + col * 7) * 2.4
      clouds.push({
        x: col * stepX, y: row * stepY,
        dx: 0, dy: 0, flowX: 0, flowY: 0, angle,
        reach: radius * (1 + .045 * Math.sin(angle) + .08 * Math.cos(row * .97 + col * .72)),
      })
    }
  }
  let pointer: Point | null = null
  let last: Point | null = null
  let momentum = 0
  let moving = false

  function setPointer(next: Point | null) {
    if (pointer?.x === next?.x && pointer?.y === next?.y) return
    // First contact only establishes a starting point. Never draw a stroke
    // from the last position before leaving the window or scrolling.
    if (pointer && next) moving = true
    else {
      last = next
      momentum = 0
    }
    pointer = next
  }

  // Return true only when the renderer needs to upload new displacements.
  function step(seconds: number) {
    if (!moving || seconds <= 0) return false
    const from = last
    const travel = from && pointer ? Math.hypot(pointer.x - from.x, pointer.y - from.y) : 0
    const steps = Math.max(1, Math.ceil(seconds / maxStepSeconds), Math.ceil(travel / maxStepPixels))
    const dt = seconds / steps
    const distance = travel / steps
    for (let n = 1; n <= steps; n++) {
      // Only travel applies pressure. The bank coasts home as soon as the
      // stroke ends, even when the mouse remains over the same cloud.
      const point = travel && from && pointer ? {
        x: from.x + (pointer.x - from.x) * n / steps,
        y: from.y + (pointer.y - from.y) * n / steps,
      } : null
      // Build up over the first few pixels. A tiny adjustment after a pause
      // shouldn't get a whole frame's worth of pressure from a full sweep.
      momentum = Math.min(1, momentum * Math.exp(-8 * dt) + distance / 18)
      moving = advance(clouds, point, dt, distance, momentum)
    }
    if (!moving) momentum = 0
    last = pointer
    return true
  }
  return { clouds, cols, rows, stepX, stepY, setPointer, step, get moving() { return moving } }
}

export function advance(clouds: Cloud[], pointer: Point | null, dt: number, travel = 0, momentum = 1) {
  const home = Math.exp(-3.8 * dt)
  // The pressure front leads the visible cloud. Use travel as well as time so a
  // fast pass still parts the clouds between successive mouse events.
  const follow = 1 - Math.exp(-16 * dt - travel / 53)
  let moving = false
  for (const c of clouds) {
    let x = c.flowX * home, y = c.flowY * home
    if (pointer) {
      const rx = c.x + c.flowX - pointer.x
      const ry = c.y + c.flowY - pointer.y
      const d = Math.sqrt(rx * rx + ry * ry)
      // A broad falloff pushes the next bank along too, rather than stacking
      // everything on one narrow rim. The force acts on the displaced position.
      const depth = 1.65 - d / c.reach
      if (depth > 0) {
        // A straight sweep along a mesh row should part it, not gather the
        // whole row in front of the pointer. Give each wisp a slight curl.
        const sweep = dt > 0 ? Math.min(1, travel / (dt * c.reach * 8)) : 0
        const curl = .12 * sweep * (Math.sin(c.angle) < 0 ? -1 : 1)
        const nx = d > .01 ? (rx - ry * curl) / d : Math.cos(c.angle)
        const ny = d > .01 ? (ry + rx * curl) / d : Math.sin(c.angle)
        const pressure = momentum * (1.65 + .8 * sweep) * c.reach * depth * depth
        const push = 1 - Math.exp(-3.25 * dt - travel / c.reach)
        x = c.flowX + push * (pressure * nx - c.flowX)
        y = c.flowY + push * (pressure * ny - c.flowY)
      }
    }
    c.flowX = x
    c.flowY = y
    let dx = c.dx + (x - c.dx) * follow
    let dy = c.dy + (y - c.dy) * follow
    if (Math.abs(dx) + Math.abs(dy) < .05) dx = dy = 0
    if (dx !== 0 || dy !== 0) moving = true
    c.dx = dx
    c.dy = dy
  }
  return moving
}

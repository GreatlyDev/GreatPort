export function stepStar(
  star: { ox: number; oy: number; vx: number; vy: number; phase: number },
  baseX: number, baseY: number,
  pointer: { active: boolean; x: number; y: number; radius: number }, delta: number
) {
  let ax = -star.ox * 9;
  let ay = -star.oy * 9;
  if (pointer.active) {
    const dx = baseX + star.ox - pointer.x;
    const dy = baseY + star.oy - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (distance < pointer.radius) {
      const angle = distance > 0.01 ? Math.atan2(dy, dx) : star.phase;
      const force = 2200 * (1 - distance / pointer.radius) ** 2;
      ax += Math.cos(angle) * force;
      ay += Math.sin(angle) * force;
    }
  }
  const damping = Math.exp(-5 * delta);
  star.vx = (star.vx + ax * delta) * damping;
  star.vy = (star.vy + ay * delta) * damping;
  star.ox += star.vx * delta;
  star.oy += star.vy * delta;
}

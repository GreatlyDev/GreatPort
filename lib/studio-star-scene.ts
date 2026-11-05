import { stepStar } from "./star-physics"

export function createStarScene(canvas: HTMLCanvasElement, THREE: typeof import("three")) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:false, powerPreference:"low-power"});
  const ratio = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(ratio);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, 1, 0.1, 20);
  camera.position.z = 5;
  const count = innerWidth < 600 ? 240 : 540;
  const stars = Array.from({length:count}, (_, i) => ({
    nx:Math.random(), ny:Math.random(), depth:Math.random(), phase:Math.random() * Math.PI * 2,
    sparkle:i % 11 === 0, ox:0, oy:0, vx:0, vy:0,
  }));
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const highlights = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  stars.forEach((star, i) => {
    sizes[i] = star.sparkle ? 12 + star.depth * 9 : 3 + star.depth * 3.5;
    phases[i] = star.phase;
    highlights[i] = star.sparkle ? 1 : 0;
    const brightness = (0.42 + star.depth * 0.58) * 0.32 * (star.nx < 0.48 ? 0.62 : 1);
    const warm = i % 5 === 0;
    colors.set([brightness * (warm ? 1 : 0.85), brightness * 0.94, brightness * (warm ? 0.8 : 1)], i * 3);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aHighlight', new THREE.BufferAttribute(highlights, 1));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, vertexColors:true,
    uniforms:{uTime:{value:0}, uRatio:{value:ratio}},
    vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      attribute float aHighlight;
      uniform float uTime;
      uniform float uRatio;
      varying vec3 vColor;
      varying float vLight;
      varying float vHighlight;
      void main() {
        vColor = color;
        vHighlight = aHighlight;
        vLight = 0.8 + 0.2 * sin(uTime * 0.65 + aPhase);
        gl_PointSize = aSize * uRatio;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader:`
      varying vec3 vColor;
      varying float vLight;
      varying float vHighlight;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float core = exp(-dot(p,p) * 80.0);
        float cross = exp(-abs(p.x) * 85.0 - abs(p.y) * 9.0)
                    + exp(-abs(p.y) * 85.0 - abs(p.x) * 9.0);
        float halo = exp(-dot(p,p) * 23.0) * 0.12;
        float alpha = clamp(core + cross * vHighlight * 0.66 + halo, 0.0, 1.0) * vLight;
        if(alpha < 0.015) discard;
        gl_FragColor = vec4(vColor, alpha);
      }
    `,
  });
  scene.add(new THREE.Points(geometry, material));
  let width = 1, height = 1, elapsed = 0, previous = 0, frame = 0;
  const pointer = {active:false, x:0, y:0, radius:145};
  const canAnimate = () => !document.hidden && !motion.matches;

  function updatePositions(delta: number) {
    stars.forEach((star, i) => {
      const x = star.nx * width + Math.sin(elapsed * 0.13 + star.phase) * (5 + star.depth * 9);
      const y = star.ny * height + Math.cos(elapsed * 0.11 + star.phase) * (4 + star.depth * 7);
      if (delta) stepStar(star, x, y, pointer, delta);
      positions[i * 3] = x + star.ox;
      positions[i * 3 + 1] = y + star.oy;
      positions[i * 3 + 2] = star.depth - 1;
    });
    geometry.attributes.position.needsUpdate = true;
  }

  function render() { renderer.render(scene, camera); }
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    camera.right = width;
    camera.bottom = height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    updatePositions(0);
    render();
  }
  function animate(now: number) {
    frame = 0;
    if (!canAnimate()) return;
    const delta = Math.min((now - previous) / 1000, 0.033);
    previous = now;
    elapsed += delta;
    material.uniforms.uTime.value = elapsed;
    updatePositions(delta);
    render();
    frame = requestAnimationFrame(animate);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = 0;
    render();
    if (canAnimate()) { previous = performance.now(); frame = requestAnimationFrame(animate); }
  }
  const pointerMove = (event: PointerEvent) => {
    if (motion.matches || event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  };
  const clearPointer = () => { pointer.active = false; };
  const motionChange = () => { clearPointer(); refresh(); };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  document.addEventListener('pointermove', pointerMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', clearPointer);
  window.addEventListener('blur', clearPointer);
  motion.addEventListener('change', motionChange);
  document.addEventListener('visibilitychange', motionChange);
  resize();
  refresh();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener('pointermove', pointerMove);
    document.documentElement.removeEventListener('pointerleave', clearPointer);
    window.removeEventListener('blur', clearPointer);
    motion.removeEventListener('change', motionChange);
    document.removeEventListener('visibilitychange', motionChange);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}

import * as THREE from "three"
import { createField, type Point } from "./cloud-field"

// Draw on every animation frame during a stroke. The slower wind can share frames.
const windFrameMs = 26
const maxFrameSeconds = .1
const openingSeconds = .1
const closingSeconds = .2

const vertexShader = `
  uniform float time;
  uniform vec2 size;
  uniform vec4 crop;
  uniform float mobileDrift;
  uniform float stretch;
  uniform float radius;
  attribute vec3 push;
  varying vec2 skyAt;
  varying vec2 sampleAt;
  varying vec2 pixel;
  varying float opening;

  void main() {
    vec2 p = vec2(uv.x, 1.0 - uv.y);
    pixel = p * size;
    gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
    // Keep the sunset in place if a project panel lengthens the page.
    float anchored = min(p.y * stretch, 0.27);
    p.y = anchored + max(0.0, p.y - 0.27 / stretch) * 0.73 / (1.0 - 0.27 / stretch);
    skyAt = p * crop.xy + crop.zw;
    float x = skyAt.x;
    #ifdef NIGHT
      float y = skyAt.y * 0.32;
    #else
      float y = skyAt.y;
    #endif

    float nearBank = smoothstep(0.16, 0.26, y);
    float strength = min(1.0, size.x / 1080.0) * 0.65 + 0.35;
    float projects = smoothstep(0.19, 0.28, y) * (1.0 - smoothstep(0.56, 0.68, y));
    strength *= 1.0 + mobileDrift * (0.12 * nearBank + 0.38 * projects);
    float t = time * 0.19 * (1.0 + 0.2 * mobileDrift);
    float layer = 15.0 * y + 1.4 * x + 0.35 * sin(35.0 * y - 4.0 * x);
    float sweep = sin(t + layer) - sin(layer) * exp(-0.2 * time);
    float roll = sin(1.38 * t - 33.0 * y + 2.0 * x) - sin(-33.0 * y + 2.0 * x) * exp(-0.2 * time);
    vec2 drift = vec2((24.0 + 18.0 * nearBank) * sweep + 9.0 * roll,
                      4.0 * roll - 5.0 * sweep);
    vec2 edge = min(skyAt, 1.0 - skyAt) * size / crop.xy;
    drift *= strength * smoothstep(vec2(0.0), vec2(92.0, 36.0), edge);

    // Transport the only cloud texture. Interpolate the amount separately from
    // direction so opposite pushes in the same triangle can't cancel the opening.
    opening = push.z / radius;
    vec2 displacement = push.xy * vec2(0.68, 0.50);
    vec2 offset = (drift + displacement) * crop.xy / size;
    sampleAt = skyAt - clamp(offset, (skyAt - 1.0) * 0.5, skyAt * 0.5);
  }
`

const fragmentShader = `
  uniform sampler2D artwork;
  uniform vec2 lightAt;
  uniform float aspect;
  uniform vec2 pointer;
  uniform float radius;
  uniform float contact;
  varying vec2 skyAt;
  varying vec2 sampleAt;
  varying vec2 pixel;
  varying float opening;

  float lightDistance(vec2 at) {
    return length((at - lightAt) * vec2(1.0, aspect));
  }

  vec3 clearSky() {
    // The sky underneath is color only. There is no second cloud image.
    float dx = skyAt.x - lightAt.x;
    #ifdef NIGHT
      // Continue the blue band behind the clouds at the moonlit horizon.
      float glow = exp(-18.0 * dx * dx);
      float height = skyAt.y;
      vec3 zenith = vec3(0.0, 0.018, 0.048);
      vec3 blue = vec3(0.0, 0.11, 0.24) + glow * vec3(0.01, 0.08, 0.15);
      vec3 sky = mix(zenith, blue, smoothstep(0.12, 0.56, height));
      vec3 dusk = vec3(0.0, 0.24, 0.47) + glow * glow * vec3(0.58, 0.24, 0.10);
      sky = mix(sky, dusk, smoothstep(0.49, 0.588, height));
      sky = mix(sky, blue * 0.7, smoothstep(0.588, 0.65, height));
      return mix(sky, vec3(0.003, 0.016, 0.037), smoothstep(0.64, 0.85, height));
    #else
      float glow = exp(-10.0 * dx * dx);
      float height = (skyAt.y - lightAt.y) * aspect;
      vec3 blue = vec3(0.02, 0.15, 0.30);
      vec3 haze = vec3(0.09, 0.24, 0.43) + glow * vec3(0.41, 0.10, 0.03);
      vec3 sky = mix(blue, haze, smoothstep(-0.24, -0.085, height));
      vec3 sunset = vec3(0.21, 0.23, 0.38) + glow * vec3(0.92, 0.16, -0.17);
      sunset += vec3(0.0, 0.35, -0.08) * exp(-75.0 * dx * dx);
      sky = mix(sky, sunset, smoothstep(-0.10, -0.005, height));
      vec3 dusk = vec3(0.035, 0.14, 0.28) + glow * vec3(0.29, 0.10, 0.08);
      sky = mix(sky, dusk, smoothstep(0.0, 0.085, height));
      return mix(sky, blue, smoothstep(0.085, 0.24, height));
    #endif
  }

  void main() {
    // Protect both ends of the lookup so the sun or moon can't be dragged
    // into a second location. The rest of the bank moves right up to the edge.
    float bank = smoothstep(0.013, 0.027, lightDistance(skyAt));
    float motion = smoothstep(0.02, 0.105, min(lightDistance(skyAt), lightDistance(sampleAt)));
    vec3 cloud = texture2D(artwork, mix(skyAt, sampleAt, motion)).rgb;
    if (opening > 0.0 || contact > 0.0) {
      // The small core follows the current mouse sample even on a fast pass.
      // The wider, irregular opening and its wake follow the pressure field.
      float core = contact * (1.0 - smoothstep(0.27, 0.75, distance(pixel, pointer) / radius));
      // Leave the illuminated ridges intact a little longer than the shadows.
      float ridge = smoothstep(0.05, 0.65, cloud.g);
      float clearing = max(core, smoothstep(0.24, 0.68, opening - 0.13 * ridge));
      if (clearing > 0.0) cloud = mix(cloud, clearSky(), clearing * bank);
    }
    gl_FragColor = vec4(cloud, 1.0);
  }
`

export function animateSky(canvas: HTMLCanvasElement, image: HTMLImageElement, night: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, powerPreference: "low-power" })
  const scene = new THREE.Scene()
  const camera = new THREE.Camera()
  const mobile = image.naturalHeight > image.naturalWidth * 2
  const nightfall = image.closest(".nightfall") !== null
  const mouse = matchMedia("(any-pointer: fine)")
  const artwork = new THREE.Texture(image)
  artwork.generateMipmaps = false
  artwork.minFilter = THREE.LinearFilter
  artwork.flipY = false
  artwork.needsUpdate = true
  const lightAt = night ? new THREE.Vector2(.756, .329)
    : mobile ? new THREE.Vector2(.691, .15) : new THREE.Vector2(.763, .16)
  const aspect = image.naturalHeight / image.naturalWidth
  const uniforms = {
    time: { value: 0 },
    artwork: { value: artwork },
    lightAt: { value: lightAt },
    aspect: { value: aspect },
    crop: { value: new THREE.Vector4(1, 1, 0, 0) },
    size: { value: new THREE.Vector2() },
    pointer: { value: new THREE.Vector2() },
    radius: { value: 1 },
    contact: { value: 0 },
    mobileDrift: { value: mobile ? 1 : 0 },
    stretch: { value: 1 },
  }
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, depthTest: false, defines: night ? { NIGHT: 1 } : {},
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(), material)
  mesh.frustumCulled = false
  scene.add(mesh)
  let field: ReturnType<typeof createField> | undefined
  let push: THREE.BufferAttribute
  let client: Point | null = null
  let pending = false
  let hovering = false
  let inRange = false
  let frame = 0
  let previous = 0

  function setPointer(point: Point | null) {
    // Read layout at most once per paint, even on a high polling-rate mouse.
    client = point
    pending = !!point && !!field
    if (!point) {
      hovering = false
      field?.setPointer(null)
    }
  }
  function scroll() {
    if (!client || !field || !inRange) return
    // Reproject a resting cursor as the scene scrolls beneath it. A jump
    // between sections should not draw a stroke across the intervening sky.
    field.setPointer(null)
    pending = true
  }

  function sizeScene() {
    const { width, height } = image.getBoundingClientRect()
    if (!width || !height) return
    const scale = Math.min(devicePixelRatio, mobile ? 1.6 : 1.25,
      Math.sqrt((mobile ? 1900000 : 3400000) / (width * height)), 4096 / height, 4096 / width)
    const w = Math.round(width * scale), h = Math.round(height * scale)
    if (uniforms.size.value.x === width && uniforms.size.value.y === height &&
        w === canvas.width && h === canvas.height && mouse.matches === !!field) return
    renderer.setSize(w, h, false)
    uniforms.size.value.set(width, height)
    const baseHeight = night ? height : Math.min(height, mobile ? 2320 : 2300)
    uniforms.stretch.value = height / baseHeight
    if (mobile || nightfall) {
      // Match object-fit and object-position on both fallback images. The
      // wide moonlit scene can crop vertically as well as horizontally.
      const ratio = width * aspect / baseHeight
      const x = Math.min(1, ratio)
      const y = night ? Math.min(1, 1 / ratio) : 1
      const anchor = night ? .75 : mobile ? .7 : lightAt.x
      uniforms.crop.value.set(x, y, anchor * (1 - x), .47 * (1 - y))
    }

    const radius = Math.min(181, Math.max(112, width * .119))
    uniforms.radius.value = radius
    uniforms.contact.value = 0
    field = mouse.matches ? createField(width, height, radius) : undefined
    pending = !!client && !!field
    hovering = false
    const cols = field?.cols ?? 32
    const rows = field?.rows ?? (night ? 32 : 128)
    mesh.geometry.dispose()
    mesh.geometry = new THREE.PlaneGeometry(2, 2, cols, rows)
    push = new THREE.BufferAttribute(new Float32Array((cols + 1) * (rows + 1) * 3), 3)
    mesh.geometry.setAttribute("push", push)
    if (inRange && !document.hidden) renderer.render(scene, camera)
  }

  function partClouds(elapsed: number) {
    if (!field) return
    if (pending && client) {
      // The canvas is still hidden on the first frame after scrolling here.
      // Its fallback image always occupies the same box, even when invisible.
      const rect = image.getBoundingClientRect()
      const x = client.x - rect.left, y = client.y - rect.top
      pending = false
      hovering = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height
      if (hovering) uniforms.pointer.value.set(x, y)
      field.setPointer(hovering ? { x, y } : null)
    }
    const delta = hovering ? elapsed / openingSeconds : -elapsed / closingSeconds
    uniforms.contact.value = THREE.MathUtils.clamp(uniforms.contact.value + delta, 0, 1)
    if (!field.step(elapsed)) return
    // Smooth direction and pressure separately. Capping each pressure before
    // averaging keeps a fast stroke from revealing the mesh in its wake.
    const { clouds, cols } = field
    const stride = cols + 1
    const limit = uniforms.radius.value * .78
    const pressure = (c: typeof clouds[number]) => Math.min(limit, Math.sqrt(c.dx * c.dx + c.dy * c.dy))
    for (let i = 0; i < clouds.length; i++) {
      const { dx, dy } = clouds[i]
      const left = i % stride === 0 ? clouds[i] : clouds[i - 1]
      const right = i % stride === cols ? clouds[i] : clouds[i + 1]
      const above = clouds[i - stride] ?? clouds[i]
      const below = clouds[i + stride] ?? clouds[i]
      push.setXYZ(i,
        (2 * dx + left.dx + right.dx + above.dx + below.dx) / 6,
        (2 * dy + left.dy + right.dy + above.dy + below.dy) / 6,
        (2 * pressure(clouds[i]) + pressure(left) + pressure(right) + pressure(above) + pressure(below)) / 6)
    }
    push.needsUpdate = true
  }

  function paint(now: number) {
    frame = requestAnimationFrame(paint)
    if (previous && !pending && !field?.moving && now - previous < windFrameMs) return
    const elapsed = previous ? Math.min(maxFrameSeconds, (now - previous) / 1000) : 0
    previous = now
    uniforms.time.value += elapsed
    partClouds(elapsed)
    renderer.render(scene, camera)
    if (canvas.hidden) canvas.hidden = false
  }

  function visibility() {
    cancelAnimationFrame(frame)
    previous = 0
    if (!inRange || document.hidden) {
      // A sleeping scene must not replay a stale opening when revisited.
      if (field && (field.moving || uniforms.contact.value)) {
        const { x, y } = uniforms.size.value
        field = createField(x, y, uniforms.radius.value)
        push.array.fill(0)
        push.needsUpdate = true
        uniforms.contact.value = 0
      }
      hovering = false
      return
    }
    pending = !!client && !!field
    frame = requestAnimationFrame(paint)
  }

  sizeScene()
  const observer = new ResizeObserver(sizeScene)
  observer.observe(image)
  const proximity = new IntersectionObserver(entries => {
    inRange = entries[entries.length - 1].isIntersecting
    visibility()
  }, { rootMargin: "56px 0px" })
  proximity.observe(image)
  mouse.addEventListener("change", sizeScene)
  window.addEventListener("scroll", scroll, { passive: true })
  document.addEventListener("visibilitychange", visibility)
  function dispose() {
    cancelAnimationFrame(frame)
    proximity.takeRecords()
    proximity.disconnect()
    observer.disconnect()
    mouse.removeEventListener("change", sizeScene)
    window.removeEventListener("scroll", scroll)
    document.removeEventListener("visibilitychange", visibility)
    artwork.dispose()
    material.dispose()
    mesh.geometry.dispose()
    renderer.dispose()
  }
  return { dispose, setPointer }
}

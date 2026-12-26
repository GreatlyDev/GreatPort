import * as THREE from "three"
import { createField, type Point } from "./cloud-field"
import { listenForSkyTap, phoneLayout } from "./phone-tap"

// Draw on every animation frame during a stroke or tap. The slower wind can share frames.
const windFrameMs = 26
const maxFrameSeconds = .1
const gustSeconds = 1.35

const vertexShader = `
  uniform float time;
  uniform vec2 size;
  uniform vec2 lightAt;
  uniform float aspect;
  uniform vec4 crop;
  uniform vec2 patchSize;
  uniform float mobileDrift;
  uniform float stretch;
  #ifdef PHONE_TAPS
    uniform vec3 gusts[3];
  #endif
  attribute vec2 push;
  #ifdef WISPS
    attribute vec2 center;
    varying vec2 local;
    varying vec2 sourceAt;
  #endif
  varying vec2 sampleAt;
  varying vec2 skyAt;
  varying float opening;

  void main() {
    vec2 p = vec2(uv.x, 1.0 - uv.y);
    #ifdef WISPS
      local = p * 2.0 - 1.0;
      p = (center + local * patchSize) / size;
    #endif
    // Extra project detail can lengthen the page; keep the sunset in place.
    float anchored = min(p.y * stretch, 0.27);
    float yArt = anchored + max(0.0, p.y - 0.27 / stretch) * 0.73 / (1.0 - 0.27 / stretch);
    vec2 art = vec2(p.x, yArt) * crop.xy + crop.zw;
    float x = art.x;
    #ifdef NIGHT
      float y = art.y * 0.32;
    #else
      float y = art.y;
    #endif
    float nearBank = smoothstep(0.16, 0.26, y);
    float strength = min(1.0, size.x / 1080.0) * 0.65 + 0.35;
    // Carry the dimmer wisps farther across the phone's project list.
    // Use artwork coordinates so opening project notes keeps the wind continuous.
    float projects = smoothstep(0.19, 0.28, y) * (1.0 - smoothstep(0.56, 0.68, y));
    strength *= 1.0 + mobileDrift * (0.12 * nearBank + 0.38 * projects);
    float t = time * 0.19 * (1.0 + 0.2 * mobileDrift);
    float layer = 15.0 * y + 1.4 * x + 0.35 * sin(35.0 * y - 4.0 * x);
    float sweep = sin(t + layer) - sin(layer) * exp(-0.2 * time);
    float roll = sin(1.38 * t - 33.0 * y + 2.0 * x) - sin(-33.0 * y + 2.0 * x) * exp(-0.2 * time);
    vec2 drift = vec2((24.0 + 18.0 * nearBank) * sweep + 9.0 * roll,
                      4.0 * roll - 5.0 * sweep);
    float edge = smoothstep(0.0, 0.12, min(x, 1.0 - x)) *
                 smoothstep(0.0, 0.035, min(art.y, 1.0 - art.y));
    float light = smoothstep(0.015, 0.105, length((art - lightAt) * vec2(1.0, aspect)));
    vec2 offset = drift * strength * edge * light;
    #ifdef PHONE_TAPS
      // Carry a soft band of the existing sky with the wind, without opening
      // a hole. Overlapping taps never add up to a larger displacement.
      float breeze = 0.0;
      for (int i = 0; i < 3; i++) {
        float age = time - gusts[i].z;
        if (age >= 0.0 && age < ${gustSeconds}) {
          vec2 delta = p * size - gusts[i].xy;
          float band = length(vec2(delta.x, delta.y + 0.18 * delta.x) / vec2(154.0, 96.0));
          float ease = smoothstep(0.0, 0.26, age) * (1.0 - smoothstep(0.26, ${gustSeconds}, age));
          breeze = max(breeze, (1.0 - smoothstep(0.0, 1.0, band)) * ease);
        }
      }
      offset += vec2(17.0, -5.0) * breeze * edge * light;
    #endif
    skyAt = art;

    sampleAt = art - offset / size * crop.xy;
    opening = length(push);
    #ifdef WISPS
      sourceAt = art;
      vec2 tangent = vec2(-push.y, push.x) / max(opening, 0.01);
      vec2 spread = tangent * dot(local * patchSize, tangent) * min(0.54, opening / (3.5 * patchSize.x));
      vec2 shift = (push + spread) / size;
      p += shift;
      skyAt += shift * crop.xy;
    #endif
    gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  }
`

const fragmentShader = `
  uniform sampler2D artwork;
  uniform sampler2D horizon;
  uniform vec2 lightAt;
  uniform float aspect;
  varying vec2 sampleAt;
  varying vec2 skyAt;
  varying float opening;
  #ifdef WISPS
    varying vec2 local;
    varying vec2 sourceAt;
  #endif

  float lightDistance(vec2 at) {
    return length((at - lightAt) * vec2(1.0, aspect));
  }

  // Wind tapers over a wider area than the sun protected during a sweep.
  vec2 windSample(vec2 at) {
    return mix(at, sampleAt, smoothstep(0.016, 0.063, lightDistance(at)));
  }

  float outsideLight(vec2 at) {
    #ifdef NIGHT
      return smoothstep(0.016, 0.063, lightDistance(at));
    #else
      // The sun's radius is ~0.007 artwork widths. The first cloud starts
      // at 0.015, so even the feather must finish before that ridge.
      return smoothstep(0.0085, 0.013, lightDistance(at));
    #endif
  }

  vec3 clearSky(vec2 at) {
    #ifdef NIGHT
      float dx = at.x - lightAt.x;
      // Use the diffuse part of the same clear horizon, away from the sun.
      // Its horizontal streaks continue through the gap in the moonlit bank.
      float height = at.y;
      vec2 uv = vec2(0.05 + 0.62 * at.x, 0.59 + 1.42 * (height - 0.585));
      vec3 light = texture2D(horizon, uv).rgb;
      float dy = height - 0.575;
      float glow = exp(-46.0 * dx * dx - 360.0 * dy * dy);
      vec3 sky = mix(vec3(0.0, 0.03, 0.08), vec3(0.0, 0.10, 0.23), smoothstep(0.15, 0.44, height));
      sky += vec3(0.0, 0.12, 0.20) * smoothstep(0.42, 0.58, height);
      sky += vec3(0.38, 0.14, 0.08) * glow * (0.65 + 0.5 * light.r);
      sky += vec3(0.0, 0.055, 0.10) * light.g;
      return mix(sky, vec3(0.002, 0.012, 0.03), smoothstep(0.55, 0.75, height));
    #else
      vec2 uv = (at - lightAt) * vec2(1.0, 3.4) + vec2(0.764, 0.574);
      return mix(texture2D(horizon, uv).rgb, vec3(0.025, 0.14, 0.28), smoothstep(0.22, 0.38, at.y));
    #endif
  }

  void main() {
    #ifdef WISPS
      #ifdef NIGHT
        vec3 color = texture2D(artwork, sampleAt).rgb;
      #else
        vec3 color = texture2D(artwork, windSample(sourceAt)).rgb;
      #endif
      float feather = 1.0 - smoothstep(0.42, 1.0, length(local));
      // Carry the cloud's detail, leaving the background light in place.
      #ifdef NIGHT
        float detail = smoothstep(0.025, 0.14, distance(color, clearSky(sourceAt)));
        float bank = smoothstep(0.51, 0.64, sourceAt.y);
      #else
        float detail = smoothstep(0.06, 0.28, distance(color, clearSky(sourceAt)));
        float bank = smoothstep(0.15, 0.22, sourceAt.y);
      #endif
      float opacity = feather * smoothstep(0.0, 8.0, opening) * max(detail, bank);
      #ifdef NIGHT
        // Translucent shadows let the lit edges of neighboring wisps show through.
        float highlight = max(color.r, max(color.g, color.b));
        opacity *= mix(0.62, 1.0, smoothstep(0.09, 0.38, highlight));
      #endif
      vec2 edge = min(sourceAt, 1.0 - sourceAt);
      opacity *= smoothstep(-0.008, 0.0, min(edge.x, edge.y));
      gl_FragColor = vec4(color, opacity * outsideLight(sourceAt) * outsideLight(skyAt));
    #else
      // Reveal the horizon only where pieces of the bank actually moved.
      vec3 color = texture2D(artwork, windSample(skyAt)).rgb;
      if (opening > 0.0) color = mix(color, clearSky(skyAt), outsideLight(skyAt) * smoothstep(0.0, 22.0, opening));
      gl_FragColor = vec4(color, 1.0);
    #endif
  }
`

export function animateSky(canvas: HTMLCanvasElement, image: HTMLImageElement, night: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, powerPreference: "low-power" })
  const scene = new THREE.Scene()
  const camera = new THREE.Camera()
  const mobile = image.naturalHeight > image.naturalWidth * 2
  const nightfall = image.closest(".nightfall") !== null
  const mouse = matchMedia("(any-pointer: fine)")
  const phone = matchMedia(phoneLayout)
  const artwork = new THREE.Texture(image)
  artwork.generateMipmaps = false
  artwork.minFilter = THREE.LinearFilter
  artwork.flipY = false
  artwork.needsUpdate = true
  const horizon = new THREE.Texture()
  horizon.generateMipmaps = false
  horizon.minFilter = THREE.LinearFilter
  horizon.flipY = false
  const lightAt = night ? new THREE.Vector2(.756, .329)
    : mobile ? new THREE.Vector2(.691, .15) : new THREE.Vector2(.763, .16)
  const aspect = image.naturalHeight / image.naturalWidth
  const gusts = Array.from({ length: 3 }, () => new THREE.Vector3(0, 0, -2))
  const uniforms = {
    time: { value: 0 },
    gusts: { value: gusts },
    artwork: { value: artwork },
    lightAt: { value: lightAt },
    aspect: { value: aspect },
    crop: { value: new THREE.Vector4(1, 1, 0, 0) },
    size: { value: new THREE.Vector2() },
    horizon: { value: horizon },
    patchSize: { value: new THREE.Vector2() },
    mobileDrift: { value: mobile ? 1 : 0 },
    stretch: { value: 1 },
  }
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, depthTest: false, defines: night ? { NIGHT: 1 } : {},
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(), material)
  mesh.frustumCulled = false
  scene.add(mesh)
  // A second, transparent draw call carries only the displaced wisps.
  const wisps = new THREE.Mesh(new THREE.InstancedBufferGeometry(), new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false,
    defines: { ...material.defines, WISPS: 1 },
  }))
  wisps.frustumCulled = false
  scene.add(wisps)
  let centers: THREE.InstancedBufferAttribute
  let shifts: THREE.InstancedBufferAttribute
  let field: ReturnType<typeof createField> | undefined
  let push: THREE.BufferAttribute
  let client: Point | null = null
  let pending = false
  let radius = 0
  let inRange = false
  let frame = 0
  let previous = 0
  let stopTaps: (() => void) | undefined
  let latestGust = 0

  function tap(x: number, y: number) {
    if (!inRange || canvas.hidden) return
    const rect = canvas.getBoundingClientRect()
    latestGust = (latestGust + 1) % gusts.length
    gusts[latestGust].set(x - rect.left, y - rect.top, uniforms.time.value)
  }

  function updatePhone() {
    stopTaps?.()
    stopTaps = undefined
    for (const gust of gusts) gust.z = -2
    if (phone.matches) {
      material.defines.PHONE_TAPS = 1
      stopTaps = listenForSkyTap(night, tap)
    } else {
      delete material.defines.PHONE_TAPS
    }
    material.needsUpdate = true
  }

  function setPointer(point: Point | null) {
    // Read layout at most once per paint, even on a high polling-rate mouse.
    client = point
    pending = !!point && !!field
    if (!point) field?.setPointer(null)
  }
  function scroll() {
    if (!client || !field || !inRange) return
    // Reproject a resting cursor as the scene scrolls beneath it. A jump
    // between sections should not draw a stroke across the intervening sky.
    field.setPointer(null)
    pending = true
  }

  const clearSky = new Image()
  clearSky.onload = () => {
    horizon.image = clearSky
    horizon.needsUpdate = true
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

    radius = Math.min(181, Math.max(112, width * .119))
    field = mouse.matches ? createField(width, height, radius) : undefined
    if (field && !clearSky.src) clearSky.src = "/assets/hero/cloud-horizon.webp"
    pending = !!client && !!field
    const cols = field?.cols ?? 32
    const rows = field?.rows ?? (night ? 32 : 128)
    mesh.geometry.dispose()
    mesh.geometry = new THREE.PlaneGeometry(2, 2, cols, rows)
    push = new THREE.BufferAttribute(new Float32Array((cols + 1) * (rows + 1) * 2), 2)
    mesh.geometry.setAttribute("push", push)
    wisps.visible = false
    wisps.geometry.dispose()
    if (field) {
      uniforms.patchSize.value.set(field.stepX, field.stepY)
      const patch = new THREE.PlaneGeometry(2, 2, 5, 5)
      wisps.geometry = new THREE.InstancedBufferGeometry()
      wisps.geometry.setAttribute("position", patch.attributes.position)
      wisps.geometry.setAttribute("uv", patch.attributes.uv)
      wisps.geometry.setIndex(patch.index)
      centers = new THREE.InstancedBufferAttribute(new Float32Array(field.clouds.length * 2), 2)
      shifts = new THREE.InstancedBufferAttribute(new Float32Array(field.clouds.length * 2), 2)
      wisps.geometry.setAttribute("center", centers)
      wisps.geometry.setAttribute("push", shifts)
    }
    if (inRange && !document.hidden) renderer.render(scene, camera)
  }

  function partClouds(elapsed: number) {
    if (!field || !horizon.image) return
    if (pending && client) {
      // The canvas is still hidden on the first frame after scrolling here.
      // Its fallback image always occupies the same box, even when invisible.
      const rect = image.getBoundingClientRect()
      const x = client.x - rect.left, y = client.y - rect.top
      pending = false
      const hovering = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height
      field.setPointer(hovering ? { x, y } : null)
    }
    if (!field.step(elapsed)) return
    let count = 0
    for (let i = 0; i < field.clouds.length; i++) {
      const { x, y, dx, dy } = field.clouds[i]
      push.setXY(i, dx, dy)
      if (!dx && !dy) continue
      centers.setXY(count, x, y)
      shifts.setXY(count, dx, dy)
      count++
    }
    wisps.visible = count > 0
    wisps.geometry.instanceCount = count
    centers.needsUpdate = shifts.needsUpdate = push.needsUpdate = true
  }

  function paint(now: number) {
    frame = requestAnimationFrame(paint)
    const gustActive = stopTaps && uniforms.time.value - gusts[latestGust].z < gustSeconds
    if (previous && !gustActive && !(pending && horizon.image) && !field?.moving && now - previous < windFrameMs) return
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
      for (const gust of gusts) gust.z = -2
      field?.setPointer(null)
      if (field && (field.moving || wisps.visible)) {
        const { x, y } = uniforms.size.value
        field = createField(x, y, radius)
        push.array.fill(0)
        push.needsUpdate = true
        wisps.visible = false
        wisps.geometry.instanceCount = 0
      }
      return
    }
    pending = !!client && !!field
    frame = requestAnimationFrame(paint)
  }

  if (phone.matches) updatePhone()
  phone.addEventListener("change", updatePhone)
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
    stopTaps?.()
    phone.removeEventListener("change", updatePhone)
    mouse.removeEventListener("change", sizeScene)
    window.removeEventListener("scroll", scroll)
    document.removeEventListener("visibilitychange", visibility)
    clearSky.onload = null
    artwork.dispose()
    horizon.dispose()
    wisps.material.dispose()
    wisps.geometry.dispose()
    material.dispose()
    mesh.geometry.dispose()
    renderer.dispose()
  }
  return { dispose, setPointer }
}

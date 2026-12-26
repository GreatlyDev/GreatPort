import * as THREE from "three"
import { createField, type Point } from "./cloud-field"

// Full display cadence while the mouse is parting the bank. Slow wind can
// share frames (30 fps at 60/120 Hz, 36 at 144 Hz) without running a timer.
const windFrameMs = 26
const maxFrameSeconds = .1

// The wind shifts texture coordinates, not the camera. Nearby banks travel
// farther than the high wisps. The sun and the edges stay anchored.
const vertexShader = `
  uniform float time;
  uniform vec2 size;
  uniform vec2 sun;
  uniform vec2 crop;
  uniform vec2 patchSize;
  uniform float mobileDrift;
  uniform float stretch;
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
    vec2 art = vec2(p.x * crop.x + crop.y, yArt);
    float x = art.x;
    float y = art.y;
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
                 smoothstep(0.0, 0.035, min(y, 1.0 - y));
    float light = smoothstep(0.015, 0.105, length((art - sun) * vec2(1.0, 1.6)));
    vec2 offset = drift * strength * edge * light;
    skyAt = art;

    sampleAt = art - offset / size * vec2(crop.x, 1.0);
    // Limit the flight of a wisp on fast sweeps. The layer beneath it moves
    // more slowly, keeping depth and cloud texture in the opening.
    vec2 displacement = push * 0.82 * inversesqrt(1.0 + dot(push, push) / (170.0 * 170.0));
    opening = length(displacement);
    #ifdef WISPS
      sourceAt = art;
      vec2 tangent = vec2(-displacement.y, displacement.x) / max(opening, 0.01);
      vec2 spread = tangent * dot(local * patchSize, tangent) * min(0.54, opening / (3.5 * patchSize.x));
      vec2 shift = (displacement + spread) / size;
      p += shift;
      skyAt += shift * vec2(crop.x, 1.0);
    #else
      sampleAt -= displacement * 0.12 * light * edge / size * vec2(crop.x, 1.0);
    #endif
    gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  }
`

const fragmentShader = `
  uniform sampler2D artwork;
  uniform sampler2D horizon;
  uniform vec2 sun;
  varying vec2 sampleAt;
  varying vec2 skyAt;
  varying float opening;

  #ifdef WISPS
    varying vec2 local;
    varying vec2 sourceAt;
  #endif

  float outsideSun(vec2 at) {
    return smoothstep(0.016, 0.063, length((at - sun) * vec2(1.0, 1.6)));
  }

  void main() {
    #ifdef WISPS
      vec3 color = texture2D(artwork, sampleAt).rgb;
      float feather = 1.0 - smoothstep(0.28, 1.0, length(local));
      // Do not carry the entire orange sky with a passing cloud.
      vec2 at = (sourceAt - sun) * vec2(1.0, 3.4) + vec2(0.764, 0.574);
      float detail = smoothstep(0.06, 0.28, distance(color, texture2D(horizon, at).rgb));
      float opacity = feather * smoothstep(0.0, 20.0, opening) * max(detail, smoothstep(0.15, 0.22, sourceAt.y));
      gl_FragColor = vec4(color, opacity * outsideSun(sourceAt) * outsideSun(skyAt));
    #else
      // Anchor the disk per pixel. Interpolating only the mesh vertices
      // lets the sun wobble slightly when the cursor crosses the horizon.
      float bank = outsideSun(skyAt);
      vec3 color = texture2D(artwork, mix(skyAt, sampleAt, bank)).rgb;
      if (opening > 0.0) {
        vec2 at = (skyAt - sun) * vec2(1.0, 3.4) + vec2(0.764, 0.574);
        vec3 clear = texture2D(horizon, at).rgb;
        clear = mix(clear, vec3(0.025, 0.14, 0.28), smoothstep(0.22, 0.38, skyAt.y));
        float clearing = mix(0.80, 0.36, smoothstep(0.14, 0.24, skyAt.y));
        color = mix(color, clear, clearing * bank * smoothstep(0.0, 66.0, opening));
      }
      gl_FragColor = vec4(color, 1.0);
    #endif
  }
`

export function animateSky(canvas: HTMLCanvasElement, image: HTMLImageElement) {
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
  const horizon = new THREE.Texture()
  horizon.generateMipmaps = false
  horizon.minFilter = THREE.LinearFilter
  horizon.flipY = false
  const uniforms = {
    time: { value: 0 },
    artwork: { value: artwork },
    horizon: { value: horizon },
    sun: { value: mobile ? new THREE.Vector2(.691, .15) : new THREE.Vector2(.763, .16) },
    crop: { value: new THREE.Vector2(1, 0) },
    size: { value: new THREE.Vector2() },
    patchSize: { value: new THREE.Vector2() },
    mobileDrift: { value: mobile ? 1 : 0 },
    stretch: { value: 1 },
  }
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthTest: false })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(), material)
  mesh.frustumCulled = false
  scene.add(mesh)
  // A second, transparent draw call carries only the displaced wisps.
  const wisps = new THREE.Mesh(new THREE.InstancedBufferGeometry(), new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false, defines: { WISPS: 1 },
  }))
  wisps.frustumCulled = false
  scene.add(wisps)
  let centers: THREE.InstancedBufferAttribute
  let shifts: THREE.InstancedBufferAttribute
  let field: ReturnType<typeof createField> | undefined
  let push: THREE.BufferAttribute
  let pending: Point | null = null
  let inRange = false
  let frame = 0
  let previous = 0

  function release() {
    pending = null
    field?.setPointer(null)
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !field) return
    // Read layout at most once per paint, even on a high polling-rate mouse.
    pending = { x: event.clientX, y: event.clientY }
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
    const baseHeight = Math.min(height, mobile ? 2320 : 2300)
    uniforms.stretch.value = height / baseHeight
    if (mobile || nightfall) {
      // Match the fallback's horizontal cover crop. The sun stays put as
      // the sides of the artwork move out of view on narrower screens.
      const fraction = Math.min(1, width / (baseHeight * image.naturalWidth / image.naturalHeight))
      const anchor = mobile ? .7 : uniforms.sun.value.x
      uniforms.crop.value.set(fraction, anchor * (1 - fraction))
    }

    const radius = Math.min(181, Math.max(112, width * .119))
    field = mouse.matches ? createField(width, height, radius) : undefined
    if (field && !clearSky.src) clearSky.src = "/assets/hero/cloud-horizon.webp"
    pending = null
    const cols = field?.cols ?? 32
    const rows = field?.rows ?? 128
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
    // Resizing clears the drawing buffer. Repaint before the browser presents it.
    if (inRange && !document.hidden) renderer.render(scene, camera)
  }

  function partClouds(elapsed: number) {
    if (!field) return
    // Keep the first position while the clear-sky texture is still loading.
    if (pending && horizon.image) {
      const rect = canvas.getBoundingClientRect()
      const x = pending.x - rect.left, y = pending.y - rect.top
      pending = null
      field.setPointer(x < 0 || x > rect.width || y < 0 || y > rect.height ? null : { x, y })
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
    if (previous && !(pending && horizon.image) && !field?.moving && now - previous < windFrameMs) return
    const elapsed = previous ? Math.min(maxFrameSeconds, (now - previous) / 1000) : 0
    previous = now
    uniforms.time.value += elapsed
    partClouds(elapsed)
    renderer.render(scene, camera)
    if (canvas.hidden) canvas.hidden = false
  }

  function visibility() {
    cancelAnimationFrame(frame)
    window.removeEventListener("pointermove", move)
    previous = 0
    release()
    if (!inRange || document.hidden) return
    window.addEventListener("pointermove", move, { passive: true })
    frame = requestAnimationFrame(paint)
  }

  sizeScene()
  const observer = new ResizeObserver(sizeScene)
  observer.observe(image)
  // The fallback keeps its layout box even while the canvas is visible.
  const proximity = new IntersectionObserver(entries => {
    inRange = entries[entries.length - 1].isIntersecting
    visibility()
  }, { rootMargin: "56px 0px" })
  proximity.observe(image)
  mouse.addEventListener("change", sizeScene)
  window.addEventListener("scroll", release, { passive: true })
  window.addEventListener("pointercancel", release)
  window.addEventListener("blur", release)
  document.documentElement.addEventListener("pointerleave", release)
  document.addEventListener("visibilitychange", visibility)
  return () => {
    cancelAnimationFrame(frame)
    proximity.takeRecords()
    proximity.disconnect()
    observer.disconnect()
    mouse.removeEventListener("change", sizeScene)
    window.removeEventListener("pointermove", move)
    window.removeEventListener("scroll", release)
    window.removeEventListener("pointercancel", release)
    window.removeEventListener("blur", release)
    document.documentElement.removeEventListener("pointerleave", release)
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
}

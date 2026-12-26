// With playwright-core and sharp on NODE_PATH, run against a local production
// preview. CHROME_PATH can point to a system Chromium with WebGL enabled.
const { test } = require("node:test")
const assert = require("node:assert/strict")
const { chromium } = require("playwright-core")
const sharp = require("sharp")

const url = process.argv[2] ?? "http://127.0.0.1:3000/"
const scenes = [
  { name: "hero", selector: ".cloud-scene", art: "sky-desktop", width: 1024, height: 1536, x: 884, y: 357 },
  { name: "contact", selector: ".night-clouds", art: "cloud-night", width: 1881, height: 836, x: 1617, y: 418 },
]

// Measure the position of a cloud feature, not just the color at the cursor.
// Erasing it, or moving a faint copy and leaving the original behind, fails.
function feature(pixels, width) {
  let sum = 0, count = 0
  for (let i = 0; i < pixels.length; i += 3) {
    const [r, g, b] = [pixels[i], pixels[i + 1], pixels[i + 2]]
    // Translucent edges pick up some of the underlying light as they move.
    if (r - g > 40 && b - g > 40) {
      sum += (i / 3) % width
      count++
    }
  }
  assert.ok(count > 60, "cloud feature vanished during the stroke")
  return sum / count
}

for (const { name, selector, art, width, height, x, y } of scenes) {
  test(`${name} drifts and transports cloud detail, then settles under a resting mouse`, async () => {
    const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" })
      const visit = async () => {
        await page.goto(url)
        await page.evaluate(() => document.fonts.ready)
        if (name === "contact") {
          await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }))
        }
        await page.waitForSelector(selector + " canvas:not([hidden])", { timeout: 10000 })
      }
      const clip = { x: 968, y: 425, width: 460, height: 350 }
      const sample = async () => sharp(await page.screenshot({ clip })).removeAlpha().raw().toBuffer()
      await visit()
      const start = await sample()
      await page.waitForTimeout(1200)
      const idle = await sample()
      assert.ok(start.some((v, i) => Math.abs(v - idle[i]) >= 4), "still cloud bank")

      // Place one colored feature on a neutral background in this browser only.
      const marker = await sharp({ create: { width, height, channels: 3, background: "#222" } })
        .composite([{ input: { create: { width: 30, height: 30, channels: 3, background: "#ff00ff" } },
          left: x - 15, top: y - 15 }]).png().toBuffer()
      await page.route("**/hero/" + art + ".webp", route => route.fulfill({ contentType: "image/png", body: marker }))
      await visit()
      const position = async () => feature(await sample(), clip.width)
      const before = await position()
      await page.mouse.move(1410, 604)
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      await page.mouse.move(1295, 604, { steps: 9 })
      const pushed = await position()
      assert.ok(before - pushed > 60, `cloud did not travel with the sweep: ${before} to ${pushed}`)
      await page.waitForTimeout(2400)
      assert.ok(Math.abs(await position() - before) < 36, "a stationary mouse held the clouds apart")
    } finally {
      await browser.close()
    }
  })
}

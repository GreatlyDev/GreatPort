// With playwright-core and sharp on NODE_PATH, run against a local production
// preview. CHROME_PATH can point to a system Chromium with WebGL enabled.
const { test } = require("node:test")
const assert = require("node:assert/strict")
const { chromium } = require("playwright-core")
const sharp = require("sharp")

const url = process.argv[2] ?? "http://127.0.0.1:3000/"
const scenes = [
  { name: "hero", selector: ".cloud-scene", art: "sky-desktop", x: 1265, y: 570, width: 1024, height: 1536 },
  { name: "contact", selector: ".night-clouds", art: "cloud-night", x: 1330, y: 605, width: 1881, height: 836 },
]

for (const { name, selector, art, x, y, width, height } of scenes) {
  test(`${name} drifts, clears the whole cloud under the cursor and refills on exit`, async () => {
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
      const sample = async () => {
        const image = await page.screenshot({ clip: { x: x - 24, y: y - 24, width: 48, height: 48 } })
        return sharp(image).removeAlpha().raw().toBuffer()
      }
      const hover = async () => {
        await page.mouse.move(x, y)
        await page.waitForTimeout(850)
        return sample()
      }
      await visit()
      const start = await sample()
      await page.waitForTimeout(1200)
      const idle = await sample()
      assert.ok(start.some((v, i) => Math.abs(v - idle[i]) >= 4), "still cloud bank")
      const open = await hover()
      await page.mouse.move(-1, -1)
      await page.waitForTimeout(2200)
      const refilled = await sample()
      assert.ok(refilled.some((v, i) => Math.abs(v - open[i]) >= 12), "clearing stayed open on exit")

      // Substitute a conspicuous solid color for the source in this browser
      // only. It must change the closed bank, and have no effect inside the
      // opening, regardless of the underlying sunset gradient or dithering.
      const marker = await sharp({ create: { width, height, channels: 3, background: "#ff00ff" } }).png().toBuffer()
      await page.route("**/hero/" + art + ".webp", route => route.fulfill({ contentType: "image/png", body: marker }))
      await visit()
      const marked = await sample()
      assert.ok(marked.some((v, i) => Math.abs(v - idle[i]) >= 100), "test marker wasn't visible")
      const clear = await hover()
      assert.ok(clear.every((v, i) => Math.abs(v - open[i]) <= 2), "source image leaks into clear sky")
      if (name === "contact") {
        // A scroll with the mouse parked should also work on first arrival.
        await page.goto(url)
        await page.waitForSelector(".cloud-scene canvas:not([hidden])")
        await page.mouse.move(x, y)
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }))
        await page.waitForSelector(selector + " canvas:not([hidden])")
        await page.waitForTimeout(850)
        const parked = await sample()
        assert.ok(parked.every((v, i) => Math.abs(v - open[i]) <= 2), "stationary cursor lost on scroll")
      }
    } finally {
      await browser.close()
    }
  })
}

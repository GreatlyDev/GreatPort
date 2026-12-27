// Run with playwright-core on NODE_PATH against a local production preview.
// node scripts/verify-projects.cjs http://127.0.0.1:3190/
// Set TEST_WEBKIT=1 to check native fragment navigation in Playwright WebKit.
const { test, before, after } = require("node:test")
const assert = require("node:assert/strict")
const { chromium, webkit } = require("playwright-core")

const url = process.argv[2] ?? "http://127.0.0.1:3000/"
let browser
before(async () => {
  browser = process.env.TEST_WEBKIT === "1"
    ? await webkit.launch()
    : await chromium.launch({ executablePath: process.env.CHROME_PATH })
})
after(async () => { await browser?.close() })

async function open(t, width, height, hash = "") {
  const mobile = width < 1000
  const page = await browser.newPage({
    viewport: { width, height }, isMobile: mobile, hasTouch: mobile, reducedMotion: "reduce",
  })
  t.after(() => page.close())
  await page.goto(url + hash)
  await page.waitForSelector(".clock:not(:empty)")
  await page.evaluate(() => document.fonts.ready)
  return page
}

test("StrawHats distinguishes the rollback story from the external demo", async t => {
  const page = await open(t, 1440, 900)
  const row = page.locator("#strawhats")
  assert.equal(await row.locator(".notes-toggle").innerText(), "Replay rollback")
  assert.equal(await row.locator("a.destination").innerText(), "Live demo")
})

test("project rows, About and the footer have no dividers at any size", async t => {
  const phone = await open(t, 390, 844)
  const desktop = await open(t, 1440, 900)
  const borders = page => page.locator("#work article, .closing, .colophon").evaluateAll(
    rows => rows.map(row => getComputedStyle(row).borderTopWidth),
  )
  assert.deepEqual(await borders(phone), Array(6).fill("0px"))
  await phone.setViewportSize({ width: 844, height: 390 })
  assert.deepEqual(await borders(phone), Array(6).fill("0px"))
  assert.deepEqual(await borders(desktop), Array(6).fill("0px"))
  await desktop.setViewportSize({ width: 390, height: 844 })
  assert.deepEqual(await borders(desktop), Array(6).fill("0px"))
})

test("phone gallery controls stay close to every caption without shifting", async t => {
  const page = await open(t, 390, 844)
  const gallery = page.locator("#moments")
  const next = gallery.getByRole("button", { name: "Next photo", exact: true })
  for (const [width, enlarged] of [[390, false], [375, false], [320, false], [440, false], [390, true]]) {
    await page.setViewportSize({ width, height: 844 })
    if (enlarged) await page.addStyleTag({ content: "#moments .gallery-aside p { font-size: 18px }" })
    const offsets = new Set()
    const captions = new Set()
    for (let i = 0; i < 4; i++) {
      const { text, activeText, offset, gap } = await gallery.evaluate(el => {
        const caption = el.querySelector(".gallery-aside p")
        const active = caption.querySelector('[aria-hidden="false"]')
        const range = document.createRange()
        range.selectNodeContents(active)
        const top = el.querySelector(".gallery-controls").getBoundingClientRect().top
        return {
          text: caption.innerText.trim(),
          activeText: active.textContent.trim(),
          offset: Math.round(top - el.querySelector(".gallery-stage").getBoundingClientRect().bottom),
          gap: Math.round(top - range.getBoundingClientRect().bottom),
        }
      })
      assert.equal(text, activeText)
      assert.ok(gap >= 8 && gap <= (enlarged ? 42 : 35), `${width}px caption gap is ${gap}px for ${text}`)
      captions.add(text)
      offsets.add(offset)
      await next.tap()
    }
    assert.equal(captions.size, 4)
    assert.equal(offsets.size, 1, `controls moved at ${width}px`)
  }
})

test("both phone links land with Selected projects visible above StrawHats", async t => {
  for (const link of ["a.primary", ".nav-links a[href='#work']"]) {
    const page = await open(t, 390, 844)
    if (link !== "a.primary") await page.locator("button.menu").tap()
    await page.locator(link).tap()
    await page.waitForURL("**/#work")
    const title = page.getByRole("heading", { name: "Selected projects", exact: true })
    assert.equal(await title.evaluate(el => getComputedStyle(el).outlineStyle), "none")
    const heading = await title.boundingBox()
    const first = await page.locator("#strawhats h3").boundingBox()
    assert.ok(heading.y >= 0 && heading.y + heading.height <= first.y && first.y < page.viewportSize().height)
  }
})

test("direct links, taps and clicks leave headings clear even after keyboard navigation", async t => {
  for (const [width, height] of [[440, 806], [1440, 900]]) {
    const page = await open(t, width, height, "#work")
    const outline = selector => page.locator(selector).evaluate(el => getComputedStyle(el).outlineStyle)
    const click = selector => width < 1000 ? page.locator(selector).tap() : page.locator(selector).click()
    assert.equal(await outline("#work-title"), "none")
    await page.locator(".contact-link").press("Enter")
    await page.waitForURL("**/#contact")
    assert.equal(await outline(".invitation h2"), "solid")
    await click('[aria-label="Back to top"]')
    await page.waitForURL("**/#top")
    await click(".contact-link")
    await page.waitForURL("**/#contact")
    assert.equal(await outline(".invitation h2"), "none")
    await page.locator("a.primary").press("Enter")
    await page.waitForURL("**/#work")
    assert.equal(await outline("#work-title"), "solid")
  }
})

test("keyboard jumps mark the heading without outlining the whole section", async t => {
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    const page = await open(t, width, height)
    for (const [link, target, title] of [
      [".skip", "#main", "h1"],
      ["a.primary", "#work", "#work-title"],
      [".contact-link", "#contact", ".invitation h2"],
    ]) {
      await page.locator(link).press("Enter")
      const section = page.locator(target)
      assert.equal(await section.evaluate(el => el.matches(":focus-visible")), true, target)
      assert.equal(await section.evaluate(el => getComputedStyle(el).outlineStyle), "none", target)
      assert.equal(await section.locator(title).evaluate(el => getComputedStyle(el).outlineStyle), "solid", title)
      await page.keyboard.press("Tab")
      assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), "solid")
    }
  }
})

test("enlarged Kairos award stays inside its landscape column", async t => {
  const page = await open(t, 844, 390)
  await page.addStyleTag({ content: "#kairos h3 small { font-size: 24px !important; font-weight: 530 !important }" })
  const row = page.locator("#kairos")
  for (const expanded of [false, true]) {
    if (expanded) await row.locator(".notes-toggle").tap()
    const gap = await row.evaluate(el => {
      const award = el.querySelector("small")
      const left = el.querySelector(".project-intro p").getBoundingClientRect().left
      return left - award.getBoundingClientRect().left - award.scrollWidth
    })
    assert.ok(gap > 0, `award gap is ${gap}px when expanded=${expanded}`)
  }
})

test("Kairos actions share a line at the smallest three-column width", async t => {
  const page = await open(t, 1111, 810)
  const actions = page.locator("#kairos .project-actions")
  const tops = await actions.evaluate(el => [...el.children].map(child => child.offsetTop))
  assert.equal(tops[0], tops[1])
})

for (const choice of ["Hold", "Approve"]) {
  test(`ADIA shows the complete ${choice} result on a phone`, async t => {
    const page = await open(t, 390, 844)
    await page.locator("a.primary").tap()
    const row = page.locator("#adia")
    await row.locator(".notes-toggle").tap()
    await row.getByRole("button", { name: "Review", exact: true }).tap()
    await row.getByRole("button", { name: choice, exact: true }).tap()
    const result = row.locator(".decision [role=status]")
    await result.waitFor({ state: "visible" })
    const clearance = await result.evaluate(el => innerHeight - el.getBoundingClientRect().bottom)
    assert.ok(clearance >= 0, `${-clearance}px of the result is offscreen`)
  })
}

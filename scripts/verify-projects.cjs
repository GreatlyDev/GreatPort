// Run with playwright-core on NODE_PATH against a local production preview.
// node scripts/verify-projects.cjs http://127.0.0.1:3190/
const { test, before, after } = require("node:test")
const assert = require("node:assert/strict")
const { chromium } = require("playwright-core")

const url = process.argv[2] ?? "http://127.0.0.1:3000/"
let browser
before(async () => { browser = await chromium.launch({ executablePath: process.env.CHROME_PATH }) })
after(async () => { await browser?.close() })

async function open(t, width, height) {
  const mobile = width < 1000
  const page = await browser.newPage({
    viewport: { width, height }, isMobile: mobile, hasTouch: mobile, reducedMotion: "reduce",
  })
  t.after(() => page.close())
  await page.goto(url)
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

test("only phone layouts drop the section dividers", async t => {
  const phone = await open(t, 390, 844)
  const desktop = await open(t, 1440, 900)
  const borders = page => page.locator("#work article, .closing, .colophon").evaluateAll(
    rows => rows.map(row => getComputedStyle(row).borderTopWidth),
  )
  assert.deepEqual(await borders(phone), Array(6).fill("0px"))
  await phone.setViewportSize({ width: 844, height: 390 })
  assert.deepEqual(await borders(phone), Array(6).fill("0px"))
  assert.deepEqual(await borders(desktop), Array(6).fill("1px"))
  await desktop.setViewportSize({ width: 390, height: 844 })
  assert.deepEqual(await borders(desktop), Array(6).fill("1px"))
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

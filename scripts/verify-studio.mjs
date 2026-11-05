import assert from "node:assert/strict"
import fs from "node:fs"
import ts from "typescript"
import postcss from "postcss"

async function loadTypeScript(path) {
  const source = fs.readFileSync(path, "utf8")
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText
  return import(`data:text/javascript;base64,${Buffer.from(result).toString("base64")}`)
}
const { projectMedia, communityPhotos } = await loadTypeScript("lib/studio-media.ts")
for (const media of Object.values(projectMedia)) {
  for (const slide of media.slides) {
    assert(fs.existsSync("public" + slide.src), "Missing project image: " + slide.src)
    assert(slide.alt && slide.caption)
  }
}
assert.equal(communityPhotos.length, 4)
assert.equal(projectMedia.cerebro.href, null, "Cerebro is not publicly deployed")
assert.equal(projectMedia.kairos.href, "https://askkairos.ai")
assert(!/\bSACS\b(?! \(Society for the Advancement of Computer Science\))/.test(JSON.stringify(communityPhotos)))
const { portfolioData } = await loadTypeScript("lib/portfolio-data.ts")
assert.deepEqual(portfolioData.projects.map(p => p.name), ["StrawHats MLOps", "ADIA", "Kairos", "Cerebro OSRS"])

const css = postcss.parse(fs.readFileSync("components/portfolio/studio.css", "utf8"))
css.walkRules(rule => rule.selectors.forEach(selector => assert(selector.startsWith(".studio"), "Style leaks outside Studio: " + selector)))
const scene = fs.readFileSync("lib/studio-star-scene.ts", "utf8")
assert(scene.includes("!document.hidden && !motion.matches"))
assert(scene.includes("geometry.dispose()") && scene.includes("renderer.dispose()"))
assert(scene.includes("* 0.32"), "Keep star brightness capped for text contrast")
function luminance(rgb) {
  return rgb.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
    .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0)
}
const worstBackdrop = [17, 20, 19].map(v => .32 * 255 * .72 + v * .28)
const contrast = (luminance([177, 186, 180]) + .05) / (luminance(worstBackdrop) + .05)
assert(contrast >= 4.5, "Muted text must remain readable over a star")
const { stepStar } = await loadTypeScript("lib/star-physics.ts")
const make = () => ({ ox:0, oy:0, vx:0, vy:0, phase:0 })
const near = make(), far = make(), pointer = { active:true, x:0, y:0, radius:145 }
for (let i = 0; i < 120; i++) { stepStar(near, 25, 0, pointer, 1/60); stepStar(far, 300, 0, pointer, 1/60) }
assert(near.ox > 20)
assert.equal(far.ox, 0)
pointer.active = false
for (let i = 0; i < 600; i++) stepStar(near, 25, 0, pointer, 1/60)
assert(Math.abs(near.ox) < .1)
const exact = make()
stepStar(exact, 0, 0, { ...pointer, active:true }, 1/60)
assert(Number.isFinite(exact.ox))
console.log(`Studio assets, content, scoped styles, star physics, and minimum contrast (${contrast.toFixed(2)}:1) verified.`)

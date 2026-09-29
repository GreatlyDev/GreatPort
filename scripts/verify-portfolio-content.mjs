import fs from "node:fs"
import assert from "node:assert/strict"
import ts from "typescript"

const source = fs.readFileSync("lib/portfolio-data.ts", "utf8")
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const { portfolioData: data } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`)

function checkAcronyms(value) {
  if (typeof value === "string") {
    assert(!/\bSACS\b(?! \(Society for the Advancement of Computer Science\))/.test(value),
      `Unexpanded organization acronym: ${value}`)
  } else if (value && typeof value === "object") {
    Object.values(value).forEach(checkAcronyms)
  }
}
checkAcronyms(data)

assert.equal(data.heroProof.length, 4)
for (const proof of data.heroProof) {
  assert(fs.existsSync(`public${proof.image}`), `Missing photo: ${proof.image}`)
}
assert(fs.readFileSync(`public${data.resume}`).subarray(0, 5).equals(Buffer.from("%PDF-")), "Resume must be a local PDF")
assert.equal(data.github, "https://github.com/GreatlyDev")
assert.equal(data.linkedin, "https://www.linkedin.com/in/greatops/")
assert.equal(data.email, "greatanthony12@gmail.com")

assert.equal(data.certifications.length, 2)
for (const certification of data.certifications) {
  assert.equal(certification.status, "In progress", "Study plans must not be presented as earned certifications")
}
for (const project of data.projects) {
  if (project.repo) {
    const url = new URL(project.repo)
    assert.equal(url.origin, "https://github.com")
    assert.equal(url.pathname.split("/")[1], "GreatlyDev")
  }
}

console.log("Portfolio content, acronym, local asset, and contact checks passed.")

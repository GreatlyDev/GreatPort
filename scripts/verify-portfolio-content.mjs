import fs from "node:fs"

const data = fs.readFileSync("lib/portfolio-data.ts", "utf8")
const galaxy = fs.readFileSync("components/portfolio/variant-a-galaxy.tsx", "utf8")

const sacsMentions = data.match(/SACS/g) ?? []
if (sacsMentions.length > 0 && !data.includes("SACS (Society for the Advancement of Computer Science)")) {
  console.error("SACS mentions must include the full acronym expansion.")
  process.exit(1)
}

const heroImages = data.match(/\/assets\/hero\//g) ?? []
if (heroImages.length < 4) {
  console.error("Hero proof deck must include four local hero images.")
  process.exit(1)
}

if (!galaxy.includes("ProofDeck")) {
  console.error("Infrastructure Galaxy must render the hero proof deck.")
  process.exit(1)
}

console.log("Portfolio content checks passed.")

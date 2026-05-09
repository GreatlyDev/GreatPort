import fs from "node:fs"

const source = fs.readFileSync("components/portfolio/variant-a-galaxy.tsx", "utf8")
const downloadLinkPattern =
  /href=\{portfolioData\.resume\}[\s\S]*?download="Great-Anthony_Umukoro_Resume\.pdf"[\s\S]*?>[\s\S]*?Download Resume/

if (!downloadLinkPattern.test(source)) {
  console.error("Download Resume link must use the download attribute.")
  process.exit(1)
}

console.log("Download Resume link uses the download attribute.")

import assert from "node:assert/strict"
import nextConfig from "../next.config.mjs"

const rules = await nextConfig.headers?.() ?? []
const headers = Object.fromEntries(
  (rules.find((rule) => rule.source === "/resume/download")?.headers ?? [])
    .map(({ key, value }) => [key.toLowerCase(), value]),
)

assert.equal(headers["content-disposition"], 'attachment; filename="Great-Anthony_Umukoro_Resume.pdf"', "Resume downloads must request saving, not inline preview.")
assert.equal(headers["content-type"], "application/pdf")
assert.equal(headers["x-content-type-options"], "nosniff")

const rewrites = await nextConfig.rewrites?.() ?? []
assert.equal(
  rewrites.find((rule) => rule.source === "/resume/download")?.destination,
  "/assets/Great-Anthony_Umukoro_Resume.pdf",
  "The download must serve the original resume without redirecting into the PDF viewer.",
)

console.log("Resume download routing and attachment headers verified.")

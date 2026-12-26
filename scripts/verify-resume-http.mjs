import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import test from "node:test"

const baseUrl = process.argv[2] ?? "http://127.0.0.1:3000"
const originalPdf = await readFile(new URL("../public/assets/Great-Anthony_Umukoro_Resume.pdf", import.meta.url))
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex")
const expectedDigest = digest(originalPdf)

test("resume opens as a readable HTML page rather than a native PDF preview", async () => {
  const response = await fetch(new URL("/resume", baseUrl))
  assert.equal(response.status, 200)
  assert.match(response.headers.get("content-type"), /^text\/html/)
  const html = await response.text()
  assert.match(html, /Great-Anthony Umukoro/)
  assert.match(html, /<p>B\.S\. in Computer Science<\/p>/)
  assert.match(html, /B\.S\. in Computer Science<\/p>\s*<p[^>]*>December 2026<\/p>/)
  assert.doesNotMatch(html, /expected (?:Dec|December) 2026/i)
  assert.match(html, /M\.S\. in Advanced Computing/)
  assert.match(html, /Spring 2027 start \| Expected May 2028/)
  assert.match(html, /Certifications in progress/)
  assert.match(html, /StrawHats MLOps/)
  assert.match(html, /ADIA - Deployment Risk/)
  assert.match(html, /Prometheus/)
  assert.match(html, /LangChain/)
  assert.match(html, /Dec 2025 - Present/)
  assert.match(html, /https:\/\/github\.com\/GreatlyDev\/StrawHats-MLOps/)
  assert.match(html, /https:\/\/github\.com\/GreatlyDev\/ADIA/)
  assert.doesNotMatch(html, /Automated Deployment Feedback Assistant|StudyFlow|Early-career DevOps/)
  assert.match(html, /Society for the Advancement of Computer Science/)
  assert.match(html, /mailto:greatanthony12@gmail.com/)
  assert.doesNotMatch(html, /<(?:iframe|embed|object)\b/i)
  assert.doesNotMatch(html, /443-519-8041/)
})

test("download sends the unchanged PDF as an attachment", async () => {
  const response = await fetch(new URL("/resume/download", baseUrl))
  assert.equal(response.status, 200)
  assert.match(response.headers.get("content-type"), /^application\/pdf/)
  assert.equal(response.headers.get("content-disposition"), 'attachment; filename="Great-Anthony_Umukoro_Resume.pdf"')
  assert.equal(response.headers.get("x-content-type-options"), "nosniff")
  assert.equal(digest(Buffer.from(await response.arrayBuffer())), expectedDigest)
})

test("original PDF URL remains available for preview and existing links", async () => {
  const response = await fetch(new URL("/assets/Great-Anthony_Umukoro_Resume.pdf", baseUrl))
  assert.equal(response.status, 200)
  assert.match(response.headers.get("content-type"), /^application\/pdf/)
  assert.doesNotMatch(response.headers.get("content-disposition") ?? "", /attachment/)
  assert.equal(digest(Buffer.from(await response.arrayBuffer())), expectedDigest)
})

test("download supports HEAD requests without sending a document body", async () => {
  const response = await fetch(new URL("/resume/download", baseUrl), { method: "HEAD" })
  assert.equal(response.status, 200)
  assert.match(response.headers.get("content-disposition"), /^attachment;/)
  assert.equal((await response.arrayBuffer()).byteLength, 0)
})

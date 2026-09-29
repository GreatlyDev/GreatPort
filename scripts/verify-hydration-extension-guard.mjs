import fs from "node:fs"

const layout = fs.readFileSync("app/layout.tsx", "utf8")

if (!/<body[^>]*suppressHydrationWarning/.test(layout)) {
  console.error("Root body must suppress hydration warnings caused by browser extension attributes.")
  process.exit(1)
}

console.log("Root body suppresses extension-caused hydration warnings.")

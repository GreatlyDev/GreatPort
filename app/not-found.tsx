import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"
import { archivo, HorizonMark } from "./brand"
import styles from "./not-found.module.css"

export const metadata: Metadata = { title: "Page not found | GreatOps Cloud" }

export default function NotFound() {
  return (
    <main className={`${styles.scene} ${archivo.className}`}>
      <div className={styles.brand}><HorizonMark />GreatOps</div>
      <div>
        <p>404</p>
        <h1>Page not found</h1>
        <a href="/"><ArrowLeft size={18} aria-hidden="true" />Back to portfolio</a>
      </div>
    </main>
  )
}

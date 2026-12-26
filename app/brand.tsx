import { Archivo } from "next/font/google"

export const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--orbit-sans" })

export function HorizonMark() {
  return (
    <svg className="horizon-mark" viewBox="0 0 42 32" fill="none" aria-hidden="true">
      <path d="M6.75 17.5a14.25 14.25 0 0 1 28.5 0" stroke="currentColor" strokeWidth="2.3" />
      <path d="M1.5 18h39M6 23.2h30M13 28.3h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="21" cy="14" r="4.3" fill="currentColor" />
    </svg>
  )
}

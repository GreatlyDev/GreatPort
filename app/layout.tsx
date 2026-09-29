import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Great-Anthony Umukoro | DevOps & Cloud Engineer',
  description: 'Early-career DevOps and cloud engineer, Computer Science major at Morgan State University. Explore CI/CD, containerized applications, APIs, and AI projects.',
  icons: {
    icon: { url: '/portfolio-icon.svg', type: 'image/svg+xml' },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

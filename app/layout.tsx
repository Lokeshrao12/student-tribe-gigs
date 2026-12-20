import type { Metadata } from 'next'
import './styles/tokens.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Student Tribe Gigs',
  description: 'Escrow-backed student gig marketplace',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

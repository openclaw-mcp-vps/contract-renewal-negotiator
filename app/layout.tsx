import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contract Renewal Negotiator — AI-Powered SaaS Contract Analysis',
  description: 'Analyze contract terms, compare market rates, and generate negotiation talking points with AI. Built for procurement teams and finance managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="88b439e3-9bba-4219-9c1f-5d35c6e3970d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}

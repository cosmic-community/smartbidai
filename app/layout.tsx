import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CosmicBadge from '@/components/CosmicBadge'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SmartBid.AI — Agentic RFP Intelligence Dashboard',
  description: 'Transform RFP responses with intelligent AI agents. Automated analysis, optimization, and proposal generation powered by collaborative AI.',
  keywords: 'RFP, AI, proposal automation, intelligent bidding, enterprise software',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string
  
  return (
    <html lang="en">
      <head>
        <Script 
          src="/dashboard-console-capture.js"
          strategy="afterInteractive"
        />
      </head>
      <body className={inter.className}>
        {children}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}
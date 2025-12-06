import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/contexts/ThemeContext'
import OtelProvider from '@/components/OtelProvider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TalkDocs - AI Chat Assistant',
  description: 'A developer-focused AI chat interface',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <OtelProvider>
            {children}
          </OtelProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

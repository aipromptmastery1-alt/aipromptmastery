import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'AI Prompt Mastery — Master the Art of AI Prompts',
    template: '%s | AI Prompt Mastery',
  },
  description: 'Learn to write powerful AI prompts that get results. Free guides, templates, and courses for ChatGPT, Claude, Midjourney and more.',
  keywords: ['AI prompts', 'prompt engineering', 'ChatGPT prompts', 'AI templates', 'prompt mastery', 'AI tutorial'],
  authors: [{ name: 'AI Prompt Mastery' }],
  creator: 'AI Prompt Mastery',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aipromptmastery.com',
    siteName: 'AI Prompt Mastery',
    title: 'AI Prompt Mastery — Master the Art of AI Prompts',
    description: 'Learn to write powerful AI prompts that get results. Free guides, templates, and courses.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Prompt Mastery',
    description: 'Learn to write powerful AI prompts that get results.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-dark-900 flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

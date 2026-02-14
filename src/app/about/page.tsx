import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'AI Prompt Mastery helps thousands of people get better results from AI tools through practical guides, templates, and courses.',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-dark-900 mb-6">About AI Prompt Mastery</h1>

      <div className="prose-custom">
        <p className="text-lg text-dark-600 mb-8">
          We believe that AI is the most powerful tool of our generation — and that most people are using it at a fraction of its potential.
        </p>

        <h2>The Problem We Solve</h2>
        <p>
          Every day, millions of people type prompts into ChatGPT, Claude, Midjourney, and other AI tools. Most get mediocre results. Not because the tools are bad, but because the prompts are.
        </p>
        <p>
          The difference between &quot;write me a blog post&quot; and a carefully crafted prompt can mean the difference between generic filler and content that wins clients, solves real problems, and saves hours of work.
        </p>

        <h2>What We Do</h2>
        <p>
          AI Prompt Mastery provides practical, tested resources to help you communicate effectively with AI:
        </p>
        <ul>
          <li><strong>Free Blog:</strong> Weekly guides, tutorials, and prompt breakdowns</li>
          <li><strong>Prompt Templates:</strong> Ready-to-use prompt packs for specific use cases</li>
          <li><strong>Frameworks:</strong> Systematic approaches to prompt engineering that work across all AI tools</li>
        </ul>

        <h2>Our Approach</h2>
        <p>
          We don&apos;t do hype. We don&apos;t promise that AI will replace your job or make you a millionaire overnight. What we do is show you, with specific examples and tested templates, how to get dramatically better results from the AI tools you already use.
        </p>
        <p>
          Every prompt we publish is tested across multiple scenarios. Every framework is refined through real-world use. We share what works and we&apos;re transparent about what doesn&apos;t.
        </p>

        <h2>Get Started</h2>
        <p>
          The best way to start is with our free guide:{' '}
          <Link href="/#newsletter" className="text-primary-600 hover:underline font-medium">
            50 Power Prompts That Actually Work
          </Link>
          . It covers the fundamentals and gives you templates you can use immediately.
        </p>
        <p>
          For deeper mastery, check out our{' '}
          <Link href="/products" className="text-primary-600 hover:underline font-medium">
            premium template collections
          </Link>
          , designed for specific use cases like business, creative work, and image generation.
        </p>
      </div>
    </div>
  )
}

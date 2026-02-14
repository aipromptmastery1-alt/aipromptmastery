import { getBlogPost, getAllSlugs } from '@/lib/blog'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { NewsletterForm } from '@/components/NewsletterForm'
import { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return { title: 'Post Not Found' }

  return {
    title: post.title,
    description: post.metaDescription,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, i) => {
        const trimmed = line.trim()
        if (!trimmed) return null

        if (trimmed.startsWith('### ')) {
          return <h3 key={i} className="text-xl font-semibold text-dark-800 mt-6 mb-3">{trimmed.slice(4)}</h3>
        }
        if (trimmed.startsWith('## ')) {
          return <h2 key={i} className="text-2xl font-bold text-dark-900 mt-8 mb-4">{trimmed.slice(3)}</h2>
        }
        if (trimmed.startsWith('- **')) {
          const match = trimmed.match(/^- \*\*(.+?)\*\*(.*)$/)
          if (match) {
            return (
              <li key={i} className="text-dark-700 mb-2 ml-4 list-disc">
                <strong>{match[1]}</strong>{match[2]}
              </li>
            )
          }
        }
        if (trimmed.startsWith('- ')) {
          return <li key={i} className="text-dark-700 mb-2 ml-4 list-disc">{trimmed.slice(2)}</li>
        }
        if (trimmed.startsWith('"')) {
          return (
            <blockquote key={i} className="border-l-4 border-primary-400 pl-4 italic text-dark-600 my-4 bg-dark-50 py-3 pr-4 rounded-r">
              {trimmed}
            </blockquote>
          )
        }
        if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
          return <p key={i} className="text-dark-700 leading-relaxed mb-4 font-semibold">{trimmed.slice(2, -2)}</p>
        }

        // Handle inline markdown
        const processInline = (text: string) => {
          const parts = text.split(/(\[.+?\]\(.+?\)|\*\*.+?\*\*)/g)
          return parts.map((part, j) => {
            const linkMatch = part.match(/\[(.+?)\]\((.+?)\)/)
            if (linkMatch) {
              return <Link key={j} href={linkMatch[2]} className="text-primary-600 hover:underline">{linkMatch[1]}</Link>
            }
            const boldMatch = part.match(/\*\*(.+?)\*\*/)
            if (boldMatch) {
              return <strong key={j}>{boldMatch[1]}</strong>
            }
            return part
          })
        }

        return <p key={i} className="text-dark-700 leading-relaxed mb-4">{processInline(trimmed)}</p>
      })
      .filter(Boolean)
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <Link href="/blog" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
          &larr; Back to Blog
        </Link>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-sm text-dark-400">{post.readTime}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4 leading-tight">
          {post.title}
        </h1>
        <p className="text-lg text-dark-500">{post.date}</p>
      </header>

      {/* Content */}
      <div className="prose-custom">
        {renderContent(post.content)}
      </div>

      {/* Tags */}
      <div className="mt-8 pt-8 border-t border-dark-200">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-dark-100 text-dark-600 text-sm rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Want More Prompts Like These?</h2>
        <p className="text-primary-100 mb-6">Get our free guide with 50 power prompts that actually work.</p>
        <NewsletterForm />
      </div>
    </article>
  )
}

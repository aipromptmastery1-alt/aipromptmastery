import Link from 'next/link'
import { getBlogPosts } from '@/lib/blog'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog — AI Prompt Engineering Guides & Tutorials',
  description: 'Free guides, tutorials, and tips on prompt engineering for ChatGPT, Claude, Midjourney, and more. Learn to master AI prompts.',
}

export default function BlogPage() {
  const posts = getBlogPosts()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-dark-900 mb-4">The AI Prompt Mastery Blog</h1>
        <p className="text-lg text-dark-600 max-w-2xl mx-auto">
          Free guides, frameworks, and templates to help you get more from every AI tool you use.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card group">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                {post.category}
              </span>
              <span className="text-xs text-dark-400">{post.readTime}</span>
            </div>
            <h2 className="text-lg font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors">
              {post.title}
            </h2>
            <p className="text-dark-600 text-sm mb-4">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <p className="text-xs text-dark-400">{post.date}</p>
              <span className="text-primary-600 text-sm font-medium group-hover:underline">
                Read more &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-dark-500 text-lg">No posts yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}

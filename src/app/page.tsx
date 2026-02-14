import Link from 'next/link'
import { NewsletterForm } from '@/components/NewsletterForm'
import { getBlogPosts } from '@/lib/blog'

const features = [
  {
    icon: '&#9889;',
    title: 'Ready-to-Use Templates',
    description: 'Copy, paste, and customize. Our prompt templates are tested across thousands of use cases so you get results immediately.',
  },
  {
    icon: '&#127891;',
    title: 'Learn the Frameworks',
    description: 'Go beyond simple prompts. Master the mental models and frameworks that make every AI interaction 10x more effective.',
  },
  {
    icon: '&#128200;',
    title: 'Real-World Results',
    description: 'From marketing copy to code generation, our guides show you exactly how to get professional output from AI tools.',
  },
]

const testimonials = [
  {
    quote: "These prompt templates saved me hours every week. I went from getting mediocre AI outputs to generating content my clients love.",
    name: "Sarah K.",
    role: "Marketing Consultant",
  },
  {
    quote: "Finally, someone who explains prompt engineering without the hype. Practical, actionable, and it actually works.",
    name: "Marcus R.",
    role: "Content Creator",
  },
  {
    quote: "The business prompt pack paid for itself in the first day. My team now uses AI 3x more effectively.",
    name: "David L.",
    role: "Startup Founder",
  },
]

const products = [
  {
    name: 'ChatGPT Prompt Engineering Toolkit',
    price: 19,
    description: '200+ tested prompts organized by use case. Business, writing, coding, analysis, and creative work.',
    badge: 'Best Seller',
    link: '/products',
  },
  {
    name: 'Midjourney Prompt Bible',
    price: 29,
    description: 'Master AI image generation. 150+ prompt formulas with style guides, parameters, and real examples.',
    badge: 'New',
    link: '/products',
  },
  {
    name: 'AI for Business: 100 Prompts',
    price: 39,
    description: 'Transform your workflow. Ready-to-use prompts for marketing, sales, operations, and strategy.',
    badge: 'Popular',
    link: '/products',
  },
]

export default function HomePage() {
  const posts = getBlogPosts().slice(0, 3)

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-50/30" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              Trusted by 10,000+ AI users
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-dark-900 mb-6 leading-tight">
              Stop Guessing.{' '}
              <span className="gradient-text">Start Mastering</span>{' '}
              AI Prompts.
            </h1>
            <p className="text-xl text-dark-600 mb-8 max-w-2xl mx-auto">
              The difference between &quot;meh&quot; AI output and mind-blowing results?
              Your prompts. Learn the exact frameworks, templates, and techniques used by top AI power users.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#newsletter" className="btn-primary text-lg !py-4 !px-8">
                Get 50 Free Power Prompts
              </Link>
              <Link href="/blog" className="btn-secondary text-lg !py-4 !px-8">
                Read the Blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-dark-900 py-4">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-dark-400 text-sm">
            Featured frameworks and templates for{' '}
            <span className="text-white font-medium">ChatGPT</span> &middot;{' '}
            <span className="text-white font-medium">Claude</span> &middot;{' '}
            <span className="text-white font-medium">Midjourney</span> &middot;{' '}
            <span className="text-white font-medium">Gemini</span> &middot;{' '}
            <span className="text-white font-medium">DALL-E</span>
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Why AI Prompt Mastery?
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Most people use 10% of AI&apos;s potential. We help you unlock the other 90%.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="card text-center">
                <div className="text-4xl mb-4" dangerouslySetInnerHTML={{ __html: feature.icon }} />
                <h3 className="text-xl font-bold text-dark-900 mb-2">{feature.title}</h3>
                <p className="text-dark-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-dark-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Prompt Templates That Work
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Tested, refined, and ready to use. Each template pack comes with real examples and customization guides.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <div key={i} className="card relative">
                {product.badge && (
                  <span className="absolute -top-3 left-4 px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                    {product.badge}
                  </span>
                )}
                <h3 className="text-lg font-bold text-dark-900 mb-2 mt-2">{product.name}</h3>
                <p className="text-dark-600 mb-4 text-sm">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-dark-900">&euro;{product.price}</span>
                  <Link href={product.link} className="btn-primary text-sm !py-2 !px-4">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              What People Are Saying
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="card">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-dark-700 mb-4 italic">&quot;{t.quote}&quot;</p>
                <div>
                  <p className="font-semibold text-dark-900">{t.name}</p>
                  <p className="text-sm text-dark-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      {posts.length > 0 && (
        <section className="py-20 bg-dark-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-dark-900">Latest from the Blog</h2>
              <Link href="/blog" className="text-primary-600 hover:text-primary-700 font-medium">
                View all &rarr;
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="card group">
                  <div className="text-sm text-primary-600 font-medium mb-2">{post.category}</div>
                  <h3 className="text-lg font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-dark-600 text-sm mb-3">{post.excerpt}</p>
                  <p className="text-xs text-dark-400">{post.date} &middot; {post.readTime}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section id="newsletter" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get 50 Power Prompts — Free
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
              Join 10,000+ AI users who get our weekly prompt tips, templates, and techniques. Plus, instant access to our best-performing prompts guide.
            </p>
            <NewsletterForm />
            <p className="text-primary-200 text-xs mt-4">No spam, ever. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>
    </>
  )
}

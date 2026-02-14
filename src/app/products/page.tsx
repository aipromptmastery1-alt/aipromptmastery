import Link from 'next/link'
import { NewsletterForm } from '@/components/NewsletterForm'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Prompt Templates & Toolkits',
  description: 'Premium AI prompt templates for ChatGPT, Claude, Midjourney and more. Tested, refined, and ready to use. Get better AI output instantly.',
}

const products = [
  {
    id: 'chatgpt-toolkit',
    name: 'ChatGPT Prompt Engineering Toolkit',
    price: 19,
    originalPrice: 39,
    description: 'The ultimate collection of 200+ tested prompts organized by use case. Stop guessing and start getting professional results from ChatGPT.',
    features: [
      '200+ tested prompt templates',
      'Organized by category: Business, Writing, Coding, Analysis, Creative',
      'The CRAFT Framework explained with examples',
      'Advanced techniques: chain-of-thought, few-shot, role prompting',
      'Regular updates with new prompts',
      'Lifetime access',
    ],
    badge: 'Best Seller',
    // TODO: Replace with your LemonSqueezy checkout link
    checkoutUrl: '#',
  },
  {
    id: 'midjourney-bible',
    name: 'Midjourney Prompt Bible',
    price: 29,
    originalPrice: 49,
    description: 'Master AI image generation with 150+ proven prompt formulas. Includes style guides, parameter cheat sheets, and real before/after examples.',
    features: [
      '150+ prompt formulas for every style',
      'Complete parameter reference guide',
      'Style-by-style breakdown with examples',
      'Lighting, composition, and mood templates',
      'Artist and aesthetic reference library',
      'Lifetime access with updates',
    ],
    badge: 'New',
    checkoutUrl: '#',
  },
  {
    id: 'business-prompts',
    name: 'AI for Business: 100 Ready-to-Use Prompts',
    price: 39,
    originalPrice: 69,
    description: 'Transform your business operations with AI. 100 battle-tested prompts for marketing, sales, strategy, HR, and operations.',
    features: [
      '100 business-specific prompt templates',
      'Categories: Marketing, Sales, Strategy, Operations, HR, Finance',
      'Real-world case studies and examples',
      'Customization guide for your industry',
      'Email templates for AI-powered outreach',
      'Bonus: 30-day AI implementation roadmap',
    ],
    badge: 'Popular',
    checkoutUrl: '#',
  },
]

const faqs = [
  {
    q: 'What format are the templates in?',
    a: 'All templates come as organized PDF guides that you can easily search, copy, and paste. They work with any AI tool — ChatGPT, Claude, Gemini, and more.',
  },
  {
    q: 'Do I get updates?',
    a: 'Yes! All purchases include lifetime access and free updates. As AI tools evolve, we update our templates to match.',
  },
  {
    q: 'Can I use these for my business/clients?',
    a: 'Absolutely. You can use the output generated with our templates for any personal or commercial purpose. The templates themselves are for your personal use.',
  },
  {
    q: 'What if I\'m not satisfied?',
    a: 'We offer a 30-day money-back guarantee. If the templates don\'t help you get better AI results, we\'ll refund your purchase — no questions asked.',
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50/30 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
            Prompt Templates That <span className="gradient-text">Actually Work</span>
          </h1>
          <p className="text-lg text-dark-600 max-w-2xl mx-auto">
            Tested across thousands of use cases. Copy, customize, and get professional AI output in seconds.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {products.map((product) => (
              <div key={product.id} className="card !p-0 overflow-hidden">
                <div className="md:flex">
                  {/* Product Info */}
                  <div className="flex-1 p-8">
                    <div className="flex items-center gap-3 mb-3">
                      {product.badge && (
                        <span className="px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold text-dark-900 mb-3">{product.name}</h2>
                    <p className="text-dark-600 mb-6">{product.description}</p>
                    <ul className="space-y-2 mb-6">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-dark-700">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Price & CTA */}
                  <div className="md:w-64 bg-dark-50 p-8 flex flex-col items-center justify-center">
                    <div className="text-center mb-4">
                      <div className="text-sm text-dark-400 line-through">&euro;{product.originalPrice}</div>
                      <div className="text-4xl font-bold text-dark-900">&euro;{product.price}</div>
                      <div className="text-sm text-green-600 font-medium">
                        Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </div>
                    </div>
                    <a
                      href={product.checkoutUrl}
                      className="btn-primary w-full text-center"
                    >
                      Get Instant Access
                    </a>
                    <p className="text-xs text-dark-400 mt-3 text-center">
                      30-day money-back guarantee
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-dark-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-dark-200">
                <h3 className="font-semibold text-dark-900 mb-2">{faq.q}</h3>
                <p className="text-dark-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Not Ready to Buy? Start Free.</h2>
            <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
              Get our free guide with 50 power prompts and weekly tips. No credit card required.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  )
}

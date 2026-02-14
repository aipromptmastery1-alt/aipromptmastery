'use client'

import { useState } from 'react'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // TODO: Replace with your MailerLite form action URL
    // For now, this simulates the submission
    // When you set up MailerLite, replace this with the actual API call
    try {
      // MailerLite integration - uncomment and configure when ready:
      // const response = await fetch('https://assets.mailerlite.com/jsonp/YOUR_FORM_ID/jsonp', {
      //   method: 'POST',
      //   body: JSON.stringify({ fields: { email } }),
      // })

      // Simulated success for now
      await new Promise(resolve => setTimeout(resolve, 1000))
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <div className="text-3xl mb-2">&#10003;</div>
        <h3 className="text-lg font-semibold text-green-800 mb-1">You&apos;re in!</h3>
        <p className="text-green-700">Check your email for your free 50 Power Prompts guide.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="flex-1 px-4 py-3 rounded-lg border border-dark-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-dark-900 placeholder-dark-400"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary whitespace-nowrap disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending...' : 'Get Free Guide'}
      </button>
      {status === 'error' && (
        <p className="text-red-500 text-sm mt-1">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}

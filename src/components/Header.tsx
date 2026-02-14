'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-dark-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-dark-900">AI Prompt Mastery</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/blog" className="text-dark-600 hover:text-dark-900 font-medium transition-colors">
              Blog
            </Link>
            <Link href="/products" className="text-dark-600 hover:text-dark-900 font-medium transition-colors">
              Templates
            </Link>
            <Link href="/about" className="text-dark-600 hover:text-dark-900 font-medium transition-colors">
              About
            </Link>
            <Link href="#newsletter" className="btn-primary text-sm !py-2 !px-4">
              Get Free Prompts
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-dark-200">
            <div className="flex flex-col gap-4">
              <Link href="/blog" className="text-dark-600 hover:text-dark-900 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Blog
              </Link>
              <Link href="/products" className="text-dark-600 hover:text-dark-900 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Templates
              </Link>
              <Link href="/about" className="text-dark-600 hover:text-dark-900 font-medium" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="#newsletter" className="btn-primary text-sm text-center" onClick={() => setMobileMenuOpen(false)}>
                Get Free Prompts
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

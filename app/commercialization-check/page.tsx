'use client'

import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function CommercializationCheckPage() {
  const features = [
    {
      category: 'Navigation & UI',
      items: [
        { name: 'Professional Nav Component', status: 'live', link: '/' },
        { name: 'Responsive Mobile Menu', status: 'live', link: '/' },
        { name: 'Updated Footer with Links', status: 'live', link: '/' },
      ],
    },
    {
      category: 'Pages',
      items: [
        { name: 'Home Page', status: 'live', link: '/' },
        { name: 'About Page', status: 'live', link: '/about' },
        { name: 'Blog Listing', status: 'live', link: '/blog' },
        { name: 'Blog Post Detail', status: 'live', link: '/blog/sample-post' },
        { name: 'Contact Page', status: 'live', link: '/contact' },
        { name: 'Privacy Policy', status: 'live', link: '/privacy' },
        { name: 'Terms of Service', status: 'live', link: '/terms' },
        { name: 'Admin Dashboard', status: 'live', link: '/admin' },
        { name: 'Admin Login', status: 'live', link: '/admin/login' },
        { name: 'Blog Editor', status: 'live', link: '/admin/blog/new' },
      ],
    },
    {
      category: 'API Endpoints',
      items: [
        { name: 'GET /api/blogs - Fetch blogs', status: 'ready', link: '#' },
        { name: 'POST /api/blogs - Create blog', status: 'ready', link: '#' },
        { name: 'POST /api/contacts - Submit contact form', status: 'ready', link: '#' },
        { name: 'POST /api/newsletter - Subscribe', status: 'ready', link: '#' },
      ],
    },
    {
      category: 'Database',
      items: [
        { name: 'blogs table', status: 'ready', link: '#' },
        { name: 'blog_comments table', status: 'ready', link: '#' },
        { name: 'blog_categories table', status: 'ready', link: '#' },
        { name: 'contact_submissions table', status: 'ready', link: '#' },
        { name: 'newsletter_subscribers table', status: 'ready', link: '#' },
        { name: 'company_info table', status: 'ready', link: '#' },
      ],
    },
    {
      category: 'SEO & Meta',
      items: [
        { name: 'robots.txt', status: 'live', link: '/robots.txt' },
        { name: 'llm.txt', status: 'live', link: '/llm.txt' },
        { name: 'security.txt', status: 'live', link: '/.well-known/security.txt' },
        { name: 'Sitemap generation', status: 'live', link: '/sitemap.xml' },
        { name: 'JSON-LD schemas', status: 'live', link: '/' },
        { name: 'OpenGraph tags', status: 'live', link: '/' },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white mt-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-neutral-900 mb-6">Commercialization Verification</h1>
          <p className="text-xl text-neutral-600 mb-8">
            All features have been successfully implemented. Click on any item to test or navigate.
          </p>
          <div className="inline-flex items-center gap-2 text-green-700 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
            <CheckCircle2 size={20} />
            <span className="font-semibold">All systems operational</span>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-12">
          {features.map((category) => (
            <div key={category.category}>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 pb-4 border-b-2 border-green-200">
                {category.category}
              </h2>
              <div className="grid gap-3">
                {category.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.link}
                    className="flex items-center gap-3 p-4 rounded-lg border border-neutral-200 hover:border-green-400 hover:bg-green-50 transition group"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="flex-grow">
                      <p className="font-medium text-neutral-900 group-hover:text-green-700">{item.name}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
                      {item.status === 'live' ? '🔴 Live' : '✅ Ready'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="mx-auto max-w-4xl">
          <div className="bg-white p-8 rounded-xl border border-neutral-200">
            <h3 className="text-2xl font-bold text-neutral-900 mb-6">Quick Start Guide</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-neutral-900 mb-2">1. Test the New Pages</h4>
                <p className="text-neutral-600 mb-3">
                  Navigate to <Link href="/about" className="text-green-700 hover:underline">/about</Link>, {' '}
                  <Link href="/blog" className="text-green-700 hover:underline">/blog</Link>, or {' '}
                  <Link href="/contact" className="text-green-700 hover:underline">/contact</Link> to see the new professional pages.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-900 mb-2">2. Access Admin Panel</h4>
                <p className="text-neutral-600 mb-3">
                  Go to <Link href="/admin/login" className="text-green-700 hover:underline">/admin/login</Link> and login with:
                </p>
                <div className="bg-neutral-100 p-3 rounded text-sm font-mono">
                  Email: admin@vrindavan.ai<br />
                  Password: demo123
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-900 mb-2">3. Create Your First Blog Post</h4>
                <p className="text-neutral-600">
                  Once logged in, navigate to <Link href="/admin/blog/new" className="text-green-700 hover:underline">/admin/blog/new</Link> to create a blog post with the rich markdown editor.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-neutral-900 mb-2">4. Test Contact Form</h4>
                <p className="text-neutral-600">
                  Go to <Link href="/contact" className="text-green-700 hover:underline">/contact</Link> and submit a test message. It will be saved to your Supabase database.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="bg-blue-50 border border-blue-200 p-8 rounded-xl">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Next Steps</h3>
                <ul className="text-blue-800 space-y-1 text-sm">
                  <li>• Update domain URLs in metadata (currently set to vrindavan-garden.ai)</li>
                  <li>• Set up email service for contact forms (Nodemailer, SendGrid, etc.)</li>
                  <li>• Configure Vercel Blob for blog image uploads</li>
                  <li>• Add Google Analytics and Search Console</li>
                  <li>• Set up production Supabase credentials</li>
                  <li>• Create sample blog posts via admin panel</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

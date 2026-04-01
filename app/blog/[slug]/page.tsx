"use client"

import { useEffect, useState } from "react"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { Clock, User, Eye, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import ReactMarkdown from "react-markdown"

interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  author: string
  category: string
  tags?: string[]
  created_at: string
  published_at: string
  meta_title: string
  meta_description: string
  views_count: number
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const [blog, setBlog] = useState<BlogPost | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchBlog()
  }, [params.slug])

  const fetchBlog = async () => {
    try {
      // First try to find by slug
      const response = await fetch(`/api/blogs?search=${params.slug}`)
      const data = await response.json()

      if (data.data && data.data.length > 0) {
        // Find the blog with matching slug
        const foundBlog = data.data.find(
          (blog: BlogPost) => blog.slug === params.slug
        )
        if (foundBlog) {
          setBlog(foundBlog)
        }
      }
    } catch (error) {
      console.error("Failed to fetch blog:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Nav />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-neutral-600">Loading article...</p>
        </div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white">
        <Nav />
        <div className="flex items-center justify-center min-h-screen flex-col gap-4">
          <p className="text-neutral-600">Article not found</p>
          <Link href="/blog" className="text-green-700 hover:text-green-600">
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Article Header */}
      <article className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Back Link */}
          <Link
            href="/blog"
            className="flex items-center gap-2 text-green-700 hover:text-green-600 mb-8"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                {blog.category}
              </span>
              {blog.tags?.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-6 text-balance">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-neutral-600 border-b border-neutral-200 pb-6">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{new Date(blog.published_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={18} />
                <span>{blog.views_count} views</span>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <div className="text-neutral-700 leading-relaxed">
              <ReactMarkdown
                components={{
                  h1: ({ node, ...props }) => (
                    <h1 className="text-3xl font-bold mt-8 mb-4 text-neutral-900" {...props} />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900" {...props} />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3 className="text-xl font-bold mt-6 mb-3 text-neutral-900" {...props} />
                  ),
                  p: ({ node, ...props }) => (
                    <p className="mb-4 leading-relaxed" {...props} />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul className="list-disc list-inside mb-4 space-y-2" {...props} />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol className="list-decimal list-inside mb-4 space-y-2" {...props} />
                  ),
                  code: ({ node, ...props }) => (
                    <code
                      className="bg-neutral-100 px-2 py-1 rounded text-sm font-mono text-red-600"
                      {...props}
                    />
                  ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote
                      className="border-l-4 border-green-700 pl-4 italic text-neutral-700 my-4"
                      {...props}
                    />
                  ),
                }}
              >
                {blog.content}
              </ReactMarkdown>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-8 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Share this article</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition">
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

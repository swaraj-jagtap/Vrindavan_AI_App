"use client"

import { useState, useEffect } from "react"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Clock, Tag, User, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { Metadata } from "next"

interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  featured_image?: string
  author: string
  category: string
  tags?: string[]
  created_at: string
  views_count: number
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const response = await fetch("/api/blogs?limit=20&status=published")
      const data = await response.json()
      if (data.data) {
        setBlogs(data.data)
        setFilteredBlogs(data.data)
        // Extract unique categories
        const cats = Array.from(new Set(data.data.map((blog: Blog) => blog.category)))
        setCategories(cats as string[])
      }
    } catch (error) {
      console.error("Failed to fetch blogs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let filtered = blogs

    if (searchTerm) {
      filtered = filtered.filter(
        (blog) =>
          blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory) {
      filtered = filtered.filter((blog) => blog.category === selectedCategory)
    }

    setFilteredBlogs(filtered)
  }, [searchTerm, selectedCategory, blogs])

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white mt-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-6">
            Plant Care Blog
          </h1>
          <p className="text-xl text-neutral-600 text-balance">
            Tips, tricks, and insights from our expert botanists and plant enthusiasts.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-neutral-400" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory("")}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === ""
                    ? "bg-green-700 text-white"
                    : "bg-white text-neutral-700 border border-neutral-200 hover:border-green-700"
                }`}
              >
                All Articles
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    selectedCategory === category
                      ? "bg-green-700 text-white"
                      : "bg-white text-neutral-700 border border-neutral-200 hover:border-green-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-neutral-600">Loading articles...</p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-neutral-600 text-lg">
                No articles found. Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog.id}
                  className="group border border-neutral-200 rounded-2xl overflow-hidden hover:shadow-lg transition"
                >
                  <Link href={`/blog/${blog.slug}`}>
                    <div className="p-8">
                      <div className="flex flex-wrap gap-3 mb-4">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          {blog.category}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-green-700 transition">
                        {blog.title}
                      </h2>
                      <p className="text-neutral-600 mb-4 line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-600">
                        <div className="flex items-center gap-2">
                          <User size={16} />
                          <span>{blog.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} />
                          <span>
                            {new Date(blog.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-green-700 font-medium">
                            {blog.views_count} views
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

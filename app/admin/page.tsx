"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Edit2, Trash2, Eye, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface Blog {
  id: string
  title: string
  slug: string
  status: string
  views_count: number
  created_at: string
}

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("adminToken")
    if (!token) {
      // Redirect to admin login
      window.location.href = "/admin/login"
    } else {
      setIsAuthenticated(true)
      fetchBlogs()
    }
  }, [])

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("adminToken")
      const response = await fetch("/api/blogs?limit=100", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      setBlogs(data.data || [])
    } catch (error) {
      toast.error("Failed to fetch blogs")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return

    try {
      const token = localStorage.getItem("adminToken")
      const response = await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        toast.success("Blog deleted successfully")
        setBlogs(blogs.filter((b) => b.id !== id))
      } else {
        toast.error("Failed to delete blog")
      }
    } catch (error) {
      toast.error("An error occurred")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    window.location.href = "/admin/login"
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-neutral-900">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Bar */}
        <div className="mb-8">
          <Link href="/admin/blog/new">
            <Button className="bg-green-700 hover:bg-green-600 text-white">
              <Plus size={18} className="mr-2" />
              New Blog Post
            </Button>
          </Link>
        </div>

        {/* Blog List */}
        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Views
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Created
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-neutral-600">
                      Loading blogs...
                    </td>
                  </tr>
                ) : blogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-neutral-600">
                      No blogs found. Create your first blog post!
                    </td>
                  </tr>
                ) : (
                  blogs.map((blog) => (
                    <tr key={blog.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-neutral-900">{blog.title}</p>
                          <p className="text-sm text-neutral-600">{blog.slug}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            blog.status === "published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {blog.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-neutral-900">{blog.views_count}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-600">
                        {new Date(blog.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link href={`/blog/${blog.slug}`}>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye size={16} />
                            </Button>
                          </Link>
                          <Link href={`/admin/blog/${blog.id}/edit`}>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-green-600 hover:text-green-700"
                            >
                              <Edit2 size={16} />
                            </Button>
                          </Link>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(blog.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

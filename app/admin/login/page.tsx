"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import Link from "next/link"
import { Lock } from "lucide-react"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // TODO: Implement proper admin authentication
      // For now, we'll use a simple token-based approach
      // In production, use Supabase Auth or similar
      
      if (email === "admin@vrindavan.ai" && password === "demo123") {
        const token = btoa(`${email}:${password}`)
        localStorage.setItem("adminToken", token)
        toast.success("Logged in successfully!")
        window.location.href = "/admin"
      } else {
        toast.error("Invalid credentials. Try admin@vrindavan.ai / demo123")
      }
    } catch (error) {
      toast.error("An error occurred during login")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-3xl">🌿</span>
              <h1 className="text-2xl font-bold text-green-700">Vrindavan</h1>
            </div>
            <h2 className="text-xl font-semibold text-neutral-900">Admin Login</h2>
            <p className="text-neutral-600 mt-2">Manage your blog posts and content</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Email Address
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@vrindavan.ai"
                required
                disabled={isLoading}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                disabled={isLoading}
                className="w-full"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-700 hover:bg-green-600 text-white"
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Demo Credentials:</strong><br />
              Email: admin@vrindavan.ai<br />
              Password: demo123
            </p>
          </div>

          {/* Back Link */}
          <div className="mt-6 text-center">
            <Link href="/" className="text-green-700 hover:text-green-600 font-medium">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

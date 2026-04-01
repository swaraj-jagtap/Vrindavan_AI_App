import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { Award, Users, Globe, Leaf, Heart, Zap } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Vrindavan Garden AI",
  description: "Learn about our mission to bring AI-powered plant care solutions to homes everywhere. Trusted by thousands of plant lovers.",
  openGraph: {
    title: "About Us | Vrindavan Garden AI",
    description: "Learn about our mission to bring AI-powered plant care solutions to homes everywhere.",
    type: "website",
  },
}

const coreValues = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We believe in eco-friendly solutions that help both people and the planet thrive together.",
  },
  {
    icon: Heart,
    title: "Community",
    description: "Building a community of plant enthusiasts who share knowledge, tips, and green experiences.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Leveraging AI and technology to make plant care accessible to everyone, everywhere.",
  },
]

const achievements = [
  { metric: "50K+", label: "Happy Gardeners" },
  { metric: "100K+", label: "Plants Saved" },
  { metric: "4.8★", label: "Average Rating" },
  { metric: "24/7", label: "AI Support" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white mt-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 text-balance">
            Growing Plants, Growing Community
          </h1>
          <p className="text-xl text-neutral-600 mb-8 text-balance">
            We&apos;re on a mission to make plant care effortless with AI-powered solutions and expert guidance.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Story</h2>
              <p className="text-neutral-600 mb-4 leading-relaxed">
                Vrindavan Garden started with a simple observation: millions of people love plants but struggle with plant care. We saw the challenge and decided to innovate.
              </p>
              <p className="text-neutral-600 mb-4 leading-relaxed">
                Founded in 2023, our team of botanists, AI engineers, and plant enthusiasts created an intelligent assistant that understands your plants better than anyone. With cutting-edge AI technology and real plant expertise, we&apos;ve helped over 50,000 people become confident, successful plant parents.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                Today, Vrindavan Garden is the trusted companion for plant lovers everywhere, making sure every plant not only survives but thrives.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <Leaf size={80} className="mx-auto mb-4 opacity-80" />
                <p className="text-lg font-semibold">Growing Green Together</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-50">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">By The Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((item) => (
              <div key={item.metric} className="text-center">
                <div className="text-3xl font-bold text-green-700 mb-2">{item.metric}</div>
                <div className="text-neutral-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="p-6 rounded-xl bg-green-50 border border-green-200 hover:border-green-400 transition">
                  <Icon className="w-10 h-10 text-green-700 mb-4" />
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">{value.title}</h3>
                  <p className="text-neutral-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Team</h2>
          <p className="text-lg text-neutral-600 mb-8 text-balance">
            A dedicated team of botanists, AI engineers, and plant enthusiasts working to revolutionize how people care for plants.
          </p>
          <div className="flex items-center justify-center gap-2 text-green-700">
            <Users size={24} />
            <span className="text-xl font-semibold">20+ Plant Experts & Developers</span>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">Why Trust Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <Award className="w-8 h-8 text-green-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">Expert Knowledge</h3>
                <p className="text-neutral-600">Built by certified botanists and horticulturists with decades of combined experience.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Globe className="w-8 h-8 text-green-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">Global Recognition</h3>
                <p className="text-neutral-600">Featured in leading gardening magazines and trusted by plant enthusiasts worldwide.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

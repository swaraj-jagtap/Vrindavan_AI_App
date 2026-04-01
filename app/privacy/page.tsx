import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Vrindavan Garden AI",
  description: "Learn how we protect your privacy and handle your data.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <article className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-neutral-900 mb-8">Privacy Policy</h1>

          <div className="prose prose-lg max-w-none space-y-6 text-neutral-700">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">1. Introduction</h2>
              <p>
                Vrindavan Garden AI ("we," "us," or "our") operates the vrindavan-garden.ai website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service and the choices you have associated with that data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">2. Information Collection and Use</h2>
              <p>We collect several different types of information for various purposes to provide and improve our service.</p>

              <h3 className="text-xl font-semibold text-neutral-900 mt-6 mb-3">Types of Data Collected:</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Personal Information (name, email, phone number)</li>
                <li>Usage Data (pages visited, time spent, interaction patterns)</li>
                <li>Cookies and tracking data</li>
                <li>Plant images and descriptions (for AI analysis)</li>
                <li>Contact form submissions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">3. Use of Data</h2>
              <p>We use the collected data for various purposes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To provide and maintain our service</li>
                <li>To notify you about changes to our service</li>
                <li>To provide customer support</li>
                <li>To gather analysis or valuable information to improve our service</li>
                <li>To monitor the usage of our service</li>
                <li>To detect, prevent, and address technical issues</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">4. Security of Data</h2>
              <p>
                The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">5. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:privacy@vrindavangarden.ai" className="text-green-700 hover:underline">
                  privacy@vrindavangarden.ai
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">6. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the bottom of this page.
              </p>
            </section>

            <p className="text-sm text-neutral-600 mt-8">Last Updated: January 2024</p>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

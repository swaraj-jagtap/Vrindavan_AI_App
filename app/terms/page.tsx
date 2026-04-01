import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service | Vrindavan Garden AI",
  description: "Review our terms of service and user agreement.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <article className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-neutral-900 mb-8">Terms of Service</h1>

          <div className="prose prose-lg max-w-none space-y-6 text-neutral-700">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">1. Agreement to Terms</h2>
              <p>
                By accessing and using Vrindavan Garden AI&apos;s website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on Vrindavan Garden AI's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">3. Disclaimer</h2>
              <p>
                The materials on Vrindavan Garden AI's website are provided on an "as is" basis. Vrindavan Garden AI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">4. Limitations</h2>
              <p>
                In no event shall Vrindavan Garden AI or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Vrindavan Garden AI's website, even if Vrindavan Garden AI or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">5. AI and Plant Advice Disclaimer</h2>
              <p>
                The AI-powered plant care advice provided by Vrindavan Garden AI is for informational purposes only and should not be considered professional botanical advice. Always consult with local plant experts or horticulturists for specific plant care issues. We are not responsible for any damage to your plants resulting from following our advice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">6. Accuracy of Materials</h2>
              <p>
                The materials appearing on Vrindavan Garden AI's website could include technical, typographical, or photographic errors. Vrindavan Garden AI does not warrant that any of the materials on our website are accurate, complete, or current. Vrindavan Garden AI may make changes to the materials contained on our website at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">7. Links</h2>
              <p>
                Vrindavan Garden AI has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Vrindavan Garden AI of the site. Use of any such linked website is at the user&apos;s own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">8. Modifications</h2>
              <p>
                Vrindavan Garden AI may revise these terms of service for our website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">9. Contact Us</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at{" "}
                <a href="mailto:support@vrindavangarden.ai" className="text-green-700 hover:underline">
                  support@vrindavangarden.ai
                </a>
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

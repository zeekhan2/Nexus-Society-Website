import { motion } from "motion/react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="absolute inset-0" style={{ background: 'var(--nexus-gradient-mesh)' }}></div>
      </div>

      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold mb-8 glow-text">Terms of Service</h1>
            <div className="glass-panel glow-border p-10 rounded-2xl space-y-6 text-gray-300 leading-relaxed">
              <p className="text-sm text-gray-400">Last updated: February 11, 2026</p>
              
              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">1. Acceptance of Terms</h2>
                <p>By accessing and using NEXUS SOCIETY's services, you accept and agree to be bound by these Terms of Service.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">2. Services</h2>
                <p>NEXUS SOCIETY provides full-stack development services including web development, mobile applications, AI integration, and cloud infrastructure solutions.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">3. Project Agreements</h2>
                <p>Each project will be governed by a separate Statement of Work (SOW) that outlines scope, deliverables, timeline, and payment terms.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">4. Intellectual Property</h2>
                <p>Upon full payment, all source code and intellectual property developed specifically for your project will be transferred to you, unless otherwise specified in the SOW.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">5. Payment Terms</h2>
                <p>Payment schedules will be outlined in the project SOW. Typical arrangements include milestone-based payments or upfront payment for smaller projects.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">6. Warranties and Support</h2>
                <p>We provide support as outlined in your project agreement. Support periods typically range from 3-12 months depending on the project scope.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">7. Limitation of Liability</h2>
                <p>NEXUS SOCIETY shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">8. Contact</h2>
                <p>For questions about these Terms, contact us at hello@nexussociety.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

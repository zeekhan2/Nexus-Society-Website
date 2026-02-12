import { motion } from "motion/react";

export default function PrivacyPage() {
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
            <h1 className="text-5xl font-bold mb-8 glow-text">Privacy Policy</h1>
            <div className="glass-panel glow-border p-10 rounded-2xl space-y-6 text-gray-300 leading-relaxed">
              <p className="text-sm text-gray-400">Last updated: February 11, 2026</p>
              
              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">1. Information We Collect</h2>
                <p>We collect information that you provide directly to us, including name, email, company information, and project details when you contact us or request our services.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">2. How We Use Your Information</h2>
                <p>We use the information we collect to provide, maintain, and improve our services, communicate with you, and send you technical notices and support messages.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">3. Information Sharing</h2>
                <p>We do not share your personal information with third parties except as necessary to provide our services or as required by law.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">4. Data Security</h2>
                <p>We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or destruction.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">5. Your Rights</h2>
                <p>You have the right to access, correct, or delete your personal information. Contact us at hello@nexussociety.com to exercise these rights.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3 text-purple-300">6. Contact Us</h2>
                <p>If you have questions about this Privacy Policy, please contact us at hello@nexussociety.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

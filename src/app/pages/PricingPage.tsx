import { motion } from "motion/react";
import { Check, X, Zap, Star } from "lucide-react";
import { Link } from "react-router";

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$10,000",
      period: "per project",
      description: "Perfect for small projects and MVPs",
      features: [
        "Web or Mobile App",
        "Up to 5 pages/screens",
        "Basic UI/UX design",
        "Responsive design",
        "3 months support",
        "Source code included"
      ],
      notIncluded: [
        "Custom integrations",
        "Advanced animations",
        "AI features"
      ],
      popular: false,
      color: "purple"
    },
    {
      name: "Professional",
      price: "$25,000",
      period: "per project",
      description: "Most popular for growing businesses",
      features: [
        "Everything in Starter",
        "Up to 15 pages/screens",
        "Advanced UI/UX design",
        "Custom animations",
        "API integrations",
        "Database setup",
        "6 months support",
        "SEO optimization"
      ],
      notIncluded: [
        "AI/ML features",
        "Enterprise scaling"
      ],
      popular: true,
      color: "purple"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "tailored solution",
      description: "Full-scale enterprise applications",
      features: [
        "Everything in Professional",
        "Unlimited pages/screens",
        "AI/ML integration",
        "Cloud architecture",
        "Microservices design",
        "DevOps & CI/CD",
        "12+ months support",
        "Dedicated team",
        "Priority support",
        "Custom SLA"
      ],
      notIncluded: [],
      popular: false,
      color: "purple"
    }
  ];

  const addons = [
    { name: "AI Chatbot Integration", price: "$5,000" },
    { name: "Payment Gateway Setup", price: "$2,000" },
    { name: "Advanced Analytics", price: "$3,000" },
    { name: "Multi-language Support", price: "$4,000" },
    { name: "Mobile App (Additional)", price: "$8,000" },
    { name: "Admin Dashboard", price: "$6,000" }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="absolute inset-0" style={{ background: 'var(--nexus-gradient-mesh)' }}></div>
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 glow-text">Transparent Pricing</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Flexible pricing options for projects of all sizes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`glass-panel glow-border rounded-2xl p-8 relative ${
                  plan.popular ? "ring-2 ring-purple-500" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full text-sm font-bold flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold glow-text">{plan.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{plan.period}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 opacity-50">
                      <X className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <button
                    className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${
                      plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-purple-800 hover:shadow-2xl hover:shadow-purple-500/50"
                        : "glass-panel glow-border hover:bg-purple-500/10"
                    }`}
                  >
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Optional Add-ons</h2>
            <p className="text-xl text-gray-400">Enhance your project with additional features</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="glass-panel glow-border p-6 rounded-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <Zap className="w-6 h-6 text-purple-400" />
                  <span className="text-2xl font-bold text-purple-400">{addon.price}</span>
                </div>
                <h3 className="font-semibold text-lg">{addon.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: "What's included in support?",
                a: "Bug fixes, minor updates, technical assistance, and server monitoring during the support period."
              },
              {
                q: "Can I upgrade my plan later?",
                a: "Absolutely! You can upgrade anytime and we'll credit your previous investment."
              },
              {
                q: "Do you offer payment plans?",
                a: "Yes, we offer milestone-based payments for projects over $15,000."
              },
              {
                q: "What if I need something custom?",
                a: "Contact us for a custom quote. We build tailored solutions for unique requirements."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel glow-border p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-2 text-purple-300">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-box p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 glow-text">Ready to Get Started?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's discuss your project and create a custom proposal
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Schedule a Call
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

import { motion } from "motion/react";
import { Briefcase, MapPin, Clock, DollarSign, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function CareersPage() {
  const openings = [
    {
      id: 1,
      title: "Senior Full-Stack Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      salary: "$60k - $90k",
      description: "Build scalable web applications using React, Node.js, and cloud technologies",
      requirements: ["5+ years experience", "React & Node.js expert", "Cloud experience", "Remote work experience"]
    },
    {
      id: 2,
      title: "AI/ML Engineer",
      department: "AI Research",
      location: "Remote",
      type: "Full-time",
      salary: "$70k - $100k",
      description: "Develop and deploy AI models for enterprise applications",
      requirements: ["ML/DL expertise", "Python & TensorFlow", "Production experience", "Research background"]
    },
    {
      id: 3,
      title: "UI/UX Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      salary: "$50k - $70k",
      description: "Create beautiful, intuitive interfaces for enterprise products",
      requirements: ["5+ years experience", "Figma expert", "Design systems", "User research"]
    },
    {
      id: 4,
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Remote",
      type: "Full-time",
      salary: "$65k - $95k",
      description: "Manage cloud infrastructure and CI/CD pipelines",
      requirements: ["AWS/Azure experience", "Docker & Kubernetes", "Infrastructure as Code", "Security best practices"]
    },
    {
      id: 5,
      title: "Mobile Developer (Flutter)",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      salary: "$55k - $80k",
      description: "Build cross-platform mobile applications with Flutter",
      requirements: ["Flutter experience", "iOS & Android", "Firebase", "App Store deployment"]
    },
    {
      id: 6,
      title: "QA Engineer",
      department: "Quality Assurance",
      location: "Remote",
      type: "Full-time",
      salary: "$45k - $65k",
      description: "Ensure product quality through comprehensive testing",
      requirements: ["Test automation", "Cypress/Selenium", "Performance testing", "Attention to detail"]
    }
  ];

  const benefits = [
    "💰 Competitive salary",
    "🏠 100% Remote work",
    "🌴 Unlimited PTO",
    "📚 Learning budget",
    "🏥 Health insurance",
    "💻 Latest equipment",
    "🚀 Career growth",
    "🌍 Global team"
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
            <h1 className="text-6xl md:text-7xl font-bold mb-6 glow-text">Join Our Team</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Build the future with us. Work on cutting-edge projects with a world-class remote team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Join NEXUS SOCIETY?</h2>
            <p className="text-xl text-gray-400">Benefits that matter</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="glass-panel glow-border p-6 rounded-xl text-center relative overflow-hidden"
              >
                {/* Binary Pattern Background */}
                <div className="absolute inset-0 opacity-5">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <text x="10%" y="30%" fill="#A78BFA" fontSize="10" opacity="0.3">10110</text>
                    <text x="60%" y="70%" fill="#A78BFA" fontSize="10" opacity="0.3">01011</text>
                  </svg>
                </div>
                <span className="text-lg relative z-10">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-xl text-gray-400">{openings.length} opportunities available</p>
          </motion.div>

          <div className="space-y-6">
            {openings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel glow-border p-8 rounded-xl hover:bg-purple-500/5 transition-all group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 mb-3">
                          <span className="px-3 py-1 bg-purple-600/20 rounded-full text-sm text-purple-300 border border-purple-500/30">
                            {job.department}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-gray-400">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-gray-400">
                            <Clock className="w-4 h-4" />
                            {job.type}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-gray-400">
                            <DollarSign className="w-4 h-4" />
                            {job.salary}
                          </span>
                        </div>
                        <p className="text-gray-400 mb-4">{job.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.map((req, i) => (
                            <span key={i} className="px-3 py-1 bg-purple-500/10 rounded-full text-xs text-purple-300">
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <Link to="/contact">
                      <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2 group">
                        Apply Now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>
                </div>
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
            <h2 className="text-4xl font-bold mb-6 glow-text">Don't See Your Role?</h2>
            <p className="text-xl text-gray-400 mb-8">
              We're always looking for talented people. Send us your resume.
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
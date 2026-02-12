import { motion } from "motion/react";
import { Users, Target, Zap, Globe, Award, TrendingUp } from "lucide-react";
import { Link } from "react-router";

export default function AboutPage() {
  const founders = [
    {
      name: "Mujeeb ur Rehman",
      role: "Founder & CEO",
      bio: "Visionary leader with years of experience in enterprise software development",
      expertise: ["Full-Stack", "AI/ML", "Cloud Architecture", "Product Strategy", "Project Management"],
      imgsrc: "./MujeeburRehman.jpeg"
    },
    {
      name: "Zeeshan",
      role: "Co-Founder & CTO",
      bio: "Technology architect specializing in scalable systems",
      expertise: ["Flutter Development", "System Design", "Security", "AI Integration", "Full Stack Development"],
      imgsrc: "./ZeeshanMumtaz.png"
    }
  ];

  const values = [
    {
      icon: Zap,
      title: "Innovation First",
      description: "We push boundaries and embrace cutting-edge technologies"
    },
    {
      icon: Users,
      title: "Client Success",
      description: "Your success is our success. We're invested in your growth"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We deliver nothing but the highest quality work"
    },
    {
      icon: Globe,
      title: "Global Mindset",
      description: "Remote-first company serving clients worldwide"
    }
  ];

  const milestones = [
    { year: "2023", event: "NEXUS SOCIETY Founded", desc: "Started with a vision to build world-class digital products" },
    { year: "2024", event: "50+ Projects Delivered", desc: "Expanded our portfolio across multiple industries" },
    { year: "2025", event: "Global Recognition", desc: "Serving enterprise clients across 3 continents" },
    { year: "2026", event: "AI Transformation", desc: "Leading the AI revolution in enterprise software" }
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
            <h1 className="text-6xl md:text-7xl font-bold mb-6 glow-text">About NEXUS SOCIETY</h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              We're not just another software house. We're a futuristic enterprise engineering lab 
              building the digital infrastructure of tomorrow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-border p-12 rounded-2xl"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6 glow-text">Our Story</h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Founded in 2023 in Peshawar, Pakistan, NEXUS SOCIETY emerged from a simple yet 
                    powerful vision: to build enterprise-grade digital solutions that compete on the global stage.
                  </p>
                  <p>
                    We're a remote-first company with a complete in-house team of expert engineers, 
                    designers, and strategists. We don't do gig work—we build long-term partnerships 
                    with enterprises and corporations worldwide.
                  </p>
                  <p>
                    Today, we're transforming into an AI-first company, building SaaS products and 
                    serving as a trusted tech partner for global enterprises.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="glass-panel p-6 rounded-xl border border-purple-500/20">
                  <div className="text-4xl font-bold text-purple-400 mb-2">2023</div>
                  <div className="text-xl font-semibold mb-2">Founded</div>
                  <div className="text-gray-400">Peshawar, Pakistan</div>
                </div>
                <div className="glass-panel p-6 rounded-xl border border-purple-500/20">
                  <div className="text-4xl font-bold text-purple-400 mb-2">50+</div>
                  <div className="text-xl font-semibold mb-2">Projects Delivered</div>
                  <div className="text-gray-400">Enterprise & Startups</div>
                </div>
                <div className="glass-panel p-6 rounded-xl border border-purple-500/20">
                  <div className="text-4xl font-bold text-purple-400 mb-2">Global</div>
                  <div className="text-xl font-semibold mb-2">Reach</div>
                  <div className="text-gray-400">Remote-First Company</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel glow-border p-10 rounded-2xl"
            >
              <Target className="w-16 h-16 text-purple-400 mb-6" />
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">
                To become the world's most innovative AI-powered SaaS company, 
                building digital empires and transforming enterprises through 
                cutting-edge technology and exceptional engineering.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel glow-border p-10 rounded-2xl"
            >
              <TrendingUp className="w-16 h-16 text-purple-400 mb-6" />
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">
                To engineer the future by delivering enterprise-grade full-stack 
                solutions that drive digital transformation, empower businesses, 
                and create lasting impact in the global technology landscape.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 glow-text">Our Values</h2>
            <p className="text-xl text-gray-400">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-panel p-8 rounded-xl glow-border text-center"
              >
                <value.icon className="w-14 h-14 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 glow-text">Meet the Founders</h2>
            <p className="text-xl text-gray-400">The visionaries behind NEXUS SOCIETY</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {founders.map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="glass-panel glow-border p-10 rounded-2xl"
              >
               <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-purple-900 mx-auto mb-6 flex items-center justify-center overflow-hidden">
  <img
    src={founder.imgsrc}
    alt=""
    className="w-full h-full object-cover rounded-full"
  />
</div>

                <h3 className="text-3xl font-bold text-center mb-2">{founder.name}</h3>
                <p className="text-purple-400 text-center mb-4 text-lg">{founder.role}</p>
                <p className="text-gray-300 text-center mb-6">{founder.bio}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {founder.expertise.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-purple-500/10 rounded-full text-sm text-purple-300 border border-purple-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 glow-text">Our Journey</h2>
            <p className="text-xl text-gray-400">Key milestones in our evolution</p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel glow-border p-8 rounded-xl flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center">
                  <span className="text-2xl font-bold">{milestone.year}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{milestone.event}</h3>
                  <p className="text-gray-400">{milestone.desc}</p>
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
            <h2 className="text-4xl font-bold mb-6 glow-text">Join Our Journey</h2>
            <p className="text-xl text-gray-400 mb-8">
              Be part of the future. Work with us or join our team.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contact">
                <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                  Work With Us
                </button>
              </Link>
              <Link to="/careers">
                <button className="px-10 py-5 glass-panel glow-border rounded-lg font-bold text-xl hover:bg-purple-500/10 transition-all duration-300">
                  View Careers
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

import { Code2, Rocket, Sparkles, Cpu, Shield, Zap, Globe, BarChart, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import { AnimatedCard, HoverCard, MagneticCard } from "../components/AnimatedCard";
import ParticleField from "../components/ParticleField";
import CircuitBackground from "../components/CircuitBackground";

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  
  const services = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      shortDesc: "End-to-end web application development",
      longDesc: "We build scalable, high-performance web applications using cutting-edge technologies. From responsive frontends to robust backends, we handle it all.",
      tech: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "GraphQL", "REST APIs"],
      process: ["Discovery & Planning", "Architecture Design", "Development", "Testing", "Deployment", "Maintenance"],
      deliverables: ["Production-ready code", "Documentation", "Testing suite", "Deployment pipeline"]
    },
    {
      icon: Sparkles,
      title: "UI/UX Engineering",
      shortDesc: "Beautiful interfaces that users love",
      longDesc: "We create stunning, intuitive user experiences backed by research and data. Every pixel is intentional, every interaction is delightful.",
      tech: ["Figma", "Adobe XD", "Prototyping", "Design Systems", "User Research", "A/B Testing"],
      process: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Testing", "Iteration"],
      deliverables: ["Design system", "Interactive prototypes", "UI components", "Design documentation"]
    },
    {
      icon: Rocket,
      title: "Mobile Development",
      shortDesc: "Native-quality mobile experiences",
      longDesc: "Cross-platform mobile apps that feel native on every device. Fast, beautiful, and built to scale.",
      tech: ["Flutter", "React Native", "Firebase", "iOS", "Android", "Push Notifications"],
      process: ["Platform Strategy", "UI/UX Design", "Development", "Testing", "App Store Deployment"],
      deliverables: ["iOS & Android apps", "Backend integration", "Analytics setup", "Maintenance plan"]
    },
    {
      icon: Shield,
      title: "Cloud & DevOps",
      shortDesc: "Scalable infrastructure that grows with you",
      longDesc: "Modern cloud architecture and DevOps practices to ensure your applications are always available, secure, and performant.",
      tech: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "CI/CD", "Terraform", "Monitoring"],
      process: ["Infrastructure Design", "Migration Strategy", "Implementation", "Optimization", "Monitoring"],
      deliverables: ["Cloud infrastructure", "CI/CD pipelines", "Monitoring dashboards", "Security hardening"]
    },
    {
      icon: Zap,
      title: "QA & Testing",
      shortDesc: "Quality assurance at every level",
      longDesc: "Comprehensive testing strategies to ensure your product is bulletproof. Automated testing, performance optimization, and quality control.",
      tech: ["Jest", "Cypress", "Selenium", "Load Testing", "Security Testing", "Automated QA"],
      process: ["Test Planning", "Test Case Development", "Automation", "Execution", "Reporting"],
      deliverables: ["Test automation suite", "Performance reports", "Bug tracking", "Quality metrics"]
    },
    {
      icon: Cpu,
      title: "AI Integration",
      shortDesc: "Intelligent systems powered by AI",
      longDesc: "Integrate cutting-edge AI capabilities into your applications. From machine learning models to natural language processing.",
      tech: ["TensorFlow", "PyTorch", "OpenAI", "NLP", "Computer Vision", "ML Ops"],
      process: ["Data Analysis", "Model Selection", "Training", "Integration", "Optimization"],
      deliverables: ["AI models", "API integration", "Training pipeline", "Documentation"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-purple-500/30 text-purple-300 text-sm mb-8"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-4 h-4" />
              Enterprise-Grade Solutions
            </motion.span>
            <motion.h1 
              className="text-6xl md:text-7xl font-bold mb-6 glow-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Our Services
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-400 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Full-spectrum digital engineering services to transform your business
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedCard key={index} index={index}>
                <HoverCard>
                  <MagneticCard>
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      className="glass-panel p-8 rounded-xl glow-border cursor-pointer group relative overflow-hidden h-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedService(index);
                      }}
                    >
                      {/* Tech Pattern Background */}
                      <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern id={`tech-pattern-${index}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                              <circle cx="2" cy="2" r="1" fill="#A78BFA" />
                              <path d="M0 20 L20 0 M20 20 L40 0 M20 40 L40 20" stroke="#A78BFA" strokeWidth="0.5" fill="none" />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill={`url(#tech-pattern-${index})`} />
                        </svg>
                      </div>

                      {/* Circuit Lines Background */}
                      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <path d="M10,10 L30,10 L30,30 M50,10 L70,10 L70,30 M30,50 L50,50 L50,70 M70,50 L90,50 L90,70" 
                                stroke="#A78BFA" strokeWidth="2" fill="none" />
                          <circle cx="30" cy="30" r="3" fill="#A78BFA" />
                          <circle cx="70" cy="30" r="3" fill="#A78BFA" />
                          <circle cx="50" cy="70" r="3" fill="#A78BFA" />
                        </svg>
                      </div>

                      {/* Hover gradient effect */}
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-purple-900/0 group-hover:from-purple-600/10 group-hover:to-purple-900/10 transition-all duration-500"
                        whileHover={{
                          background: "linear-gradient(to bottom right, rgba(139, 92, 246, 0.1), rgba(109, 40, 217, 0.1))"
                        }}
                      />
                      
                      <div className="relative z-10">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.6 }}
                        >
                          <service.icon className="w-16 h-16 text-purple-400 mb-6 group-hover:text-purple-300 transition-colors" />
                        </motion.div>
                        <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                        <p className="text-gray-400 mb-6">{service.shortDesc}</p>
                        
                        <motion.button
                          className="flex items-center gap-2 text-purple-400 group-hover:text-purple-300 transition-colors"
                          whileHover={{ x: 5 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedService(index);
                          }}
                        >
                          <span className="text-sm font-semibold">Learn More</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                      </div>

                      {/* Animated Border Glow */}
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                        animate={{
                          x: ["-100%", "100%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </motion.div>
                  </MagneticCard>
                </HoverCard>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedService(null)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="glass-panel glow-box max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const service = services[selectedService];
              const Icon = service.icon;
              return (
                <>
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <Icon className="w-16 h-16 text-purple-400" />
                      <div>
                        <h2 className="text-4xl font-bold mb-2">{service.title}</h2>
                        <p className="text-gray-400">{service.shortDesc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedService(null)}
                      className="text-gray-400 hover:text-white transition-colors text-2xl"
                    >
                      ×
                    </button>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4">Overview</h3>
                    <p className="text-gray-300 leading-relaxed">{service.longDesc}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4">Technologies</h3>
                    <div className="flex flex-wrap gap-3">
                      {service.tech.map((tech, i) => (
                        <span key={i} className="px-4 py-2 glass-panel rounded-full text-sm border border-purple-500/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4">Our Process</h3>
                    <div className="space-y-3">
                      {service.process.map((step, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold">
                            {i + 1}
                          </div>
                          <span className="text-gray-300">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4">Deliverables</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {service.deliverables.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-300">
                          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to="/contact">
                    <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                      Start Your Project
                    </button>
                  </Link>
                </>
              );
            })()}
          </motion.div>
        </motion.div>
      )}

      {/* CTA */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-box p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 glow-text">Need a Custom Solution?</h2>
            <p className="text-xl text-gray-400 mb-8">
              We build tailored solutions for unique business challenges
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Let's Talk
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
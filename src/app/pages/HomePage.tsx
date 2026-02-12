import { Code2, Rocket, Sparkles, CheckCircle2, Cpu, ArrowRight, Play, Terminal, Shield, Zap, Users } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { useState, useEffect } from "react";
import { AnimatedCard, HoverCard, MagneticCard } from "../components/AnimatedCard";
import ParticleField from "../components/ParticleField";

export default function HomePage() {
  const [typedText, setTypedText] = useState("");
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  
  const services = [
    "Full-Stack Development",
    "AI Systems",
    "SaaS Engineering",
    "Enterprise Solutions"
  ];

  useEffect(() => {
    const text = services[currentServiceIndex];
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= text.length) {
        setTypedText(text.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentServiceIndex((prev) => (prev + 1) % services.length);
        }, 1500);
      }
    }, 60);

    return () => clearInterval(typingInterval);
  }, [currentServiceIndex]);

  const stats = [
    { value: "50+", label: "Projects Delivered" },
    { value: "30+", label: "Enterprise Clients" },
    { value: "100%", label: "Success Rate" },
    { value: "24/7", label: "Support" },
  ];

  const techStack = [
    "React", "Next.js", "Node.js", "Python", "Flutter", 
    "AWS", "Docker", "MongoDB", "PostgreSQL", "Firebase",
    "TensorFlow", "GraphQL", "Kubernetes", "Redis"
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-500 rounded-full"
              animate={{
                x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-purple-500/30 text-purple-300 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              Engineering the Future Since 2023
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 glow-text"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            We Engineer
            <br />
            Digital Power
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-16 mb-12"
          >
            <p className="text-xl md:text-2xl text-purple-300">
              <span className="text-purple-500 font-mono">&gt;</span> {typedText}
              <span className="inline-block w-0.5 h-6 bg-purple-500 ml-1 animate-pulse"></span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto"
          >
            Enterprise-grade full-stack development company building scalable AI-powered systems 
            for global enterprises. Where Innovation Meets Execution.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link to="/projects">
              <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2">
                Explore Our Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="/contact">
              <button className="px-8 py-4 glass-panel glow-border rounded-lg font-semibold text-lg hover:bg-purple-500/10 transition-all duration-300">
                Start a Project
              </button>
            </Link>
            <Link to="/services">
              <button className="px-8 py-4 border border-purple-500/30 rounded-lg font-semibold text-lg hover:border-purple-500 hover:bg-purple-500/5 transition-all duration-300">
                Enter the Lab
              </button>
            </Link>
          </motion.div>

          {/* Terminal Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-20 max-w-2xl mx-auto glass-panel rounded-lg p-6 text-left border border-purple-500/20"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-sm text-gray-400">nexus-terminal</span>
            </div>
            <code className="text-sm text-purple-300 font-mono">
              <div className="mb-1">$ nexus --init</div>
              <div className="mb-1 text-gray-500">Initializing enterprise stack...</div>
              <div className="mb-1 text-green-400">✓ React + Next.js loaded</div>
              <div className="mb-1 text-green-400">✓ AI systems ready</div>
              <div className="mb-1 text-green-400">✓ Cloud infrastructure connected</div>
              <div className="text-purple-400 animate-pulse">Ready to build digital empires_</div>
            </code>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedCard key={index} index={index}>
                <HoverCard>
                  <div className="text-center glass-panel p-8 rounded-lg glow-border h-full">
                    <motion.div 
                      className="text-4xl md:text-5xl font-bold glow-text mb-2"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-gray-400">{stat.label}</div>
                  </div>
                </HoverCard>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 glow-text">Our Capabilities</h2>
            <p className="text-xl text-gray-400">Enterprise-grade solutions for every need</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Code2, title: "Full-Stack Development", desc: "React, Next.js, Node.js, MongoDB, PostgreSQL" },
              { icon: Cpu, title: "AI Integration", desc: "Machine Learning, NLP, Computer Vision, TensorFlow" },
              { icon: Rocket, title: "Cloud & DevOps", desc: "AWS, Azure, GCP, Docker, Kubernetes" },
              { icon: Sparkles, title: "UI/UX Engineering", desc: "Figma, Design Systems, User Research" },
              { icon: CheckCircle2, title: "QA & Testing", desc: "Automated Testing, Performance Optimization" },
              { icon: Code2, title: "Enterprise Architecture", desc: "Scalable Systems, Microservices, APIs" },
            ].map((service, index) => (
              <AnimatedCard key={index} index={index}>
                <HoverCard>
                  <MagneticCard>
                    <div className="glass-panel p-8 rounded-lg glow-border cursor-pointer group hover:bg-purple-500/10 transition-all duration-300 h-full relative overflow-hidden">
                      {/* Hexagon Pattern Background */}
                      <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern id={`hex-pattern-${index}`} x="0" y="0" width="50" height="43.4" patternUnits="userSpaceOnUse">
                              <polygon points="25,0 50,12.5 50,37.5 25,50 0,37.5 0,12.5" fill="none" stroke="#A78BFA" strokeWidth="0.5" />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill={`url(#hex-pattern-${index})`} />
                        </svg>
                      </div>

                      {/* Data Flow Lines */}
                      <div className="absolute bottom-0 left-0 w-full h-24 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg viewBox="0 0 200 50" className="w-full h-full" preserveAspectRatio="none">
                          <path d="M0,25 Q50,10 100,25 T200,25" stroke="#A78BFA" strokeWidth="2" fill="none" opacity="0.5" />
                          <path d="M0,30 Q50,45 100,30 T200,30" stroke="#A78BFA" strokeWidth="2" fill="none" opacity="0.3" />
                        </svg>
                      </div>

                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                        className="relative z-10"
                      >
                        <service.icon className="w-12 h-12 text-purple-400 mb-4 group-hover:text-purple-300 transition-colors" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-2 relative z-10">{service.title}</h3>
                      <p className="text-gray-400 relative z-10">{service.desc}</p>
                    </div>
                  </MagneticCard>
                </HoverCard>
              </AnimatedCard>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/services">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                View All Services
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 glow-text">Powered By</h2>
            <p className="text-xl text-gray-400">Industry-leading technologies</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="glass-panel px-6 py-3 rounded-full border border-purple-500/20 hover:border-purple-500/50 transition-all cursor-pointer"
              >
                <span className="text-purple-300">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-box p-12 rounded-2xl"
          >
            <h2 className="text-5xl font-bold mb-6 glow-text">Ready to Build Something Extraordinary?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's transform your vision into a scalable digital reality
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Start Your Project Today
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
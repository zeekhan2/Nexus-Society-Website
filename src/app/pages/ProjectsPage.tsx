import { ExternalLink, Code2, Sparkles, Zap, Filter, TrendingUp, Users, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { AnimatedCard, HoverCard, MagneticCard } from "../components/AnimatedCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  metrics: { [key: string]: string };
  image: string;
  color: string;
}

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "Web App", "Mobile App", "AI/ML", "Enterprise", "SaaS"];

  const projects: Project[] = [
    {
      id: 1,
      title: "FinTech Payment Platform",
      category: "Enterprise",
      description: "Enterprise-grade payment processing system handling millions in transactions with real-time fraud detection and multi-currency support",
      tech: ["React", "Node.js", "PostgreSQL", "AWS", "Stripe"],
      metrics: { revenue: "+245%", speed: "3x faster", scale: "1M+ users" },
      image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwZGFzaGJvYXJkJTIwZGFyayUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA3NDgyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-purple-600 to-purple-800"
    },
    {
      id: 2,
      title: "AI-Powered Analytics Dashboard",
      category: "AI/ML",
      description: "Real-time analytics platform with predictive insights using machine learning, natural language queries, and automated reporting",
      tech: ["Next.js", "Python", "TensorFlow", "MongoDB", "D3.js"],
      metrics: { accuracy: "94%", insights: "Real-time", automation: "80%" },
      image: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBkYXRhJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NzA3MTYxMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-blue-600 to-purple-700"
    },
    {
      id: 3,
      title: "Healthcare Management System",
      category: "Enterprise",
      description: "Complete hospital management system with patient records, scheduling, telemedicine integration, and HIPAA compliance",
      tech: ["React", "Node.js", "MySQL", "Docker", "WebRTC"],
      metrics: { efficiency: "+180%", users: "50K+", uptime: "99.9%" },
      image: "https://images.unsplash.com/photo-1747224317356-6dd1a4a078fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMHN5c3RlbSUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA3OTczMTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-green-600 to-teal-700"
    },
    {
      id: 4,
      title: "E-Learning Platform",
      category: "SaaS",
      description: "Interactive learning platform with live classes, AI-powered recommendations, progress tracking, and certification management",
      tech: ["Next.js", "WebRTC", "Firebase", "OpenAI", "Stripe"],
      metrics: { students: "100K+", engagement: "+320%", retention: "85%" },
      image: "https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVhcm5pbmclMjBvbmxpbmUlMjBlZHVjYXRpb24lMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NzA3OTczMTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-indigo-600 to-purple-700"
    },
    {
      id: 5,
      title: "Real Estate Mobile App",
      category: "Mobile App",
      description: "Property listing and virtual tour app with AR capabilities, mortgage calculator, and AI-powered property matching",
      tech: ["Flutter", "Firebase", "Google Maps", "ARCore", "Stripe"],
      metrics: { downloads: "250K+", rating: "4.8★", listings: "50K+" },
      image: "https://images.unsplash.com/photo-1732604602477-c86f9955316d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwbW9iaWxlJTIwYXBwfGVufDF8fHx8MTc3MDc5NzMxOXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-orange-600 to-red-700"
    },
    {
      id: 6,
      title: "Supply Chain Management",
      category: "Enterprise",
      description: "End-to-end supply chain tracking with IoT integration, blockchain verification, and predictive maintenance",
      tech: ["React", "Node.js", "IoT", "Blockchain", "AWS"],
      metrics: { cost: "-35%", tracking: "Real-time", efficiency: "+200%" },
      image: "https://images.unsplash.com/photo-1593931769132-a3fa26120f1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBwbHklMjBjaGFpbiUyMGxvZ2lzdGljcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzA3OTczMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-cyan-600 to-blue-700"
    },
    {
      id: 7,
      title: "Social Commerce Platform",
      category: "Web App",
      description: "Social media integrated e-commerce platform with live shopping, influencer partnerships, and AI product recommendations",
      tech: ["Next.js", "Stripe", "WebSockets", "Redis", "S3"],
      metrics: { gmv: "$5M+", users: "500K+", conversion: "+180%" },
      image: "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMHBsYXRmb3JtfGVufDF8fHx8MTc3MDc5NzMyMHww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-pink-600 to-purple-700"
    },
    {
      id: 8,
      title: "AI Chatbot Platform",
      category: "AI/ML",
      description: "Enterprise chatbot with NLP, multi-language support, sentiment analysis, and seamless CRM integration",
      tech: ["Python", "NLP", "OpenAI", "React", "PostgreSQL"],
      metrics: { accuracy: "96%", languages: "15+", automation: "90%" },
      image: "https://images.unsplash.com/photo-1757310998437-b2e8a7bd2e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMGNoYXRib3QlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcwNzEyNTU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-violet-600 to-fuchsia-700"
    },
    {
      id: 9,
      title: "Project Management SaaS",
      category: "SaaS",
      description: "Collaborative project management tool with time tracking, resource allocation, gantt charts, and advanced reporting",
      tech: ["Next.js", "PostgreSQL", "WebSockets", "AWS", "Redis"],
      metrics: { teams: "10K+", productivity: "+250%", satisfaction: "4.9★" },
      image: "https://images.unsplash.com/photo-1770368787779-8472da646193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9qZWN0JTIwbWFuYWdlbWVudCUyMHNvZnR3YXJlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDc5NzMyMXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-emerald-600 to-teal-700"
    }
  ];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Hero Section */}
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
              Our Work Portfolio
            </motion.span>
            <motion.h1 
              className="text-6xl md:text-7xl font-bold mb-6 glow-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Our Projects
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-400 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Real-world impact through innovative engineering
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <Filter className="w-5 h-5 text-purple-400" />
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-purple-600 to-purple-800 shadow-lg shadow-purple-500/50"
                    : "glass-panel border border-purple-500/20 hover:border-purple-500/50"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <AnimatedCard key={project.id} index={index}>
                <HoverCard>
                  <MagneticCard>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-panel rounded-xl glow-border overflow-hidden cursor-pointer group h-full flex flex-col"
                    >
                      {/* Digital Grid Pattern Background */}
                      <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity z-0">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern id={`grid-pattern-${project.id}`} x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                              <rect x="0" y="0" width="30" height="30" fill="none" stroke="#A78BFA" strokeWidth="0.5" opacity="0.3" />
                              <circle cx="15" cy="15" r="1.5" fill="#A78BFA" opacity="0.5" />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill={`url(#grid-pattern-${project.id})`} />
                        </svg>
                      </div>

                      {/* Project Image */}
                      <div className="relative h-64 overflow-hidden">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 glass-panel rounded-full text-xs border border-purple-500/30">
                            {project.category}
                          </span>
                        </div>

                        {/* Network Lines Overlay on Image */}
                        <div className="absolute bottom-0 left-0 right-0 h-16 opacity-0 group-hover:opacity-30 transition-opacity">
                          <svg viewBox="0 0 200 50" className="w-full h-full" preserveAspectRatio="none">
                            <line x1="0" y1="25" x2="200" y2="25" stroke="#A78BFA" strokeWidth="2" />
                            <circle cx="50" cy="25" r="4" fill="#A78BFA" />
                            <circle cx="100" cy="25" r="4" fill="#A78BFA" />
                            <circle cx="150" cy="25" r="4" fill="#A78BFA" />
                          </svg>
                        </div>
                      </div>

                      {/* Project Info */}
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-gray-400 mb-4 flex-1">{project.description}</p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tech.map((tech, i) => (
                            <span 
                              key={i} 
                              className="px-3 py-1 bg-purple-500/10 rounded-full text-xs text-purple-300 border border-purple-500/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-purple-500/20">
                          {Object.entries(project.metrics).map(([key, value], i) => (
                            <div key={i} className="text-center">
                              <div className="text-purple-400 font-bold text-sm mb-1">{value}</div>
                              <div className="text-gray-500 text-xs capitalize">{key}</div>
                            </div>
                          ))}
                        </div>

                        {/* View Details Button */}
                        <Link to={`/projects/${project.id}`} onClick={(e) => e.stopPropagation()}>
                          <motion.div 
                            className="flex items-center gap-2 text-purple-400 group-hover:text-purple-300 transition-colors mt-4 cursor-pointer"
                            whileHover={{ x: 5 }}
                          >
                            <span className="text-sm font-semibold">View Details</span>
                            <ExternalLink className="w-4 h-4" />
                          </motion.div>
                        </Link>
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

      {/* Impact Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 glow-text">Our Impact</h2>
            <p className="text-xl text-gray-400">By the numbers</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, value: "$50M+", label: "Revenue Generated", desc: "For our clients" },
              { icon: Users, value: "2M+", label: "Active Users", desc: "Across platforms" },
              { icon: Zap, value: "99.9%", label: "Uptime", desc: "System reliability" }
            ].map((stat, index) => (
              <AnimatedCard key={index} index={index}>
                <HoverCard>
                  <motion.div 
                    className="glass-panel glow-border p-8 rounded-xl text-center"
                    whileHover={{ y: -10 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                    </motion.div>
                    <div className="text-5xl font-bold glow-text mb-2">{stat.value}</div>
                    <div className="text-xl font-semibold mb-2">{stat.label}</div>
                    <div className="text-gray-400">{stat.desc}</div>
                  </motion.div>
                </HoverCard>
              </AnimatedCard>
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
            <h2 className="text-4xl font-bold mb-6 glow-text">Ready to Build Your Next Project?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's create something extraordinary together
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Start Your Project
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel glow-border rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full glass-panel border border-purple-500/30 hover:border-purple-500/60 transition-all hover:rotate-90 duration-300"
              >
                <X className="w-6 h-6 text-purple-400" />
              </button>

              {/* Project Header Image */}
              <div className="relative h-96 overflow-hidden rounded-t-2xl">
                <ImageWithFallback
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${selectedProject.color} opacity-40`} />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-block px-4 py-2 glass-panel border border-purple-500/30 rounded-full text-sm mb-4"
                  >
                    {selectedProject.category}
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold glow-text"
                  >
                    {selectedProject.title}
                  </motion.h2>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8 md:p-12 space-y-8">
                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="text-2xl font-bold mb-4 text-purple-300">Project Overview</h3>
                  <p className="text-lg text-gray-300 leading-relaxed">{selectedProject.description}</p>
                </motion.div>

                {/* Key Metrics */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-2xl font-bold mb-6 text-purple-300">Key Metrics</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {Object.entries(selectedProject.metrics).map(([key, value], i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="glass-panel glow-border p-6 rounded-xl text-center hover:scale-105 transition-transform"
                      >
                        <div className="text-4xl font-bold glow-text mb-2">{value}</div>
                        <div className="text-gray-400 capitalize">{key}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-2xl font-bold mb-6 text-purple-300">Technology Stack</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.tech.map((tech, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.05, type: "spring" }}
                        className="px-5 py-3 glass-panel border border-purple-500/30 rounded-lg text-purple-300 font-semibold hover:border-purple-500/60 hover:scale-110 transition-all"
                      >
                        <Code2 className="w-4 h-4 inline mr-2" />
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Project Highlights */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="glass-panel glow-box p-8 rounded-xl"
                >
                  <h3 className="text-2xl font-bold mb-6 text-purple-300">Project Highlights</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 glass-panel rounded-lg border border-purple-500/30">
                        <Zap className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2">High Performance</h4>
                        <p className="text-gray-400">Optimized for speed and scalability with enterprise-grade architecture</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 glass-panel rounded-lg border border-purple-500/30">
                        <Sparkles className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2">Modern UI/UX</h4>
                        <p className="text-gray-400">Beautiful, intuitive interface designed for maximum user engagement</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 glass-panel rounded-lg border border-purple-500/30">
                        <Code2 className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2">Clean Code</h4>
                        <p className="text-gray-400">Maintainable, well-documented codebase following industry best practices</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 glass-panel rounded-lg border border-purple-500/30">
                        <TrendingUp className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2">Proven Results</h4>
                        <p className="text-gray-400">Delivered measurable business outcomes and ROI for our clients</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex gap-4 justify-center pt-6"
                >
                  <Link to="/contact">
                    <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                      Start Similar Project
                    </button>
                  </Link>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-8 py-4 glass-panel border border-purple-500/30 rounded-lg font-bold text-lg hover:border-purple-500/60 transition-all duration-300 hover:scale-105"
                  >
                    Close Details
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
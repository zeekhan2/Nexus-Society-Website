import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Users, Zap, Target, ChevronRight, X, Clock, DollarSign, BarChart3, CheckCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface CaseStudy {
  id: number;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    description: string;
  }[];
  technologies: string[];
  timeline: string;
  budget: string;
  image: string;
  color: string;
  testimonial: {
    quote: string;
    author: string;
    position: string;
  };
  highlights: string[];
}

export default function CaseStudiesPage() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const caseStudies: CaseStudy[] = [
    {
      id: 1,
      title: "Global Payment Platform Transformation",
      client: "FinPay Global",
      industry: "Financial Technology",
      challenge: "A leading fintech company needed to modernize their legacy payment processing system that was struggling to handle growing transaction volumes and integrate with modern payment methods.",
      solution: "We designed and implemented a cloud-native microservices architecture using React, Node.js, and PostgreSQL, with real-time fraud detection powered by machine learning. The system processes transactions across multiple currencies with sub-second latency.",
      results: [
        { metric: "Revenue Growth", value: "+245%", description: "Increase in processed transaction volume" },
        { metric: "Processing Speed", value: "3x Faster", description: "Average transaction completion time" },
        { metric: "User Adoption", value: "1M+", description: "Active monthly users on the platform" },
        { metric: "System Uptime", value: "99.99%", description: "Platform availability achieved" }
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Stripe", "TensorFlow", "Redis", "Docker"],
      timeline: "8 months",
      budget: "$500K - $750K",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-purple-600 to-purple-800",
      testimonial: {
        quote: "NEXUS SOCIETY transformed our entire payment infrastructure. The new system is faster, more reliable, and has enabled us to expand into 15 new markets.",
        author: "Sarah Chen",
        position: "CTO, FinPay Global"
      },
      highlights: [
        "Zero-downtime migration from legacy system",
        "Real-time fraud detection with 94% accuracy",
        "Multi-currency support for 50+ countries",
        "PCI DSS Level 1 compliance achieved"
      ]
    },
    {
      id: 2,
      title: "AI-Powered Healthcare Management System",
      client: "MediCare Solutions",
      industry: "Healthcare",
      challenge: "A hospital network needed an integrated system to manage patient records, scheduling, telemedicine, and billing while ensuring HIPAA compliance and seamless integration with existing medical devices.",
      solution: "We built a comprehensive healthcare management platform with AI-powered diagnostic assistance, automated scheduling, and real-time patient monitoring. The system integrates with wearable devices and provides predictive analytics for patient care.",
      results: [
        { metric: "Efficiency Gain", value: "+180%", description: "Reduction in administrative time" },
        { metric: "Active Users", value: "50K+", description: "Healthcare professionals and patients" },
        { metric: "System Uptime", value: "99.9%", description: "Critical healthcare operations" },
        { metric: "Cost Savings", value: "$2M+", description: "Annual operational cost reduction" }
      ],
      technologies: ["React", "Node.js", "MySQL", "Docker", "WebRTC", "Python", "TensorFlow", "HL7 FHIR"],
      timeline: "12 months",
      budget: "$750K - $1M",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-green-600 to-teal-700",
      testimonial: {
        quote: "The platform has revolutionized how we deliver patient care. Our staff can focus on patients instead of paperwork, and patient satisfaction scores have never been higher.",
        author: "Dr. Michael Rodriguez",
        position: "Chief Medical Officer, MediCare Solutions"
      },
      highlights: [
        "HIPAA compliant architecture from day one",
        "AI diagnostic assistance with 92% accuracy",
        "Integrated telemedicine with 10K+ monthly consultations",
        "Seamless EMR/EHR integration with legacy systems"
      ]
    },
    {
      id: 3,
      title: "E-Learning Platform Scaling to 100K Students",
      client: "EduTech Academy",
      industry: "Education Technology",
      challenge: "An online education startup was experiencing rapid growth but their platform couldn't scale. Students faced slow load times, video streaming issues, and the platform crashed during peak enrollment periods.",
      solution: "We rebuilt their platform using Next.js and implemented a CDN-based video delivery system with adaptive bitrate streaming. Added AI-powered course recommendations and a robust learning analytics dashboard for educators.",
      results: [
        { metric: "Student Growth", value: "100K+", description: "Active students on the platform" },
        { metric: "Engagement", value: "+320%", description: "Increase in course completion rates" },
        { metric: "Retention", value: "85%", description: "Student retention after 6 months" },
        { metric: "Load Time", value: "-70%", description: "Average page load speed improvement" }
      ],
      technologies: ["Next.js", "WebRTC", "Firebase", "OpenAI", "Stripe", "Cloudflare", "PostgreSQL"],
      timeline: "6 months",
      budget: "$300K - $500K",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-indigo-600 to-purple-700",
      testimonial: {
        quote: "NEXUS SOCIETY didn't just fix our technical problems—they transformed our entire business. We can now scale infinitely and deliver an amazing learning experience.",
        author: "Jennifer Wu",
        position: "Founder & CEO, EduTech Academy"
      },
      highlights: [
        "Scaled from 10K to 100K concurrent users",
        "AI-powered personalized learning paths",
        "Live class support for 1K+ simultaneous attendees",
        "Automated certification and credential management"
      ]
    },
    {
      id: 4,
      title: "Supply Chain Visibility Platform",
      client: "LogiTrack Industries",
      industry: "Logistics & Supply Chain",
      challenge: "A global logistics company lacked real-time visibility into their supply chain. Shipments were lost, delivery times were unpredictable, and they had no way to proactively address issues before they became critical.",
      solution: "We developed an end-to-end supply chain tracking system with IoT integration, blockchain verification for authenticity, and predictive analytics for maintenance and delivery optimization. Real-time dashboards provide complete visibility across the entire supply chain.",
      results: [
        { metric: "Cost Reduction", value: "-35%", description: "Operational cost savings achieved" },
        { metric: "Tracking", value: "Real-time", description: "100% shipment visibility" },
        { metric: "Efficiency", value: "+200%", description: "Warehouse throughput improvement" },
        { metric: "Accuracy", value: "99.7%", description: "Delivery time prediction accuracy" }
      ],
      technologies: ["React", "Node.js", "IoT", "Blockchain", "AWS", "MongoDB", "GraphQL", "Kubernetes"],
      timeline: "10 months",
      budget: "$600K - $850K",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-cyan-600 to-blue-700",
      testimonial: {
        quote: "We now have complete visibility into every shipment. Our customers love the tracking experience, and we've eliminated millions in lost or delayed shipments.",
        author: "Robert Martinez",
        position: "VP of Operations, LogiTrack Industries"
      },
      highlights: [
        "Real-time tracking across 50+ countries",
        "Blockchain-verified supply chain provenance",
        "Predictive maintenance reducing downtime by 60%",
        "IoT sensor integration for temperature-sensitive goods"
      ]
    },
    {
      id: 5,
      title: "Social Commerce Platform Launch",
      client: "ShopSocial Inc",
      industry: "E-Commerce & Retail",
      challenge: "A startup wanted to create a new type of shopping experience that combined social media engagement with e-commerce, featuring live shopping events, influencer partnerships, and AI-driven product discovery.",
      solution: "Built a comprehensive social commerce platform with live streaming capabilities, real-time chat, AI product recommendations, and seamless payment processing. Integrated with major social media platforms for viral growth.",
      results: [
        { metric: "GMV", value: "$5M+", description: "Gross merchandise value in first year" },
        { metric: "Users", value: "500K+", description: "Registered users in 8 months" },
        { metric: "Conversion", value: "+180%", description: "Vs traditional e-commerce average" },
        { metric: "Watch Time", value: "45 min", description: "Average session duration" }
      ],
      technologies: ["Next.js", "Stripe", "WebSockets", "Redis", "S3", "OpenAI", "PostgreSQL", "FFmpeg"],
      timeline: "9 months",
      budget: "$450K - $650K",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-pink-600 to-purple-700",
      testimonial: {
        quote: "NEXUS SOCIETY brought our vision to life. The platform is smooth, engaging, and our conversion rates are 3x higher than our competitors.",
        author: "Amanda Foster",
        position: "Co-Founder, ShopSocial Inc"
      },
      highlights: [
        "Supported 50K concurrent viewers on live events",
        "AI recommendations driving 40% of sales",
        "Sub-second payment processing",
        "Influencer dashboard with real-time analytics"
      ]
    },
    {
      id: 6,
      title: "Enterprise Project Management SaaS",
      client: "TaskFlow Pro",
      industry: "Productivity Software",
      challenge: "An established project management tool needed a complete overhaul to compete with modern alternatives. Users complained about slow performance, outdated UI, and lack of integrations with tools they used daily.",
      solution: "Complete platform rebuild with modern tech stack, real-time collaboration, Gantt charts, resource allocation, time tracking, and 50+ third-party integrations. Implemented advanced reporting and custom workflow automation.",
      results: [
        { metric: "Teams", value: "10K+", description: "Enterprise teams using the platform" },
        { metric: "Productivity", value: "+250%", description: "Reported by users in surveys" },
        { metric: "Satisfaction", value: "4.9★", description: "Average user rating" },
        { metric: "Churn Rate", value: "-65%", description: "Customer retention improvement" }
      ],
      technologies: ["Next.js", "PostgreSQL", "WebSockets", "AWS", "Redis", "Elasticsearch", "GraphQL"],
      timeline: "11 months",
      budget: "$550K - $800K",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      color: "from-emerald-600 to-teal-700",
      testimonial: {
        quote: "The transformation has been incredible. User adoption skyrocketed, and we're now seen as a leader in the space. Worth every penny.",
        author: "David Kim",
        position: "CEO, TaskFlow Pro"
      },
      highlights: [
        "Real-time collaboration for distributed teams",
        "Custom workflow automation engine",
        "Advanced reporting with 100+ templates",
        "Enterprise SSO and compliance certifications"
      ]
    }
  ];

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
              <Target className="w-4 h-4" />
              Real Results, Real Impact
            </motion.span>
            <motion.h1 
              className="text-6xl md:text-7xl font-bold mb-6 glow-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Case Studies
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-400 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover how we've helped companies transform their businesses through innovative technology solutions
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="relative py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: DollarSign, value: "$50M+", label: "Client Revenue Generated" },
              { icon: Users, value: "2M+", label: "Users Impacted" },
              { icon: TrendingUp, value: "245%", label: "Average Growth" },
              { icon: BarChart3, value: "99.9%", label: "Average Uptime" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel glow-border p-6 rounded-xl text-center"
              >
                <stat.icon className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <div className="text-3xl font-bold glow-text mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass-panel rounded-xl glow-border overflow-hidden cursor-pointer group h-full flex flex-col"
                  onClick={() => setSelectedStudy(study)}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${study.color} opacity-40`} />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 glass-panel rounded-full text-xs border border-purple-500/30">
                        {study.industry}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-purple-400 text-sm mb-4">{study.client}</p>
                    <p className="text-gray-400 mb-6 flex-1">{study.challenge}</p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {study.results.slice(0, 2).map((result, i) => (
                        <div key={i} className="text-center p-3 glass-panel rounded-lg">
                          <div className="text-2xl font-bold text-purple-400">{result.value}</div>
                          <div className="text-xs text-gray-500">{result.metric}</div>
                        </div>
                      ))}
                    </div>

                    {/* View Details */}
                    <motion.div
                      className="flex items-center gap-2 text-purple-400 group-hover:text-purple-300 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <span className="font-semibold">View Full Case Study</span>
                      <ChevronRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel glow-border rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedStudy(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full glass-panel border border-purple-500/30 hover:border-purple-500/60 transition-all hover:rotate-90 duration-300"
              >
                <X className="w-6 h-6 text-purple-400" />
              </button>

              {/* Header Image */}
              <div className="relative h-96 overflow-hidden rounded-t-2xl">
                <ImageWithFallback
                  src={selectedStudy.image}
                  alt={selectedStudy.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${selectedStudy.color} opacity-40`} />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
                  <span className="inline-block px-4 py-2 glass-panel border border-purple-500/30 rounded-full text-sm mb-4">
                    {selectedStudy.industry}
                  </span>
                  <h2 className="text-5xl font-bold glow-text mb-2">{selectedStudy.title}</h2>
                  <p className="text-xl text-purple-300">{selectedStudy.client}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 space-y-8">
                {/* Meta Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-purple-400" />
                    <div>
                      <div className="text-sm text-gray-500">Project Timeline</div>
                      <div className="font-bold">{selectedStudy.timeline}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-6 h-6 text-purple-400" />
                    <div>
                      <div className="text-sm text-gray-500">Investment Range</div>
                      <div className="font-bold">{selectedStudy.budget}</div>
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-purple-300">The Challenge</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedStudy.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-purple-300">Our Solution</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedStudy.solution}</p>
                  </div>
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-purple-300">Measurable Results</h3>
                  <div className="grid md:grid-cols-4 gap-6">
                    {selectedStudy.results.map((result, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + i * 0.1 }}
                        className="glass-panel glow-border p-6 rounded-xl text-center hover:scale-105 transition-transform"
                      >
                        <div className="text-4xl font-bold glow-text mb-2">{result.value}</div>
                        <div className="text-sm font-semibold mb-1">{result.metric}</div>
                        <div className="text-xs text-gray-500">{result.description}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-purple-300">Technology Stack</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedStudy.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 glass-panel border border-purple-500/30 rounded-lg text-purple-300 hover:border-purple-500/60 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-purple-300">Key Highlights</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedStudy.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                        <p className="text-gray-300">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="glass-panel glow-box p-8 rounded-xl">
                  <div className="text-4xl text-purple-400 mb-4">"</div>
                  <p className="text-xl text-gray-300 leading-relaxed mb-6 italic">
                    {selectedStudy.testimonial.quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-xl font-bold">
                      {selectedStudy.testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold">{selectedStudy.testimonial.author}</div>
                      <div className="text-sm text-gray-400">{selectedStudy.testimonial.position}</div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-4 justify-center pt-6">
                  <Link to="/contact">
                    <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                      Start Your Project
                    </button>
                  </Link>
                  <button
                    onClick={() => setSelectedStudy(null)}
                    className="px-8 py-4 glass-panel border border-purple-500/30 rounded-lg font-bold text-lg hover:border-purple-500/60 transition-all duration-300 hover:scale-105"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-box p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 glow-text">Ready to Write Your Success Story?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's discuss how we can deliver similar results for your business
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Schedule a Consultation
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

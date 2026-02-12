import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Code, Rocket, CheckCircle2, Globe, Server, Database } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

interface ProjectDetail {
  id: number;
  title: string;
  tagline: string;
  description: string;
  client: string;
  industry: string;
  year: string;
  duration: string;
  team: string[];
  status: "Deployed" | "In Development" | "Completed";
  deploymentUrl?: string;
  githubUrl?: string;
  mainImage: string;
  screenshots: string[];
  technologies: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  architecture: {
    frontend: string[];
    backend: string[];
    database: string[];
    infrastructure: string[];
  };
  metrics: {
    label: string;
    value: string;
  }[];
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock project data - will be replaced with backend data later
  const projects: ProjectDetail[] = [
    {
      id: 1,
      title: "AI-Powered E-Commerce Platform",
      tagline: "Next-generation shopping experience with intelligent recommendations",
      description: "A comprehensive e-commerce solution featuring AI-driven product recommendations, real-time inventory management, and seamless payment integration. Built to handle 100,000+ concurrent users with sub-second response times.",
      client: "TechRetail Global",
      industry: "E-Commerce & Retail",
      year: "2024",
      duration: "6 months",
      team: ["Mujeeb ur Rehman", "Zeeshan", "3 Frontend Developers", "2 Backend Engineers", "1 UI/UX Designer"],
      status: "Deployed",
      deploymentUrl: "https://demo-ecommerce.nexus.com",
      githubUrl: "https://github.com/nexussociety/ai-ecommerce",
      mainImage: "ecommerce-main",
      screenshots: ["ecommerce-1", "ecommerce-2", "ecommerce-3", "ecommerce-4"],
      technologies: ["React", "Next.js", "Node.js", "Python", "TensorFlow", "MongoDB", "Redis", "AWS", "Docker", "Kubernetes"],
      features: [
        "AI-Powered Product Recommendations using Machine Learning",
        "Real-time Inventory Management with WebSocket",
        "Advanced Search with Elasticsearch",
        "Multi-currency Payment Gateway Integration",
        "Progressive Web App (PWA) Support",
        "Admin Dashboard with Analytics",
        "Mobile-First Responsive Design",
        "SEO Optimized with Server-Side Rendering"
      ],
      challenges: [
        "Scaling recommendation engine for 100K+ concurrent users",
        "Real-time inventory sync across multiple warehouses",
        "Sub-second search response time with millions of products",
        "Payment gateway integration with multiple providers"
      ],
      solutions: [
        "Implemented distributed caching with Redis for recommendation results",
        "Built microservices architecture for inventory management",
        "Utilized Elasticsearch with custom indexing strategies",
        "Created unified payment abstraction layer supporting 5+ gateways"
      ],
      architecture: {
        frontend: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Motion"],
        backend: ["Node.js", "Express", "Python FastAPI", "GraphQL", "WebSocket"],
        database: ["MongoDB", "PostgreSQL", "Redis", "Elasticsearch"],
        infrastructure: ["AWS ECS", "Docker", "Kubernetes", "CloudFront", "S3", "Lambda"]
      },
      metrics: [
        { label: "Active Users", value: "50K+" },
        { label: "Page Load Time", value: "<1s" },
        { label: "Uptime", value: "99.9%" },
        { label: "API Response", value: "200ms" }
      ]
    },
    {
      id: 2,
      title: "Healthcare Management SaaS",
      tagline: "Streamlining patient care with intelligent automation",
      description: "Enterprise healthcare platform connecting patients, doctors, and administrators. Features include appointment scheduling, telemedicine, electronic health records (EHR), and AI-powered diagnosis assistance.",
      client: "MediCare Solutions",
      industry: "Healthcare & Medical",
      year: "2025",
      duration: "8 months",
      team: ["Mujeeb ur Rehman", "Zeeshan", "4 Full-Stack Developers", "2 ML Engineers", "1 Security Specialist"],
      status: "Deployed",
      deploymentUrl: "https://healthcare.nexus.com",
      mainImage: "healthcare-main",
      screenshots: ["healthcare-1", "healthcare-2", "healthcare-3"],
      technologies: ["React", "Node.js", "PostgreSQL", "TensorFlow", "WebRTC", "AWS", "HIPAA Compliant"],
      features: [
        "Telemedicine with HD Video Conferencing",
        "Electronic Health Records (EHR) System",
        "AI-Assisted Diagnosis Recommendations",
        "Appointment Scheduling & Reminders",
        "Prescription Management",
        "HIPAA Compliant Data Encryption",
        "Multi-language Support",
        "Role-based Access Control"
      ],
      challenges: [
        "HIPAA compliance for sensitive patient data",
        "Real-time video consultation quality",
        "AI model accuracy for diagnosis assistance",
        "Complex role-based permissions system"
      ],
      solutions: [
        "Implemented end-to-end encryption with AWS KMS",
        "Optimized WebRTC with adaptive bitrate streaming",
        "Trained custom ML models with 95% accuracy",
        "Built flexible RBAC system with attribute-based access control"
      ],
      architecture: {
        frontend: ["React", "TypeScript", "Material-UI", "WebRTC", "Motion"],
        backend: ["Node.js", "Express", "Python", "Socket.io", "REST API"],
        database: ["PostgreSQL", "MongoDB", "Redis"],
        infrastructure: ["AWS EC2", "S3", "CloudFront", "Lambda", "RDS", "ElastiCache"]
      },
      metrics: [
        { label: "Appointments/Month", value: "10K+" },
        { label: "Video Quality", value: "1080p" },
        { label: "Security Score", value: "A+" },
        { label: "User Satisfaction", value: "98%" }
      ]
    },
    {
      id: 3,
      title: "Real-Time Analytics Dashboard",
      tagline: "Data-driven insights for enterprise decision making",
      description: "Comprehensive analytics platform processing 1M+ events per second. Features real-time data visualization, predictive analytics, and customizable reporting for enterprise clients.",
      client: "DataFlow Analytics",
      industry: "Business Intelligence",
      year: "2024",
      duration: "5 months",
      team: ["Mujeeb ur Rehman", "Zeeshan", "3 Data Engineers", "2 Frontend Developers"],
      status: "Completed",
      mainImage: "analytics-main",
      screenshots: ["analytics-1", "analytics-2", "analytics-3", "analytics-4"],
      technologies: ["React", "D3.js", "Python", "Apache Kafka", "ClickHouse", "Docker", "Kubernetes"],
      features: [
        "Real-time Data Streaming & Processing",
        "Interactive Visualizations with D3.js",
        "Predictive Analytics with ML",
        "Custom Report Builder",
        "Multi-tenant Architecture",
        "Export to PDF/Excel/CSV",
        "Scheduled Reports via Email",
        "API Integration Hub"
      ],
      challenges: [
        "Processing 1M+ events per second",
        "Real-time dashboard updates without lag",
        "Complex data aggregations across billions of records",
        "Multi-tenant data isolation"
      ],
      solutions: [
        "Implemented Apache Kafka for stream processing",
        "Used WebSocket with incremental updates",
        "Leveraged ClickHouse columnar database for fast queries",
        "Built schema isolation with row-level security"
      ],
      architecture: {
        frontend: ["React", "TypeScript", "D3.js", "Recharts", "WebSocket"],
        backend: ["Python", "FastAPI", "Node.js", "Apache Kafka", "Celery"],
        database: ["ClickHouse", "PostgreSQL", "Redis"],
        infrastructure: ["Kubernetes", "Docker", "AWS EKS", "S3", "CloudWatch"]
      },
      metrics: [
        { label: "Events/Second", value: "1M+" },
        { label: "Query Speed", value: "<100ms" },
        { label: "Data Points", value: "10B+" },
        { label: "Dashboards", value: "500+" }
      ]
    }
  ];

  const project = projects.find(p => p.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/projects">
            <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
              Back to Projects
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [project.mainImage, ...project.screenshots];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link to="/projects" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold glow-text mb-4">{project.title}</h1>
              <p className="text-2xl text-purple-300 mb-6">{project.tagline}</p>
            </div>
            <div className={`px-4 py-2 rounded-full ${
              project.status === "Deployed" ? "bg-green-500/20 text-green-400" :
              project.status === "In Development" ? "bg-yellow-500/20 text-yellow-400" :
              "bg-blue-500/20 text-blue-400"
            }`}>
              {project.status}
            </div>
          </div>

          <p className="text-lg text-gray-400 max-w-4xl mb-8">{project.description}</p>

          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-panel p-4 rounded-lg border border-purple-500/20">
              <div className="text-sm text-gray-400 mb-1">Client</div>
              <div className="font-semibold">{project.client}</div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-purple-500/20">
              <div className="text-sm text-gray-400 mb-1">Industry</div>
              <div className="font-semibold">{project.industry}</div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-purple-500/20">
              <div className="text-sm text-gray-400 mb-1">Year</div>
              <div className="font-semibold">{project.year}</div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-purple-500/20">
              <div className="text-sm text-gray-400 mb-1">Duration</div>
              <div className="font-semibold">{project.duration}</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            {project.deploymentUrl && (
              <a href={project.deploymentUrl} target="_blank" rel="noopener noreferrer">
                <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                  <Globe className="w-5 h-5" />
                  View Live Site
                  <ExternalLink className="w-4 h-4" />
                </button>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <button className="flex items-center gap-2 px-6 py-3 glass-panel glow-border rounded-lg font-semibold hover:bg-purple-500/10 transition-all duration-300">
                  <Github className="w-5 h-5" />
                  View Code
                </button>
              </a>
            )}
          </div>
        </motion.div>

        {/* Screenshots Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6">Screenshots</h2>
          
          {/* Main Image */}
          <div className="glass-panel p-4 rounded-lg border border-purple-500/20 mb-4">
            <div className="aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="text-gray-500 text-center">
                <Code className="w-16 h-16 mx-auto mb-2 opacity-50" />
                <p>Screenshot: {allImages[selectedImage]}</p>
              </div>
            </div>
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
            {allImages.map((img, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(index)}
                className={`aspect-video glass-panel rounded-lg cursor-pointer overflow-hidden border-2 transition-all ${
                  selectedImage === index ? "border-purple-500" : "border-transparent hover:border-purple-500/50"
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 flex items-center justify-center">
                  <Code className="w-6 h-6 opacity-30" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6">Key Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.metrics.map((metric, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="glass-panel p-6 rounded-lg glow-border text-center"
              >
                <div className="text-4xl font-bold text-purple-400 mb-2">{metric.value}</div>
                <div className="text-gray-400">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-purple-400" />
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {project.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 glass-panel p-4 rounded-lg border border-purple-500/20"
              >
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <span>{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6">Technologies Used</h2>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1, y: -5 }}
                className="glass-panel px-4 py-2 rounded-full border border-purple-500/20 hover:border-purple-500/50 transition-all cursor-pointer"
              >
                <span className="text-purple-300">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6">Technical Architecture</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-6 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold">Frontend</h3>
              </div>
              <ul className="space-y-2">
                {project.architecture.frontend.map((tech, index) => (
                  <li key={index} className="text-gray-400">• {tech}</li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-6 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-2 mb-4">
                <Server className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold">Backend</h3>
              </div>
              <ul className="space-y-2">
                {project.architecture.backend.map((tech, index) => (
                  <li key={index} className="text-gray-400">• {tech}</li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-6 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold">Database</h3>
              </div>
              <ul className="space-y-2">
                {project.architecture.database.map((tech, index) => (
                  <li key={index} className="text-gray-400">• {tech}</li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-6 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold">Infrastructure</h3>
              </div>
              <ul className="space-y-2">
                {project.architecture.infrastructure.map((tech, index) => (
                  <li key={index} className="text-gray-400">• {tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Challenges & Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-6">Challenges</h2>
              <div className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-panel p-4 rounded-lg border border-red-500/20"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-red-400 font-bold">{index + 1}</span>
                      </div>
                      <p className="text-gray-300">{challenge}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Solutions</h2>
              <div className="space-y-4">
                {project.solutions.map((solution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-panel p-4 rounded-lg border border-green-500/20"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                      <p className="text-gray-300">{solution}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Users className="w-8 h-8 text-purple-400" />
            Project Team
          </h2>
          <div className="glass-panel p-6 rounded-lg border border-purple-500/20">
            <div className="flex flex-wrap gap-3">
              {project.team.map((member, index) => (
                <div key={index} className="px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/30">
                  {member}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-center glass-panel glow-box p-12 rounded-2xl"
        >
          <h2 className="text-4xl font-bold mb-4 glow-text">Interested in Similar Solutions?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Let's build something amazing together
          </p>
          <Link to="/contact">
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
              Start Your Project
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

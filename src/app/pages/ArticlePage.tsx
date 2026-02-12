import { motion } from "motion/react";
import { Calendar, User, Clock, ArrowLeft, ArrowRight, Share2, BookmarkPlus, TrendingUp } from "lucide-react";
import { Link, useParams } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
}

export default function ArticlePage() {
  const { id } = useParams();

  // Mock articles data - will be replaced with backend data later
  const articles: Article[] = [
    {
      id: 1,
      title: "The Future of AI in Enterprise Software",
      excerpt: "Exploring how artificial intelligence is transforming the way enterprises build and deploy software solutions.",
      author: "Mujeeb ur Rehman",
      date: "Feb 1, 2026",
      readTime: "5 min read",
      category: "AI & ML",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["AI", "Machine Learning", "Enterprise", "Technology"],
      content: [
        "Artificial Intelligence is no longer a futuristic concept—it's actively reshaping how enterprises build, deploy, and scale software solutions. At NEXUS SOCIETY, we've witnessed firsthand the transformative power of AI integration in enterprise systems.",
        "The integration of AI into enterprise software has moved beyond simple automation. Today's AI systems can predict user behavior, optimize resource allocation, and even write code. Machine learning models are being deployed to analyze vast datasets, providing insights that were previously impossible to obtain.",
        "One of the most significant shifts we're seeing is the democratization of AI tools. What once required teams of data scientists can now be accomplished with low-code AI platforms. This has opened up AI capabilities to smaller enterprises and startups, leveling the playing field in ways we couldn't have imagined just a few years ago.",
        "However, with great power comes great responsibility. As we integrate AI more deeply into enterprise systems, we must address critical concerns around data privacy, algorithmic bias, and transparency. The most successful AI implementations we've built prioritize explainability and ethical considerations from day one.",
        "Looking ahead, we anticipate AI will become invisible—seamlessly integrated into every layer of the software stack. The question won't be 'Should we use AI?' but rather 'How can we leverage AI most effectively to solve our unique business challenges?'",
        "At NEXUS SOCIETY, we're committed to helping enterprises navigate this AI-driven future, building solutions that are not only cutting-edge but also ethical, scalable, and aligned with long-term business objectives."
      ]
    },
    {
      id: 2,
      title: "Building Scalable Microservices Architecture",
      excerpt: "A comprehensive guide to designing and implementing microservices for large-scale applications.",
      author: "Zeeshan",
      date: "Jan 28, 2026",
      readTime: "8 min read",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["Microservices", "Architecture", "Scalability", "DevOps"],
      content: [
        "Microservices architecture has become the gold standard for building scalable, maintainable enterprise applications. But the journey from monolith to microservices is fraught with challenges that can derail even the most well-planned migrations.",
        "The key to successful microservices implementation lies in understanding that it's not just a technical shift—it's an organizational one. Teams need to be restructured around services, communication patterns need to evolve, and deployment pipelines must be completely reimagined.",
        "One of the first decisions you'll face is service boundaries. The temptation is to create too many small services, leading to a distributed monolith. We recommend starting with larger services and splitting them as clear boundaries emerge through real-world usage patterns.",
        "Inter-service communication is another critical consideration. While REST APIs are familiar, we've found that event-driven architectures using message queues provide better decoupling and resilience. Services can fail independently without bringing down the entire system.",
        "Observability becomes paramount in a microservices world. You need distributed tracing, centralized logging, and robust monitoring to understand how requests flow through your system. Without these tools, debugging becomes nearly impossible.",
        "The payoff for getting microservices right is substantial: faster deployment cycles, better fault isolation, and the ability to scale individual components based on demand. But it requires discipline, the right tooling, and a commitment to operational excellence."
      ]
    },
    {
      id: 3,
      title: "Remote-First Culture: Lessons Learned",
      excerpt: "How we built a thriving remote-first engineering team serving global clients.",
      author: "NEXUS Team",
      date: "Jan 25, 2026",
      readTime: "6 min read",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["Remote Work", "Culture", "Team Building", "Productivity"],
      content: [
        "When NEXUS SOCIETY was founded in 2023, we made a deliberate choice to build a remote-first company. Three years later, we're serving clients across three continents with a team that's never met in the same room.",
        "Remote-first doesn't mean remote-only. It means designing all processes, communication, and culture to work asynchronously by default. Synchronous meetings become the exception, not the rule. Documentation becomes sacred.",
        "One of our biggest lessons was the importance of over-communication. In an office, you can read body language and overhear conversations. Remotely, you need to be explicit. We implemented daily async standups, weekly team syncs, and monthly all-hands to keep everyone aligned.",
        "Tool selection matters more than you might think. We standardized on Slack for quick communication, Notion for documentation, GitHub for code, and Figma for design. Having clear homes for different types of information prevents the chaos of scattered conversations.",
        "Time zone differences are both a challenge and an opportunity. We schedule our core collaboration hours to overlap with both US East Coast and European mornings, giving us a 4-hour window. But having team members across time zones also means we can provide near 24/7 support to clients.",
        "The result? We've built products faster, hired incredible talent from anywhere in the world, and maintained high retention rates. Remote-first isn't just a pandemic response—it's a competitive advantage."
      ]
    },
    {
      id: 4,
      title: "Zero-Trust Security in Modern Web Applications",
      excerpt: "Implementing robust security practices in an era of sophisticated cyber threats.",
      author: "Mujeeb ur Rehman",
      date: "Jan 20, 2026",
      readTime: "7 min read",
      category: "Security",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["Security", "Zero-Trust", "Cybersecurity", "Best Practices"],
      content: [
        "The traditional 'castle and moat' approach to security—trust everything inside the network, distrust everything outside—is obsolete. Modern applications are distributed, cloud-based, and accessed from anywhere. We need a new paradigm.",
        "Zero-trust security operates on a simple principle: trust nothing, verify everything. Every request, whether from inside or outside your network, must be authenticated, authorized, and encrypted. It's paranoid, but in today's threat landscape, paranoia is prudent.",
        "Implementing zero-trust starts with identity. Strong authentication using multi-factor methods is non-negotiable. We implement OAuth 2.0 with PKCE for web apps and mutual TLS for service-to-service communication. Every actor in the system must prove who they are.",
        "Authorization is equally critical. Role-based access control (RBAC) is a good start, but attribute-based access control (ABAC) provides finer granularity. Users should only access what they need, when they need it, and that access should be continuously validated.",
        "Encryption everywhere is another pillar. Data must be encrypted in transit using TLS 1.3 and at rest using AES-256. We also implement end-to-end encryption for sensitive data, ensuring even we can't access it without proper authorization.",
        "Zero-trust is not a product you buy—it's a philosophy you implement across your entire stack. It requires investment, but the alternative—a single breach that compromises your entire system—is far more costly."
      ]
    },
    {
      id: 5,
      title: "The Art of Technical Debt Management",
      excerpt: "How to balance velocity with long-term code health in fast-growing startups.",
      author: "Zeeshan",
      date: "Jan 15, 2026",
      readTime: "6 min read",
      category: "Engineering",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["Technical Debt", "Software Engineering", "Best Practices", "Refactoring"],
      content: [
        "Technical debt is not inherently bad. Like financial debt, it's a tool. Sometimes shipping quickly and refactoring later is the right call. The problem arises when debt compounds unchecked, eventually strangling your ability to ship anything at all.",
        "The first step in managing technical debt is making it visible. We maintain a 'debt register'—a living document that catalogs known issues, their impact, and estimated effort to resolve. This prevents debt from hiding in forgotten corners of the codebase.",
        "Not all debt is created equal. We categorize debt into three tiers: Type 1 actively blocks new development, Type 2 slows it down, and Type 3 is mostly aesthetic. We allocate 20% of every sprint to addressing Type 1 debt, ensuring it never spirals out of control.",
        "Prevention is better than cure. Code reviews are your first line of defense against debt accumulation. We've instituted a rule: if solving a problem 'the right way' takes less than 2x the quick-and-dirty approach, we do it right the first time.",
        "Refactoring should be continuous, not a big-bang rewrite. We practice the Boy Scout Rule: leave the code better than you found it. Small, incremental improvements compound over time into a dramatically healthier codebase.",
        "The hardest part of managing technical debt is saying no. No to that feature request that would require hacking around existing debt. No to the shortcut that saves a day now but costs weeks later. Discipline today prevents disaster tomorrow."
      ]
    },
    {
      id: 6,
      title: "React Server Components: A Paradigm Shift",
      excerpt: "Understanding the implications of React's new server-first architecture.",
      author: "NEXUS Team",
      date: "Jan 10, 2026",
      readTime: "9 min read",
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["React", "Server Components", "Frontend", "Web Development"],
      content: [
        "React Server Components represent the most significant shift in React's architecture since hooks. They fundamentally change where and how we think about rendering, data fetching, and component composition.",
        "The core insight is simple: not everything needs to run on the client. Server Components render on the server and send HTML to the browser. They can directly access databases, read from the filesystem, and use server-only APIs—all without shipping a single byte of JavaScript to the client.",
        "This has profound implications for performance. The initial bundle size drops dramatically because Server Components don't contribute to it. Pages load faster, become interactive sooner, and use less memory. For users on slow networks or low-end devices, the improvement is transformative.",
        "But Server Components aren't a silver bullet. They require rethinking your component architecture. Interactive components must still be Client Components, marked with 'use client'. The boundary between server and client becomes an explicit design decision.",
        "Data fetching patterns also change dramatically. Instead of useEffect and loading states, Server Components can async/await directly. Waterfalls are replaced with parallel fetching. The code becomes simpler and faster simultaneously.",
        "We're still in the early days of this paradigm shift. Patterns are emerging, best practices are being established, and the ecosystem is adapting. But one thing is clear: Server Components are the future of React development, and that future is already here."
      ]
    }
  ];

  const currentArticle = articles.find(a => a.id === parseInt(id || "1")) || articles[0];
  const relatedArticles = articles.filter(a => a.id !== currentArticle.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Back Button */}
      <div className="pt-24 pb-8 px-6">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog">
            <motion.button
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Blog</span>
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <section className="relative px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 glass-panel border border-purple-500/30 rounded-full text-sm mb-6">
              {currentArticle.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 glow-text">
              {currentArticle.title}
            </h1>
            <p className="text-xl text-gray-400 mb-8">{currentArticle.excerpt}</p>

            {/* Article Meta */}
            <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-8">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-purple-400" />
                <span>{currentArticle.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                <span>{currentArticle.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                <span>{currentArticle.readTime}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 glass-panel border border-purple-500/30 rounded-lg hover:border-purple-500/60 transition-all"
              >
                <Share2 className="w-5 h-5 text-purple-400" />
                <span>Share</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 glass-panel border border-purple-500/30 rounded-lg hover:border-purple-500/60 transition-all"
              >
                <BookmarkPlus className="w-5 h-5 text-purple-400" />
                <span>Save</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-96 rounded-2xl overflow-hidden mb-12 glow-border"
          >
            <ImageWithFallback
              src={currentArticle.image}
              alt={currentArticle.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-invert prose-lg max-w-none mb-12"
          >
            {currentArticle.content.map((paragraph, index) => (
              <p key={index} className="text-gray-300 leading-relaxed mb-6 text-lg">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3 mb-12 pb-12 border-b border-purple-500/20"
          >
            {currentArticle.tags.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-2 glass-panel border border-purple-500/30 rounded-lg text-purple-300 text-sm hover:border-purple-500/60 transition-all cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </motion.div>

          {/* Author Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="glass-panel glow-border p-8 rounded-2xl mb-16"
          >
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-3xl font-bold">
                {currentArticle.author.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{currentArticle.author}</h3>
                <p className="text-gray-400 mb-4">
                  {currentArticle.author === "NEXUS Team" 
                    ? "The NEXUS SOCIETY engineering team shares insights from building world-class software for global enterprises."
                    : `Co-Founder at NEXUS SOCIETY. Passionate about building innovative solutions that push the boundaries of technology.`
                  }
                </p>
                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Learn more →
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="relative py-20 px-6 bg-gradient-to-b from-transparent to-purple-900/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 glow-text">Related Articles</h2>
            <p className="text-gray-400">Continue exploring our insights</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/blog/${article.id}`}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="glass-panel glow-border rounded-xl overflow-hidden h-full flex flex-col group cursor-pointer"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 glass-panel rounded-full text-xs border border-purple-500/30">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-purple-300 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-400 mb-4 flex-1">{article.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {article.readTime}
                        </span>
                        <motion.span
                          className="flex items-center gap-1 text-purple-400 group-hover:gap-2 transition-all"
                        >
                          Read more
                          <ArrowRight className="w-4 h-4" />
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-box p-12 rounded-2xl"
          >
            <TrendingUp className="w-16 h-16 text-purple-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6 glow-text">Ready to Transform Your Business?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's discuss how we can help you achieve your goals
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
                Get Started
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
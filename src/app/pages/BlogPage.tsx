import { motion } from "motion/react";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function BlogPage() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing! You'll receive our latest insights in your inbox.");
    setEmail("");
  };

  const handleReadArticle = (postTitle: string) => {
    alert(`Article "${postTitle}" - Full content coming soon! This is a demo portfolio site.`);
  };

  const posts = [
    {
      id: 1,
      title: "The Future of AI in Enterprise Software",
      excerpt: "Exploring how artificial intelligence is transforming the way enterprises build and deploy software solutions.",
      author: "Mujeeb ur Rehman",
      date: "Feb 1, 2026",
      readTime: "5 min read",
      category: "AI & ML",
      image: "ai enterprise technology"
    },
    {
      id: 2,
      title: "Building Scalable Microservices Architecture",
      excerpt: "A comprehensive guide to designing and implementing microservices for large-scale applications.",
      author: "Zeeshan",
      date: "Jan 28, 2026",
      readTime: "8 min read",
      category: "Architecture",
      image: "microservices architecture diagram"
    },
    {
      id: 3,
      title: "Remote-First Culture: Lessons Learned",
      excerpt: "How we built a thriving remote-first engineering team serving global clients.",
      author: "NEXUS Team",
      date: "Jan 25, 2026",
      readTime: "6 min read",
      category: "Culture",
      image: "remote team collaboration"
    },
    {
      id: 4,
      title: "Modern React Patterns for 2026",
      excerpt: "The latest React patterns and best practices for building performant web applications.",
      author: "Mujeeb ur Rehman",
      date: "Jan 20, 2026",
      readTime: "7 min read",
      category: "Web Development",
      image: "react code patterns"
    },
    {
      id: 5,
      title: "Security Best Practices for SaaS",
      excerpt: "Essential security measures every SaaS application should implement.",
      author: "Zeeshan",
      date: "Jan 15, 2026",
      readTime: "10 min read",
      category: "Security",
      image: "cybersecurity shield"
    },
    {
      id: 6,
      title: "Flutter vs React Native: 2026 Comparison",
      excerpt: "An updated comparison of the two leading cross-platform mobile frameworks.",
      author: "NEXUS Team",
      date: "Jan 10, 2026",
      readTime: "9 min read",
      category: "Mobile",
      image: "mobile app development"
    }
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
            <h1 className="text-6xl md:text-7xl font-bold mb-6 glow-text">Insights & Updates</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Thoughts on technology, engineering, and building the future
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="relative py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-border rounded-2xl overflow-hidden group cursor-pointer hover:bg-purple-500/5 transition-all"
            onClick={() => handleReadArticle(posts[0].title)}
          >
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="h-80 lg:h-auto bg-gradient-to-br from-purple-900/50 to-purple-600/50 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-7xl mb-4">🚀</div>
                  <div className="text-lg text-purple-200">{posts[0].image}</div>
                </div>
              </div>
              <div className="p-10 flex flex-col justify-center">
                <span className="px-3 py-1 bg-purple-600/20 rounded-full text-sm text-purple-300 border border-purple-500/30 inline-block w-fit mb-4">
                  Featured
                </span>
                <h2 className="text-4xl font-bold mb-4 group-hover:text-purple-300 transition-colors">
                  {posts[0].title}
                </h2>
                <p className="text-gray-400 mb-6 text-lg leading-relaxed">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-400 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {posts[0].author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {posts[0].date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {posts[0].readTime}
                  </div>
                </div>
                <button className="flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-3 transition-all" onClick={() => handleReadArticle(posts[0].title)}>
                  Read Article
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="relative py-12 px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-panel glow-border rounded-xl overflow-hidden group cursor-pointer"
                onClick={() => handleReadArticle(post.title)}
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-purple-900/50 to-purple-600/50 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 grid-background opacity-20"></div>
                  <div className="relative z-10 text-center p-6">
                    <div className="text-5xl mb-2">📝</div>
                    <div className="text-sm text-purple-200">{post.image}</div>
                  </div>
                  <div className="absolute inset-0 bg-purple-600/0 group-hover:bg-purple-600/20 transition-all duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="px-3 py-1 bg-purple-600/20 rounded-full text-xs text-purple-300 border border-purple-500/30">
                    {post.category}
                  </span>
                  <h3 className="text-xl font-bold mt-4 mb-3 group-hover:text-purple-300 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    {post.date}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-box p-12 rounded-2xl"
          >
            <h2 className="text-4xl font-bold mb-6 glow-text">Stay Updated</h2>
            <p className="text-xl text-gray-400 mb-8">
              Get the latest insights delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-purple-900/20 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-bold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 whitespace-nowrap" onClick={handleNewsletterSubmit}>
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
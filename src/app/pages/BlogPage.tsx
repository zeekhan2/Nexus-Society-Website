import { motion } from "motion/react";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function BlogPage() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing! You'll receive our latest insights in your inbox.");
    setEmail("");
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
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      id: 2,
      title: "Building Scalable Microservices Architecture",
      excerpt: "A comprehensive guide to designing and implementing microservices for large-scale applications.",
      author: "Zeeshan",
      date: "Jan 28, 2026",
      readTime: "8 min read",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      id: 3,
      title: "Remote-First Culture: Lessons Learned",
      excerpt: "How we built a thriving remote-first engineering team serving global clients.",
      author: "NEXUS Team",
      date: "Jan 25, 2026",
      readTime: "6 min read",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      id: 4,
      title: "Zero-Trust Security in Modern Web Applications",
      excerpt: "Implementing robust security practices in an era of sophisticated cyber threats.",
      author: "Mujeeb ur Rehman",
      date: "Jan 20, 2026",
      readTime: "7 min read",
      category: "Security",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      id: 5,
      title: "The Art of Technical Debt Management",
      excerpt: "How to balance velocity with long-term code health in fast-growing startups.",
      author: "Zeeshan",
      date: "Jan 15, 2026",
      readTime: "6 min read",
      category: "Engineering",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      id: 6,
      title: "React Server Components: A Paradigm Shift",
      excerpt: "Understanding the implications of React's new server-first architecture.",
      author: "NEXUS Team",
      date: "Jan 10, 2026",
      readTime: "9 min read",
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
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
          <Link to={`/blog/${posts[0].id}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel glow-border rounded-2xl overflow-hidden group cursor-pointer hover:bg-purple-500/5 transition-all"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="relative h-80 lg:h-auto overflow-hidden">
                  <ImageWithFallback
                    src={posts[0].image}
                    alt={posts[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-purple-600/50" />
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
                  <div className="flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-3 transition-all">
                    Read Article
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="relative py-12 px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, index) => (
              <Link key={post.id} to={`/blog/${post.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-panel glow-border rounded-xl overflow-hidden group cursor-pointer h-full"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-purple-600/50 group-hover:opacity-70 transition-opacity" />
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
              </Link>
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
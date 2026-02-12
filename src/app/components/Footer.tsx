import { Link } from "react-router";
import { Mail, MapPin, Phone, Linkedin, Twitter, Github } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { name: "About Us", path: "/about" },
      { name: "Careers", path: "/careers" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" }
    ],
    Services: [
      { name: "Web Development", path: "/services" },
      { name: "Mobile Apps", path: "/services" },
      { name: "AI Integration", path: "/services" },
      { name: "Cloud & DevOps", path: "/services" }
    ],
    Resources: [
      { name: "Case Studies", path: "/projects" },
      { name: "Pricing", path: "/pricing" },
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" }
    ]
  };

  return (
    <footer className="relative bg-[#0A0A0F] border-t border-purple-500/20 mt-20">
      <div className="absolute inset-0 grid-background opacity-20"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center">
                <span className="text-2xl font-bold">N</span>
              </div>
              <div>
                <div className="text-xl font-bold">NEXUS SOCIETY</div>
                <div className="text-xs text-purple-400 font-mono">Engineering the Future</div>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Enterprise-grade full-stack development company building scalable AI-powered systems 
              for global enterprises.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>Peshawar, Pakistan</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-purple-400" />
                <span>inu.nexussociety1@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-purple-400" />
                <span>24/7 Support Available</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-bold mb-4 text-purple-300">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} NEXUS SOCIETY. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel border border-purple-500/20 flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
              >
                <Linkedin className="w-5 h-5 text-purple-400" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel border border-purple-500/20 flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
              >
                <Twitter className="w-5 h-5 text-purple-400" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel border border-purple-500/20 flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
              >
                <Github className="w-5 h-5 text-purple-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass-panel glow-border border-b" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              {/* Logo with premium build animation */}
              <motion.div 
                className="relative w-12 h-12"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
              >
                {/* Rotating border rings */}
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-purple-500/30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-1 rounded-lg border border-purple-400/20"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Main logo */}
                <motion.span
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center text-3xl font-bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  N
                </motion.span>
                
                {/* Particle burst effect */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-purple-400 rounded-full"
                    initial={{ 
                      x: 24,
                      y: 24,
                      opacity: 1,
                      scale: 1
                    }}
                    animate={{ 
                      x: 24 + Math.cos((i / 8) * Math.PI * 2) * 30,
                      y: 24 + Math.sin((i / 8) * Math.PI * 2) * 30,
                      opacity: 0,
                      scale: 0
                    }}
                    transition={{ 
                      duration: 0.6,
                      delay: 0.5 + i * 0.05,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>
              
              {/* Company Name with creative letter-building animation */}
              <div>
                <div className="text-xl font-bold tracking-tight overflow-hidden relative">
                  {/* Background scan line effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/30 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ 
                      duration: 1.5,
                      delay: 0.6,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Letter by letter build with creative effects */}
                  {["N", "E", "X", "U", "S", " ", "S", "O", "C", "I", "E", "T", "Y"].map((char, i) => (
                    <motion.span
                      key={i}
                      style={{ 
                        display: 'inline-block',
                        position: 'relative'
                      }}
                      initial={{ 
                        opacity: 0,
                        y: -30,
                        rotateX: -90,
                        scale: 0
                      }}
                      animate={{ 
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        scale: 1
                      }}
                      transition={{ 
                        duration: 0.5,
                        delay: 0.7 + i * 0.08,
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </div>
                
                <motion.div 
                  className="text-xs text-purple-400 font-mono"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.8 }}
                >
                  Engineering the Future
                </motion.div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-semibold transition-colors ${
                    location.pathname === link.path
                      ? "text-purple-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-purple-500"
                    />
                  )}
                </Link>
              ))}
              <Link to="/contact">
                <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg glass-panel border border-purple-500/30"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-purple-400" />
              ) : (
                <Menu className="w-6 h-6 text-purple-400" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 md:hidden"
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="absolute right-0 top-0 bottom-0 w-80 glass-panel glow-border border-l p-8"
          >
            <div className="flex flex-col gap-6 mt-20">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center justify-between text-lg font-semibold transition-colors ${
                      location.pathname === link.path
                        ? "text-purple-400"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              ))}
              <Link to="/contact" className="mt-4">
                <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
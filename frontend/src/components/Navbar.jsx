import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" }, // Anchor link
    { name: "Services", path: "/#services" },
    { name: "Tools", path: "/tools" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? "bg-[#020617]/80 backdrop-blur-xl border-slate-800 py-3" 
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
            <Zap className="fill-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Pygenic<span className="text-blue-500">Arc</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
                {link.path.startsWith('/#') ? (
                    <a href={link.path.substring(1)} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                        {link.name}
                    </a>
                ) : (
                    <Link to={link.path} className={`text-sm font-medium transition-colors ${location.pathname === link.path ? "text-white" : "text-slate-400 hover:text-white"}`}>
                        {link.name}
                    </Link>
                )}
                {/* Hover Line */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Login
          </Link>
          <Link
            to="/contact"
            className="group px-5 py-2.5 rounded-full bg-white text-slate-950 text-sm font-bold hover:bg-blue-50 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all flex items-center gap-2"
          >
            Start Project
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-300 hover:text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#020617] border-b border-slate-800 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
                {navLinks.map((link) => (
                <Link
                    key={link.name}
                    to={link.path.startsWith('/#') ? "/" : link.path} // Simple mobile routing
                    onClick={() => setMobileOpen(false)}
                    className="text-lg font-medium text-slate-300 hover:text-blue-400"
                >
                    {link.name}
                </Link>
                ))}
                <div className="h-px bg-slate-800 my-2" />
                <Link to="/login" className="text-slate-300 py-2">Login to Portal</Link>
                <Link to="/contact" className="text-blue-400 font-bold py-2">Start a Project</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
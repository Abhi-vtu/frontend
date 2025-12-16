import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#020617] border-t border-slate-800/50 pt-20 pb-10 overflow-hidden">
      
      {/* --- BACKGROUND GLOWS --- */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* BRAND COLUMN (Span 2) */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
                {/* Brand Logo Icon */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all">
                    P
                </div>
                {/* Text Logo */}
                <span className="text-2xl font-black tracking-tighter text-white">
                  PyGenic
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Arc</span>
                </span>
            </Link>
            
            <p className="text-slate-400 leading-relaxed max-w-sm text-sm">
              The infrastructure layer for modern education. We build the intelligent cloud architecture that powers the next generation of innovators.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
                {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-lg bg-slate-900/50 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-300 group">
                        <Icon size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                ))}
            </div>
          </div>

          {/* LINKS COLUMN 1 */}
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Platform</h4>
            <ul className="space-y-3">
                {['AI Integrity Suite', 'Virtual Labs', 'Cloud Infrastructure', 'Auto-Grader'].map((item) => (
                    <li key={item}>
                        <a href="#" className="text-slate-400 hover:text-cyan-400 hover:pl-2 transition-all duration-300 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-cyan-500 opacity-0 hover:opacity-100 transition-opacity"></span>
                          {item}
                        </a>
                    </li>
                ))}
            </ul>
          </div>

          {/* LINKS COLUMN 2 */}
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Company</h4>
            <ul className="space-y-3">
                {['About PyGenicArc', 'Documentation', 'API Status', 'Contact Sales'].map((item) => (
                    <li key={item}>
                        <Link to="/" className="text-slate-400 hover:text-cyan-400 hover:pl-2 transition-all duration-300 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-cyan-500 opacity-0 hover:opacity-100 transition-opacity"></span>
                          {item}
                        </Link>
                    </li>
                ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-slate-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© 2025 PyGenicArc Technologies. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-slate-500 font-medium">
                <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Security</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
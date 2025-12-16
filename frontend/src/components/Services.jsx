import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Code2, Users, Brain, LayoutDashboard, Code, ChevronRight, ShieldCheck } from 'lucide-react';

const Services = () => {
  // We pick the Top 4-5 Flagship services for the Orbit Animation
  const services = [
    { 
      id: 'ai', 
      icon: Sparkles, 
      title: 'AI Integrity Suite', 
      desc: 'Semantic plagiarism detection and AI code phrase analysis with 99.8% accuracy. Military-grade precision for academic honesty.',
      color: 'text-cyan-400'
    },
    { 
      id: 'dsa', 
      icon: Code2, 
      title: 'DSA Portal', 
      desc: 'Interactive data structure simulations and adaptive quizzes. Complete learning roadmap from arrays to graph theory.',
      color: 'text-violet-400'
    },
    { 
      id: 'lms', 
      icon: Brain, 
      title: 'LMS Portal', 
      desc: 'AI teaching suite with virtual classrooms, student hub with GitHub integration, and 24×7 AI assistance.',
      color: 'text-pink-400'
    },
    { 
      id: 'nba', 
      icon: LayoutDashboard, 
      title: 'NBA Accreditation', 
      desc: 'Automated CO-PO-PSO mapping and evidence repositories for streamlined accreditation processes.',
      color: 'text-blue-400'
    },
    { 
      id: 'dev', 
      icon: Code, 
      title: 'Custom Dev', 
      desc: 'Tailored software solutions and digital platforms built with modern technologies.',
      color: 'text-emerald-400'
    }
  ];

  const [active, setActive] = useState(services[0]);

  return (
    <section id="services" className="relative py-24 bg-[#020617] overflow-hidden">
       {/* Background Glow */}
       <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 blur-[120px] rounded-full -z-10" />

       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: The Orbit Animation Controls */}
          <div className="relative h-[450px] flex items-center justify-center">
             {/* Orbital Rings */}
             <div className="absolute w-[350px] h-[350px] border border-slate-800 rounded-full animate-[spin_30s_linear_infinite]" />
             <div className="absolute w-[250px] h-[250px] border border-slate-800/60 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
             
             {/* Center Hub */}
             <div className="w-28 h-28 bg-[#0B0F19] rounded-full flex items-center justify-center z-10 shadow-[0_0_40px_rgba(59,130,246,0.15)] border border-slate-700 relative">
                <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-pulse" />
                <ShieldCheck size={48} className="text-blue-500" />
             </div>

             {/* Orbiting Service Icons */}
             {services.map((service, index) => {
               const angle = (index * 360) / services.length;
               const radius = 175; // Distance from center
               const x = Math.cos((angle * Math.PI) / 180) * radius;
               const y = Math.sin((angle * Math.PI) / 180) * radius;
               
               return (
                 <button
                   key={service.id}
                   onClick={() => setActive(service)}
                   className={`absolute w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 border backdrop-blur-md ${
                     active.id === service.id 
                        ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_#2563eb] scale-110" 
                        : "bg-slate-900/80 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
                   }`}
                   style={{ transform: `translate(${x}px, ${y}px)` }}
                 >
                   <service.icon size={22} />
                 </button>
               )
             })}
          </div>

          {/* Right: Dynamic Content Card */}
          <div className="relative">
             <div className="mb-8">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                    Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Solutions</span>
                </h2>
                <p className="text-slate-400 text-lg">
                    Empowering institutions with next-gen technology. Select a module to explore.
                </p>
             </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-2xl relative group"
              >
                {/* Decorative Gradient Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-t-2xl opacity-50" />
                
                <div className={`w-14 h-14 bg-slate-800/50 rounded-lg flex items-center justify-center mb-6 border border-slate-700`}>
                  <active.icon className={active.color} size={30} />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">{active.title}</h3>
                <p className="text-slate-400 leading-relaxed text-lg mb-8">
                  {active.desc}
                </p>
                
               
              </motion.div>
            </AnimatePresence>
          </div>

       </div>
    </section>
  );
};

export default Services;
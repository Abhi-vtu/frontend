import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Orbit, 
  BarChart2, 
  Globe, 
  ArrowRight, 
  Zap 
} from 'lucide-react';

const Tools = () => {
  const [activeId, setActiveId] = useState(1);

  const tools = [
    {
      id: 1,
      title: "Neural LMS",
      subtitle: "Artificial Intelligence",
      description: "A self-evolving learning system that adapts to student behavior in real-time.",
      icon: Cpu,
      gradient: "from-cyan-500 to-blue-600",
      shadow: "shadow-cyan-500/20",
      pattern: "radial-gradient(circle at 50% 50%, rgba(6,182,212,0.15) 0%, transparent 50%)"
    },
    {
      id: 2,
      title: "Virtual Labs",
      subtitle: "Physics Engine",
      description: "High-fidelity simulation environments for chemistry, physics, and engineering.",
      icon: Orbit,
      gradient: "from-violet-500 to-fuchsia-600",
      shadow: "shadow-violet-500/20",
      pattern: "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.15) 0%, transparent 50%)"
    },
    {
      id: 3,
      title: "Global Grid",
      subtitle: "Connectivity",
      description: "Instant translation and low-latency video collaboration for international campuses.",
      icon: Globe,
      gradient: "from-emerald-500 to-teal-600",
      shadow: "shadow-emerald-500/20",
      pattern: "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.15) 0%, transparent 50%)"
    },
    {
      id: 4,
      title: "Deep Metrics",
      subtitle: "Predictive Analytics",
      description: "Executive dashboards that forecast retention rates and financial outcomes.",
      icon: BarChart2,
      gradient: "from-orange-500 to-red-600",
      shadow: "shadow-orange-500/20",
      pattern: "radial-gradient(circle at 50% 50%, rgba(249,115,22,0.15) 0%, transparent 50%)"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-4 md:p-12 relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND NOISE --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* --- HEADER --- */}
      <div className="relative z-10 w-full max-w-7xl mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-sm font-bold tracking-[0.3em] text-slate-500 uppercase mb-4">Core Architecture</h2>
          <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
            The <span className="text-white font-bold border-b-4 border-cyan-500">Suite</span>
          </h1>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
            Hover to expand. <br/>
            Select a module to configure.
          </p>
        </div>
      </div>

      {/* --- KINETIC ACCORDION --- */}
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-7xl h-[600px] md:h-[500px]">
        {tools.map((tool) => {
          const isActive = activeId === tool.id;

          return (
            <motion.div
              key={tool.id}
              layout
              onClick={() => setActiveId(tool.id)}
              onMouseEnter={() => setActiveId(tool.id)}
              className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out border border-white/5 ${
                isActive ? 'flex-[3]' : 'flex-[1]'
              } ${tool.shadow}`}
              style={{
                boxShadow: isActive ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : 'none'
              }}
            >
              {/* Card Background */}
              <div className="absolute inset-0 bg-[#0a0a0a] z-0"></div>
              
              {/* Dynamic Gradient Blob */}
              <motion.div 
                className="absolute inset-0 z-0 opacity-40 transition-opacity duration-500"
                style={{ background: tool.pattern }}
                animate={{ 
                  scale: isActive ? 1.5 : 1,
                  opacity: isActive ? 0.6 : 0.2
                }}
                transition={{ duration: 0.8 }}
              />

              {/* Active Gradient Line (Top) */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.gradient} opacity-0 transition-opacity duration-300 ${isActive ? 'opacity-100' : ''}`}></div>

              {/* --- CONTENT CONTAINER --- */}
              <div className="relative z-10 h-full p-6 md:p-10 flex flex-col justify-between">
                
                {/* Top Section */}
                <div className="flex justify-between items-start">
                  <motion.div 
                    layout="position"
                    className={`p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-white transition-colors duration-300 ${isActive ? 'bg-white/10' : ''}`}
                  >
                    <tool.icon size={24} />
                  </motion.div>

                  {/* ID Badge (Only visible when expanded or on desktop if needed) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.span 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="font-mono text-xs text-slate-500 border border-white/10 px-2 py-1 rounded"
                      >
                        MOD_0{tool.id}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Section (Text) */}
                <div className="flex flex-col gap-2">
                  <motion.div layout="position" className="origin-left">
                    <span className={`text-xs font-bold tracking-wider uppercase mb-2 block text-transparent bg-clip-text bg-gradient-to-r ${tool.gradient}`}>
                      {tool.subtitle}
                    </span>
                    
                    {/* Title - Rotates when inactive on Desktop */}
                    <h3 className={`text-2xl md:text-4xl font-bold text-white whitespace-nowrap`}>
                       {tool.title}
                    </h3>
                  </motion.div>

                  {/* Description (Hidden unless active) */}
                  <AnimatePresence mode='popLayout'>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 20, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: 10, height: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <p className="text-slate-400 leading-relaxed max-w-md mt-4">
                          {tool.description}
                        </p>
                        
                        <button className="mt-8 group flex items-center gap-2 text-sm font-bold text-white hover:text-cyan-400 transition-colors">
                          <span className="border-b border-white/20 pb-1 group-hover:border-cyan-400 transition-colors">Explore Module</span>
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Footer / Decorative */}
      <div className="mt-12 flex items-center gap-2 text-slate-600 text-xs font-mono">
        <Zap size={12} className="text-yellow-500" />
        <span>SYSTEM_READY</span>
        <span className="w-1 h-1 rounded-full bg-slate-600 mx-2"></span>
        <span>V.4.2.0</span>
      </div>

    </div>
  );
};

export default Tools;
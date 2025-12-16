import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

const CTA = () => {
  return (
    <section className="relative py-32 overflow-hidden flex items-center justify-center bg-[#020617] border-t border-white/5">
      
      {/* --- BACKGROUND FX --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* 1. The Warp Core (Central Pulse) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-500/10 blur-[80px] rounded-full mix-blend-screen"></div>

        {/* 2. Architectural Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_100%,transparent_0%)] opacity-30"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        
        {/* Floating Badge */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Sparkles className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span className="text-xs font-bold tracking-widest uppercase text-cyan-100">Enterprise Grade Infrastructure</span>
            </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white tracking-tight mb-8 leading-[1.1]"
        >
            Ready to Architect <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600"></span> <br className="hidden md:block"/>
            The Future of Education?
        </motion.h2>
        
        {/* Subtext */}
        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
            Join the ecosystem trusted by top universities. Deploy your first <span className="text-white font-medium"> virtual lab</span> in under 60 seconds.
        </motion.p>

        {/* Buttons */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
            {/* Primary Button (Glowing) */}
            

            {/* Secondary Button (Outline) */}
            <button className="group h-16 px-10 rounded-xl border border-slate-700 text-slate-300 font-medium text-lg hover:border-cyan-500/50 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2">
                <span>Book a Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-cyan-400" />
            </button>
        </motion.div>

        {/* Footer Note */}
        <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8 text-sm text-slate-500 font-mono"
        >
        </motion.p>
      </div>
    </section>
  )
}

export default CTA;
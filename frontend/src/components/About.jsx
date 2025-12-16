import React from 'react';

const About = () => {
  return (
    <section className="relative w-full py-24 bg-space-900 overflow-hidden text-white" id="about">
      
      {/* --- BACKGROUND FX --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-violet/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* --- LEFT SIDE: THE CONTENT (Unchanged) --- */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-brand-cyan/20 bg-brand-cyan/5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-brand-cyan">PyGenicArc Technologies</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight font-sans">
              Where Learning Meets <br />
              <span className="text-brand-cyan drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                Intelligent Automation
              </span>
            </h2>

            <p className="text-lg text-slate-400 leading-relaxed max-w-lg border-l-2 border-space-700 pl-6">
              Stop using scattered tools. We merge <strong>AI, Cloud, and Virtual Labs</strong> into one unified academic ecosystem. It's time to automate the administration and focus on the innovation.
            </p>

            <div className="flex gap-12 pt-4">
              <div>
                <span className="block text-3xl font-bold text-white">70%</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider">Efficiency Boost</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-white">Zero</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider">Hardware Needed</span>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: HOLOGRAPHIC INTERFACE HUD (New Design) --- */}
          <div className="relative h-[500px] w-full flex items-center justify-center perspective-[2000px]">
            
            {/* The Floating Glass Panel - Tilted in 3D Space */}
            <div className="relative w-[90%] max-w-md bg-space-900/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] 
                          transform rotate-y-[-12deg] rotate-x-[5deg] hover:rotate-y-[0deg] hover:rotate-x-[0deg] transition-all duration-700 ease-out group">
              
              {/* Glow Reflection Effect on the glass */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-cyan/10 transition-colors duration-500"></div>

              {/* --- PANEL HEADER --- */}
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-brand-cyan shadow-[0_0_10px_#06b6d4] animate-pulse"></div>
                  <span className="text-xs font-mono text-brand-cyan tracking-widest">SYSTEM_ONLINE</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
                  <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
                  <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
                </div>
              </div>

              {/* --- PANEL BODY --- */}
              <div className="p-6 space-y-6">
                
                {/* 1. The Central "Visualizer" (Simulating AI Processing) */}
                <div className="relative h-32 w-full bg-space-950 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center">
                  {/* Grid Background */}
                  <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                  
                  {/* The Waveform Animation */}
                  <div className="flex items-end gap-1 h-12">
                     <div className="w-2 bg-brand-cyan/80 rounded-t-sm animate-[pulse_1s_ease-in-out_infinite] h-[40%]"></div>
                     <div className="w-2 bg-brand-cyan/80 rounded-t-sm animate-[pulse_1.5s_ease-in-out_infinite] h-[70%]"></div>
                     <div className="w-2 bg-brand-cyan/80 rounded-t-sm animate-[pulse_1.2s_ease-in-out_infinite] h-[100%]"></div>
                     <div className="w-2 bg-brand-cyan/80 rounded-t-sm animate-[pulse_0.8s_ease-in-out_infinite] h-[50%]"></div>
                     <div className="w-2 bg-brand-cyan/80 rounded-t-sm animate-[pulse_1.1s_ease-in-out_infinite] h-[80%]"></div>
                  </div>
                  
                  <span className="absolute bottom-2 right-2 text-[10px] text-slate-500 font-mono">AI_CORE: ACTIVE</span>
                </div>

                {/* 2. Deployment Status Rows */}
                <div className="space-y-3">
                  {/* Row A */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Allocating Cloud Resources</span>
                    <span className="text-brand-blue font-bold">Done</span>
                  </div>
                  <div className="w-full h-1 bg-space-800 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-brand-blue"></div>
                  </div>

                  {/* Row B */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Configuring Neural Environment</span>
                    <span className="text-brand-violet font-bold animate-pulse">Processing...</span>
                  </div>
                  <div className="w-full h-1 bg-space-800 rounded-full overflow-hidden">
                    <div className="w-[70%] h-full bg-brand-violet animate-[width_2s_ease-in-out_infinite]"></div>
                  </div>
                </div>

                {/* 3. Terminal Snippet */}
                <div className="p-3 bg-black/40 rounded border border-white/5 font-mono text-[10px] text-slate-400 leading-relaxed">
                  <p><span className="text-green-400">➜</span> init_virtual_lab</p>
                  <p><span className="text-blue-400">ℹ</span> loading modules...</p>
                  <p><span className="text-yellow-400">⚠</span> optimizing latency</p>
                  <p className="animate-pulse">_</p>
                </div>

              </div>

              {/* --- DECORATIVE FLOATING ELEMENTS (Depth) --- */}
              {/* Badge floating outside the glass */}
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 bg-space-800 border border-brand-cyan/30 p-3 rounded-lg shadow-xl transform translate-z-10 group-hover:translate-x-2 transition-transform duration-500">
                <svg className="w-6 h-6 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </div>

            </div>

            {/* Back Glow Mesh */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-brand-blue/10 via-transparent to-brand-violet/10 blur-3xl -z-10"></div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#030712] overflow-hidden flex items-center pt-24" id="home">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* The Digital Floor Grid */}
        <div className="absolute bottom-0 w-full h-[65%] bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] transform perspective-[1200px] rotate-x-60 origin-bottom opacity-30"></div>
        
        {/* Ambient Glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* --- LEFT SIDE: THE BRAND --- */}
          <div className="z-20 text-center lg:text-left">
            
            {/* Status Indicator */}
            

            {/* MAIN TITLE: MASSIVE & UNBREAKABLE */}
            <div className="relative mb-8">
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9]">
                PYGENIC
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 pb-2">
                  ARC
                </span>
              </h1>
            </div>

            {/* Value Proposition */}
            <div className="space-y-6 max-w-xl mx-auto lg:mx-0 mb-10">
              <h2 className="text-2xl text-slate-200 font-medium">
                The Infrastructure for <span className="text-cyan-400 border-b-2 border-cyan-500/30">Intelligent Education</span>.
              </h2>
              <p className="text-lg text-slate-400 font-light leading-relaxed">
                Replace physical labs with self-healing cloud architecture. 
                Zero hardware. Infinite scale. 
                <span className="block mt-2 text-slate-300 font-normal">Automate the administration. Focus on the code.</span>
              </p>
            </div>

            
            

          </div>

          {/* --- RIGHT SIDE: THE QUANTUM MAINFRAME (No Orbits, No Cards) --- */}
          <div className="relative h-[600px] w-full flex items-center justify-center lg:justify-end perspective-[1500px] group">
            
            {/* The 3D Server Monolith Container */}
            <div className="relative w-[280px] h-[450px] transform rotate-y-[-25deg] rotate-x-[10deg] transition-transform duration-700 ease-out group-hover:rotate-y-[-20deg] group-hover:rotate-x-[5deg] preserve-3d">
              
              {/* 1. FRONT FACE (The Interface) */}
              <div className="absolute inset-0 bg-[#0B1120] border border-cyan-500/30 rounded-lg shadow-2xl overflow-hidden transform translate-z-[50px] flex flex-col">
                
                {/* Server Header */}
                <div className="h-10 bg-[#1e293b] border-b border-cyan-500/20 flex items-center px-4 justify-between">
                   <div className="flex gap-1.5">
                     <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                     <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                   </div>
                   <span className="text-[10px] font-mono text-cyan-500/70">ARC_SERVER_01</span>
                </div>

                {/* Server Body (Active Data) */}
                <div className="flex-1 p-6 relative">
                   {/* Background Grid inside screen */}
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                   
                   {/* Scanning Line Animation */}
                   <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-[scan_3s_linear_infinite]"></div>

                   {/* Content */}
                   <div className="space-y-6 mt-4 relative z-10">
                      {/* Metric 1 */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>CLOUD_CAPACITY</span>
                          <span className="text-cyan-400">OPTIMAL</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 w-[75%] animate-pulse"></div>
                        </div>
                      </div>
                      
                      {/* Metric 2 */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>AI_TRAINING</span>
                          <span className="text-blue-400">ACTIVE</span>
                        </div>
                        <div className="flex gap-1">
                           {[...Array(8)].map((_, i) => (
                             <div key={i} className={`h-8 w-full rounded-sm bg-blue-900/40 ${i < 5 ? 'bg-blue-500/80' : ''} ${i === 4 ? 'animate-pulse' : ''}`}></div>
                           ))}
                        </div>
                      </div>

                      {/* Code Block */}
                      <div className="p-3 bg-black/40 rounded border border-white/5 font-mono text-[10px] text-slate-500">
                        <p>{'>'} init_environment()</p>
                        <p className="text-green-500/80">{'>'} success (24ms)</p>
                        <p>{'>'} deploy_lab_nodes</p>
                        <p className="animate-pulse">_</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* 2. SIDE FACE (Thickness/Hardware) */}
              <div className="absolute inset-y-0 right-0 w-[50px] bg-[#0f172a] border-r border-y border-slate-700/50 rounded-r-lg origin-right transform rotate-y-[90deg] translate-x-[50px]">
                 {/* Server Vents / Rack Mounts */}
                 <div className="h-full w-full flex flex-col justify-between py-6 px-2">
                    {[...Array(6)].map((_, i) => (
                       <div key={i} className="w-full h-2 bg-black/60 rounded-sm border-b border-white/5"></div>
                    ))}
                 </div>
              </div>

              {/* 3. BACK GLOW (The Core Power) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-cyan-500 blur-[80px] opacity-20 -z-10 transform translate-z-[-20px]"></div>

              {/* 4. BASE REFLECTION/SHADOW */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[120%] h-16 bg-gradient-to-b from-cyan-500/10 to-transparent blur-xl"></div>

            </div>
          </div>

        </div>
      </div>
      
      {/* Animation Keyframes */}
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </section>
  );
};

export default Hero;
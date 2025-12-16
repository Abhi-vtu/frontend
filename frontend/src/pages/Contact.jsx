import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin, ArrowRight, Check, Loader2, Globe } from 'lucide-react';
import { contactAPI } from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await contactAPI.send(formData);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-[#030712] overflow-hidden pt-32 pb-20">
      
      {/* --- BACKGROUND: WORLD GRID --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Abstract World Map / Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- HEADER --- */}
        <div className="max-w-4xl mb-16">
          
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.1]"
          >
            Let's Architect Your Digital Infrastructure  <br />
          </motion.h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* --- LEFT COL: CONTACT INFO (The Architectural Blocks) --- */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Card 1: Sales */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-cyan-500/20">
                <MessageSquare className="text-slate-400 group-hover:text-cyan-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Talk to Sales</h3>
              <p className="text-slate-400 text-sm mb-4">For enterprise licensing and pilots.</p>
              <a href="mailto:sales@pygenicarc.com" className="text-cyan-400 text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                sales@pygenicarc.com <ArrowRight size={14} />
              </a>
            </motion.div>

            {/* Card 2: Support */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-blue-500/20">
                <Mail className="text-slate-400 group-hover:text-blue-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Technical Support</h3>
              <p className="text-slate-400 text-sm mb-4">For existing deployment assistance.</p>
              <a href="mailto:support@pygenicarc.com" className="text-blue-400 text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                support@pygenicarc.com <ArrowRight size={14} />
              </a>
            </motion.div>

            {/* Card 3: HQ */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-900 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-violet-500/20">
                <MapPin className="text-slate-400 group-hover:text-violet-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1"> HQ</h3>
              <p className="text-slate-400 text-sm">
                Uttarahalli,<br/>Bengaluru-560061
              </p>
            </motion.div>

          </div>

          {/* --- RIGHT COL: THE FORM (Glass Panel) --- */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative rounded-3xl overflow-hidden border border-slate-800 bg-[#0B1120]/80 backdrop-blur-xl shadow-2xl"
            >
              {/* Top Bar Decoration */}
              <div className="h-2 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"></div>

              <div className="p-8 md:p-12">
                <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Row 1 */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="group relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-transparent border-b border-slate-700 py-3 text-white placeholder-transparent focus:border-cyan-500 focus:outline-none transition-colors"
                        placeholder="Name"
                      />
                      <label className="absolute left-0 -top-3.5 text-sm text-cyan-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-500">
                        Full Name
                      </label>
                    </div>
                    
                    <div className="group relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-transparent border-b border-slate-700 py-3 text-white placeholder-transparent focus:border-cyan-500 focus:outline-none transition-colors"
                        placeholder="Email"
                      />
                      <label className="absolute left-0 -top-3.5 text-sm text-cyan-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-500">
                        Work Email
                      </label>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="group relative">
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="peer w-full bg-transparent border-b border-slate-700 py-3 text-white placeholder-transparent focus:border-cyan-500 focus:outline-none transition-colors"
                      placeholder="Subject"
                    />
                    <label className="absolute left-0 -top-3.5 text-sm text-cyan-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-500">
                      Subject
                    </label>
                  </div>

                  {/* Row 3 */}
                  <div className="group relative">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="4"
                      className="peer w-full bg-transparent border-b border-slate-700 py-3 text-white placeholder-transparent focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                      placeholder="Message"
                    ></textarea>
                    <label className="absolute left-0 -top-3.5 text-sm text-cyan-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-500">
                      How can we help?
                    </label>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4">
                    {status === 'success' ? (
                       <div className="flex items-center gap-2 text-green-400 font-medium">
                         <Check size={20} />
                         <span>Message sent successfully.</span>
                       </div>
                    ) : (
                      <button 
                        disabled={status === 'loading'}
                        className="px-8 py-4 bg-white text-slate-950 font-bold rounded-lg hover:bg-cyan-50 transition-all disabled:opacity-50 flex items-center gap-2"
                      >
                        {status === 'loading' ? <Loader2 className="animate-spin" /> : 'Send Message'}
                      </button>
                    )}
                    
                    {status === 'error' && (
                      <span className="text-red-400 text-sm">Failed to send. Please try again.</span>
                    )}
                  </div>
                
                </form>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
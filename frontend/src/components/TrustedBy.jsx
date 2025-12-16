import React from 'react'
import { motion } from 'framer-motion'

const partners = [
  'AI-First University Consortium',
  'Global Skills Accelerator',
  'Open Labs Network',
  'STEM Rising Alliance',
  'NextGen Campus Cloud',
  'Digital Scholars Forum'
]

const TrustedBy = () => {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-10"></div>
      
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-purple-400 mb-3 font-poppins font-medium">
            Trusted By Leading Institutions
          </p>
          <h2 className="text-3xl md:text-4xl font-spartan font-bold text-ice">
            Partnering with <span className="text-gradient">Excellence</span>
          </h2>
        </motion.div>
        
        <div className="overflow-hidden">
          <div className="flex gap-16 animate-marquee whitespace-nowrap text-lg font-poppins text-pale-sky">
            {partners.map((partner) => (
              <span key={partner} className="flex items-center gap-3 hover:text-purple-400 transition-colors duration-300">
                <span className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-xs font-semibold text-purple-400">
                  ✓
                </span>
                {partner}
              </span>
            ))}
            {partners.map((partner) => (
              <span key={`${partner}-duplicate`} className="flex items-center gap-3 hover:text-purple-400 transition-colors duration-300">
                <span className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-xs font-semibold text-purple-400">
                  ✓
                </span>
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustedBy

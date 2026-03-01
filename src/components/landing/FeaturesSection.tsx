"use client"
import * as React from "react"
import { motion } from "framer-motion"
import { Target, Server, Paintbrush, Cpu } from "lucide-react"

export function FeaturesSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section id="features" className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black font-display mb-6">Build the perfect squad.</h2>
          <p className="text-xl text-gray-400">Discover students based on verified skills, portfolio quality, and availability.</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {/* Feature 1 */}
          <motion.div variants={item} className="bg-[#111] border border-[#222] p-8 rounded-2xl group hover:border-neonGreen/50 transition-colors">
            <div className="flex justify-between items-start mb-12">
              <h3 className="text-2xl font-bold">Frontend Wizards</h3>
              <Paintbrush className="text-neonMagenta group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'Tailwind', 'Framer Motion', 'Three.js'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-[#222] text-sm rounded-full text-gray-300">{tech}</span>
              ))}
            </div>
          </motion.div>

          {/* Feature 2 */}
          <motion.div variants={item} className="bg-[#111] border border-[#222] p-8 rounded-2xl group hover:border-neonGreen/50 transition-colors">
            <div className="flex justify-between items-start mb-12">
              <h3 className="text-2xl font-bold">Backend Architects</h3>
              <Server className="text-neonGreen group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-wrap gap-2">
              {['Node.js', 'PostgreSQL', 'Go', 'Python', 'Redis', 'Docker'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-[#222] text-sm rounded-full text-gray-300">{tech}</span>
              ))}
            </div>
          </motion.div>

          {/* Feature 3 */}
          <motion.div variants={item} className="bg-[#111] border border-[#222] p-8 rounded-2xl group hover:border-neonGreen/50 transition-colors">
            <div className="flex justify-between items-start mb-12">
              <h3 className="text-2xl font-bold">AI/ML Engineers</h3>
              <Cpu className="text-blue-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-wrap gap-2">
              {['PyTorch', 'TensorFlow', 'LangChain', 'OpenAI', 'Computer Vision'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-[#222] text-sm rounded-full text-gray-300">{tech}</span>
              ))}
            </div>
          </motion.div>

          {/* Feature 4 */}
          <motion.div variants={item} className="bg-[#111] border border-[#222] p-8 rounded-2xl group hover:border-neonGreen/50 transition-colors">
            <div className="flex justify-between items-start mb-12">
              <h3 className="text-2xl font-bold">Product & Ops</h3>
              <Target className="text-yellow-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-wrap gap-2">
              {['Product Management', 'UI/UX', 'Marketing', 'Pitching', 'Figma'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-[#222] text-sm rounded-full text-gray-300">{tech}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

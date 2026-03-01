"use client"
import * as React from "react"
import { motion } from "framer-motion"

export function FormulaDisplay() {
  const text = "M = (Σ(s_i * w_i)) / (Σ(w_i * 5)) * 100"
  
  return (
    <div className="font-mono text-xl md:text-2xl text-neonGreen bg-[#0a0a0a] border border-[#333] p-4 rounded-lg inline-block shadow-[0_0_20px_rgba(0,255,65,0.2)]">
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.1, delay: index * 0.05 }}
        >
          {char}
        </motion.span>
      ))}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-3 h-5 bg-neonGreen ml-1 align-middle"
      />
    </div>
  )
}

export function MatchingShowcase() {
  return (
    <section id="how-it-works" className="py-32 bg-[#111] relative border-y border-[#222]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black font-display mb-6">No more random matching.</h2>
            <p className="text-xl text-gray-400 mb-8">
              Our algorithm calculates complementarity based on strict project requirements. If a project needs a Level 5 React dev and a Level 3 Python dev, we find the exact puzzle pieces.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#222] border border-[#333] flex items-center justify-center font-bold shrink-0">1</div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Define Hard Requirements</h4>
                  <p className="text-gray-500">Project owners set skills and assign weights (1-5) to each.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#222] border border-[#333] flex items-center justify-center font-bold shrink-0">2</div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Self-Assessed Profiles</h4>
                  <p className="text-gray-500">Users rank their own skills transparently.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-neonGreen text-black flex items-center justify-center font-bold shrink-0 shadow-glow-green">3</div>
                <div>
                  <h4 className="text-xl font-bold mb-1">The Match Score</h4>
                  <p className="text-gray-500">We calculate the overlap and output a straight percentage.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative h-[400px] flex flex-col items-center justify-center bg-[#0a0a0a] rounded-2xl border border-[#333] overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            <div className="relative z-10 text-center">
              <div className="mb-8 text-sm text-gray-500 font-mono tracking-widest uppercase">The Formula</div>
              <FormulaDisplay />
              
              <motion.div 
                className="mt-12 flex justify-center gap-8 items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 2 }}
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#222] border border-[#444] mb-2 mx-auto flex items-center justify-center font-bold">Reqs</div>
                  <span className="text-xs text-gray-500">Project</span>
                </div>
                <div className="text-neonGreen text-2xl font-black">X</div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#222] border border-[#444] mb-2 mx-auto flex items-center justify-center font-bold">Skills</div>
                  <span className="text-xs text-gray-500">User</span>
                </div>
                <div className="text-neonGreen text-2xl font-black">=</div>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-neonGreen/20 border-2 border-neonGreen mb-2 mx-auto flex items-center justify-center text-xl font-black text-neonGreen shadow-glow-green">98%</div>
                  <span className="text-xs text-neonGreen font-medium">Match</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

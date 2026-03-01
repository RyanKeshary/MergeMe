"use client"
import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { motion } from "framer-motion"

export function FinalCTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-black flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,0,255,0.15),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black font-display mb-8"
        >
          Stop talking. <br/>
          <span className="text-neonMagenta">Start building.</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          The next big thing won't be built by one person in a dorm room. Find your co-founder today.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link href="/auth/login">
            <Button size="lg" className="h-16 px-10 text-xl group bg-white text-black hover:bg-gray-200 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              Create Your Profile
            </Button>
          </Link>
        </motion.div>
      </div>
      
      <div className="w-full mt-32 border-t border-[#222] py-8 text-center text-gray-600 text-sm">
        <p>Built for the Hackathon. Designed to build the future.</p>
        <p className="mt-2">© {new Date().getFullYear()} MergeMe. All rights reserved.</p>
      </div>
    </section>
  )
}

"use client"
import * as React from "react"
import { motion, useInView } from "framer-motion"
import { Users, Code, Zap } from "lucide-react"

export function StatsCounter({ max, label, prefix = "", suffix = "" }: { max: number, label: string, prefix?: string, suffix?: string }) {
  const [count, setCount] = React.useState(0)
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  React.useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000 // ms
      const increment = max / (duration / 16) // 60fps
      
      const timer = setInterval(() => {
        start += increment
        if (start >= max) {
          setCount(max)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      return () => clearInterval(timer)
    }
  }, [isInView, max])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black font-display text-white mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm font-medium text-gray-500 uppercase tracking-widest">{label}</div>
    </div>
  )
}

export function ProblemSection() {
  return (
    <section className="py-32 bg-black border-y border-[#111] relative z-10">
      <div className="container mx-auto px-4">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            The old way of finding teammates is broken.
          </motion.h2>
          <p className="text-xl text-gray-400">
            Discord channels are messy. GroupMe is dead. Asking around in 400-person lecture halls doesn't scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Users, title: "Ghosting", desc: "People commit to hackathons and disappear on day 1." },
            { icon: Code, title: "Skill Mismatch", desc: "Teams with 4 frontend devs and 0 backend knowledge." },
            { icon: Zap, title: "Lost Potential", desc: "Great ideas die because the right people never meet." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-[#0a0a0a] border border-[#222] p-8 rounded-2xl hover:border-[#444] transition-colors"
            >
              <div className="w-12 h-12 bg-[#111] border border-[#333] flex items-center justify-center rounded-xl mb-6 text-neonMagenta">
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-[#222]">
          <StatsCounter max={500} label="Active Builders" suffix="+" />
          <StatsCounter max={120} label="Projects Shipped" />
          <StatsCounter max={45} label="Hackathon Wins" />
          <StatsCounter max={98} label="Match Rate" suffix="%" />
        </div>
      </div>
    </section>
  )
}

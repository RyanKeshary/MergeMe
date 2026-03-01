"use client"
import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { ArrowRight, Terminal } from "lucide-react"

const FLOATING_TAGS = ["React", "Node.js", "Python", "UI/UX", "Figma", "Solidity", "Next.js", "PostgreSQL", "AWS"]

export function FloatingTags() {
  const [mounted, setMounted] = React.useState(false)
  const [positions, setPositions] = React.useState<{x: number, y: number, delay: number, duration: number, yEnd: number}[]>([])

  React.useEffect(() => {
    setPositions(FLOATING_TAGS.map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      yEnd: Math.random() * -100 - 50
    })))
    setMounted(true)
  }, [])
  
  if (!mounted || positions.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block opacity-30">
      {FLOATING_TAGS.map((tag, i) => (
        <motion.div
          key={tag}
          className="absolute text-sm font-mono px-3 py-1 rounded-full border border-[#333] bg-[#111] text-neonGreen font-bold"
          initial={{ 
            x: positions[i].x, 
            y: positions[i].y,
            opacity: 0,
            scale: 0.5
          }}
          animate={{ 
            y: [positions[i].y, positions[i].yEnd],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: positions[i].duration, 
            repeat: Infinity,
            delay: positions[i].delay,
            ease: "linear"
          }}
        >
          {tag}
        </motion.div>
      ))}
    </div>
  )
}

export function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Aurora Background */}
      <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(to bottom, #111111, #000000)' }} />
      <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] bg-neonGreen/10 rounded-full blur-[100px] animate-aurora z-0" />
      <div className="absolute top-[40%] right-[20%] w-[30vw] h-[30vw] bg-neonMagenta/10 rounded-full blur-[100px] animate-aurora" style={{ animationDelay: '-5s' }} />
      
      <FloatingTags />

      <motion.div 
        style={{ y, opacity }}
        className="container mx-auto px-4 z-10 text-center flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neonGreen/30 bg-neonGreen/5 text-neonGreen text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-neonGreen animate-pulse" />
          The Ultimate Campus Builder Directory
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black font-display tracking-tighter mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Stop building <br />
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #00FF41, #FF00FF)' }}>
            in the dark.
          </span>
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Connect with elite developers, designers, and visionaries on your campus. Match based on skills, not just majors.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/auth/login">
            <Button size="lg" className="w-full sm:w-auto group text-lg h-14 px-8">
              Join the Network
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-medium border-[#333] hover:border-gray-500">
              <Terminal className="mr-2 text-gray-400" size={20} />
              See how it works
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

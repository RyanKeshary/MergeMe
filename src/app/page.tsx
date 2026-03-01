"use client"
import * as React from "react"
import { HeroSection } from "@/components/landing/HeroSection"
import { ProblemSection } from "@/components/landing/ProblemSection"
import { FeaturesSection } from "@/components/landing/FeaturesSection"
import { MatchingShowcase } from "@/components/landing/MatchingShowcase"
import { FinalCTA } from "@/components/landing/FinalCTA"
import Lenis from "lenis"

export default function LandingPage() {
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      })

      function raf(time: number) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)

      return () => {
        lenis.destroy()
      }
    }
  }, [])

  return (
    <main className="bg-black min-h-screen">
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <MatchingShowcase />
      <FinalCTA />
    </main>
  )
}

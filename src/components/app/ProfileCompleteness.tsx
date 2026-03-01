"use client"
import * as React from "react"
import { motion } from "framer-motion"
import { calculateProfileCompleteness } from "@/lib/utils"

export function ProfileCompleteness({ user }: { user: any }) {
  const score = calculateProfileCompleteness(user)
  
  return (
    <div className="w-full bg-[#111] border border-[#222] rounded-custom p-4 mt-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-300">Profile Completeness</span>
        <span className="text-sm font-bold text-neonGreen">{score}%</span>
      </div>
      <div className="h-2 w-full bg-[#222] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-neonGreen shadow-[0_0_10px_rgba(0,255,65,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      
      {score < 100 && (
        <p className="text-xs text-gray-500 mt-3 flex gap-2">
          <span className="text-neonMagenta font-bold">Tip:</span> 
          Complete all sections to rank higher in match results.
        </p>
      )}
    </div>
  )
}

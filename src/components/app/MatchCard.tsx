"use client"
import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { getMatchLabel } from "@/lib/utils"

export interface MatchScoreProps {
  score: number;
}

function CircularProgress({ score }: MatchScoreProps) {
  const matchInfo = getMatchLabel(score)
  const color = score >= 90 ? "#00FF41" : score >= 75 ? "#4ade80" : score >= 50 ? "#facc15" : "#a1a1aa"
  
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90">
        <circle cx="32" cy="32" r="28" stroke="#222" strokeWidth="6" fill="none" />
        <motion.circle
          cx="32"
          cy="32"
          r="28"
          stroke={color}
          strokeWidth="6"
          fill="none"
          strokeDasharray="175"
          initial={{ strokeDashoffset: 175 }}
          animate={{ strokeDashoffset: 175 - (175 * score) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm font-bold text-white">{score}%</span>
      </div>
    </div>
  )
}

export function MatchCard({ 
  project, 
  score, 
  skillDetails 
}: { 
  project: any, 
  score: number,
  skillDetails: { skillName: string, isMatched: boolean }[] 
}) {
  const { text, color } = getMatchLabel(score)

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card className="bg-[#111] overflow-hidden border-[#333] relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-neonGreen/5 blur-[50px] -z-10 rounded-full" />
        <CardHeader className="flex flex-row items-start justify-between pb-2">
          <div>
            <div className={`text-xs font-bold ${color} mb-1 flex items-center gap-1`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {text}
            </div>
            <CardTitle className="text-lg text-white">{project.title}</CardTitle>
          </div>
          <CircularProgress score={score} />
        </CardHeader>
        
        <CardContent>
          <div className="mb-4">
            <h4 className="text-xs text-gray-500 font-semibold mb-2 uppercase tracking-wide">Skill Checks</h4>
            <div className="flex flex-wrap gap-2">
              {skillDetails.map((detail) => (
                <div 
                  key={detail.skillName}
                  className={`flex items-center gap-1 text-xs px-2 py-1 rounded-md border ${
                    detail.isMatched 
                      ? "border-neonGreen/30 bg-neonGreen/10 text-neonGreen text-opacity-90" 
                      : "border-red-500/30 bg-red-500/10 text-red-500 text-opacity-90"
                  }`}
                >
                  {detail.isMatched ? "✓" : "×"} {detail.skillName}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-2 mt-6">
            <Link href={`/app/projects/${project.id}`} className="flex-1">
              <Button className="w-full" variant="outline">View Project</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

"use client"
import * as React from "react"
import { Badge } from "@/components/ui/Badge"
import { Rocket } from "lucide-react"

export function FoundingBadge() {
  return (
    <div className="relative group inline-block">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-amber-300 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
      <Badge variant="founding" className="relative flex items-center gap-1.5 px-3 py-1">
        <Rocket size={12} className="text-yellow-400" />
        <span className="font-bold tracking-wide">FOUNDING MEMBER</span>
      </Badge>
    </div>
  )
}

"use client"
import * as React from "react"
import { Bookmark as BookmarkIcon } from "lucide-react"
import { motion } from "framer-motion"

interface BookmarkButtonProps {
  isBookmarked: boolean
  onToggle: () => void
  size?: number
  className?: string
}

export function BookmarkButton({ isBookmarked, onToggle, size = 20, className = "" }: BookmarkButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onToggle()
      }}
      className={`p-2 rounded-full transition-colors ${
        isBookmarked 
          ? "text-neonGreen bg-neonGreen/10" 
          : "text-gray-400 hover:text-white hover:bg-white/10"
      } ${className}`}
      title={isBookmarked ? "Remove Bookmark" : "Bookmark"}
    >
      <BookmarkIcon 
        size={size} 
        fill={isBookmarked ? "currentColor" : "none"} 
      />
    </motion.button>
  )
}

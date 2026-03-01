import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRelativeTime(date: Date | string) {
  const diffInMS = new Date().getTime() - new Date(date).getTime()
  const diffInMins = Math.floor(diffInMS / (1000 * 60))
  if (diffInMins < 60) return `${diffInMins}m ago`
  const diffInHours = Math.floor(diffInMins / 60)
  if (diffInHours < 24) return `${diffInHours}h ago`
  return `${Math.floor(diffInHours / 24)}d ago`
}

export function calculateProfileCompleteness(user: any) {
  let score = 0;
  let totalWeight = 100;
  
  if (user.bio) score += 20;
  if (user.department) score += 15;
  if (user.semester) score += 15;
  if (user.skills && user.skills.length > 0) score += 30;
  if (user.interests && user.interests.length > 0) score += 10;
  if (user.image) score += 10;
  
  return score;
}

export function getMatchLabel(score: number): { text: string, color: string } {
  if (score >= 90) return { text: "Perfect Match", color: "text-neonGreen" }
  if (score >= 75) return { text: "Great Match", color: "text-green-400" }
  if (score >= 50) return { text: "Good Match", color: "text-yellow-400" }
  return { text: "Potential Match", color: "text-zinc-400" }
}

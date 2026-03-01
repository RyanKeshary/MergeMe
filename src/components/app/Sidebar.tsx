"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Home, Compass, User, Bookmark, Bell, Settings } from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/app", icon: Home },
  { name: "Projects", href: "/app/projects", icon: Compass },
  { name: "Profile", href: "/app/profile", icon: User },
  { name: "Bookmarks", href: "/app/bookmarks", icon: Bookmark },
  { name: "Matches", href: "/app/matches", icon: Bell },
  { name: "Settings", href: "/app/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden md:flex flex-col w-64 border-r border-[#222] bg-[#000] min-h-screen p-4 shrink-0 fixed">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded bg-neonGreen flex items-center justify-center font-bold text-black font-display">
          M
        </div>
        <span className="text-xl font-bold font-display tracking-tight text-white">MergeMe</span>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive ? "text-neonGreen" : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-neonGreen/10 border border-neonGreen/20 rounded-lg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon size={20} className="relative z-10" />
              <span className="relative z-10 font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto px-2 py-4 border-t border-[#222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#111] animate-pulse-glow" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Developer Mode</span>
            <span className="text-xs text-gray-500">v1.0.0-beta</span>
          </div>
        </div>
      </div>
    </div>
  )
}

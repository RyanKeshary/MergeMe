"use client"
import * as React from "react"
import { Search, Bell, Menu } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { useSession } from "next-auth/react"
import Image from "next/image"

export function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { data: session } = useSession()

  return (
    <div className="h-16 border-b border-[#222] bg-[#000]/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 -ml-2 text-gray-400 hover:text-white"
        >
          <Menu size={24} />
        </button>
        <div className="relative hidden md:block w-64 lg:w-96">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <Input 
            placeholder="Search projects, skills, users..." 
            className="pl-10 bg-[#111] border-[#222]" 
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-neonMagenta animate-pulse" />
        </button>
        
        <div className="h-8 w-8 rounded-full bg-[#222] overflow-hidden border border-[#333]">
          {session?.user?.image ? (
            <Image src={session.user.image} alt="Avatar" width={32} height={32} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-neonGreen/20 flex items-center justify-center text-neonGreen font-bold">
              {session?.user?.name?.charAt(0) || "U"}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

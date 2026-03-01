"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bell, Check, X, Clock } from "lucide-react"
import { formatRelativeTime } from "@/lib/utils"

export function NotificationList({ notifications, onMarkRead }: { notifications: any[], onMarkRead: (id: string) => void }) {
  if (!notifications.length) {
    return (
      <div className="p-8 text-center text-gray-500 border border-dashed border-[#333] rounded-lg bg-[#0a0a0a]">
        <Bell className="mx-auto mb-2 opacity-50" size={24} />
        <p>No new notifications</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`p-4 rounded-lg border flex gap-4 ${n.isRead ? 'bg-[#000] border-[#222]' : 'bg-[#111] border-neonGreen/30'}`}
          >
            <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${n.isRead ? 'bg-transparent' : 'bg-neonGreen shadow-glow-green'}`} />
            
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className={`font-semibold ${n.isRead ? 'text-gray-300' : 'text-white'}`}>{n.title}</h4>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock size={12} /> {formatRelativeTime(n.createdAt)}
                </span>
              </div>
              <p className="text-sm text-gray-400 mt-1">{n.message}</p>
              
              {!n.isRead && (
                <button 
                  onClick={() => onMarkRead(n.id)}
                  className="text-xs text-neonGreen mt-2 hover:underline"
                >
                  Mark as read
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

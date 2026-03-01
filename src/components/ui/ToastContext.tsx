"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle, AlertCircle, Info } from "lucide-react"

type ToastType = "success" | "error" | "info"

interface Toast {
  id: string
  message: string
  type: ToastType
}

interface ToastContextType {
  toast: (message: string, type?: ToastType) => void
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([])

  const toast = React.useCallback((message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 5000)
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="bg-[#111] border border-[#333] shadow-lg rounded-lg p-4 min-w-[300px] flex items-start gap-3 relative overflow-hidden"
            >
              {t.type === "success" && <CheckCircle className="text-neonGreen mt-0.5" size={18} />}
              {t.type === "error" && <AlertCircle className="text-red-500 mt-0.5" size={18} />}
              {t.type === "info" && <Info className="text-blue-400 mt-0.5" size={18} />}
              
              <p className="text-sm font-medium flex-1 text-white">{t.message}</p>
              
              <button
                onClick={() => setToasts((prev) => prev.filter((toastItem) => toastItem.id !== t.id))}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
              
              {/* Progress Bar */}
              <motion.div 
                initial={{ width: "100%" }}
                animate={{ width: 0 }}
                transition={{ duration: 5, ease: "linear" }}
                className={`absolute bottom-0 left-0 h-[2px] ${
                  t.type === 'success' ? 'bg-neonGreen' : 
                  t.type === 'error' ? 'bg-red-500' : 'bg-blue-400'
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = React.useContext(ToastContext)
  if (!context) throw new Error("useToast must be used within ToastProvider")
  return context
}

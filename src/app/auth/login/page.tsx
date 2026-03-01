"use client"
import * as React from "react"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"
import { LogIn } from "lucide-react"

export default function LoginPage() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState("")

  const handleLogin = async () => {
    setIsLoading(true)
    setError("")
    
    try {
      // Use callbackUrl to redirect to the app after successful login.
      await signIn("google", { callbackUrl: "/app" })
    } catch (err) {
      setError("Failed to authenticate. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neonGreen/10 rounded-full blur-[100px] pointer-events-none" />

      <Card className="w-full max-w-md bg-[#111]/80 backdrop-blur-xl border-[#222] z-10 relative overflow-hidden">
        {/* Animated border line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neonGreen to-transparent opacity-50" />

        <CardContent className="pt-10 pb-8 px-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#0a0a0a] border border-[#333] shadow-glow-green flex items-center justify-center mb-6">
            <span className="text-3xl font-black font-display text-neonGreen">M</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">Welcome to MergeMe</h1>
          <p className="text-gray-400 mb-8">Sign in with your <span className="text-white font-medium">@college.edu</span> email to join your campus network.</p>

          {error && (
            <div className="w-full p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-md text-sm mb-6">
              {error}
            </div>
          )}

          <Button 
            className="w-full h-12 text-base font-medium shadow-[0_0_20px_rgba(0,255,65,0.15)] hover:shadow-[0_0_30px_rgba(0,255,65,0.3)]"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                Connecting...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <LogIn size={20} />
                Sign in with Google
              </span>
            )}
          </Button>

          <p className="text-xs text-gray-500 mt-8">
            By signing in, you agree to our Terms of Service and Privacy Policy. Only valid student accounts are permitted.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

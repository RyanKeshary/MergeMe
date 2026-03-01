import { Sidebar } from "@/components/app/Sidebar"
import { Navbar } from "@/components/app/Navbar"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/login")
  }

  if (!session.user.isProfileComplete) {
    // If we're already on the onboarding page, allow it
    // Wait, the onboarding page is under /auth, not /app
    // So this redirect is safe
    redirect("/auth/onboarding")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-64 min-w-0">
        <Navbar />
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}

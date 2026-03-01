import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export default async function SettingsPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/auth/login")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { privacyLevel: true, email: true }
  })

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account preferences and danger zone.</p>
      </div>

      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Account Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Email (College Verified)</label>
            <div className="px-4 py-2 bg-[#000] border border-[#333] rounded-md text-white opacity-80 cursor-not-allowed inline-flex items-center gap-2">
              {user?.email} <span className="w-2 h-2 rounded-full bg-neonGreen"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border border-red-500/20 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-red-500">Danger Zone</h2>
        <div className="space-y-4">
          <p className="text-sm text-gray-400">Permanently delete your account and all associated data. This action cannot be undone.</p>
          <button className="px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/30 rounded-md hover:bg-red-500/20 transition-colors font-medium">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { ProfileForm } from "@/components/app/ProfileForm"
import { ProfileCompleteness } from "@/components/app/ProfileCompleteness"

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) redirect("/auth/login")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      skills: true,
      interests: true,
      socialLinks: true
    }
  })

  if (!user) redirect("/auth/login")

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
        <p className="text-gray-400">Update your skills, availability, and portfolio to get better matches.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <ProfileForm initialData={user} />
        </div>
        
        <div className="space-y-6">
          <ProfileCompleteness user={user} />
        </div>
      </div>
    </div>
  )
}

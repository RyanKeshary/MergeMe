import { ProfileForm } from "@/components/app/ProfileForm"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function OnboardingPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/login")
  }

  // If profile is already complete, send to app
  if (session.user.isProfileComplete) {
    redirect("/app")
  }

  return (
    <div className="min-h-screen bg-black flex flex-col p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col">
        <div className="mb-12 text-center mt-10">
          <h1 className="text-4xl md:text-5xl font-black font-display mb-4">Complete your profile.</h1>
          <p className="text-gray-400 text-lg">Let's get you set up so you can find the perfect teammates.</p>
        </div>

        <div className="flex-1 flex justify-center">
          <ProfileForm initialData={{}} />
        </div>
      </div>
    </div>
  )
}

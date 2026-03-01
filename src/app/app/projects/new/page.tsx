import { ProjectForm } from "@/components/app/ProjectForm"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function NewProjectPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/auth/login")

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Build your squad</h1>
        <p className="text-gray-400">Define what you're building and the exact skills you need. Our engine will do the rest.</p>
      </div>

      <ProjectForm />
    </div>
  )
}

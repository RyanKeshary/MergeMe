import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"
import Image from "next/image"
import { formatRelativeTime } from "@/lib/utils"

export default async function ProjectDetailPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      owner: true,
      requiredSkills: true,
      applicants: {
        include: {
          user: { include: { skills: true } }
        }
      }
    }
  })

  if (!project) notFound()

  const isOwner = project.ownerId === userId

  // check if user applied
  const existingApplication = await prisma.projectApplicant.findUnique({
    where: {
      projectId_userId: { projectId: project.id, userId: userId as string }
    }
  })

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-[#111] border border-[#222] rounded-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neonGreen/5 rounded-full blur-[80px] -z-10" />
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <Badge variant="outline" className="mb-4">{project.status}</Badge>
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">{project.title}</h1>
            <p className="text-gray-400">Posted {formatRelativeTime(project.createdAt)} by <span className="text-white hover:underline cursor-pointer">{project.owner.name}</span></p>
          </div>
          {!isOwner && (
            <div className="flex items-center gap-3">
              <Button disabled={!!existingApplication}>
                {existingApplication ? `Applied (${existingApplication.status})` : "Apply Now"}
              </Button>
            </div>
          )}
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-gray-300">{project.description}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold">Required Skills</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {project.requiredSkills.map((skill: NonNullable<typeof project>['requiredSkills'][number]) => (
              <Card key={skill.id} className="bg-[#111] border-[#222]">
                <CardContent className="p-4 flex justify-between items-center">
                  <span className="font-medium text-white">{skill.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Weight</span>
                    <Badge variant="outline" className={skill.weight === 5 ? "border-neonMagenta text-neonMagenta" : ""}>
                      {skill.weight}/5
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {isOwner && (
            <div className="mt-12 space-y-6">
              <h2 className="text-2xl font-bold">Applicants</h2>
              {project.applicants.length > 0 ? (
                <div className="space-y-4">
                  {project.applicants.map((app: NonNullable<typeof project>['applicants'][number]) => (
                    <div key={app.id} className="p-4 bg-[#111] border border-[#222] rounded-md">
                      <div className="flex justify-between">
                        <div className="font-bold text-white">{app.user.name}</div>
                        <Badge>{app.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No applicants yet.</p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">About the Owner</h2>
          <Card className="bg-[#111] border-[#222]">
            <CardContent className="p-6 text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#222] border border-[#333] overflow-hidden mb-4">
                {project.owner.image ? (
                  <Image src={project.owner.image} alt="Owner" width={80} height={80} className="w-full h-full object-cover" unoptimized />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xl font-bold text-neonGreen">
                    {project.owner.name?.charAt(0)}
                  </div>
                )}
              </div>
              <h3 className="font-bold text-lg">{project.owner.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{project.owner.department}</p>
              <Button variant="outline" className="w-full">View Profile</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

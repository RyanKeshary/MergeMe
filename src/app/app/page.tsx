import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent } from "@/components/ui/Card"
import { ProjectCard } from "@/components/app/ProjectCard"
import { Users, Code, Compass, Zap } from "lucide-react"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id

  // Fetch some stats and recommended projects
  const [activeProjects, myApplications, totalUsers, recentProjects] = await Promise.all([
    prisma.project.count({ where: { status: 'OPEN' } }),
    prisma.projectApplicant.count({ where: { userId } }),
    prisma.user.count({ where: { isProfileComplete: true } }),
    prisma.project.findMany({
      where: { status: 'OPEN' },
      take: 3,
      orderBy: { createdAt: 'desc' },
      include: {
        owner: { select: { name: true, image: true } },
        requiredSkills: true,
        _count: { select: { applicants: true } }
      }
    })
  ])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, {session?.user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-gray-400">Here's what's happening in your campus network today.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Projects", value: activeProjects, icon: Compass, color: "text-neonGreen", bg: "bg-neonGreen/10" },
          { label: "Your Applications", value: myApplications, icon: Code, color: "text-blue-400", bg: "bg-blue-400/10" },
          { label: "Campus Builders", value: totalUsers, icon: Users, color: "text-neonMagenta", bg: "bg-neonMagenta/10" },
          { label: "New Matches", value: "3", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10" }
        ].map((stat, i) => (
          <Card key={i} className="bg-[#111] border-[#222]">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-xl font-bold">Recommended Projects</h2>
            <a href="/app/projects" className="text-sm text-neonGreen hover:underline">View all</a>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {recentProjects.length > 0 ? (
              recentProjects.map((project: any) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="md:col-span-2 p-8 text-center bg-[#111] border border-[#222] border-dashed rounded-lg">
                <p className="text-gray-500 mb-4">No active projects found. Be the first to build something!</p>
                <a href="/app/projects/new" className="px-4 py-2 bg-neonGreen text-black font-medium rounded-md hover:bg-neonGreen/80 transition-colors">
                  Create Project
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">Recent Updates</h2>
          <Card className="bg-[#111] border-[#222]">
            <CardContent className="p-6 text-center text-gray-500">
              <p>You're all caught up!</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { ProjectCard } from "@/components/app/ProjectCard"

export default async function BookmarksPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/auth/login")

  const bookmarks = await prisma.bookmark.findMany({
    where: { 
      userId: session.user.id,
      targetType: 'PROJECT'
    },
    include: {
      project: {
        include: {
          owner: { select: { name: true, image: true } },
          requiredSkills: true,
          _count: { select: { applicants: true } }
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  // For this hackathon, we'll only display project bookmarks
  const projectBookmarks = bookmarks.filter(b => b.project)

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Bookmarks</h1>
        <p className="text-gray-400">Projects you've saved for later.</p>
      </div>

      {projectBookmarks.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectBookmarks.map(bookmark => (
            bookmark.project && <ProjectCard key={bookmark.id} project={bookmark.project as any} />
          ))}
        </div>
      ) : (
        <div className="text-center p-12 bg-[#111] border border-[#222] border-dashed rounded-xl">
          <p className="text-gray-500">You haven't bookmarked any projects yet.</p>
        </div>
      )}
    </div>
  )
}

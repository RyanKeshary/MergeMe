import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/Badge"
import { Card, CardContent } from "@/components/ui/Card"
import { MapPin, BookOpen, Link as LinkIcon, Lock } from "lucide-react"

export default async function PublicProfilePage({ params }: { params: { userId: string } }) {
  const user = await prisma.user.findUnique({
    where: { id: params.userId },
    include: {
      skills: true,
      socialLinks: true,
      ownedProjects: {
        where: { status: 'OPEN' },
        include: { requiredSkills: true }
      }
    }
  })

  if (!user) notFound()

  // For Hackathon prototype, we will show all public profiles except fully private.
  if (user.privacyLevel === 'PRIVATE') {
    return (
      <div className="text-center p-12 bg-[#111] rounded-xl border border-[#222]">
        <Lock size={48} className="mx-auto mb-4 text-gray-500" />
        <h2 className="text-2xl font-bold mb-2">Profile Private</h2>
        <p className="text-gray-400">This builder has set their profile to anonymous.</p>
      </div>
    )
  }

  const socials = user.socialLinks.filter(s => s.isVisible)

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-[#111] border border-[#222] rounded-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neonMagenta/5 rounded-full blur-[80px] -z-10" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#333] shrink-0">
            {user.image ? (
              <img src={user.image} alt={user.name!} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-[#222] flex items-center justify-center text-4xl font-black text-white">
                {user.name?.charAt(0)}
              </div>
            )}
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-4xl font-bold font-display">{user.name}</h1>
              <div className="flex items-center gap-4 text-gray-400 mt-2">
                <span className="flex items-center gap-1"><BookOpen size={16} /> {user.department || "Undeclared"}</span>
                <span className="flex items-center gap-1"><MapPin size={16} /> Semester {user.semester || "?"}</span>
              </div>
            </div>

            <p className="text-lg leading-relaxed text-gray-300">
              {user.bio || "This user prefers to let their skills do the talking."}
            </p>

            {socials.length > 0 && (
              <div className="flex gap-4 pt-2">
                {socials.map((social) => (
                  <a key={social.id} href={social.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <LinkIcon size={14} /> {social.platform}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Verified Skills</h2>
          {user.skills.length > 0 ? (
            <div className="grid gap-3">
              {user.skills.map((skill) => (
                <div key={skill.id} className="flex justify-between items-center bg-[#0a0a0a] border border-[#222] p-3 rounded-lg">
                  <span className="font-semibold">{skill.name}</span>
                  <Badge variant="outline" className={skill.level === 5 ? "border-neonGreen text-neonGreen" : ""}>
                    Level {skill.level}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No skills listed yet.</p>
          )}
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Active Projects</h2>
          {user.ownedProjects.length > 0 ? (
            <div className="grid gap-4">
              {user.ownedProjects.map(project => (
                <Card key={project.id} className="bg-[#111] border-[#222] hover:border-gray-500 transition-colors">
                  <a href={`/app/projects/${project.id}`}>
                    <CardContent className="p-5">
                      <h3 className="font-bold mb-2">{project.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.requiredSkills.slice(0, 3).map(rs => (
                          <Badge key={rs.id} variant="outline" className="text-xs bg-[#000]">{rs.name}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </a>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Not leading any open projects currently.</p>
          )}
        </div>
      </div>
    </div>
  )
}

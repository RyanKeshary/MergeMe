import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { MatchCard } from "@/components/app/MatchCard"

export default async function MatchesPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/auth/login")

  const matches = await prisma.match.findMany({
    where: { 
      userId: session.user.id,
      status: "SUGGESTED"
    },
    orderBy: { score: "desc" },
    include: {
      project: true,
      skillDetails: true
    }
  })

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Matches</h1>
        <p className="text-gray-400">Projects tailored specifically to your unique skill set.</p>
      </div>

      {matches.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {matches.map(match => (
            <MatchCard 
              key={match.id}
              project={match.project}
              score={match.score}
              skillDetails={match.skillDetails}
            />
          ))}
        </div>
      ) : (
        <div className="text-center p-12 bg-[#111] border border-[#222] border-dashed rounded-xl">
          <div className="w-16 h-16 rounded-full bg-[#222] border border-[#333] mx-auto flex items-center justify-center mb-4 text-neonGreen shadow-glow-green animate-pulse">
            0%
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No exact matches right now</h3>
          <p className="text-gray-500">Wait for more projects to be posted, or browse the Help Wanted board to apply manually.</p>
        </div>
      )}
    </div>
  )
}

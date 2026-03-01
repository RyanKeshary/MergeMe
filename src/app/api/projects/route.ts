import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const department = searchParams.get("department")
    const semester = searchParams.get("semester")
    const status = searchParams.get("status")

    const filters: any = { status: 'OPEN' }
    // if (status) filters.status = status // if filtering explicitly

    const projects = await prisma.project.findMany({
      where: filters,
      include: {
        owner: { select: { name: true, image: true } },
        requiredSkills: true,
        _count: { select: { applicants: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(projects)
  } catch (err: any) {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, description, requiredSkills } = await req.json()

    if (!title || !description || !requiredSkills) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        ownerId: session.user.id,
        requiredSkills: {
          create: requiredSkills.map((rs: any) => ({
            name: rs.name,
            weight: rs.weight || 1
          }))
        }
      }
    })

    // TRIGGER MATCHING ENGINE (Async in background or await)
    // Finding all users who meet at least some requirements
    const allUsers = await prisma.user.findMany({
      where: { 
        isProfileComplete: true,
        id: { not: session.user.id }
      },
      include: { skills: true }
    })

    const { calculateMatchScore, getSkillIntersection } = await import("@/lib/matching");

    const matchesToCreate = [];
    const skillDetailsToCreate = [];

    for (const user of allUsers) {
      const score = calculateMatchScore(user.skills, requiredSkills);
      if (score >= 50) { // Threshold for suggesting match
        const match = await prisma.match.create({
          data: {
            projectId: project.id,
            userId: user.id,
            score,
            status: "SUGGESTED"
          }
        });
        
        const details = getSkillIntersection(user.skills, requiredSkills);
        for (const d of details) {
          await prisma.matchSkillDetail.create({
            data: {
              matchId: match.id,
              skillName: d.skillName,
              isMatched: d.isMatched,
              importance: d.importance
            }
          });
        }
        
        // Notify the matched user
        await prisma.notification.create({
          data: {
            userId: user.id,
            type: "MATCH_FOUND",
            title: "New Match Found!",
            message: `Your skills match ${score}% with ${project.title}.`,
            link: `/app/projects/${project.id}`
          }
        });
      }
    }

    return NextResponse.json(project)
  } catch (err: any) {
    console.error("Project POST error", err)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

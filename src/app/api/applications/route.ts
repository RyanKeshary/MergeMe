import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET applications for current user, or POST to apply
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { projectId, message } = await req.json()

    if (!projectId) {
      return NextResponse.json({ error: "projectId is required" }, { status: 400 })
    }

    const project = await prisma.project.findUnique({ where: { id: projectId } })
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 })

    // Check existing
    const existing = await prisma.projectApplicant.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: session.user.id
        }
      }
    })

    if (existing) {
      return NextResponse.json({ error: "Already applied" }, { status: 400 })
    }

    const application = await prisma.projectApplicant.create({
      data: {
        projectId,
        userId: session.user.id,
        message: message || null
      }
    })

    // Notify project owner
    await prisma.notification.create({
      data: {
        userId: project.ownerId,
        type: "APPLICATION_RECEIVED",
        title: "New Application",
        message: `${session.user.name} applied to your project: ${project.title}`,
        link: `/app/projects/${project.id}`
      }
    })

    return NextResponse.json(application)
  } catch (err: any) {
    console.error("Apply error:", err)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

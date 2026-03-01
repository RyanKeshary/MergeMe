import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { bio, department, semester, skills, socialLinks, privacyLevel } = body

    // Calculate completeness
    let isComplete = false
    if (bio && department && semester && skills?.length > 0) {
      isComplete = true
    }

    // Update user basic info
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        bio,
        department,
        semester,
        privacyLevel,
        isProfileComplete: isComplete,
      }
    })

    // Upsert skills
    if (skills) {
      // delete existing skills
      await prisma.userSkill.deleteMany({ where: { userId: session.user.id } })
      // create new skills
      await prisma.userSkill.createMany({
        data: skills.map((s: any) => ({
          name: s.name,
          level: s.level,
          category: s.category || "Other",
          userId: session.user.id
        }))
      })
    }

    // Upsert social links
    if (socialLinks) {
      await prisma.socialLink.deleteMany({ where: { userId: session.user.id } })
      await prisma.socialLink.createMany({
        data: socialLinks.map((l: any) => ({
          platform: l.platform,
          url: l.url,
          isVisible: l.isVisible,
          userId: session.user.id
        }))
      })
    }

    return NextResponse.json({ success: true, user: updatedUser })

  } catch (error: any) {
    console.error("Profile update error:", error)
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { targetId, targetType } = await req.json()

    if (!targetId || !targetType) {
      return NextResponse.json({ error: "targetId and targetType are required" }, { status: 400 })
    }

    // Toggle logic
    const existing = await prisma.bookmark.findFirst({
      where: {
        userId: session.user.id,
        targetId,
        targetType
      }
    })

    if (existing) {
      // Remove bookmark
      await prisma.bookmark.delete({ where: { id: existing.id } })
      return NextResponse.json({ bookmarked: false })
    } else {
      // Add bookmark
      await prisma.bookmark.create({
        data: {
          userId: session.user.id,
          targetId,
          targetType
        }
      })
      return NextResponse.json({ bookmarked: true })
    }

  } catch (err: any) {
    console.error("Bookmark error:", err)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

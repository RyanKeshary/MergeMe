import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const notifications = await prisma.notification.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 20
    })

    return NextResponse.json(notifications)
  } catch (err: any) {
    console.error("Notification GET error:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id, markAllRead } = await req.json()

    if (markAllRead) {
      await prisma.notification.updateMany({
        where: { userId: session.user.id, isRead: false },
        data: { isRead: true }
      })
      return NextResponse.json({ success: true })
    }

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    await prisma.notification.update({
      where: { id: id as string, userId: session.user.id },
      data: { isRead: true }
    })

    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error("Notification PUT error:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

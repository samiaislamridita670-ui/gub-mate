import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ message: "লগইন করুন।" }, { status: 401 });
    }

    const conversations = await prisma.conversation.findMany({
      where: {
        members: { some: { userId: session.user.id } },
      },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, name: true, image: true, department: true },
            },
          },
        },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          include: {
            sender: { select: { id: true, name: true } },
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({ success: true, conversations });
  } catch (error) {
    console.error("Chat GET:", error);
    return NextResponse.json({ message: "চ্যাট লোড করা যায়নি।" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ message: "লগইন করুন।" }, { status: 401 });
    }

    const body = await request.json();
    const userId = typeof body.userId === "string" ? body.userId.trim() : "";

    if (!userId || userId === session.user.id) {
      return NextResponse.json({ message: "সঠিক শিক্ষার্থী নির্বাচন করুন।" }, { status: 400 });
    }

    const target = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!target) {
      return NextResponse.json({ message: "শিক্ষার্থী পাওয়া যায়নি।" }, { status: 404 });
    }

    const existing = await prisma.conversation.findFirst({
      where: {
        isGroup: false,
        AND: [
          { members: { some: { userId: session.user.id } } },
          { members: { some: { userId } } },
          { members: { every: { userId: { in: [session.user.id, userId] } } } },
        ],
      },
      include: {
        members: {
          include: {
            user: { select: { id: true, name: true, image: true, department: true } },
          },
        },
      },
    });

    if (existing) {
      return NextResponse.json({ success: true, conversation: existing });
    }

    const conversation = await prisma.conversation.create({
      data: {
        isGroup: false,
        members: {
          create: [
            { userId: session.user.id },
            { userId },
          ],
        },
      },
      include: {
        members: {
          include: {
            user: { select: { id: true, name: true, image: true, department: true } },
          },
        },
      },
    });

    return NextResponse.json({ success: true, conversation }, { status: 201 });
  } catch (error) {
    console.error("Chat POST:", error);
    return NextResponse.json({ message: "নতুন চ্যাট তৈরি করা যায়নি।" }, { status: 500 });
  }
}
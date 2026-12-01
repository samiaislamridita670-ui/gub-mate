import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ conversationId: string }> };

export async function GET(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ message: "লগইন করুন।" }, { status: 401 });
    }

    const { conversationId } = await context.params;

    const membership = await prisma.conversationMember.findUnique({
      where: {
        conversationId_userId: {
          conversationId,
          userId: session.user.id,
        },
      },
    });

    if (!membership) {
      return NextResponse.json({ message: "এই চ্যাট দেখার অনুমতি নেই।" }, { status: 403 });
    }

    const messages = await prisma.message.findMany({
      where: { conversationId },
      include: {
        sender: {
          select: { id: true, name: true, image: true },
        },
      },
      orderBy: { createdAt: "asc" },
      take: 200,
    });

    await prisma.message.updateMany({
      where: {
        conversationId,
        senderId: { not: session.user.id },
        readAt: null,
      },
      data: { readAt: new Date() },
    });

    return NextResponse.json({ success: true, messages });
  } catch (error) {
    console.error("Messages GET:", error);
    return NextResponse.json({ message: "মেসেজ লোড করা যায়নি।" }, { status: 500 });
  }
}

export async function POST(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ message: "লগইন করুন।" }, { status: 401 });
    }

    const { conversationId } = await context.params;

    const membership = await prisma.conversationMember.findUnique({
      where: {
        conversationId_userId: {
          conversationId,
          userId: session.user.id,
        },
      },
    });

    if (!membership) {
      return NextResponse.json({ message: "এই চ্যাটে মেসেজ পাঠানোর অনুমতি নেই।" }, { status: 403 });
    }

    const body = await request.json();
    const content = typeof body.content === "string" ? body.content.trim() : "";

    if (!content) {
      return NextResponse.json({ message: "মেসেজ লিখুন।" }, { status: 400 });
    }

    if (content.length > 5000) {
      return NextResponse.json({ message: "মেসেজ ৫০০০ অক্ষরের মধ্যে রাখুন।" }, { status: 400 });
    }

    const message = await prisma.$transaction(async (tx) => {
      const created = await tx.message.create({
        data: {
          conversationId,
          senderId: session.user.id,
          content,
        },
        include: {
          sender: {
            select: { id: true, name: true, image: true },
          },
        },
      });

      await tx.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() },
      });

      return created;
    });

    return NextResponse.json({ success: true, message }, { status: 201 });
  } catch (error) {
    console.error("Messages POST:", error);
    return NextResponse.json({ message: "মেসেজ পাঠানো যায়নি।" }, { status: 500 });
  }
}
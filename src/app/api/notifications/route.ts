import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user ?? null;
}

// GET: Fetch current user's notifications
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const unreadOnly = searchParams.get("unread") === "true";

    const notifications = await prisma.notification.findMany({
      where: {
        userId: user.id,
        ...(unreadOnly ? { isRead: false } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    const unreadCount = await prisma.notification.count({
      where: { userId: user.id, isRead: false },
    });

    return NextResponse.json({
      notifications,
      unreadCount,
    });
  } catch (error) {
    console.error("Notification GET error:", error);
    return NextResponse.json(
      { error: "নোটিফিকেশন লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

// PATCH: Mark one notification or all notifications as read
export async function PATCH(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const body = await request.json();

    if (body.markAll === true) {
      const result = await prisma.notification.updateMany({
        where: {
          userId: user.id,
          isRead: false,
        },
        data: { isRead: true },
      });

      return NextResponse.json({
        success: true,
        updatedCount: result.count,
      });
    }

    if (typeof body.id !== "string" || !body.id.trim()) {
      return NextResponse.json(
        { error: "সঠিক Notification ID দিন।" },
        { status: 400 }
      );
    }

    const result = await prisma.notification.updateMany({
      where: {
        id: body.id,
        userId: user.id,
      },
      data: { isRead: true },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { error: "নোটিফিকেশন পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Notification PATCH error:", error);
    return NextResponse.json(
      { error: "নোটিফিকেশন আপডেট করা যায়নি।" },
      { status: 500 }
    );
  }
}

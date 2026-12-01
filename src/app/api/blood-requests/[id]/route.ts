import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const ALLOWED_STATUSES = ["OPEN", "FULFILLED", "CANCELLED"];

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();
    const status = body.status;

    if (
      typeof status !== "string" ||
      !ALLOWED_STATUSES.includes(status)
    ) {
      return NextResponse.json(
        { error: "সঠিক Request Status নির্বাচন করুন।" },
        { status: 400 }
      );
    }

    const existingRequest = await prisma.bloodRequest.findFirst({
      where: {
        id,
        requesterId: session.user.id,
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (!existingRequest) {
      return NextResponse.json(
        { error: "আপনার Request পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (existingRequest.status !== "OPEN") {
      return NextResponse.json(
        { error: "এই Request ইতোমধ্যে বন্ধ হয়েছে।" },
        { status: 409 }
      );
    }

    const updatedRequest = await prisma.bloodRequest.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({
      success: true,
      message: "Blood Request Status আপডেট হয়েছে।",
      request: updatedRequest,
    });
  } catch (error) {
    console.error("Blood request PATCH error:", error);

    return NextResponse.json(
      { error: "Request Status আপডেট করা যায়নি।" },
      { status: 500 }
    );
  }
}
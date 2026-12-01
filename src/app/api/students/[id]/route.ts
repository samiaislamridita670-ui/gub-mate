import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const student = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        image: true,
        studentId: true,
        department: true,
        batch: true,
        bio: true,
        createdAt: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        { message: "শিক্ষার্থী পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    return NextResponse.json({ student });
  } catch (error) {
    console.error("Public student profile error:", error);

    return NextResponse.json(
      { message: "প্রোফাইল লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json(
      { message: "অনুগ্রহ করে লগইন করুন।" },
      { status: 401 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      studentId: true,
      department: true,
      batch: true,
      phone: true,
      bio: true,
    },
  });

  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json(
      { message: "অনুগ্রহ করে লগইন করুন।" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const studentId = String(body.studentId ?? "").trim();
    const department = String(body.department ?? "").trim();
    const batch = String(body.batch ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const bio = String(body.bio ?? "").trim();

    if (studentId.length > 50 || department.length > 100 ||
        batch.length > 50 || phone.length > 20 || bio.length > 500) {
      return NextResponse.json(
        { message: "কোনো একটি তথ্য নির্ধারিত সীমার চেয়ে বড়।" },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        studentId: studentId || null,
        department: department || null,
        batch: batch || null,
        phone: phone || null,
        bio: bio || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        studentId: true,
        department: true,
        batch: true,
        phone: true,
        bio: true,
      },
    });

    return NextResponse.json({
      message: "প্রোফাইল সফলভাবে আপডেট হয়েছে।",
      user,
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { message: "এই Student ID ইতিমধ্যে ব্যবহৃত হয়েছে।" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "প্রোফাইল আপডেট করা যায়নি। আবার চেষ্টা করুন।" },
      { status: 500 }
    );
  }
}

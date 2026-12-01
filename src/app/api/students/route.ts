import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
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

    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q")?.trim() ?? "";
    const department = searchParams.get("department")?.trim() ?? "";

    const students = await prisma.user.findMany({
      where: {
        AND: [
          {
            id: { not: session.user.id },
          },
          ...(department
            ? [{ department: { equals: department, mode: "insensitive" as const } }]
            : []),
          ...(query
            ? [
                {
                  OR: [
                    { name: { contains: query, mode: "insensitive" as const } },
                    { studentId: { contains: query, mode: "insensitive" as const } },
                    { department: { contains: query, mode: "insensitive" as const } },
                    { batch: { contains: query, mode: "insensitive" as const } },
                  ],
                },
              ]
            : []),
        ],
      },
      select: {
        id: true,
        name: true,
        image: true,
        studentId: true,
        department: true,
        batch: true,
        bio: true,
      },
      orderBy: {
        name: "asc",
      },
      take: 50,
    });

    return NextResponse.json({ students });
  } catch (error) {
    console.error("Student directory error:", error);

    return NextResponse.json(
      { message: "শিক্ষার্থীদের তথ্য লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const BLOOD_GROUPS = [
  "A_POSITIVE", "A_NEGATIVE",
  "B_POSITIVE", "B_NEGATIVE",
  "AB_POSITIVE", "AB_NEGATIVE",
  "O_POSITIVE", "O_NEGATIVE",
];

export async function GET(request: NextRequest) {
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

    const { searchParams } = new URL(request.url);

    const bloodGroup = searchParams.get("bloodGroup");
    const district = searchParams.get("district")?.trim();
    const availableOnly = searchParams.get("available") !== "false";

    if (bloodGroup && !BLOOD_GROUPS.includes(bloodGroup)) {
      return NextResponse.json(
        { error: "সঠিক রক্তের গ্রুপ নির্বাচন করুন।" },
        { status: 400 }
      );
    }

    if (district && district.length > 100) {
      return NextResponse.json(
        { error: "জেলার নাম সর্বোচ্চ ১০০ অক্ষরের হতে পারবে।" },
        { status: 400 }
      );
    }

    const donors = await prisma.bloodDonorProfile.findMany({
      where: {
        ...(bloodGroup ? { bloodGroup: bloodGroup as never } : {}),
        ...(district
          ? { district: { contains: district, mode: "insensitive" as const } }
          : {}),
        ...(availableOnly ? { isAvailable: true } : {}),
      },
      select: {
        id: true,
        bloodGroup: true,
        district: true,
        area: true,
        isAvailable: true,
        lastDonated: true,
        user: {
          select: {
            name: true,
            image: true,
            department: true,
            batch: true,
          },
        },
      },
      orderBy: [
        { isAvailable: "desc" },
        { createdAt: "desc" },
      ],
      take: 50,
    });

    return NextResponse.json({
      donors,
      total: donors.length,
    });
  } catch (error) {
    console.error("Blood donor directory error:", error);

    return NextResponse.json(
      { error: "Donor Directory লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const BLOOD_GROUPS = [
  "A_POSITIVE",
  "A_NEGATIVE",
  "B_POSITIVE",
  "B_NEGATIVE",
  "AB_POSITIVE",
  "AB_NEGATIVE",
  "O_POSITIVE",
  "O_NEGATIVE",
] as const;

type BloodGroup = (typeof BLOOD_GROUPS)[number];

async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user ?? null;
}

// GET: Get the logged-in student's donor profile.
export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const profile = await prisma.bloodDonorProfile.findUnique({
      where: { userId: user.id },
    });

    return NextResponse.json({ profile });
  } catch (error) {
    console.error("Blood donor profile GET error:", error);

    return NextResponse.json(
      { error: "Donor Profile লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

// POST: Register or update the logged-in student's donor profile.
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const bloodGroup = body.bloodGroup as BloodGroup;
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const district =
      typeof body.district === "string" ? body.district.trim() : "";
    const area =
      typeof body.area === "string" ? body.area.trim() : "";
    const isAvailable = body.isAvailable !== false;

    if (!BLOOD_GROUPS.includes(bloodGroup)) {
      return NextResponse.json(
        { error: "সঠিক রক্তের গ্রুপ নির্বাচন করুন।" },
        { status: 400 }
      );
    }

    if (phone.length < 7 || phone.length > 20) {
      return NextResponse.json(
        { error: "সঠিক ফোন নম্বর দিন।" },
        { status: 400 }
      );
    }

    if (district.length < 2 || district.length > 100) {
      return NextResponse.json(
        { error: "সঠিক জেলার নাম দিন।" },
        { status: 400 }
      );
    }

    if (area.length > 150) {
      return NextResponse.json(
        { error: "এলাকার নাম সর্বোচ্চ ১৫০ অক্ষরের হতে পারবে।" },
        { status: 400 }
      );
    }

    let lastDonated: Date | null = null;

    if (body.lastDonated) {
      lastDonated = new Date(body.lastDonated);

      if (Number.isNaN(lastDonated.getTime())) {
        return NextResponse.json(
          { error: "সর্বশেষ রক্তদানের তারিখ সঠিক নয়।" },
          { status: 400 }
        );
      }

      if (lastDonated.getTime() > Date.now()) {
        return NextResponse.json(
          { error: "ভবিষ্যতের তারিখ দেওয়া যাবে না।" },
          { status: 400 }
        );
      }
    }

    const profile = await prisma.bloodDonorProfile.upsert({
      where: { userId: user.id },
      create: {
        userId: user.id,
        bloodGroup,
        phone,
        district,
        area: area || null,
        isAvailable,
        lastDonated,
      },
      update: {
        bloodGroup,
        phone,
        district,
        area: area || null,
        isAvailable,
        lastDonated,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "আপনার Donor Profile সফলভাবে সংরক্ষণ হয়েছে।",
        profile,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Blood donor profile POST error:", error);

    return NextResponse.json(
      { error: "Donor Profile সংরক্ষণ করা যায়নি।" },
      { status: 500 }
    );
  }
}

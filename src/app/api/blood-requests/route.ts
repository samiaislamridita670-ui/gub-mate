import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createNotifications } from "@/lib/notifications";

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

    if (bloodGroup && !BLOOD_GROUPS.includes(bloodGroup)) {
      return NextResponse.json(
        { error: "সঠিক রক্তের গ্রুপ নির্বাচন করুন।" },
        { status: 400 }
      );
    }

    const requests = await prisma.bloodRequest.findMany({
      where: {
        status: "OPEN",
        ...(bloodGroup ? { bloodGroup: bloodGroup as never } : {}),
        ...(district
          ? { district: { contains: district, mode: "insensitive" as const } }
          : {}),
      },
      select: {
        id: true,
        patientName: true,
        bloodGroup: true,
        units: true,
        hospital: true,
        district: true,
        area: true,
        contact: true,
        neededAt: true,
        details: true,
        isUrgent: true,
        status: true,
        createdAt: true,
        requester: {
          select: {
            name: true,
            image: true,
          },
        },
      },
      orderBy: [
        { isUrgent: "desc" },
        { neededAt: "asc" },
      ],
      take: 50,
    });

    return NextResponse.json({
      requests,
      total: requests.length,
    });
  } catch (error) {
    console.error("Blood requests GET error:", error);

    return NextResponse.json(
      { error: "Blood Requests লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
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

    const body = await request.json();

    const patientName =
      typeof body.patientName === "string" ? body.patientName.trim() : "";
    const bloodGroup = body.bloodGroup as string;
    const hospital =
      typeof body.hospital === "string" ? body.hospital.trim() : "";
    const district =
      typeof body.district === "string" ? body.district.trim() : "";
    const area =
      typeof body.area === "string" ? body.area.trim() : "";
    const contact =
      typeof body.contact === "string" ? body.contact.trim() : "";
    const details =
      typeof body.details === "string" ? body.details.trim() : "";
    const units = Number(body.units);
    const neededAt = new Date(body.neededAt);
    const isUrgent = body.isUrgent === true;

    if (patientName.length < 2 || patientName.length > 100) {
      return NextResponse.json(
        { error: "রোগীর নাম ২ থেকে ১০০ অক্ষরের মধ্যে দিন।" },
        { status: 400 }
      );
    }

    if (!BLOOD_GROUPS.includes(bloodGroup)) {
      return NextResponse.json(
        { error: "সঠিক রক্তের গ্রুপ নির্বাচন করুন।" },
        { status: 400 }
      );
    }

    if (!Number.isInteger(units) || units < 1 || units > 20) {
      return NextResponse.json(
        { error: "রক্তের ব্যাগের সংখ্যা ১ থেকে ২০-এর মধ্যে দিন।" },
        { status: 400 }
      );
    }

    if (hospital.length < 2 || hospital.length > 150) {
      return NextResponse.json(
        { error: "সঠিক হাসপাতালের নাম দিন।" },
        { status: 400 }
      );
    }

    if (district.length < 2 || district.length > 100) {
      return NextResponse.json(
        { error: "সঠিক জেলার নাম দিন।" },
        { status: 400 }
      );
    }

    if (area.length > 150 || contact.length < 7 || contact.length > 20) {
      return NextResponse.json(
        { error: "সঠিক এলাকা ও যোগাযোগ নম্বর দিন।" },
        { status: 400 }
      );
    }

    if (details.length > 1000 || Number.isNaN(neededAt.getTime())) {
      return NextResponse.json(
        { error: "বিস্তারিত তথ্য বা প্রয়োজনের তারিখ সঠিক নয়।" },
        { status: 400 }
      );
    }

    if (neededAt.getTime() <= Date.now()) {
      return NextResponse.json(
        { error: "ভবিষ্যতের প্রয়োজনের তারিখ ও সময় নির্বাচন করুন।" },
        { status: 400 }
      );
    }

    const bloodRequest = await prisma.bloodRequest.create({
      data: {
        requesterId: session.user.id,
        patientName,
        bloodGroup: bloodGroup as never,
        units,
        hospital,
        district,
        area: area || null,
        contact,
        neededAt,
        details: details || null,
        isUrgent,
      },
    });

    // Notify matching available donors.
    const matchingDonors = await prisma.bloodDonorProfile.findMany({
      where: {
        bloodGroup: bloodGroup as never,
        district: { contains: district, mode: "insensitive" },
        isAvailable: true,
        userId: { not: session.user.id },
      },
      select: { userId: true },
    });

    if (matchingDonors.length > 0) {
      try {
        await createNotifications(
          matchingDonors.map((donor) => donor.userId),
          {
            title: isUrgent ? "জরুরি রক্তের প্রয়োজন!" : "নতুন রক্তের অনুরোধ",
            message: `${district} জেলায় ${bloodGroup.replace("_", " ")} রক্ত প্রয়োজন।`,
            link: "/blood-donation",
          }
        );
      } catch (notificationError) {
        console.error("Donor notification error:", notificationError);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "রক্তের অনুরোধ সফলভাবে পোস্ট হয়েছে।",
        request: bloodRequest,
        notifiedDonors: matchingDonors.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Blood request POST error:", error);

    return NextResponse.json(
      { error: "Blood Request পোস্ট করা যায়নি।" },
      { status: 500 }
    );
  }
}

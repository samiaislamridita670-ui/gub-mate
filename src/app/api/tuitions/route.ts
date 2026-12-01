import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const params = new URL(request.url).searchParams;
    const search = params.get("search");
    const subject = params.get("subject");
    const location = params.get("location");
    const maxFee = params.get("maxFee");

    const listings = await prisma.tuitionListing.findMany({
      where: {
        isAvailable: true,
        ...(subject ? { subject: { contains: subject, mode: "insensitive" } } : {}),
        ...(location ? { location: { contains: location, mode: "insensitive" } } : {}),
        ...(maxFee && !Number.isNaN(Number(maxFee))
          ? { monthlyFee: { lte: Number(maxFee) } }
          : {}),
        ...(search ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { subject: { contains: search, mode: "insensitive" } },
            { classLevel: { contains: search, mode: "insensitive" } },
            { location: { contains: search, mode: "insensitive" } },
          ],
        } : {}),
      },
      include: {
        tutor: {
          select: { id: true, name: true, image: true, department: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, listings });
  } catch (error) {
    console.error("Tuition GET:", error);
    return NextResponse.json({ success: false, message: "টিউশনি পোস্ট লোড করা যায়নি।" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });
    }

    const body = await request.json();
    const required = ["title", "subject", "classLevel", "medium", "location", "description", "phone"];
    for (const field of required) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return NextResponse.json({ success: false, message: `${field} সঠিকভাবে পূরণ করুন।` }, { status: 400 });
      }
    }

    const monthlyFee = Number(body.monthlyFee);
    if (!Number.isInteger(monthlyFee) || monthlyFee < 0 || monthlyFee > 10000000) {
      return NextResponse.json({ success: false, message: "মাসিক বেতন সঠিকভাবে দিন।" }, { status: 400 });
    }

    const limits: Record<string, number> = {
      title: 150, subject: 100, classLevel: 100, medium: 50,
      location: 150, description: 5000, phone: 30,
    };
    for (const [field, max] of Object.entries(limits)) {
      if (body[field].trim().length > max) {
        return NextResponse.json({ success: false, message: `${field} অনেক বড় হয়েছে।` }, { status: 400 });
      }
    }

    const listing = await prisma.tuitionListing.create({
      data: {
        tutorId: session.user.id,
        title: body.title.trim(),
        subject: body.subject.trim(),
        classLevel: body.classLevel.trim(),
        medium: body.medium.trim(),
        location: body.location.trim(),
        area: typeof body.area === "string" ? body.area.trim().slice(0, 150) || null : null,
        monthlyFee,
        schedule: typeof body.schedule === "string" ? body.schedule.trim().slice(0, 200) || null : null,
        description: body.description.trim(),
        phone: body.phone.trim(),
      },
    });

    return NextResponse.json({ success: true, listing }, { status: 201 });
  } catch (error) {
    console.error("Tuition POST:", error);
    return NextResponse.json({ success: false, message: "টিউশনি পোস্ট তৈরি করা যায়নি।" }, { status: 500 });
  }
}
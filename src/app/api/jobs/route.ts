import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const params = new URL(request.url).searchParams;
    const search = params.get("search");
    const type = params.get("type");
    const location = params.get("location");

    const listings = await prisma.jobListing.findMany({
      where: {
        isActive: true,
        ...(type ? { type } : {}),
        ...(location ? { location: { contains: location, mode: "insensitive" } } : {}),
        ...(search ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { company: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        } : {}),
      },
      include: {
        user: {
          select: { id: true, name: true, image: true, department: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, listings });
  } catch (error) {
    console.error("Jobs GET:", error);
    return NextResponse.json({ success: false, message: "চাকরির পোস্ট লোড করা যায়নি।" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });
    }

    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const type = typeof body.type === "string" ? body.type.trim().toUpperCase() : "";
    const employmentType = typeof body.employmentType === "string" ? body.employmentType.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    const salary = typeof body.salary === "string" ? body.salary.trim() : null;
    const applicationUrl = typeof body.applicationUrl === "string" ? body.applicationUrl.trim() : null;
    const contactEmail = typeof body.contactEmail === "string" ? body.contactEmail.trim() : null;

    if (!title || !company || !description || !location ||
        !["JOB", "INTERNSHIP"].includes(type) || !employmentType) {
      return NextResponse.json({ success: false, message: "প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।" }, { status: 400 });
    }

    if (title.length > 150 || company.length > 120 || description.length > 5000 ||
        location.length > 150 || employmentType.length > 50 ||
        (salary && salary.length > 100) ||
        (applicationUrl && applicationUrl.length > 500) ||
        (contactEmail && contactEmail.length > 254)) {
      return NextResponse.json({ success: false, message: "কোনো তথ্য নির্ধারিত সীমা অতিক্রম করেছে।" }, { status: 400 });
    }

    if (applicationUrl) {
      try {
        const url = new URL(applicationUrl);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        return NextResponse.json({ success: false, message: "আবেদনের লিংক সঠিক URL হতে হবে।" }, { status: 400 });
      }
    }

    if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return NextResponse.json({ success: false, message: "ইমেইল ঠিকানা সঠিক নয়।" }, { status: 400 });
    }

    let deadline: Date | null = null;
    if (body.deadline) {
      deadline = new Date(body.deadline);
      if (Number.isNaN(deadline.getTime())) {
        return NextResponse.json({ success: false, message: "আবেদনের শেষ তারিখ সঠিক নয়।" }, { status: 400 });
      }
    }

    const listing = await prisma.jobListing.create({
      data: {
        userId: session.user.id,
        title, company, description, type, employmentType, location,
        salary: salary || null,
        applicationUrl: applicationUrl || null,
        contactEmail: contactEmail || null,
        deadline,
      },
    });

    return NextResponse.json({ success: true, listing }, { status: 201 });
  } catch (error) {
    console.error("Jobs POST:", error);
    return NextResponse.json({ success: false, message: "পোস্ট তৈরি করা যায়নি।" }, { status: 500 });
  }
}
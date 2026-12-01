import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const location = searchParams.get("location");

    const listings = await prisma.lostFoundListing.findMany({
      where: {
        isResolved: false,
        ...(type ? { type } : {}),
        ...(category ? { category: { contains: category, mode: "insensitive" as const } } : {}),
        ...(location ? { location: { contains: location, mode: "insensitive" as const } } : {}),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
            department: true,
            studentId: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, listings });
  } catch (error) {
    console.error("Lost & Found GET error:", error);
    return NextResponse.json(
      { success: false, message: "পোস্টগুলো লোড করা যায়নি।" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "পোস্ট করতে লগইন করুন।" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const type = typeof body.type === "string" ? body.type.trim().toUpperCase() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    const image = typeof body.image === "string" ? body.image.trim() : null;

    if (!title || !description || !category || !location || !contact) {
      return NextResponse.json(
        { success: false, message: "সব প্রয়োজনীয় তথ্য পূরণ করুন।" },
        { status: 400 }
      );
    }

    if (!["LOST", "FOUND"].includes(type)) {
      return NextResponse.json(
        { success: false, message: "পোস্টের ধরন সঠিক নয়।" },
        { status: 400 }
      );
    }

    if (
      title.length > 120 ||
      description.length > 3000 ||
      category.length > 80 ||
      location.length > 150 ||
      contact.length > 40 ||
      (image && image.length > 2000)
    ) {
      return NextResponse.json(
        { success: false, message: "কোনো একটি তথ্য নির্ধারিত সীমার চেয়ে বড়।" },
        { status: 400 }
      );
    }

    const listing = await prisma.lostFoundListing.create({
      data: {
        userId: session.user.id,
        title,
        description,
        type,
        category,
        location,
        contact,
        image: image || null,
      },
    });

    return NextResponse.json(
      { success: true, message: "পোস্ট সফলভাবে প্রকাশিত হয়েছে।", listing },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lost & Found POST error:", error);
    return NextResponse.json(
      { success: false, message: "পোস্ট তৈরি করা যায়নি।" },
      { status: 500 }
    );
  }
}
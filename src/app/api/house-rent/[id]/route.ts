import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "অনুগ্রহ করে লগইন করুন।" }, { status: 401 });
    }

    const { id } = await context.params;
    const body = await request.json();

    const existing = await prisma.houseRentListing.findFirst({
      where: { id, ownerId: session.user.id },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "আপনার বিজ্ঞাপন পাওয়া যায়নি।" }, { status: 404 });
    }

    const data: Record<string, unknown> = {};

    if (body.title !== undefined) {
      if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 150) {
        return NextResponse.json({ error: "সঠিক শিরোনাম লিখুন।" }, { status: 400 });
      }
      data.title = body.title.trim();
    }

    if (body.description !== undefined) {
      if (typeof body.description !== "string" || !body.description.trim() || body.description.trim().length > 3000) {
        return NextResponse.json({ error: "সঠিক বিবরণ লিখুন।" }, { status: 400 });
      }
      data.description = body.description.trim();
    }

    if (body.rent !== undefined) {
      const rent = Number(body.rent);
      if (!Number.isInteger(rent) || rent < 1 || rent > 10000000) {
        return NextResponse.json({ error: "সঠিক ভাড়ার পরিমাণ লিখুন।" }, { status: 400 });
      }
      data.rent = rent;
    }

    if (body.propertyType !== undefined) {
      const allowed = ["FLAT", "ROOM", "SUBLET", "HOSTEL", "MESS"];
      if (typeof body.propertyType !== "string" || !allowed.includes(body.propertyType)) {
        return NextResponse.json({ error: "সঠিক Property Type নির্বাচন করুন।" }, { status: 400 });
      }
      data.propertyType = body.propertyType;
    }

    for (const field of ["district", "area", "phone"] as const) {
      if (body[field] !== undefined) {
        if (typeof body[field] !== "string" || !body[field].trim()) {
          return NextResponse.json({ error: "জেলা, এলাকা ও ফোন নম্বর সঠিকভাবে দিন।" }, { status: 400 });
        }
        data[field] = body[field].trim();
      }
    }

    if (body.phone !== undefined && !/^01[3-9]\d{8}$/.test(String(data.phone))) {
      return NextResponse.json({ error: "সঠিক ১১ ডিজিটের ফোন নম্বর দিন।" }, { status: 400 });
    }

    for (const field of ["bedrooms", "bathrooms"] as const) {
      if (body[field] !== undefined) {
        const value = Number(body[field]);
        if (!Number.isInteger(value) || value < 0 || value > 30) {
          return NextResponse.json({ error: "Bedroom ও Bathroom সংখ্যা সঠিক দিন।" }, { status: 400 });
        }
        data[field] = value;
      }
    }

    for (const field of ["address", "image"] as const) {
      if (body[field] !== undefined) {
        if (body[field] !== null && typeof body[field] !== "string") {
          return NextResponse.json({ error: "সঠিক Address বা Image দিন।" }, { status: 400 });
        }
        const value = typeof body[field] === "string" ? body[field].trim() : "";
        if (value.length > (field === "address" ? 250 : 2000)) {
          return NextResponse.json({ error: "তথ্যের দৈর্ঘ্য অনেক বেশি।" }, { status: 400 });
        }
        data[field] = value || null;
      }
    }

    if (body.isAvailable !== undefined) {
      if (typeof body.isAvailable !== "boolean") {
        return NextResponse.json({ error: "সঠিক Availability Status দিন।" }, { status: 400 });
      }
      data.isAvailable = body.isAvailable;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: "আপডেট করার তথ্য পাওয়া যায়নি।" }, { status: 400 });
    }

    const listing = await prisma.houseRentListing.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      success: true,
      message: "বিজ্ঞাপন সফলভাবে আপডেট হয়েছে।",
      listing,
    });
  } catch (error) {
    console.error("House Rent PATCH error:", error);
    return NextResponse.json({ error: "বিজ্ঞাপন আপডেট করা যায়নি।" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "অনুগ্রহ করে লগইন করুন।" }, { status: 401 });
    }

    const { id } = await context.params;

    const result = await prisma.houseRentListing.deleteMany({
      where: { id, ownerId: session.user.id },
    });

    if (result.count === 0) {
      return NextResponse.json({ error: "আপনার বিজ্ঞাপন পাওয়া যায়নি।" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "বিজ্ঞাপন সফলভাবে মুছে ফেলা হয়েছে।",
    });
  } catch (error) {
    console.error("House Rent DELETE error:", error);
    return NextResponse.json({ error: "বিজ্ঞাপন মুছে ফেলা যায়নি।" }, { status: 500 });
  }
}
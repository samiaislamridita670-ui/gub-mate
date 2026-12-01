import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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

    const searchParams = request.nextUrl.searchParams;
    const district = searchParams.get("district")?.trim();
    const area = searchParams.get("area")?.trim();
    const propertyType = searchParams.get("propertyType")?.trim();
    const maxRentValue = searchParams.get("maxRent");
    const maxRent = maxRentValue ? Number(maxRentValue) : null;

    if (maxRent !== null && (!Number.isFinite(maxRent) || maxRent < 0)) {
      return NextResponse.json(
        { error: "সঠিক সর্বোচ্চ ভাড়া লিখুন।" },
        { status: 400 }
      );
    }

    const listings = await prisma.houseRentListing.findMany({
      where: {
        isAvailable: true,
        ...(district ? { district: { contains: district, mode: "insensitive" } } : {}),
        ...(area ? { area: { contains: area, mode: "insensitive" } } : {}),
        ...(propertyType ? { propertyType } : {}),
        ...(maxRent !== null ? { rent: { lte: maxRent } } : {}),
      },
      select: {
        id: true,
        title: true,
        description: true,
        propertyType: true,
        rent: true,
        bedrooms: true,
        bathrooms: true,
        district: true,
        area: true,
        address: true,
        phone: true,
        image: true,
        isAvailable: true,
        createdAt: true,
        owner: {
          select: {
            id: true,
            name: true,
            image: true,
            department: true,
            batch: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json({ listings });
  } catch (error) {
    console.error("House Rent GET error:", error);
    return NextResponse.json(
      { error: "বাসা ভাড়ার তথ্য লোড করা যায়নি।" },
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
        { error: "বিজ্ঞাপন পোস্ট করতে লগইন করুন।" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const propertyType = typeof body.propertyType === "string" ? body.propertyType.trim() : "";
    const district = typeof body.district === "string" ? body.district.trim() : "";
    const area = typeof body.area === "string" ? body.area.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const image = typeof body.image === "string" ? body.image.trim() : "";
    const rent = Number(body.rent);
    const bedrooms = Number(body.bedrooms ?? 1);
    const bathrooms = Number(body.bathrooms ?? 1);

    const allowedTypes = ["FLAT", "ROOM", "SUBLET", "HOSTEL", "MESS"];

    if (
      !title || title.length > 150 ||
      !description || description.length > 3000 ||
      !allowedTypes.includes(propertyType) ||
      !Number.isInteger(rent) || rent < 1 || rent > 10000000 ||
      !Number.isInteger(bedrooms) || bedrooms < 0 || bedrooms > 30 ||
      !Number.isInteger(bathrooms) || bathrooms < 0 || bathrooms > 30 ||
      !district || district.length > 100 ||
      !area || area.length > 150 ||
      address.length > 250 ||
      !/^01[3-9]\d{8}$/.test(phone) ||
      image.length > 2000
    ) {
      return NextResponse.json(
        { error: "তথ্যগুলো সঠিকভাবে পূরণ করুন। ফোন নম্বর ১১ ডিজিটের হতে হবে।" },
        { status: 400 }
      );
    }

    const listing = await prisma.houseRentListing.create({
      data: {
        ownerId: session.user.id,
        title,
        description,
        propertyType,
        rent,
        bedrooms,
        bathrooms,
        district,
        area,
        address: address || null,
        phone,
        image: image || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "বাসা ভাড়ার বিজ্ঞাপন সফলভাবে পোস্ট হয়েছে।",
        listing,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("House Rent POST error:", error);
    return NextResponse.json(
      { error: "বিজ্ঞাপন পোস্ট করা যায়নি।" },
      { status: 500 }
    );
  }
}
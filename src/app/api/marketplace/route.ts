import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const params = new URL(request.url).searchParams;
    const category = params.get("category");
    const search = params.get("search");
    const maxPrice = Number(params.get("maxPrice"));

    const listings = await prisma.marketplaceListing.findMany({
      where: {
        isAvailable: true,
        ...(category ? { category } : {}),
        ...(search ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        } : {}),
        ...(params.get("maxPrice") && Number.isFinite(maxPrice) && maxPrice >= 0
          ? { price: { lte: maxPrice } }
          : {}),
      },
      include: {
        seller: {
          select: { id: true, name: true, image: true, department: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, listings });
  } catch (error) {
    console.error("Marketplace GET:", error);
    return NextResponse.json({ success: false, message: "পণ্য লোড করা যায়নি।" }, { status: 500 });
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
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const condition = typeof body.condition === "string" ? body.condition.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    const price = Number(body.price);
    const image = typeof body.image === "string" ? body.image.trim() : null;

    if (!title || !description || !category || !condition || !location || !contact ||
        !Number.isInteger(price) || price < 0) {
      return NextResponse.json({ success: false, message: "সব তথ্য সঠিকভাবে পূরণ করুন।" }, { status: 400 });
    }

    if (title.length > 120 || description.length > 3000 || category.length > 80 ||
        condition.length > 40 || location.length > 150 || contact.length > 40 ||
        (image && image.length > 2000)) {
      return NextResponse.json({ success: false, message: "কোনো তথ্য নির্ধারিত সীমা অতিক্রম করেছে।" }, { status: 400 });
    }

    const listing = await prisma.marketplaceListing.create({
      data: {
        sellerId: session.user.id,
        title, description, category, condition, location, contact,
        price, image: image || null,
      },
    });

    return NextResponse.json({ success: true, listing }, { status: 201 });
  } catch (error) {
    console.error("Marketplace POST:", error);
    return NextResponse.json({ success: false, message: "পণ্য পোস্ট করা যায়নি।" }, { status: 500 });
  }
}
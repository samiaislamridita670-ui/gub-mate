import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const params = new URL(request.url).searchParams;
    const search = params.get("search");
    const category = params.get("category");

    const listings = await prisma.skillListing.findMany({
      where: {
        isAvailable: true,
        ...(category ? { category: { contains: category, mode: "insensitive" } } : {}),
        ...(search ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { category: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
            { skills: { contains: search, mode: "insensitive" } },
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
    console.error("Skills GET:", error);
    return NextResponse.json({ success: false, message: "সার্ভিস লোড করা যায়নি।" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });
    }

    const body = await request.json();
    const fields = ["title", "category", "description", "skills", "contact"];

    for (const field of fields) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return NextResponse.json({ success: false, message: `${field} সঠিকভাবে পূরণ করুন।` }, { status: 400 });
      }
    }

    const limits: Record<string, number> = {
      title: 150, category: 80, description: 5000, skills: 500, contact: 100,
    };

    for (const [field, max] of Object.entries(limits)) {
      if (body[field].trim().length > max) {
        return NextResponse.json({ success: false, message: `${field} অনেক বড় হয়েছে।` }, { status: 400 });
      }
    }

    const price = body.price === "" || body.price === null || body.price === undefined
      ? null : Number(body.price);

    if (price !== null && (!Number.isInteger(price) || price < 0 || price > 100000000)) {
      return NextResponse.json({ success: false, message: "সার্ভিসের মূল্য সঠিক নয়।" }, { status: 400 });
    }

    const portfolio = typeof body.portfolio === "string" ? body.portfolio.trim() : "";
    if (portfolio) {
      try {
        const url = new URL(portfolio);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        return NextResponse.json({ success: false, message: "Portfolio URL সঠিক নয়।" }, { status: 400 });
      }
    }

    const listing = await prisma.skillListing.create({
      data: {
        userId: session.user.id,
        title: body.title.trim(),
        category: body.category.trim(),
        description: body.description.trim(),
        skills: body.skills.trim(),
        price,
        experience: typeof body.experience === "string" ? body.experience.trim().slice(0, 100) || null : null,
        portfolio: portfolio || null,
        contact: body.contact.trim(),
      },
    });

    return NextResponse.json({ success: true, listing }, { status: 201 });
  } catch (error) {
    console.error("Skills POST:", error);
    return NextResponse.json({ success: false, message: "সার্ভিস প্রকাশ করা যায়নি।" }, { status: 500 });
  }
}
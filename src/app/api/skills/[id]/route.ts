import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });

    const { id } = await context.params;
    const existing = await prisma.skillListing.findUnique({ where: { id } });

    if (!existing) return NextResponse.json({ success: false, message: "সার্ভিস পাওয়া যায়নি।" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });

    const body = await request.json();
    const data: {
      title?: string;
      category?: string;
      description?: string;
      skills?: string;
      price?: number | null;
      experience?: string | null;
      portfolio?: string | null;
      contact?: string;
      isAvailable?: boolean;
    } = {};

    for (const key of ["title", "category", "description", "skills", "contact"] as const) {
      if (body[key] !== undefined) {
        if (typeof body[key] !== "string" || !body[key].trim()) {
          return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        }
        data[key] = body[key].trim();
      }
    }

    for (const key of ["experience", "portfolio"] as const) {
      if (body[key] !== undefined) {
        if (body[key] !== null && typeof body[key] !== "string") {
          return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        }
        data[key] = body[key]?.trim() || null;
      }
    }

    if (body.price !== undefined) {
      const price = body.price === null || body.price === "" ? null : Number(body.price);
      if (price !== null && (!Number.isInteger(price) || price < 0 || price > 100000000)) {
        return NextResponse.json({ success: false, message: "মূল্য সঠিক নয়।" }, { status: 400 });
      }
      data.price = price;
    }

    if (body.isAvailable !== undefined) {
      if (typeof body.isAvailable !== "boolean") {
        return NextResponse.json({ success: false, message: "Status সঠিক নয়।" }, { status: 400 });
      }
      data.isAvailable = body.isAvailable;
    }

    if (!Object.keys(data).length) {
      return NextResponse.json({ success: false, message: "পরিবর্তনের তথ্য দেওয়া হয়নি।" }, { status: 400 });
    }

    const listing = await prisma.skillListing.update({ where: { id }, data });
    return NextResponse.json({ success: true, listing });
  } catch (error) {
    console.error("Skills PATCH:", error);
    return NextResponse.json({ success: false, message: "আপডেট করা যায়নি।" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });

    const { id } = await context.params;
    const existing = await prisma.skillListing.findUnique({ where: { id } });

    if (!existing) return NextResponse.json({ success: false, message: "সার্ভিস পাওয়া যায়নি।" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });

    await prisma.skillListing.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "সার্ভিস ডিলিট হয়েছে।" });
  } catch (error) {
    console.error("Skills DELETE:", error);
    return NextResponse.json({ success: false, message: "ডিলিট করা যায়নি।" }, { status: 500 });
  }
}
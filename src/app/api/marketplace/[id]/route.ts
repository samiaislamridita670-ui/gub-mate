import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await prisma.marketplaceListing.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ success: false, message: "পণ্য পাওয়া যায়নি।" }, { status: 404 });
    }
    if (existing.sellerId !== session.user.id) {
      return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });
    }

    const body = await request.json();
    const data: {
      title?: string;
      description?: string;
      category?: string;
      condition?: string;
      location?: string;
      contact?: string;
      price?: number;
      image?: string | null;
      isAvailable?: boolean;
    } = {};

    for (const key of ["title", "description", "category", "condition", "location", "contact"] as const) {
      if (body[key] !== undefined) {
        if (typeof body[key] !== "string" || !body[key].trim()) {
          return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        }
        (data as Record<string, unknown>)[key] = body[key].trim();
      }
    }

    if (body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isInteger(price) || price < 0) {
        return NextResponse.json({ success: false, message: "দাম সঠিক নয়।" }, { status: 400 });
      }
      data.price = price;
    }

    if (body.image !== undefined) {
      if (body.image !== null && (typeof body.image !== "string" || body.image.length > 2000)) {
        return NextResponse.json({ success: false, message: "ছবির তথ্য সঠিক নয়।" }, { status: 400 });
      }
      data.image = body.image;
    }

    if (body.isAvailable !== undefined) {
      if (typeof body.isAvailable !== "boolean") {
        return NextResponse.json({ success: false, message: "স্ট্যাটাস সঠিক নয়।" }, { status: 400 });
      }
      data.isAvailable = body.isAvailable;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ success: false, message: "কোনো পরিবর্তন দেওয়া হয়নি।" }, { status: 400 });
    }

    const listing = await prisma.marketplaceListing.update({ where: { id }, data });
    return NextResponse.json({ success: true, listing });
  } catch (error) {
    console.error("Marketplace PATCH:", error);
    return NextResponse.json({ success: false, message: "আপডেট করা যায়নি।" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await prisma.marketplaceListing.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ success: false, message: "পণ্য পাওয়া যায়নি।" }, { status: 404 });
    }
    if (existing.sellerId !== session.user.id) {
      return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });
    }

    await prisma.marketplaceListing.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "পোস্ট ডিলিট হয়েছে।" });
  } catch (error) {
    console.error("Marketplace DELETE:", error);
    return NextResponse.json({ success: false, message: "ডিলিট করা যায়নি।" }, { status: 500 });
  }
}
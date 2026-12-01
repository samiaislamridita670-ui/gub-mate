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
    const existing = await prisma.tuitionListing.findUnique({ where: { id } });

    if (!existing) return NextResponse.json({ success: false, message: "পোস্ট পাওয়া যায়নি।" }, { status: 404 });
    if (existing.tutorId !== session.user.id) return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });

    const body = await request.json();
    const data: {
      title?: string;
      subject?: string;
      classLevel?: string;
      medium?: string;
      location?: string;
      area?: string | null;
      monthlyFee?: number;
      schedule?: string | null;
      description?: string;
      phone?: string;
      isAvailable?: boolean;
    } = {};

    const textFields = ["title", "subject", "classLevel", "medium", "location", "description", "phone"] as const;
    for (const key of textFields) {
      if (body[key] !== undefined) {
        if (typeof body[key] !== "string" || !body[key].trim()) {
          return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        }
        data[key] = body[key].trim();
      }
    }

    for (const key of ["area", "schedule"] as const) {
      if (body[key] !== undefined) {
        if (body[key] !== null && typeof body[key] !== "string") {
          return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        }
        data[key] = body[key]?.trim() || null;
      }
    }

    if (body.monthlyFee !== undefined) {
      const fee = Number(body.monthlyFee);
      if (!Number.isInteger(fee) || fee < 0 || fee > 10000000) {
        return NextResponse.json({ success: false, message: "মাসিক বেতন সঠিক নয়।" }, { status: 400 });
      }
      data.monthlyFee = fee;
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

    const listing = await prisma.tuitionListing.update({ where: { id }, data });
    return NextResponse.json({ success: true, listing });
  } catch (error) {
    console.error("Tuition PATCH:", error);
    return NextResponse.json({ success: false, message: "আপডেট করা যায়নি।" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });

    const { id } = await context.params;
    const existing = await prisma.tuitionListing.findUnique({ where: { id } });

    if (!existing) return NextResponse.json({ success: false, message: "পোস্ট পাওয়া যায়নি।" }, { status: 404 });
    if (existing.tutorId !== session.user.id) return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });

    await prisma.tuitionListing.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "পোস্ট ডিলিট হয়েছে।" });
  } catch (error) {
    console.error("Tuition DELETE:", error);
    return NextResponse.json({ success: false, message: "ডিলিট করা যায়নি।" }, { status: 500 });
  }
}
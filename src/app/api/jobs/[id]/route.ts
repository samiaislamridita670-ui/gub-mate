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
    const existing = await prisma.jobListing.findUnique({ where: { id } });

    if (!existing) return NextResponse.json({ success: false, message: "পোস্ট পাওয়া যায়নি।" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });

    const body = await request.json();
    const data: {
      title?: string;
      company?: string;
      description?: string;
      type?: string;
      employmentType?: string;
      location?: string;
      salary?: string | null;
      applicationUrl?: string | null;
      contactEmail?: string | null;
      deadline?: Date | null;
      isActive?: boolean;
    } = {};

    for (const key of ["title", "company", "description", "employmentType", "location"] as const) {
      if (body[key] !== undefined) {
        if (typeof body[key] !== "string" || !body[key].trim()) {
          return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        }
        data[key] = body[key].trim();
      }
    }

    if (body.type !== undefined) {
      if (!["JOB", "INTERNSHIP"].includes(body.type)) return NextResponse.json({ success: false, message: "Type সঠিক নয়।" }, { status: 400 });
      data.type = body.type;
    }

    for (const key of ["salary", "applicationUrl", "contactEmail"] as const) {
      if (body[key] !== undefined) {
        if (body[key] !== null && typeof body[key] !== "string") return NextResponse.json({ success: false, message: `${key} সঠিক নয়।` }, { status: 400 });
        data[key] = body[key]?.trim() || null;
      }
    }

    if (body.deadline !== undefined) {
      const date = body.deadline ? new Date(body.deadline) : null;
      if (date && Number.isNaN(date.getTime())) return NextResponse.json({ success: false, message: "তারিখ সঠিক নয়।" }, { status: 400 });
      data.deadline = date;
    }

    if (body.isActive !== undefined) {
      if (typeof body.isActive !== "boolean") return NextResponse.json({ success: false, message: "Status সঠিক নয়।" }, { status: 400 });
      data.isActive = body.isActive;
    }

    if (!Object.keys(data).length) return NextResponse.json({ success: false, message: "পরিবর্তনের তথ্য দেওয়া হয়নি।" }, { status: 400 });

    const listing = await prisma.jobListing.update({ where: { id }, data });
    return NextResponse.json({ success: true, listing });
  } catch (error) {
    console.error("Jobs PATCH:", error);
    return NextResponse.json({ success: false, message: "আপডেট করা যায়নি।" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ success: false, message: "লগইন করুন।" }, { status: 401 });

    const { id } = await context.params;
    const existing = await prisma.jobListing.findUnique({ where: { id } });

    if (!existing) return NextResponse.json({ success: false, message: "পোস্ট পাওয়া যায়নি।" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ success: false, message: "অনুমতি নেই।" }, { status: 403 });

    await prisma.jobListing.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "পোস্ট ডিলিট হয়েছে।" });
  } catch (error) {
    console.error("Jobs DELETE:", error);
    return NextResponse.json({ success: false, message: "ডিলিট করা যায়নি।" }, { status: 500 });
  }
}
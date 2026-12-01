import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Context = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "লগইন করুন।" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const existing = await prisma.lostFoundListing.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "পোস্টটি পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (existing.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, message: "এই পোস্ট পরিবর্তনের অনুমতি নেই।" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const data: {
      title?: string;
      description?: string;
      category?: string;
      location?: string;
      contact?: string;
      image?: string | null;
      isResolved?: boolean;
    } = {};

    if (body.title !== undefined) {
      if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 120) {
        return NextResponse.json({ success: false, message: "শিরোনাম সঠিক নয়।" }, { status: 400 });
      }
      data.title = body.title.trim();
    }

    if (body.description !== undefined) {
      if (typeof body.description !== "string" || !body.description.trim() || body.description.trim().length > 3000) {
        return NextResponse.json({ success: false, message: "বর্ণনা সঠিক নয়।" }, { status: 400 });
      }
      data.description = body.description.trim();
    }

    if (body.category !== undefined) {
      if (typeof body.category !== "string" || !body.category.trim() || body.category.trim().length > 80) {
        return NextResponse.json({ success: false, message: "ক্যাটাগরি সঠিক নয়।" }, { status: 400 });
      }
      data.category = body.category.trim();
    }

    if (body.location !== undefined) {
      if (typeof body.location !== "string" || !body.location.trim() || body.location.trim().length > 150) {
        return NextResponse.json({ success: false, message: "লোকেশন সঠিক নয়।" }, { status: 400 });
      }
      data.location = body.location.trim();
    }

    if (body.contact !== undefined) {
      if (typeof body.contact !== "string" || !body.contact.trim() || body.contact.trim().length > 40) {
        return NextResponse.json({ success: false, message: "যোগাযোগের তথ্য সঠিক নয়।" }, { status: 400 });
      }
      data.contact = body.contact.trim();
    }

    if (body.image !== undefined) {
      if (body.image !== null && (typeof body.image !== "string" || body.image.length > 2000)) {
        return NextResponse.json({ success: false, message: "ছবির তথ্য সঠিক নয়।" }, { status: 400 });
      }
      data.image = body.image;
    }

    if (body.isResolved !== undefined) {
      if (typeof body.isResolved !== "boolean") {
        return NextResponse.json({ success: false, message: "স্ট্যাটাস সঠিক নয়।" }, { status: 400 });
      }
      data.isResolved = body.isResolved;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { success: false, message: "পরিবর্তনের কোনো তথ্য দেওয়া হয়নি।" },
        { status: 400 }
      );
    }

    const listing = await prisma.lostFoundListing.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      success: true,
      message: "পোস্ট আপডেট হয়েছে।",
      listing,
    });
  } catch (error) {
    console.error("Lost & Found PATCH error:", error);
    return NextResponse.json(
      { success: false, message: "পোস্ট আপডেট করা যায়নি।" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "লগইন করুন।" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const existing = await prisma.lostFoundListing.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "পোস্টটি পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (existing.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, message: "এই পোস্ট ডিলিট করার অনুমতি নেই।" },
        { status: 403 }
      );
    }

    await prisma.lostFoundListing.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: "পোস্ট ডিলিট করা হয়েছে।",
    });
  } catch (error) {
    console.error("Lost & Found DELETE error:", error);
    return NextResponse.json(
      { success: false, message: "পোস্ট ডিলিট করা যায়নি।" },
      { status: 500 }
    );
  }
}
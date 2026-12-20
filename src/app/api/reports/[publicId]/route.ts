import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/rate-limit";

const publicIdSchema = z.string().uuid();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ publicId: string }> }
) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    const limit = rateLimit(`report-read:${ip}`, {
      limit: 30,
      windowMs: 15 * 60 * 1000,
    });

    if (!limit.success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const { publicId } = await params;

    if (!publicIdSchema.safeParse(publicId).success) {
      return NextResponse.json(
        { error: "Invalid report ID." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("reports")
      .select("public_id, report_data, created_at")
      .eq("public_id", publicId)
      .eq("is_public", true)
      .maybeSingle();

    if (error) {
      console.error("Report retrieval error:", error);

      return NextResponse.json(
        { error: "Unable to retrieve report." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      publicId: data.public_id,
      report: data.report_data,
      createdAt: data.created_at,
    });
  } catch (error) {
    console.error("Unexpected report API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
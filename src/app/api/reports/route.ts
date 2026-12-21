import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/rate-limit";

const reportSchema = z.object({
  currentSpend: z.number().nonnegative(),
  optimizedSpend: z.number().nonnegative(),
  monthlySavings: z.number().nonnegative(),
  annualSavings: z.number().nonnegative(),
  savingsPercentage: z.number().min(0).max(100),
    modelSavings: z.number().nonnegative().optional(),
  cachingSavings: z.number().nonnegative().optional(),
  batchSavings: z.number().nonnegative().optional(),
  meterlineSavings: z.number().nonnegative().optional(),
  workloads: z.array(
    z.object({
      name: z.string().trim().min(1).max(120),
      provider: z.string().trim().min(1).max(80),
      model: z.string().trim().min(1).max(120),
            currentModel: z.string().max(120).optional(),
      recommendationType: z.enum(["downgrade", "routing", "none"]).optional(),
      modelSavings: z.number().nonnegative().optional(),
      cachingSavings: z.number().nonnegative().optional(),
      batchSavings: z.number().nonnegative().optional(),
      meterlineSavings: z.number().nonnegative().optional(),
      currentSpend: z.number().nonnegative(),
      optimizedSpend: z.number().nonnegative(),
      savings: z.number().nonnegative(),
      explanation: z.string().max(1000),
    })
  ).min(1).max(50),
});

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    const limit = rateLimit(`report-create:${ip}`, {
      limit: 10,
      windowMs: 15 * 60 * 1000,
    });

    if (!limit.success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const contentLength = Number(
      request.headers.get("content-length") ?? 0
    );

    if (contentLength > 32 * 1024) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > 32 * 1024) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    const validation = reportSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid report data." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("reports")
      .insert({
        is_public: true,
        report_data: validation.data,
      })
      .select("public_id")
      .single();

    if (error || !data) {
      console.error("Report save error:", error);

      return NextResponse.json(
        { error: "Unable to save report." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "Report created successfully.",
        publicId: data.public_id,
        reportUrl: `/reports/${data.public_id}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Unexpected report creation error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
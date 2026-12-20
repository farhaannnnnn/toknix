import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/rate-limit";

const MAX_REQUEST_SIZE = 8 * 1024; // 8 KB

const leadSchema = z.object({
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional(),
  role: z.string().trim().max(100).optional(),
  monthlySpendBand: z
    .enum([
      "under_50",
      "50_500",
      "500_1000",
      "1000_5000",
      "5000_plus",
    ])
    .optional(),
  reportId: z.number().int().positive().optional(),
});

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: Request) {
  try {
    // 1. Rate limiting
    const forwardedFor = request.headers.get("x-forwarded-for");

    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const rateLimitResult = rateLimit(ip, {
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!rateLimitResult.success) {
      const retryAfter = Math.ceil(
        (rateLimitResult.resetAt - Date.now()) / 1000
      );

      return NextResponse.json(
        {
          error: "Too many submissions. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
          },
        }
      );
    }

    // 2. Check request size using Content-Length.
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    // 3. Read and validate actual request body size.
    const rawBody = await request.text();

    const bodySize = new TextEncoder().encode(rawBody).length;

    if (bodySize > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    // 4. Parse JSON.
    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    // 5. Validate user input using Zod.
    const result = leadSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid lead information." },
        { status: 400 }
      );
    }

    const {
      email,
      company,
      role,
      monthlySpendBand,
      reportId,
    } = result.data;

    // 6. Save lead to Supabase.
    const { error } = await supabaseAdmin
      .from("leads")
      .insert({
        email,
        company: company || null,
        role: role || null,
        monthly_spend_band: monthlySpendBand || null,
        report_id: reportId || null,
      });

    if (error) {
      console.error("Lead insertion failed:", error.message);

      return NextResponse.json(
        { error: "Unable to save your information." },
        { status: 500 }
      );
    }

    // 7. Send confirmation email through Resend.
    if (resend) {
      const { error: emailError } = await resend.emails.send({
        from: "Toknix <onboarding@resend.dev>",
        to: email,
        subject: "Your Toknix cost optimization request",
        html: `
          <div style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            line-height: 1.6;
          ">
            <h2>Thanks for trying Toknix!</h2>

            <p>We've received your details successfully.</p>

            <p>
              Toknix helps engineering teams understand
              and reduce their LLM infrastructure costs.
            </p>

            <p>
              We'll follow up with more information about
              optimizing your AI workload.
            </p>

            <br />

            <p>
              Best regards,<br />
              <strong>Team Toknix</strong>
            </p>
          </div>
        `,
      });

      if (emailError) {
        // Lead is already saved, so don't fail the submission.
        console.error(
          "Confirmation email failed:",
          emailError.message
        );
      }
    }

    // 8. Return successful response.
    return NextResponse.json(
      {
        message: "Lead saved successfully.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Lead API error:", error);

    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from "next/server";
import { sendEnquiry } from "@/lib/email";
import { isSubmittedTooQuickly, contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rateLimit";
import { site } from "@/content/site";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  const data = await request.json().catch(() => null);
  if (data && typeof data === "object" && typeof data.website === "string" && data.website.trim()) {
    return NextResponse.json({ error: "Please take a moment and try again." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  if (parsed.data.website || isSubmittedTooQuickly(parsed.data.startedAt)) return NextResponse.json({ error: "Please take a moment and try again." }, { status: 400 });
  try {
    await sendEnquiry("[New Contact]", parsed.data);
  } catch {
    console.error("[contact] Shop email delivery failed.");
    return NextResponse.json({ error: `We couldn't send your enquiry right now. Please call ${site.mainPhones.join(" or ")}.` }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}

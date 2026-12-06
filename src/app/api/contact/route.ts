import { NextResponse } from "next/server";

// Simple in-memory rate limiter per IP: max 5 requests per minute
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const limit = 5;

  const record = rateLimitMap.get(ip) || { count: 0, lastReset: now };

  if (now - record.lastReset > windowMs) {
    record.count = 1;
    record.lastReset = now;
    rateLimitMap.set(ip, record);
    return false;
  }

  record.count += 1;
  rateLimitMap.set(ip, record);
  return record.count > limit;
}

// Basic string sanitizer to strip script tags and HTML entities
function sanitize(input: string): string {
  return input
    .replace(/<[^>]*>?/gm, "")
    .trim()
    .substring(0, 2000);
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json({ error: "Message content is required." }, { status: 400 });
    }

    const sanitizedData = {
      name: sanitize(name),
      email: sanitize(email),
      subject: sanitize(subject || "New Inquiry via Portfolio"),
      message: sanitize(message),
      receivedAt: new Date().toISOString(),
      sourceIp: ip,
    };

    // Log the message to server console for deployment audit
    console.log("=== [PORTFOLIO CONTACT FORM SUBMISSION] ===");
    console.log("From:    ", sanitizedData.name, `<${sanitizedData.email}>`);
    console.log("Subject: ", sanitizedData.subject);
    console.log("Message: ", sanitizedData.message);
    console.log("Time:    ", sanitizedData.receivedAt);
    console.log("============================================");

    return NextResponse.json({
      success: true,
      message: "Your message has been received! I will get back to you shortly.",
    });
  } catch (error) {
    console.error("Error in contact API route:", error);
    return NextResponse.json(
      { error: "Failed to process your message. Please try again or email directly." },
      { status: 500 }
    );
  }
}

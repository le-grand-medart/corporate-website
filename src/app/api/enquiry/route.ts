import { NextResponse } from "next/server";

const PRIVATE_EMAIL = process.env.CONTACT_EMAIL || "legrandmedart@gmail.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message, division } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    // Server-side email delivery (email address is never exposed to client UI)
    const res = await fetch(`https://formsubmit.co/ajax/${PRIVATE_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `[LE GRAND MEDART] ${
          division ? `${division} — ` : ""
        }${subject || "New Submission"}`,
        Name: name,
        Email: email,
        Phone: phone || "Not provided",
        Division: division || "General",
        Subject: subject || "General Enquiry",
        Message: message,
        _template: "table",
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { ok: false, error: `Email service error: ${text}` },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to process submission." },
      { status: 500 }
    );
  }
}
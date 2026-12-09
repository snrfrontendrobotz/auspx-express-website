import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactInquiries } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!subject || !name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(contactInquiries)
      .values({ subject, name, email, message })
      .returning({ id: contactInquiries.id });

    return NextResponse.json({ ok: true, id: created?.id ?? null }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

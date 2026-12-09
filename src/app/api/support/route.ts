import crypto from "node:crypto";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { supportTickets } from "@/db/schema";

const TOPIC_LABELS: Record<string, string> = {
  "account-access": "Account & Access",
  "general-enquiry": "General Enquiries",
  technical: "Technical Assistance",
};

function generateReference() {
  return "SUP-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const category = typeof body.topic === "string" ? body.topic.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const details = typeof body.details === "string" ? body.details.trim() : "";

    if (!category || !name || !email || !details) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const reference = generateReference();
    const subject = TOPIC_LABELS[category] ?? category;

    const [created] = await db
      .insert(supportTickets)
      .values({
        reference,
        name,
        email,
        category,
        subject,
        details,
      })
      .returning({ reference: supportTickets.reference });

    return NextResponse.json(
      { ok: true, reference: created?.reference ?? reference },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit support request right now." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const reference = (searchParams.get("reference") ?? "").trim().toUpperCase();

    if (!reference) {
      return NextResponse.json(
        { error: "Reference number is required." },
        { status: 400 }
      );
    }

    const [ticket] = await db
      .select({
        reference: supportTickets.reference,
        topic: supportTickets.subject,
        status: supportTickets.status,
        updatedAt: supportTickets.updatedAt,
      })
      .from(supportTickets)
      .where(eq(supportTickets.reference, reference))
      .limit(1);

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
    }

    return NextResponse.json({ ticket });
  } catch {
    return NextResponse.json(
      { error: "Unable to look up support request right now." },
      { status: 500 }
    );
  }
}

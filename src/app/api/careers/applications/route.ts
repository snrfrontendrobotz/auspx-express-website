import crypto from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { jobApplications } from "@/db/schema";
import { sendAdminApplicationEmail } from "@/lib/email";

function generateReference() {
  return "APP-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const applicantName =
      typeof body.applicantName === "string" ? body.applicantName.trim() : "";
    const applicantEmail =
      typeof body.applicantEmail === "string" ? body.applicantEmail.trim() : "";
    const areaOfInterest =
      typeof body.areaOfInterest === "string" ? body.areaOfInterest.trim() : "";
    const experienceLevel =
      typeof body.experienceLevel === "string" ? body.experienceLevel.trim() : "";
    const workPreference =
      typeof body.workPreference === "string" ? body.workPreference.trim() : "";
    const notes = typeof body.notes === "string" ? body.notes.trim() : null;

    if (
      !applicantName ||
      !applicantEmail ||
      !areaOfInterest ||
      !experienceLevel ||
      !workPreference
    ) {
      return NextResponse.json(
        { error: "All required application fields must be completed." },
        { status: 400 }
      );
    }

    const reference = generateReference();

    const [created] = await db
      .insert(jobApplications)
      .values({
        reference,
        applicantName,
        applicantEmail,
        areaOfInterest,
        experienceLevel,
        workPreference,
        notes,
      })
      .returning({ reference: jobApplications.reference });

    const finalRef = created?.reference ?? reference;

    // Notify admin email(s) if RESEND_API_KEY and ADMIN_NOTIFICATION_EMAIL are configured.
    await sendAdminApplicationEmail({
      reference: finalRef,
      applicantName,
      applicantEmail,
      areaOfInterest,
      experienceLevel,
      workPreference,
    });

    return NextResponse.json(
      { ok: true, reference: finalRef },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to submit career application", error);
    return NextResponse.json(
      { error: "Unable to submit application right now." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const reference = (searchParams.get("reference") ?? "").trim().toUpperCase();

    if (reference) {
      const [application] = await db
        .select()
        .from(jobApplications)
        .where(eq(jobApplications.reference, reference))
        .limit(1);

      if (!application) {
        return NextResponse.json(
          { error: "Application not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({ application });
    }

    const applications = await db
      .select()
      .from(jobApplications)
      .orderBy(desc(jobApplications.createdAt));

    return NextResponse.json({ applications });
  } catch {
    return NextResponse.json(
      { error: "Unable to load applications right now." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = typeof body.id === "number" ? body.id : Number(body.id);
    const status = typeof body.status === "string" ? body.status.trim() : "";

    if (!Number.isInteger(id) || id <= 0 || !status) {
      return NextResponse.json(
        { error: "Valid application id and status are required." },
        { status: 400 }
      );
    }

    const [updated] = await db
      .update(jobApplications)
      .set({ status, updatedAt: new Date() })
      .where(eq(jobApplications.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { error: "Application not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, application: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to update application status." },
      { status: 500 }
    );
  }
}

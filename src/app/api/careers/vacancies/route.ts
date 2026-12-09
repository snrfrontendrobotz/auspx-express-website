import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { vacancies } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "1";

    if (includeAll && !(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const rows = includeAll
      ? await db.select().from(vacancies).orderBy(desc(vacancies.createdAt))
      : await db
          .select()
          .from(vacancies)
          .where(eq(vacancies.published, true))
          .orderBy(desc(vacancies.createdAt));

    return NextResponse.json({ vacancies: rows });
  } catch {
    return NextResponse.json(
      { error: "Unable to load vacancies right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const department =
      typeof body.department === "string" ? body.department.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    const workType = typeof body.workType === "string" ? body.workType.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";
    const published = Boolean(body.published);

    if (!title || !department || !location || !workType || !description) {
      return NextResponse.json(
        { error: "All vacancy fields are required." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(vacancies)
      .values({
        title,
        department,
        location,
        workType,
        description,
        published,
      })
      .returning();

    return NextResponse.json({ ok: true, vacancy: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create vacancy right now." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = typeof body.id === "number" ? body.id : Number(body.id);
    const published = Boolean(body.published);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "Invalid vacancy id." }, { status: 400 });
    }

    const [updated] = await db
      .update(vacancies)
      .set({ published })
      .where(eq(vacancies.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Vacancy not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, vacancy: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to update vacancy." },
      { status: 500 }
    );
  }
}

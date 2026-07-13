import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, sql } from "@/lib/db";

export async function GET() {
  await ensureSchema();
  const { rows } = await sql`
    SELECT id, content, created_at FROM entries ORDER BY created_at DESC LIMIT 500;
  `;
  return NextResponse.json({ entries: rows });
}

export async function POST(req: NextRequest) {
  await ensureSchema();
  const { content } = await req.json();

  if (typeof content !== "string" || content.trim().length === 0) {
    return NextResponse.json({ error: "本文が空です" }, { status: 400 });
  }

  const { rows } = await sql`
    INSERT INTO entries (content) VALUES (${content.trim()})
    RETURNING id, content, created_at;
  `;
  return NextResponse.json({ entry: rows[0] });
}

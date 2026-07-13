import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, sql } from "@/lib/db";

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureSchema();
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "不正なIDです" }, { status: 400 });
  }
  await sql`DELETE FROM entries WHERE id = ${id};`;
  return NextResponse.json({ ok: true });
}

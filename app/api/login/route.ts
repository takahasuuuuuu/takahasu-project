import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, checkPassword, expectedSessionValue } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { password } = await req.json();

  if (!(await checkPassword(password))) {
    return NextResponse.json({ error: "パスワードが違います" }, { status: 401 });
  }

  const value = await expectedSessionValue();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 90,
  });
  return res;
}

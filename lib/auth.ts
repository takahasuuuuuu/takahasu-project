export const SESSION_COOKIE = "diary_session";

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function expectedSessionValue(): Promise<string> {
  const password = process.env.DIARY_PASSWORD ?? "";
  const secret = process.env.AUTH_SECRET ?? "";
  return sha256Hex(`${password}:${secret}`);
}

export async function checkPassword(candidate: string): Promise<boolean> {
  const password = process.env.DIARY_PASSWORD ?? "";
  return candidate === password && password.length > 0;
}

import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "portofolio_admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7;

export type AdminSessionPayload = {
  userId: number;
  username: string;
  nama: string;
  exp: number;
};

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "portofolio-dev-fallback-secret-change-in-env"
  );
}

function sign(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(user: {
  id: number;
  username: string;
  nama: string;
}): string {
  const payload: AdminSessionPayload = {
    userId: user.id,
    username: user.username,
    nama: user.nama,
    exp: Date.now() + SESSION_DURATION_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): AdminSessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  const expected = sign(encoded);
  const sigBuf = Buffer.from(signature, "utf8");
  const expBuf = Buffer.from(expected, "utf8");

  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;

    if (!parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function getSessionCookieOptions(request?: Request) {
  const forwardedProto = request?.headers.get("x-forwarded-proto");
  const isHttps =
    forwardedProto === "https" ||
    Boolean(request?.url.startsWith("https://")) ||
    process.env.COOKIE_SECURE === "true";

  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttps,
    path: "/",
    maxAge: Math.floor(SESSION_DURATION_MS / 1000),
  };
}

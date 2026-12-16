import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Sesi admin tidak ditemukan. Silakan masuk terlebih dahulu." },
        { status: 401 }
      ),
    };
  }
  return { session, errorResponse: null };
}

export function parseNumericId(raw: string): number | null {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) return null;
  return num;
}

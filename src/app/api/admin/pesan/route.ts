import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const items = await prisma.pesanKontak.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(
      items.map((item) => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
      }))
    );
  } catch (error) {
    console.error("GET /api/admin/pesan gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil pesan masuk." },
      { status: 500 }
    );
  }
}

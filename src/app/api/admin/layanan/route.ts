import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const items = await prisma.layanan.findMany({
      orderBy: [{ urutan: "asc" }, { id: "asc" }],
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/admin/layanan gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar layanan." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const judul = String(body.judul ?? "").trim();
    const isi = String(body.isi ?? "").trim();
    const urutan = Number.isFinite(Number(body.urutan)) ? Number(body.urutan) : 0;

    if (!judul || !isi) {
      return NextResponse.json(
        { error: "Judul dan isi layanan wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.layanan.create({
      data: { judul, isi, urutan },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/layanan gagal:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan layanan." },
      { status: 500 }
    );
  }
}

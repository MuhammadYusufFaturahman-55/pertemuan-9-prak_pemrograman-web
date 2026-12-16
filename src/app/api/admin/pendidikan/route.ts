import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const items = await prisma.pendidikan.findMany({
      orderBy: [{ urutan: "asc" }, { id: "asc" }],
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/admin/pendidikan gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar pendidikan." },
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
    const deskripsi = String(body.deskripsi ?? "").trim();
    const urutan = Number.isFinite(Number(body.urutan)) ? Number(body.urutan) : 0;

    if (!judul || !deskripsi) {
      return NextResponse.json(
        { error: "Judul dan deskripsi pendidikan wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.pendidikan.create({
      data: { judul, deskripsi, urutan },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/pendidikan gagal:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan pendidikan." },
      { status: 500 }
    );
  }
}

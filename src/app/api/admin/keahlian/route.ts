import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const items = await prisma.keahlian.findMany({
      orderBy: [{ urutan: "asc" }, { id: "asc" }],
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/admin/keahlian gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar keahlian." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const nama = String(body.nama ?? "").trim();
    const persen = Number(body.persen);
    const keterangan = String(body.keterangan ?? "").trim();
    const urutan = Number.isFinite(Number(body.urutan)) ? Number(body.urutan) : 0;

    if (!nama || !keterangan || !Number.isFinite(persen) || persen < 0 || persen > 100) {
      return NextResponse.json(
        { error: "Nama, keterangan, dan persentase (0 sampai 100) wajib diisi." },
        { status: 400 }
      );
    }

    const created = await prisma.keahlian.create({
      data: { nama, persen: Math.round(persen), keterangan, urutan },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/keahlian gagal:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan keahlian." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseNumericId, requireAdmin } from "@/lib/admin-guard";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id: rawId } = await context.params;
  const id = parseNumericId(rawId);
  if (!id) {
    return NextResponse.json({ error: "ID keahlian tidak valid." }, { status: 400 });
  }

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

    const updated = await prisma.keahlian.update({
      where: { id },
      data: { nama, persen: Math.round(persen), keterangan, urutan },
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/admin/keahlian/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui keahlian." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id: rawId } = await context.params;
  const id = parseNumericId(rawId);
  if (!id) {
    return NextResponse.json({ error: "ID keahlian tidak valid." }, { status: 400 });
  }

  try {
    await prisma.keahlian.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/admin/keahlian/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal menghapus keahlian." },
      { status: 500 }
    );
  }
}

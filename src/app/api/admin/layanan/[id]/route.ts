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
    return NextResponse.json({ error: "ID layanan tidak valid." }, { status: 400 });
  }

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

    const updated = await prisma.layanan.update({
      where: { id },
      data: { judul, isi, urutan },
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/admin/layanan/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui layanan." },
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
    return NextResponse.json({ error: "ID layanan tidak valid." }, { status: 400 });
  }

  try {
    await prisma.layanan.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/admin/layanan/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal menghapus layanan." },
      { status: 500 }
    );
  }
}

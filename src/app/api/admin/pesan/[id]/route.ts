import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseNumericId, requireAdmin } from "@/lib/admin-guard";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id: rawId } = await context.params;
  const id = parseNumericId(rawId);
  if (!id) {
    return NextResponse.json({ error: "ID pesan tidak valid." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const sudahDibaca = Boolean(body.sudahDibaca);
    const updated = await prisma.pesanKontak.update({
      where: { id },
      data: { sudahDibaca },
    });
    return NextResponse.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (error) {
    console.error("PATCH /api/admin/pesan/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status pesan." },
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
    return NextResponse.json({ error: "ID pesan tidak valid." }, { status: 400 });
  }

  try {
    await prisma.pesanKontak.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/admin/pesan/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal menghapus pesan." },
      { status: 500 }
    );
  }
}

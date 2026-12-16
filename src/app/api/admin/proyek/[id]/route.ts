import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseNumericId, requireAdmin } from "@/lib/admin-guard";
import { toStringArray } from "@/lib/portfolio-types";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id: rawId } = await context.params;
  const id = parseNumericId(rawId);
  if (!id) {
    return NextResponse.json({ error: "ID proyek tidak valid." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const nomor = String(body.nomor ?? "").trim();
    const tahun = String(body.tahun ?? "").trim();
    const urlMockup = String(body.urlMockup ?? "").trim();
    const kategori = String(body.kategori ?? "APLIKASI WEB").trim();
    const judul = String(body.judul ?? "").trim();
    const deskripsi = String(body.deskripsi ?? "").trim();
    const detail = String(body.detail ?? "").trim();
    const fitur = toStringArray(body.fitur);
    const tech = toStringArray(body.tech);
    const iconKey = String(body.iconKey ?? "Layers").trim();
    const gradasiKartu = String(
      body.gradasiKartu ?? "from-blue-700 via-sky-500 to-blue-200"
    ).trim();
    const statLabel = String(body.statLabel ?? "").trim();
    const statNilai = String(body.statNilai ?? "").trim();
    const urutan = Number.isFinite(Number(body.urutan))
      ? Number(body.urutan)
      : 0;

    if (!nomor || !tahun || !urlMockup || !judul || !deskripsi || !detail) {
      return NextResponse.json(
        { error: "Nomor, tahun, URL mockup, judul, deskripsi, dan detail wajib diisi." },
        { status: 400 }
      );
    }

    const updated = await prisma.proyek.update({
      where: { id },
      data: {
        nomor,
        tahun,
        urlMockup,
        kategori,
        judul,
        deskripsi,
        detail,
        fitur,
        tech,
        iconKey,
        gradasiKartu,
        statLabel: statLabel || "Status Proyek",
        statNilai: statNilai || "Aktif",
        urutan,
      },
    });

    return NextResponse.json({
      ...updated,
      fitur: toStringArray(updated.fitur),
      tech: toStringArray(updated.tech),
    });
  } catch (error) {
    console.error("PUT /api/admin/proyek/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui proyek." },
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
    return NextResponse.json({ error: "ID proyek tidak valid." }, { status: 400 });
  }

  try {
    await prisma.proyek.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/admin/proyek/[id] gagal:", error);
    return NextResponse.json(
      { error: "Gagal menghapus proyek." },
      { status: 500 }
    );
  }
}

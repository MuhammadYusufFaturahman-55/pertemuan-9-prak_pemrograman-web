import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { toStringArray } from "@/lib/portfolio-types";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const items = await prisma.proyek.findMany({
      orderBy: [{ urutan: "asc" }, { id: "asc" }],
    });
    return NextResponse.json(
      items.map((p) => ({
        ...p,
        fitur: toStringArray(p.fitur),
        tech: toStringArray(p.tech),
      }))
    );
  } catch (error) {
    console.error("GET /api/admin/proyek gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar proyek." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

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

    const created = await prisma.proyek.create({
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

    return NextResponse.json(
      { ...created, fitur: toStringArray(created.fitur), tech: toStringArray(created.tech) },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/proyek gagal:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan proyek baru." },
      { status: 500 }
    );
  }
}

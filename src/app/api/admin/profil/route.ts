import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const profil = await prisma.profil.findUnique({ where: { id: 1 } });
    return NextResponse.json(profil);
  } catch (error) {
    console.error("GET /api/admin/profil gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data profil." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const requiredFields = [
      "brand",
      "namaDepan",
      "namaBelakang",
      "nim",
      "subJudul",
      "tentangSingkat",
      "fokusKeahlian",
      "kampus",
      "lokasi",
      "foto",
      "email",
      "instagram",
      "instagramUrl",
      "githubUrl",
      "whatsapp",
    ] as const;

    const payload: Record<string, string> = {};
    for (const field of requiredFields) {
      const value = String(body[field] ?? "").trim();
      if (!value) {
        return NextResponse.json(
          { error: `Kolom ${field} tidak boleh kosong.` },
          { status: 400 }
        );
      }
      payload[field] = value;
    }

    const updated = await prisma.profil.upsert({
      where: { id: 1 },
      update: payload,
      create: {
        id: 1,
        brand: payload.brand,
        namaDepan: payload.namaDepan,
        namaBelakang: payload.namaBelakang,
        nim: payload.nim,
        subJudul: payload.subJudul,
        tentangSingkat: payload.tentangSingkat,
        fokusKeahlian: payload.fokusKeahlian,
        kampus: payload.kampus,
        lokasi: payload.lokasi,
        foto: payload.foto,
        email: payload.email,
        instagram: payload.instagram,
        instagramUrl: payload.instagramUrl,
        githubUrl: payload.githubUrl,
        whatsapp: payload.whatsapp,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/admin/profil gagal:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui data profil." },
      { status: 500 }
    );
  }
}

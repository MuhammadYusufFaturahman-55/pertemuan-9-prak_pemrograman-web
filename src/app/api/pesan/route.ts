import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nama = String(body.nama ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subjek = String(body.subjek ?? "").trim();
    const pesan = String(body.pesan ?? "").trim();

    if (!nama || !email || !subjek || !pesan) {
      return NextResponse.json(
        { error: "Semua kolom wajib diisi sebelum mengirim pesan." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { error: "Format alamat email tidak valid." },
        { status: 400 }
      );
    }

    if (pesan.length < 10) {
      return NextResponse.json(
        { error: "Isi pesan minimal 10 karakter." },
        { status: 400 }
      );
    }

    const created = await prisma.pesanKontak.create({
      data: {
        nama: nama.slice(0, 120),
        email: email.slice(0, 150),
        subjek: subjek.slice(0, 180),
        pesan,
      },
    });

    return NextResponse.json(
      { id: created.id, message: "Pesan Anda berhasil tersimpan." },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/pesan gagal:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan pesan ke database." },
      { status: 500 }
    );
  }
}

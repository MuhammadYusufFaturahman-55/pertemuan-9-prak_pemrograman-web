import { prisma } from "@/lib/prisma";
import {
  PortfolioBundleDTO,
  ProyekIconKey,
  toStringArray,
} from "@/lib/portfolio-types";

const VALID_KATEGORI = new Set([
  "APLIKASI WEB",
  "SISTEM WEB",
  "ANTARMUKA UI",
]);
const VALID_ICONS = new Set<ProyekIconKey>([
  "Wallet",
  "GraduationCap",
  "Cpu",
  "Layers",
  "Code2",
  "Globe",
]);

export async function getPortfolioBundle(): Promise<PortfolioBundleDTO | null> {
  const [profil, proyek, keahlian, layanan, pengalaman, pendidikan] =
    await Promise.all([
      prisma.profil.findUnique({ where: { id: 1 } }),
      prisma.proyek.findMany({ orderBy: [{ urutan: "asc" }, { id: "asc" }] }),
      prisma.keahlian.findMany({ orderBy: [{ urutan: "asc" }, { id: "asc" }] }),
      prisma.layanan.findMany({ orderBy: [{ urutan: "asc" }, { id: "asc" }] }),
      prisma.pengalaman.findMany({
        orderBy: [{ urutan: "asc" }, { id: "asc" }],
      }),
      prisma.pendidikan.findMany({
        orderBy: [{ urutan: "asc" }, { id: "asc" }],
      }),
    ]);

  if (!profil) {
    return null;
  }

  return {
    profil: {
      id: profil.id,
      brand: profil.brand,
      namaDepan: profil.namaDepan,
      namaBelakang: profil.namaBelakang,
      nim: profil.nim,
      subJudul: profil.subJudul,
      tentangSingkat: profil.tentangSingkat,
      fokusKeahlian: profil.fokusKeahlian,
      kampus: profil.kampus,
      lokasi: profil.lokasi,
      foto: profil.foto,
      email: profil.email,
      instagram: profil.instagram,
      instagramUrl: profil.instagramUrl,
      githubUrl: profil.githubUrl,
      whatsapp: profil.whatsapp,
    },
    proyek: proyek.map((p) => ({
      id: p.id,
      nomor: p.nomor,
      tahun: p.tahun,
      urlMockup: p.urlMockup,
      kategori: (VALID_KATEGORI.has(p.kategori)
        ? p.kategori
        : "APLIKASI WEB") as PortfolioBundleDTO["proyek"][number]["kategori"],
      judul: p.judul,
      deskripsi: p.deskripsi,
      detail: p.detail,
      fitur: toStringArray(p.fitur),
      tech: toStringArray(p.tech),
      iconKey: (VALID_ICONS.has(p.iconKey as ProyekIconKey)
        ? p.iconKey
        : "Layers") as ProyekIconKey,
      gradasiKartu: p.gradasiKartu,
      statLabel: p.statLabel,
      statNilai: p.statNilai,
      urutan: p.urutan,
    })),
    keahlian: keahlian.map((k) => ({
      id: k.id,
      nama: k.nama,
      persen: k.persen,
      keterangan: k.keterangan,
      urutan: k.urutan,
    })),
    layanan: layanan.map((l) => ({
      id: l.id,
      judul: l.judul,
      isi: l.isi,
      urutan: l.urutan,
    })),
    pengalaman: pengalaman.map((item) => ({
      id: item.id,
      judul: item.judul,
      deskripsi: item.deskripsi,
      urutan: item.urutan,
    })),
    pendidikan: pendidikan.map((edu) => ({
      id: edu.id,
      judul: edu.judul,
      deskripsi: edu.deskripsi,
      urutan: edu.urutan,
    })),
  };
}

import PortfolioClient from "@/components/PortfolioClient";
import { getPortfolioBundle } from "@/lib/portfolio-data";
import type { PortfolioBundleDTO } from "@/lib/portfolio-types";

export const dynamic = "force-dynamic";

const FALLBACK_DATA = {
  profil: {
    namaDepan: "MUHAMMAD YUSUF",
    namaBelakang: "FATURAHMAN",
    brand: "YUSUF.DEV",
    nim: "2406002",
    subJudul: "PENGEMBANG WEB • SPESIALIS ANTARMUKA • MAHASISWA TEKNIK INFORMATIKA",
    foto: "/profil.png",
    githubUrl: "https://github.com/MuhammadYusufFaturahman-55",
    instagramUrl: "https://instagram.com",
    instagram: "@yusuffaturahman",
    email: "muhammadyusuf@example.com",
    lokasi: "Garut, Jawa Barat",
    whatsapp: "+62 812-xxxx-xxxx",
    kampus: "Institut Teknologi Garut",
    tentangSingkat:
      "Mahasiswa Teknik Informatika semester 5 yang berfokus pada pengembangan aplikasi web modern menggunakan Next.js, TypeScript, dan MySQL.",
    fokusKeahlian:
      "Pengembangan Web Full-Stack (Next.js, React, TypeScript, Tailwind CSS), Manajemen Basis Data (MySQL & Prisma ORM), serta Desain UI/UX Responsif.",
  },
  proyek: [
    {
      id: 1,
      nomor: "01",
      judul: "Website Portofolio Dinamis",
      kategori: "APLIKASI WEB",
      tahun: "2026",
      urlMockup: "pertemuan-9-prak-pemrograman-web.vercel.app",
      gradasiKartu: "from-blue-600 via-sky-500 to-cyan-400",
      iconKey: "Globe",
      statLabel: "Arsitektur",
      statNilai: "Next.js + MySQL",
      deskripsi:
        "Aplikasi web portofolio interaktif yang terhubung ke basis data MySQL untuk menampilkan proyek, keahlian, dan menyimpan pesan kontak.",
      detail:
        "Dibangun menggunakan Next.js App Router, Tailwind CSS, dan Prisma ORM yang terhubung ke MySQL Laragon untuk penyajian konten secara dinamis.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "MySQL"],
      fitur: [
        "Filter dan pencarian proyek secara real-time",
        "Integrasi basis data MySQL dengan Prisma ORM",
        "Formulir kontak terhubung ke database",
      ],
    },
    {
      id: 2,
      nomor: "02",
      judul: "Sistem Kasir (POS) & Inventori UMKM",
      kategori: "SISTEM WEB",
      tahun: "2026",
      urlMockup: "kasir-umkm.local",
      gradasiKartu: "from-indigo-600 via-blue-600 to-sky-500",
      iconKey: "Wallet",
      statLabel: "Fokus Utama",
      statNilai: "Transaksi & Stok",
      deskripsi:
        "Sistem manajemen kasir dan stok barang untuk membantu operasional UMKM secara terstruktur.",
      detail:
        "Menyediakan pencatatan transaksi penjualan, pemantauan stok otomatis, serta laporan ringkas untuk pemilik usaha.",
      tech: ["Next.js", "React", "Tailwind CSS", "MySQL"],
      fitur: [
        "Manajemen produk dan kategori",
        "Pencatatan transaksi kasir cepat",
        "Dashboard ringkasan penjualan",
      ],
    },
  ],
  keahlian: [
    {
      id: 1,
      nama: "NEXT.JS & REACT",
      persen: 88,
      keterangan: "Pengembangan aplikasi web modern berbasis komponen dan App Router.",
    },
    {
      id: 2,
      nama: "TAILWIND CSS",
      persen: 90,
      keterangan: "Perancangan antarmuka responsif dan konsisten di berbagai ukuran layar.",
    },
    {
      id: 3,
      nama: "TYPESCRIPT",
      persen: 82,
      keterangan: "Penulisan kode terstruktur dengan keamanan tipe data yang rapi.",
    },
    {
      id: 4,
      nama: "MYSQL & PRISMA",
      persen: 85,
      keterangan: "Perancangan skema basis data relasional dan operasi CRUD.",
    },
  ],
  layanan: [
    {
      id: 1,
      judul: "PENGEMBANGAN APLIKASI WEB FULL-STACK",
      isi: "Membangun aplikasi web dari sisi antarmuka hingga basis data menggunakan Next.js, TypeScript, dan MySQL.",
    },
    {
      id: 2,
      judul: "DESAIN ANTARMUKA (UI) RESPONSIF",
      isi: "Merancang tampilan website yang rapi, cepat, dan nyaman diakses melalui perangkat desktop maupun seluler.",
    },
  ],
  pengalaman: [
    {
      id: 1,
      judul: "PRAKTIKUM PEMROGRAMAN WEB (2026)",
      deskripsi:
        "Mengembangkan aplikasi web full-stack menggunakan Next.js, Prisma ORM, MySQL Laragon, serta pengujian Black-Box Testing.",
    },
  ],
  pendidikan: [
    {
      id: 1,
      judul: "INSTITUT TEKNOLOGI GARUT (2024 - SEKARANG)",
      deskripsi: "Program Studi Teknik Informatika (Konsentrasi Multimedia).",
    },
  ],
} as unknown as PortfolioBundleDTO;

export default async function HomePage() {
  try {
    const data = await getPortfolioBundle();
    return <PortfolioClient data={data ?? FALLBACK_DATA} />;
  } catch (error) {
    console.error("Gagal memuat halaman utama dari MySQL, menggunakan data fallback:", error);
    return <PortfolioClient data={FALLBACK_DATA} />;
  }
}
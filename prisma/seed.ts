import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.adminUser.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      passwordHash,
      nama: "Muhammad Yusuf Faturahman",
    },
  });

  await prisma.profil.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brand: "MuhammadYusufFaturahmanDev",
      namaDepan: "MUHAMMAD YUSUF",
      namaBelakang: "FATURAHMAN",
      nim: "2406002",
      subJudul:
        "PENGEMBANG WEB, SPESIALIS ANTARMUKA & MAHASISWA TEKNIK INFORMATIKA",
      tentangSingkat:
        "Mahasiswa Teknik Informatika semester 5 yang antusias merancang aplikasi web modern dengan Next.js dan Tailwind CSS.",
      fokusKeahlian:
        "Next.js 16 (App Router), React, TypeScript, Tailwind CSS, JavaScript ES6+, Manipulasi DOM, dan Perancangan UI/UX Responsif.",
      kampus: "Institut Teknologi Garut",
      lokasi: "Garut, Jawa Barat, Indonesia",
      foto: "/profil.png",
      email: "2406002@itg.ac.id",
      instagram: "@mysfftrhmn",
      instagramUrl:
        "https://www.instagram.com/mysfftrhmn?jplx=aG1oZmVmYnVodjRz&utm_source=qr",
      githubUrl: "https://github.com/MuhammadYusufFaturahman-55",
      whatsapp: "+62 856-0230-1709",
    },
  });

  const jumlahProyek = await prisma.proyek.count();
  if (jumlahProyek === 0) {
    await prisma.proyek.createMany({
      data: [
        {
          nomor: "01",
          tahun: "2025",
          urlMockup: "catatkost.web.id",
          kategori: "APLIKASI WEB",
          judul: "CatatKos: Manajemen Keuangan Mahasiswa",
          deskripsi:
            "Aplikasi pengelolaan anggaran bulanan, target tabungan, dan perhitungan otomatis batas pengeluaran harian anak kos secara langsung.",
          detail:
            "Dirancang untuk membantu mahasiswa mengelola keuangan bulanan secara mandiri. Sistem menghitung sisa hari menuju akhir bulan dan membagi saldo menjadi batas pengeluaran harian secara otomatis.",
          fitur: [
            "Perhitungan otomatis batas pengeluaran harian secara langsung",
            "Penyimpanan data persisten berbasis penyimpanan lokal di peramban",
            "Riwayat transaksi pemasukan dan pengeluaran yang terstruktur",
          ],
          tech: ["HTML5", "Tailwind CSS", "JavaScript DOM", "LocalStorage"],
          iconKey: "Wallet",
          gradasiKartu: "from-blue-700 via-sky-500 to-blue-200",
          statLabel: "Batas Harian Otomatis",
          statNilai: "Rp 45.000 / hari",
          urutan: 1,
        },
        {
          nomor: "02",
          tahun: "2026",
          urlMockup: "siakad.itg.ac.id",
          kategori: "SISTEM WEB",
          judul: "SIAKAD ITG: Sistem Informasi Akademik",
          deskripsi:
            "Platform pengelolaan Kartu Rencana Studi (KRS), jadwal perkuliahan mingguan, dan rekapitulasi nilai mahasiswa terintegrasi.",
          detail:
            "Purwarupa sistem informasi akademik berbasis web yang mempermudah mahasiswa Institut Teknologi Garut memantau beban SKS, jadwal kuliah, dan transkrip nilai dalam satu dasbor terpadu.",
          fitur: [
            "Antarmuka dasbor responsif untuk komputer maupun perangkat seluler",
            "Penyaringan jadwal perkuliahan berdasarkan hari dan semester",
            "Validasi otomatis batas maksimal pengambilan SKS",
          ],
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS"],
          iconKey: "GraduationCap",
          gradasiKartu: "from-sky-600 via-blue-700 to-slate-900",
          statLabel: "Total Beban Studi Aktif",
          statNilai: "20 SKS • Semester 5",
          urutan: 2,
        },
        {
          nomor: "03",
          tahun: "2026",
          urlMockup: "yusufdev.vercel.app",
          kategori: "ANTARMUKA UI",
          judul: "Portofolio Interaktif & Animasi UI",
          deskripsi:
            "Situs web portofolio pribadi dengan efek animasi halus, tipografi gradasi biru-putih, dan arsitektur komponen modular.",
          detail:
            "Proyek praktikum Modul 9 yang mengeksplorasi struktur komponen modular pada Next.js App Router, penggabungan utilitas kelas Tailwind CSS, serta jendela detail karya.",
          fitur: [
            "Arsitektur komponen modular yang bersih dan mudah dikembangkan",
            "Efek visual gradasi biru dan putih yang kontras dan bersih",
            "Jendela pratinjau interaktif untuk melihat rincian tiap proyek",
          ],
          tech: ["Next.js 16", "Motion", "Lucide React", "TypeScript"],
          iconKey: "Cpu",
          gradasiKartu: "from-blue-600 via-sky-400 to-white",
          statLabel: "Skor Performa Antarmuka",
          statNilai: "99 / 100 Lighthouse",
          urutan: 3,
        },
        {
          nomor: "04",
          tahun: "2025",
          urlMockup: "hitungipk.web.id",
          kategori: "APLIKASI WEB",
          judul: "Kalkulator Simulasi IPK Mahasiswa",
          deskripsi:
            "Aplikasi utilitas web untuk menghitung simulasi Indeks Prestasi Semester (IPS) dan merencanakan target nilai akhir.",
          detail:
            "Alat bantu berbasis web dengan antarmuka bersih yang memudahkan mahasiswa menghitung simulasi IP semester berdasarkan bobot SKS dan nilai mutu.",
          fitur: [
            "Perhitungan otomatis bobot nilai mutu dan total SKS",
            "Tampilan kartu interaktif dengan validasi masukan langsung",
            "Kompatibel penuh di perangkat seluler maupun komputer desktop",
          ],
          tech: ["React", "TypeScript", "Tailwind CSS"],
          iconKey: "Layers",
          gradasiKartu: "from-indigo-800 via-blue-600 to-sky-300",
          statLabel: "Simulasi Target IPS",
          statNilai: "IPK 3.85 • Cumlaude",
          urutan: 4,
        },
      ],
    });
  }

  const jumlahKeahlian = await prisma.keahlian.count();
  if (jumlahKeahlian === 0) {
    await prisma.keahlian.createMany({
      data: [
        {
          nama: "NEXT.JS & REACT",
          persen: 88,
          keterangan:
            "Pengembangan aplikasi web modern berbasis komponen modular.",
          urutan: 1,
        },
        {
          nama: "TAILWIND CSS",
          persen: 94,
          keterangan:
            "Perancangan tata letak responsif dan estetika gradasi antarmuka.",
          urutan: 2,
        },
        {
          nama: "HTML5 & CSS3",
          persen: 95,
          keterangan: "Fondasi struktur semantik web dan animasi tampilan.",
          urutan: 3,
        },
        {
          nama: "JAVASCRIPT & TS",
          persen: 85,
          keterangan:
            "Logika interaktif, manipulasi DOM, dan tipe data terstruktur.",
          urutan: 4,
        },
      ],
    });
  }

  const jumlahLayanan = await prisma.layanan.count();
  if (jumlahLayanan === 0) {
    await prisma.layanan.createMany({
      data: [
        {
          judul: "PENGEMBANGAN ANTARMUKA WEB",
          isi: "Membangun tampilan situs web modern menggunakan Next.js 16, React, dan TypeScript dengan performa tinggi, struktur kode rapi, serta navigasi yang mudah digunakan.",
          urutan: 1,
        },
        {
          judul: "DESAIN UI/UX RESPONSIF",
          isi: "Merancang tampilan visual yang adaptif di berbagai ukuran perangkat menggunakan Tailwind CSS, memastikan keterbacaan dan kenyamanan pengguna.",
          urutan: 2,
        },
        {
          judul: "APLIKASI WEB INTERAKTIF",
          isi: "Mengembangkan aplikasi utilitas berbasis web seperti pencatatan keuangan, simulasi akademik, dan dasbor interaktif berbasis penyimpanan lokal maupun API.",
          urutan: 3,
        },
      ],
    });
  }

  const jumlahPengalaman = await prisma.pengalaman.count();
  if (jumlahPengalaman === 0) {
    await prisma.pengalaman.createMany({
      data: [
        {
          judul: "PENGEMBANG ANTARMUKA WEB (2025 - SEKARANG)",
          deskripsi:
            "Mengembangkan aplikasi web modern berbasis Next.js 16, TypeScript, dan Tailwind CSS di lingkungan praktikum Institut Teknologi Garut.",
          urutan: 1,
        },
        {
          judul: "PENGEMBANG APLIKASI CATATKOS (2025)",
          deskripsi:
            "Merancang dan membangun aplikasi web pencatatan keuangan harian mahasiswa dengan fitur perhitungan otomatis batas pengeluaran.",
          urutan: 2,
        },
        {
          judul: "PERANCANG & PURWARUPA UI WEB (2024 - 2025)",
          deskripsi:
            "Mengeksplorasi perancangan kerangka tampilan dan sistem komponen antarmuka responsif untuk berbagai kebutuhan sistem informasi kampus.",
          urutan: 3,
        },
      ],
    });
  }

  const jumlahPendidikan = await prisma.pendidikan.count();
  if (jumlahPendidikan === 0) {
    await prisma.pendidikan.createMany({
      data: [
        {
          judul: "S1 TEKNIK INFORMATIKA, ITG (2024 - SEKARANG)",
          deskripsi:
            "Mahasiswa aktif Institut Teknologi Garut (NIM 2406002) semester 5 yang mendalami pemrograman web modern dan rekayasa perangkat lunak.",
          urutan: 1,
        },
        {
          judul: "SMAN 17 GARUT (2021 - 2024)",
          deskripsi:
            "Menyelesaikan pendidikan menengah atas dan mulai menekuni logika pemrograman serta pengembangan situs web.",
          urutan: 2,
        },
        {
          judul: "SMPN 1 SAMARANG (2018 - 2021)",
          deskripsi:
            "Menempuh pendidikan menengah pertama di Samarang, Garut dengan membangun fondasi akademik dan komputer dasar.",
          urutan: 3,
        },
        {
          judul: "SDN 02 SAMARANG (2012 - 2018)",
          deskripsi:
            "Menyelesaikan pendidikan dasar di SDN 02 Samarang sebagai landasan awal pembelajaran.",
          urutan: 4,
        },
        {
          judul: "TAMAN KANAK-KANAK (2011 - 2012)",
          deskripsi:
            "Menempuh pendidikan anak usia dini di Samarang untuk pengembangan kreativitas dan dasar sosialisasi.",
          urutan: 5,
        },
      ],
    });
  }

  console.log("Seed data portofolio ke MySQL berhasil.");
}

main()
  .catch((err) => {
    console.error("Gagal menjalankan seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

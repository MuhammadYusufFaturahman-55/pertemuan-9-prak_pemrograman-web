// Update tugas pertemuan 9

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  MonitorSmartphone,
  Plus,
  Printer,
  Search,
  Send,
  Sparkles,
  Trophy,
  Wallet,
  X,
} from "lucide-react";

// Ikon SVG Sosial Media (GitHub & Instagram)
function IconGithub({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const PROFIL = {
  brand: "MuhammadYusufFaturahmanDev",
  namaDepan: "MUHAMMAD YUSUF",
  namaBelakang: "FATURAHMAN",
  nim: "2406002",
  subJudul: "PENGEMBANG WEB, SPESIALIS ANTARMUKA & MAHASISWA TEKNIK INFORMATIKA",
  kampus: "Institut Teknologi Garut",
  lokasi: "Garut, Jawa Barat, Indonesia",
  foto: "/profil.png",
  email: "2406002@itg.ac.id",
  instagram: "@mysfftrhmn",
  whatsapp: "+62 856-0230-1709",
  sosialMedia: [
    {
      nama: "GitHub",
      url: "https://github.com/MuhammadYusufFaturahman-55",
      icon: IconGithub,
    },
    {
      nama: "Instagram",
      url: "https://www.instagram.com/mysfftrhmn?jplx=aG1oZmVmYnVodjRz&utm_source=qr",
      icon: IconInstagram,
    },
  ],
};

// 4 Pilar Keunggulan
const EMPAT_PILAR = [
  {
    judul: "DESAIN MODERN",
    deskripsi:
      "Merancang antarmuka bersih dengan tipografi rapi dan gradasi biru-putih yang nyaman dipandang.",
    icon: Trophy,
  },
  {
    judul: "KODE TERSTRUKTUR",
    deskripsi:
      "Struktur komponen modular menggunakan Next.js 16 dan TypeScript yang rapi serta mudah dipelihara.",
    icon: Code2,
  },
  {
    judul: "ANTARMUKA INTERAKTIF",
    deskripsi:
      "Dilengkapi animasi halus, penyaringan dinamis, dan pengalaman eksplorasi karya yang responsif.",
    icon: Sparkles,
  },
  {
    judul: "SANGAT RESPONSIF",
    deskripsi:
      "Tampilan optimal dan proporsional di berbagai ukuran layar mulai dari ponsel pintar hingga komputer desktop.",
    icon: MonitorSmartphone,
  },
];

// Item Teks Berjalan (Marquee Tech Ticker)
const DERETAN_TEKNOLOGI = [
  "NEXT.JS 16 APP ROUTER",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "REACT JS",
  "MOTION ANIMATION",
  "JAVASCRIPT ES6+",
  "DESAIN UI/UX RESPONSIF",
  "MANIPULASI DOM",
];

type KategoriProyek = "SEMUA" | "APLIKASI WEB" | "SISTEM WEB" | "ANTARMUKA UI";

type Proyek = {
  nomor: string;
  tahun: string;
  urlMockup: string;
  kategori: Exclude<KategoriProyek, "SEMUA">;
  judul: string;
  deskripsi: string;
  detail: string;
  fitur: string[];
  tech: string[];
  icon: React.ElementType;
  gradasiKartu: string;
  statLabel: string;
  statNilai: string;
};

const DAFTAR_PROYEK: Proyek[] = [
  {
    nomor: "01",
    tahun: "2025",
    urlMockup: "catatkost.web.id",
    kategori: "APLIKASI WEB",
    judul: "CatatKos — Manajemen Keuangan Mahasiswa",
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
    icon: Wallet,
    gradasiKartu: "from-blue-700 via-sky-500 to-blue-200",
    statLabel: "Batas Harian Otomatis",
    statNilai: "Rp 45.000 / hari",
  },
  {
    nomor: "02",
    tahun: "2026",
    urlMockup: "siakad.itg.ac.id",
    kategori: "SISTEM WEB",
    judul: "SIAKAD ITG — Sistem Informasi Akademik",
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
    icon: GraduationCap,
    gradasiKartu: "from-sky-600 via-blue-700 to-slate-900",
    statLabel: "Total Beban Studi Aktif",
    statNilai: "20 SKS • Semester 5",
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
    icon: Cpu,
    gradasiKartu: "from-blue-600 via-sky-400 to-white",
    statLabel: "Skor Performa Antarmuka",
    statNilai: "99 / 100 Lighthouse",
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
    icon: Layers,
    gradasiKartu: "from-indigo-800 via-blue-600 to-sky-300",
    statLabel: "Simulasi Target IPS",
    statNilai: "IPK 3.85 • Cumlaude",
  },
];

// 4 Lingkaran Persentase Keahlian
const LINGKARAN_SKILL = [
  {
    nama: "NEXT.JS & REACT",
    persen: 88,
    keterangan: "Pengembangan aplikasi web modern berbasis komponen modular.",
  },
  {
    nama: "TAILWIND CSS",
    persen: 94,
    keterangan: "Perancangan tata letak responsif dan estetika gradasi antarmuka.",
  },
  {
    nama: "HTML5 & CSS3",
    persen: 95,
    keterangan: "Fondasi struktur semantik web dan animasi tampilan.",
  },
  {
    nama: "JAVASCRIPT & TS",
    persen: 85,
    keterangan: "Logika interaktif, manipulasi DOM, dan tipe data terstruktur.",
  },
];

// Akordeon "Layanan Saya"
const LAYANAN_AKORDEON = [
  {
    judul: "PENGEMBANGAN ANTARMUKA WEB",
    isi: "Membangun tampilan situs web modern menggunakan Next.js 16, React, dan TypeScript dengan performa tinggi, struktur kode rapi, serta navigasi yang mudah digunakan.",
  },
  {
    judul: "DESAIN UI/UX RESPONSIF",
    isi: "Merancang tampilan visual yang adaptif di berbagai ukuran perangkat menggunakan Tailwind CSS, memastikan keterbacaan dan kenyamanan pengguna.",
  },
  {
    judul: "APLIKASI WEB INTERAKTIF",
    isi: "Mengembangkan aplikasi utilitas berbasis web seperti pencatatan keuangan, simulasi akademik, dan dasbor interaktif berbasis penyimpanan lokal maupun API.",
  },
];

const PENGALAMAN = [
  {
    judul: "PENGEMBANG ANTARMUKA WEB (2025 — SEKARANG)",
    deskripsi:
      "Mengembangkan aplikasi web modern berbasis Next.js 16, TypeScript, dan Tailwind CSS di lingkungan praktikum Institut Teknologi Garut.",
  },
  {
    judul: "PENGEMBANG APLIKASI CATATKOS (2025)",
    deskripsi:
      "Merancang dan membangun aplikasi web pencatatan keuangan harian mahasiswa dengan fitur perhitungan otomatis batas pengeluaran.",
  },
  {
    judul: "PERANCANG & PURWARUPA UI WEB (2024 — 2025)",
    deskripsi:
      "Mengeksplorasi perancangan kerangka tampilan dan sistem komponen antarmuka responsif untuk berbagai kebutuhan sistem informasi kampus.",
  },
];

const PENDIDIKAN = [
  {
    judul: "S1 TEKNIK INFORMATIKA — ITG (2024 — SEKARANG)",
    deskripsi:
      "Mahasiswa aktif Institut Teknologi Garut (NIM 2406002) semester 5 yang mendalami pemrograman web modern dan rekayasa perangkat lunak.",
  },
  {
    judul: "SMAN 17 GARUT (2021 — 2024)",
    deskripsi:
      "Menyelesaikan pendidikan menengah atas dan mulai menekuni logika pemrograman serta pengembangan situs web.",
  },
  {
    judul: "SMPN 1 SAMARANG (2018 — 2021)",
    deskripsi:
      "Menempuh pendidikan menengah pertama di Samarang, Garut dengan membangun fondasi akademik dan komputer dasar.",
  },
  {
    judul: "SDN 02 SAMARANG (2012 — 2018)",
    deskripsi:
      "Menyelesaikan pendidikan dasar di SDN 02 Samarang sebagai landasan awal pembelajaran.",
  },
  {
    judul: "TAMAN KANAK-KANAK (2011 — 2012)",
    deskripsi:
      "Menempuh pendidikan anak usia dini di Samarang untuk pengembangan kreativitas dan dasar sosialisasi.",
  },
];

const MENU_NAVIGASI = [
  { label: "PORTOFOLIO", target: "portofolio" },
  { label: "KEAHLIAN", target: "keahlian" },
  { label: "LAYANAN", target: "layanan" },
  { label: "RIWAYAT", target: "riwayat" },
  { label: "KONTAK", target: "kontak" },
];

export default function PersonalPortfolioDinamis() {
  const [filterProyek, setFilterProyek] = useState<KategoriProyek>("SEMUA");
  const [kataKunci, setKataKunci] = useState("");
  const [proyekAktif, setProyekAktif] = useState<Proyek | null>(null);
  const [akordeonAktif, setAkordeonAktif] = useState<number>(0);
  const [tersalin, setTersalin] = useState(false);
  const [modalResume, setModalResume] = useState(false);
  const [menuMobileTerbuka, setMenuMobileTerbuka] = useState(false);
  const [sapaanWaktu, setSapaanWaktu] = useState("HALO, SAYA");

  const [scrollPersen, setScrollPersen] = useState(0);
  const [tampilKeAtas, setTampilKeAtas] = useState(false);
  const [bagianAktif, setBagianAktif] = useState<string>("");

  // Sapaan otomatis sesuai jam perangkat pengunjung
  useEffect(() => {
    const jam = new Date().getHours();
    if (jam >= 4 && jam < 11) {
      setSapaanWaktu("SELAMAT PAGI, SAYA");
    } else if (jam >= 11 && jam < 15) {
      setSapaanWaktu("SELAMAT SIANG, SAYA");
    } else if (jam >= 15 && jam < 18) {
      setSapaanWaktu("SELAMAT SORE, SAYA");
    } else {
      setSapaanWaktu("SELAMAT MALAM, SAYA");
    }
  }, []);

  // Scroll Progress, Back to Top & Scroll Spy (Penanda Menu Aktif)
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progres = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPersen(progres);
      setTampilKeAtas(scrollTop > 450);

      // Deteksi bagian yang sedang dibaca (Scroll Spy)
      let current = "";
      for (const nav of MENU_NAVIGASI) {
        const el = document.getElementById(nav.target);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = nav.target;
            break;
          }
        }
      }
      setBagianAktif(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const proyekTersaring = DAFTAR_PROYEK.filter((item) => {
    const cocokKategori =
      filterProyek === "SEMUA" || item.kategori === filterProyek;
    const query = kataKunci.toLowerCase().trim();
    const cocokKataKunci =
      query === "" ||
      item.judul.toLowerCase().includes(query) ||
      item.deskripsi.toLowerCase().includes(query) ||
      item.tahun.includes(query) ||
      item.tech.some((t) => t.toLowerCase().includes(query));

    return cocokKategori && cocokKataKunci;
  });

  const scrollTo = (id: string) => {
    setMenuMobileTerbuka(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSalinEmail = () => {
    navigator.clipboard.writeText(PROFIL.email);
    setTersalin(true);
    setTimeout(() => setTersalin(false), 2500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-sky-500 selection:text-white overflow-x-clip">
      {/* Animasi Keyframes Kustom (Marquee Teks Berjalan & Shimmer Kilau Tombol) */}
      <style>{`
        @keyframes marqueeJalan {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-jalan {
          display: flex;
          width: max-content;
          animation: marqueeJalan 28s linear infinite;
        }
        .animate-marquee-jalan:hover {
          animation-play-state: paused;
        }
        @keyframes shimmerKilau {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        .group:hover .animate-shimmer-tombol {
          animation: shimmerKilau 0.85s ease-in-out;
        }
      `}</style>

      {/* Garis Progres Gulir Gradasi Biru-Putih */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-900/10">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-white transition-all duration-150"
          style={{ width: `${scrollPersen}%` }}
        />
      </div>

      {/* ==================== NAVIGASI ATAS (+ SCROLL SPY) ==================== */}
      <header className="sticky top-0 z-40 bg-[#081226]/90 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo("top")}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-white via-sky-300 to-blue-600 text-slate-950 flex items-center justify-center font-black text-base shadow-md">
              Y
            </span>
            <span className="font-extrabold text-sm tracking-widest uppercase bg-gradient-to-r from-white via-sky-200 to-blue-400 bg-clip-text text-transparent">
              {PROFIL.brand}
            </span>
          </button>

          {/* Menu Desktop dengan Indikator Aktif (Scroll Spy) */}
          <nav className="hidden md:flex items-center gap-7 text-[11px] font-bold tracking-widest">
            {MENU_NAVIGASI.map((nav) => {
              const aktif = bagianAktif === nav.target;
              return (
                <button
                  key={nav.target}
                  type="button"
                  onClick={() => scrollTo(nav.target)}
                  className={`relative py-1 transition-colors cursor-pointer ${
                    aktif ? "text-sky-300" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span>{nav.label}</span>
                  {aktif && (
                    <motion.span
                      layoutId="garisMenuAktif"
                      className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-white via-sky-300 to-blue-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setModalResume(true)}
              className="group relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-gradient-to-r from-blue-600 via-sky-400 to-white text-slate-950 text-[11px] font-extrabold tracking-wider uppercase shadow-md hover:opacity-95 transition-all cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="animate-shimmer-tombol pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-white/50 blur-[2px] -translate-x-full"
              />
              <FileText className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Riwayat Hidup</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuMobileTerbuka(!menuMobileTerbuka)}
              aria-label="Buka Menu"
              className="md:hidden p-2 rounded-lg bg-white/10 text-white cursor-pointer"
            >
              {menuMobileTerbuka ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Dropdown Menu Seluler */}
        {menuMobileTerbuka && (
          <div className="md:hidden bg-[#0a1733] border-b border-white/10 px-6 py-4 space-y-2">
            {MENU_NAVIGASI.map((nav) => (
              <button
                key={nav.target}
                type="button"
                onClick={() => scrollTo(nav.target)}
                className={`block w-full text-left py-2 px-3 rounded text-xs font-bold tracking-wider cursor-pointer ${
                  bagianAktif === nav.target
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-slate-200 hover:bg-white/10"
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==================== 1. SPANDUK UTAMA (POLA BLUEPRINT + WAVE DIVIDER) ==================== */}
      <section className="relative bg-gradient-to-br from-[#061024] via-[#0d254c] to-[#1d4ed8] text-white overflow-hidden">
        {/* Pola Blueprint Grid Halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_50%)]"
        />

        <div className="max-w-6xl mx-auto px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Kiri: Tipografi Utama */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-4 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-sky-300/30 text-[11px] font-bold tracking-wider text-sky-200 uppercase">
              <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse" />
              <span>Terbuka untuk Kerja &amp; Kolaborasi • NIM {PROFIL.nim}</span>
            </div>

            <div className="space-y-1">
              <p className="text-lg sm:text-2xl font-light tracking-widest text-sky-200 uppercase">
                {sapaanWaktu}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.08] uppercase">
                <span className="block text-white">{PROFIL.namaDepan}</span>
                <span className="block bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent">
                  {PROFIL.namaBelakang}
                </span>
              </h1>
            </div>

            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-sky-100/90 uppercase pt-1">
              {PROFIL.subJudul}
            </p>

            {/* Tombol Utama dengan Efek Kilau (Shimmer) & Sosial Media */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => scrollTo("portofolio")}
                className="group relative overflow-hidden px-6 py-3 rounded-sm bg-gradient-to-r from-white via-sky-100 to-sky-300 text-slate-950 text-xs font-extrabold tracking-widest uppercase shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer-tombol pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-white/80 blur-[2px] -translate-x-full"
                />
                <span className="relative z-10">Lihat Portofolio</span>
              </button>

              <button
                type="button"
                onClick={() => setModalResume(true)}
                className="px-6 py-3 rounded-sm border border-white/40 bg-white/10 hover:bg-white/20 text-white text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer"
              >
                Daftar Riwayat Hidup
              </button>

              <div className="flex items-center gap-2 pl-1">
                {PROFIL.sosialMedia.map((sosmed) => {
                  const IconSosmed = sosmed.icon;
                  return (
                    <a
                      key={sosmed.nama}
                      href={sosmed.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={sosmed.nama}
                      title={sosmed.nama}
                      className="w-10 h-10 rounded-sm bg-white/10 border border-white/25 hover:bg-white hover:text-blue-900 text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                    >
                      <IconSosmed className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Kanan: Potret Profil */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end items-end"
          >
            <div className="relative w-72 h-80 sm:w-80 sm:h-[390px] flex items-end justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 w-64 h-64 rounded-full bg-gradient-to-tr from-sky-400 to-white opacity-30 blur-2xl"
              />
              <img
                src={PROFIL.foto}
                alt={`${PROFIL.namaDepan} ${PROFIL.namaBelakang}`}
                className="relative z-10 w-full h-full object-cover object-top"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 78%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, black 78%, transparent 100%)",
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Pemisah Gelombang Miring Putih di Bagian Bawah Hero */}
        <div
          aria-hidden="true"
          className="relative z-20 w-full overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14 preserve-3d"
            preserveAspectRatio="none"
          >
            <path
              d="M0 70L1440 70L1440 15C1120 65 480 -15 0 45L0 70Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ==================== 2. EMPAT PILAR KEUNGGULAN (SCROLL REVEAL + DOT GRID) ==================== */}
      <section
        className="py-20 px-6 bg-white relative"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {EMPAT_PILAR.map((pilar, idx) => {
            const IconPilar = pilar.icon;
            return (
              <motion.div
                key={pilar.judul}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center space-y-4 group p-6 rounded-xl bg-white/90 backdrop-blur-xs border border-sky-100 hover:border-blue-400/50 hover:shadow-xl hover:shadow-sky-500/10 transition-all"
              >
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  <div className="w-14 h-14 rotate-45 rounded-md bg-gradient-to-br from-white via-sky-100 to-blue-100 border-2 border-blue-500/40 group-hover:border-blue-600 group-hover:rotate-[55deg] transition-all duration-300 flex items-center justify-center shadow-xs">
                    <IconPilar className="-rotate-45 group-hover:-rotate-[55deg] transition-transform duration-300 w-6 h-6 text-blue-700" />
                  </div>
                </div>

                <h2 className="text-xs font-extrabold tracking-[0.16em] text-slate-900 uppercase pt-1">
                  {pilar.judul}
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {pilar.deskripsi}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ==================== PITA TEKS BERJALAN (MARQUEE TECH TICKER) ==================== */}
      <div className="py-3.5 bg-gradient-to-r from-blue-700 via-sky-500 to-blue-700 text-white overflow-hidden border-y border-sky-300/30 shadow-inner">
        <div className="animate-marquee-jalan items-center gap-8">
          {[...DERETAN_TEKNOLOGI, ...DERETAN_TEKNOLOGI].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="flex items-center gap-8 shrink-0 text-[11px] font-extrabold tracking-[0.22em] uppercase"
            >
              <span>{tech}</span>
              <span className="w-2 h-2 rotate-45 bg-white/80 inline-block" />
            </div>
          ))}
        </div>
      </div>

      {/* ==================== 3. PORTOFOLIO KARYA (BINGKAI PERAMBAN + SCROLL REVEAL) ==================== */}
      <section
        id="portofolio"
        className="scroll-mt-16 py-20 px-6 bg-gradient-to-b from-[#081329] via-[#0b1c3d] to-[#081329] text-white relative overflow-hidden"
      >
        {/* Pola Garis Blueprint Halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="max-w-6xl mx-auto space-y-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-3 max-w-xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[0.18em] uppercase text-white">
              PORTOFOLIO
            </h2>
            <p className="text-xs text-sky-200/80 leading-relaxed">
              Kumpulan karya pengembangan web dan eksplorasi antarmuka modern yang dibangun dengan teknologi terkini.
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 via-sky-300 to-white mx-auto" />
          </motion.div>

          {/* Tombol Penyaring & Pencarian */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(["SEMUA", "APLIKASI WEB", "SISTEM WEB", "ANTARMUKA UI"] as const).map(
                (kat) => (
                  <button
                    key={kat}
                    type="button"
                    onClick={() => setFilterProyek(kat)}
                    className={`px-4 py-1.5 rounded-sm text-[11px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      filterProyek === kat
                        ? "bg-gradient-to-r from-blue-500 via-sky-400 to-white text-slate-950 shadow-md"
                        : "bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {kat}
                  </button>
                )
              )}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-sky-300 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari judul atau teknologi..."
                className="w-full pl-8 pr-3 py-1.5 rounded-sm bg-white/10 border border-white/15 focus:border-sky-300 focus:outline-none text-xs text-white placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Kisi Kartu Proyek dengan Bingkai Peramban (Browser Mockup) */}
          {proyekTersaring.length === 0 ? (
            <div className="text-center py-12 rounded-lg bg-white/5 border border-white/10 space-y-3">
              <p className="text-sm text-sky-100">
                Proyek dengan kata kunci <strong>&ldquo;{kataKunci}&rdquo;</strong> tidak ditemukan.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterProyek("SEMUA");
                  setKataKunci("");
                }}
                className="px-4 py-1.5 rounded-sm bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                Atur Ulang Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {proyekTersaring.map((item, idx) => {
                const IconProyek = item.icon;
                return (
                  <motion.div
                    key={item.nomor}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    onClick={() => setProyekAktif(item)}
                    className="group relative rounded-lg overflow-hidden border border-white/15 bg-[#060e1f] cursor-pointer shadow-xl hover:border-sky-300/60 hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Bilah Atas Ala Peramban (Browser Window Header) */}
                    <div className="bg-[#0d1b36] px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-sky-200/80 font-mono truncate max-w-[200px]">
                        <Lock className="w-2.5 h-2.5 text-sky-400 shrink-0" />
                        <span className="truncate">{item.urlMockup}</span>
                      </div>

                      <span className="text-[10px] font-bold text-slate-400">
                        {item.tahun}
                      </span>
                    </div>

                    {/* Area Pratinjau Visual Aplikasi */}
                    <div
                      className={`h-44 bg-gradient-to-br ${item.gradasiKartu} p-5 flex flex-col justify-between relative overflow-hidden`}
                    >
                      <div className="flex items-center justify-between z-10">
                        <span className="px-2.5 py-1 rounded-sm bg-slate-950/80 text-white text-[10px] font-extrabold tracking-widest uppercase">
                          {item.kategori}
                        </span>
                        <div className="w-10 h-10 rounded-md bg-white/95 text-blue-900 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <IconProyek className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Kartu Widget Pratinjau Mini di dalam Mockup */}
                      <div className="z-10 flex items-end justify-between gap-2">
                        <div className="px-3.5 py-2 rounded-md bg-slate-950/80 backdrop-blur-xs border border-white/15">
                          <p className="text-[10px] text-sky-300 font-semibold">
                            {item.statLabel}
                          </p>
                          <p className="text-xs sm:text-sm font-extrabold text-white">
                            {item.statNilai}
                          </p>
                        </div>

                        <span className="text-4xl font-black text-slate-950/30 select-none leading-none">
                          #{item.nomor}
                        </span>
                      </div>
                    </div>

                    {/* Konten Rincian Kartu */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-extrabold text-white group-hover:text-sky-300 transition-colors">
                          {item.judul}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-sky-300 shrink-0 mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.deskripsi}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-sm bg-sky-500/15 border border-sky-400/25 text-[11px] font-semibold text-sky-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==================== 4. KEAHLIAN TEKNIS (LINGKARAN PERSENTASE + SCROLL REVEAL) ==================== */}
      <section
        id="keahlian"
        className="scroll-mt-16 py-20 px-6 bg-white border-b border-slate-100"
      >
        <div className="max-w-6xl mx-auto space-y-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-3 max-w-xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[0.18em] uppercase text-slate-900">
              KEAHLIAN
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tingkat penguasaan teknologi antarmuka dan perangkat pengembangan web modern.
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {LINGKARAN_SKILL.map((skill, idx) => {
              const radius = 44;
              const keliling = 2 * Math.PI * radius;
              const offset = keliling - (skill.persen / 100) * keliling;

              return (
                <motion.div
                  key={skill.nama}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="text-center space-y-4 group p-5 rounded-xl border border-transparent hover:border-sky-200 hover:bg-sky-50/70 transition-all"
                >
                  <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                    <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient
                          id={`grad-${skill.nama}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#1d4ed8" />
                          <stop offset="100%" stopColor="#38bdf8" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="6"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={`url(#grad-${skill.nama})`}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={keliling}
                        strokeDashoffset={offset}
                      />
                    </svg>
                    <span className="absolute text-lg font-extrabold text-blue-700">
                      {skill.persen}%
                    </span>
                  </div>

                  <h3 className="text-xs font-extrabold tracking-widest text-slate-900 uppercase">
                    {skill.nama}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {skill.keterangan}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 5. LAYANAN SAYA (AKORDEON KIRI + PROFIL KANAN) ==================== */}
      <section
        id="layanan"
        className="scroll-mt-16 py-20 px-6 bg-gradient-to-b from-sky-50/70 via-white to-sky-50/50"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-3 max-w-xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[0.18em] uppercase text-slate-900">
              YANG SAYA KERJAKAN
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Fokus utama saya dalam membangun solusi digital berbasis web yang fungsional dan estetis.
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Kiri: Daftar Akordeon */}
            <div className="lg:col-span-6 space-y-3">
              {LAYANAN_AKORDEON.map((item, idx) => {
                const terbuka = akordeonAktif === idx;
                return (
                  <div
                    key={item.judul}
                    className="rounded-md border border-sky-200/80 bg-white shadow-xs overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setAkordeonAktif(terbuka ? -1 : idx)}
                      className={`w-full px-5 py-4 flex items-center justify-between text-left text-xs font-extrabold tracking-wider uppercase transition-colors cursor-pointer ${
                        terbuka
                          ? "bg-gradient-to-r from-blue-700 via-sky-500 to-sky-400 text-white"
                          : "bg-white text-slate-800 hover:bg-sky-50"
                      }`}
                    >
                      <span>{item.judul}</span>
                      {terbuka ? (
                        <Minus className="w-4 h-4 shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 shrink-0 text-blue-600" />
                      )}
                    </button>

                    {terbuka && (
                      <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white border-t border-sky-100">
                        {item.isi}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Kanan: Kartu Profil */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="relative w-full max-w-md">
                <div className="rounded-xl p-1.5 bg-gradient-to-tr from-blue-700 via-sky-400 to-white shadow-xl">
                  <div className="rounded-lg bg-[#081329] p-6 text-white flex flex-col sm:flex-row items-center gap-5">
                    <div className="w-28 h-32 rounded-lg overflow-hidden bg-gradient-to-b from-sky-300 to-blue-700 shrink-0">
                      <img
                        src={PROFIL.foto}
                        alt={PROFIL.namaDepan}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="text-[10px] font-extrabold tracking-widest text-sky-300 uppercase">
                        TENTANG SAYA • {PROFIL.kampus}
                      </span>
                      <h3 className="text-lg font-extrabold text-white">
                        {PROFIL.namaDepan} {PROFIL.namaBelakang}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Mahasiswa Teknik Informatika semester 5 yang antusias merancang aplikasi web modern dengan Next.js dan Tailwind CSS.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== PEMISAH GELOMBANG MIRING KE BAGIAN RIWAYAT ==================== */}
      <div className="bg-sky-50/50 leading-none overflow-hidden">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12"
          preserveAspectRatio="none"
        >
          <path d="M0 60L1440 60L1440 0L0 55L0 60Z" fill="#071126" />
        </svg>
      </div>

      {/* ==================== 6. PENGALAMAN & PENDIDIKAN (LINI MASA DUA KOLOM) ==================== */}
      <section
        id="riwayat"
        className="scroll-mt-16 py-20 px-6 bg-gradient-to-br from-[#071126] via-[#0c2147] to-[#091733] text-white"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
            {/* Garis Tengah Vertikal pada Layar Besar */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-1/2 top-16 bottom-4 w-px bg-gradient-to-b from-sky-300 via-blue-500 to-transparent -translate-x-1/2"
            />

            {/* Kolom Kiri: PENGALAMAN */}
            <div className="space-y-8">
              <div className="text-center lg:text-right lg:pr-8 space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-[0.16em] uppercase text-white">
                  PENGALAMAN
                </h2>
                <p className="text-xs text-sky-200/80">
                  Pengalaman pengembangan proyek web dan praktikum
                </p>
              </div>

              <div className="space-y-5 lg:pr-8">
                {PENGALAMAN.map((item, idx) => (
                  <motion.div
                    key={item.judul}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative rounded-md bg-white/10 backdrop-blur-xs border border-white/15 hover:border-sky-300/60 p-5 lg:text-right transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute top-6 -right-[37px] w-3 h-3 rounded-full bg-gradient-to-r from-white to-sky-400 ring-4 ring-blue-900"
                    />
                    <h3 className="text-xs font-extrabold tracking-wider text-sky-300 uppercase">
                      {item.judul}
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed mt-2">
                      {item.deskripsi}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Kolom Kanan: PENDIDIKAN (TK -> S1) */}
            <div className="space-y-8">
              <div className="text-center lg:text-left lg:pl-8 space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-[0.16em] uppercase text-white">
                  PENDIDIKAN
                </h2>
                <p className="text-xs text-sky-200/80">
                  Riwayat pendidikan formal dari TK hingga Perguruan Tinggi
                </p>
              </div>

              <div className="space-y-4 lg:pl-8">
                {PENDIDIKAN.map((edu, idx) => (
                  <motion.div
                    key={edu.judul}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="relative rounded-md bg-white/10 backdrop-blur-xs border border-white/15 hover:border-sky-300/60 p-5 transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute top-6 -left-[37px] w-3 h-3 rounded-full bg-gradient-to-r from-sky-400 to-white ring-4 ring-blue-900"
                    />
                    <h3 className="text-xs font-extrabold tracking-wider text-sky-300 uppercase">
                      {edu.judul}
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed mt-2">
                      {edu.deskripsi}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-sky-300/30 text-xs font-extrabold tracking-widest text-sky-200">
              2011 — 2026
            </span>
          </div>
        </div>
      </section>

      {/* ==================== 7. KONTAK ==================== */}
      <section
        id="kontak"
        className="scroll-mt-16 py-20 px-6 bg-gradient-to-b from-white via-sky-50/60 to-white"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-3 max-w-xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[0.18em] uppercase text-slate-900">
              KONTAK
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tertarik berkolaborasi atau berdiskusi seputar pengembangan situs web? Hubungi saya melalui informasi di bawah ini.
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto" />
          </motion.div>

          <div className="rounded-xl p-1 bg-gradient-to-r from-blue-700 via-sky-400 to-blue-500 shadow-xl">
            <div className="rounded-lg bg-white p-6 sm:p-8 space-y-6">
              {/* Bar Salin Surel Cepat */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-sky-50 border border-sky-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-md bg-gradient-to-br from-blue-700 to-sky-500 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-wider text-blue-700 uppercase">
                      SUREL UTAMA
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      {PROFIL.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSalinEmail}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-gradient-to-r from-blue-700 via-sky-500 to-sky-400 text-white text-xs font-bold shadow-sm hover:opacity-95 transition-all cursor-pointer shrink-0"
                >
                  {tersalin ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Surel</span>
                    </>
                  )}
                </button>
              </div>

              {/* Kisi Rincian Kontak */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="flex items-center gap-2 text-blue-700 font-extrabold uppercase tracking-wider text-[10px]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>ALAMAT</span>
                  </div>
                  <p className="font-semibold text-slate-800">{PROFIL.lokasi}</p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="flex items-center gap-2 text-blue-700 font-extrabold uppercase tracking-wider text-[10px]">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>TELEPON / WA</span>
                  </div>
                  <p className="font-semibold text-slate-800">{PROFIL.whatsapp}</p>
                </div>

                <a
                  href="https://www.instagram.com/mysfftrhmn?jplx=aG1oZmVmYnVodjRz&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 hover:border-blue-400 space-y-1 transition-colors"
                >
                  <div className="flex items-center gap-2 text-blue-700 font-extrabold uppercase tracking-wider text-[10px]">
                    <AtSign className="w-3.5 h-3.5" />
                    <span>INSTAGRAM</span>
                  </div>
                  <p className="font-semibold text-slate-800">{PROFIL.instagram}</p>
                </a>
              </div>

              <div className="text-center pt-1">
                <a
                  href={`mailto:${PROFIL.email}`}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-sm bg-gradient-to-r from-blue-700 via-sky-500 to-sky-400 text-white text-xs font-extrabold tracking-widest uppercase shadow-md hover:opacity-95 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Surel Sekarang</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== KAKI HALAMAN (FOOTER) ==================== */}
      <footer className="bg-[#071126] text-white py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-3">
            {PROFIL.sosialMedia.map((sosmed) => {
              const IconSosmed = sosmed.icon;
              return (
                <a
                  key={sosmed.nama}
                  href={sosmed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={sosmed.nama}
                  title={sosmed.nama}
                  className="w-9 h-9 rounded-sm bg-white/10 border border-white/15 hover:bg-gradient-to-r hover:from-blue-500 hover:to-sky-400 hover:text-slate-950 text-white flex items-center justify-center transition-all"
                >
                  <IconSosmed className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          <p className="text-xs text-slate-400">
            Hak Cipta Dilindungi © 2026 Oleh{" "}
            <strong className="text-sky-300">
              {PROFIL.namaDepan} {PROFIL.namaBelakang}
            </strong>{" "}
            (NIM {PROFIL.nim})
          </p>
        </div>
      </footer>

      {/* ==================== TOMBOL MELAYANG KEMBALI KE ATAS ==================== */}
      {tampilKeAtas && (
        <button
          type="button"
          onClick={() => scrollTo("top")}
          aria-label="Kembali ke atas"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-sm bg-gradient-to-tr from-blue-700 via-sky-400 to-white text-slate-950 shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* ==================== JENDELA DETAIL PROYEK ==================== */}
      {proyekAktif && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setProyekAktif(null)}
        >
          <div
            className="bg-white text-slate-800 border border-sky-200 rounded-lg max-w-lg w-full p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest text-blue-600 uppercase">
                  PROYEK #{proyekAktif.nomor} • {proyekAktif.kategori} •{" "}
                  {proyekAktif.tahun}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  {proyekAktif.judul}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProyekAktif(null)}
                className="p-1.5 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {proyekAktif.detail}
            </p>

            <div className="space-y-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
                Fitur Utama
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                {proyekAktif.fitur.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {proyekAktif.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-sm bg-sky-50 border border-sky-200 text-blue-800 text-[11px] font-bold"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setProyekAktif(null)}
                className="px-5 py-2 rounded-sm bg-gradient-to-r from-blue-700 via-sky-500 to-sky-400 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Tutup Rincian
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== JENDELA DAFTAR RIWAYAT HIDUP (+ CETAK PDF) ==================== */}
      {modalResume && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalResume(false)}
        >
          <div
            className="bg-white text-slate-800 border border-sky-200 rounded-lg max-w-lg w-full p-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-[10px] font-extrabold tracking-widest text-blue-600 uppercase">
                  DAFTAR RIWAYAT HIDUP • NIM {PROFIL.nim}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  {PROFIL.namaDepan} {PROFIL.namaBelakang}
                </h3>
                <p className="text-xs text-slate-500">
                  {PROFIL.kampus} • {PROFIL.lokasi}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalResume(false)}
                className="p-1.5 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600">
              <div>
                <p className="font-extrabold text-blue-700 text-xs uppercase tracking-wider mb-2">
                  Riwayat Pendidikan
                </p>
                <ul className="space-y-2 text-xs">
                  {PENDIDIKAN.map((edu) => (
                    <li
                      key={edu.judul}
                      className="p-2.5 rounded-md bg-sky-50/70 border border-sky-100"
                    >
                      <p className="font-bold text-slate-900">{edu.judul}</p>
                      <p className="text-slate-500 mt-0.5">{edu.deskripsi}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-extrabold text-blue-700 text-xs uppercase tracking-wider mb-1">
                  Fokus Keahlian
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Next.js 16 (App Router), React, TypeScript, Tailwind CSS, JavaScript ES6+, Manipulasi DOM, dan Perancangan UI/UX Responsif.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-blue-700" />
                <span>Cetak / Simpan PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setModalResume(false)}
                className="px-5 py-2 rounded-sm bg-gradient-to-r from-blue-700 via-sky-500 to-sky-400 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Tutup Riwayat Hidup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
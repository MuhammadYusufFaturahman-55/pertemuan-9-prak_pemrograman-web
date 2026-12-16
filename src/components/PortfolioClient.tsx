"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  FileText,
  Globe,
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
  ShieldCheck,
  Sparkles,
  Trophy,
  Wallet,
  X,
} from "lucide-react";
import type {
  KategoriProyek,
  PortfolioBundleDTO,
  ProyekDTO,
  ProyekIconKey,
} from "@/lib/portfolio-types";

function IconGithub({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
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
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const PROYEK_ICON_MAP: Record<ProyekIconKey, React.ElementType> = {
  Wallet,
  GraduationCap,
  Cpu,
  Layers,
  Code2,
  Globe,
};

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

const DERETAN_TEKNOLOGI = [
  "NEXT.JS 16 APP ROUTER",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "PRISMA ORM",
  "MYSQL DATABASE",
  "REACT JS",
  "MOTION ANIMATION",
  "DESAIN UI/UX RESPONSIF",
];

const MENU_NAVIGASI = [
  { label: "PORTOFOLIO", target: "portofolio" },
  { label: "KEAHLIAN", target: "keahlian" },
  { label: "LAYANAN", target: "layanan" },
  { label: "RIWAYAT", target: "riwayat" },
  { label: "KONTAK", target: "kontak" },
];

type Props = {
  data: PortfolioBundleDTO;
};

export default function PortfolioClient({ data }: Props) {
  const { profil, proyek, keahlian, layanan, pengalaman, pendidikan } = data;

  const [filterProyek, setFilterProyek] = useState<KategoriProyek>("SEMUA");
  const [kataKunci, setKataKunci] = useState("");
  const [proyekAktif, setProyekAktif] = useState<ProyekDTO | null>(null);
  const [akordeonAktif, setAkordeonAktif] = useState<number>(0);
  const [tersalin, setTersalin] = useState(false);
  const [modalResume, setModalResume] = useState(false);
  const [menuMobileTerbuka, setMenuMobileTerbuka] = useState(false);
  const [sapaanWaktu, setSapaanWaktu] = useState("HALO, SAYA");
  const [marqueeDijeda, setMarqueeDijeda] = useState(false);

  const [scrollPersen, setScrollPersen] = useState(0);
  const [tampilKeAtas, setTampilKeAtas] = useState(false);
  const [bagianAktif, setBagianAktif] = useState<string>("");

  const [formNama, setFormNama] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubjek, setFormSubjek] = useState("");
  const [formPesan, setFormPesan] = useState("");
  const [kirimLoading, setKirimLoading] = useState(false);
  const [kirimError, setKirimError] = useState<string | null>(null);
  const [kirimSukses, setKirimSukses] = useState<string | null>(null);

  const sosialMedia = [
    { nama: "GitHub", url: profil.githubUrl, icon: IconGithub },
    { nama: "Instagram", url: profil.instagramUrl, icon: IconInstagram },
  ];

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

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progres = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPersen(progres);
      setTampilKeAtas(scrollTop > 450);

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

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProyekAktif(null);
        setModalResume(false);
        setMenuMobileTerbuka(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const terkunci = Boolean(proyekAktif || modalResume);
    document.body.style.overflow = terkunci ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [proyekAktif, modalResume]);

  const proyekTersaring = proyek.filter((item) => {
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
    navigator.clipboard.writeText(profil.email);
    setTersalin(true);
    setTimeout(() => setTersalin(false), 2500);
  };

  const handleKirimPesan = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setKirimError(null);
    setKirimSukses(null);

    if (!formNama.trim() || !formEmail.trim() || !formSubjek.trim() || !formPesan.trim()) {
      setKirimError("Mohon lengkapi nama, email, subjek, dan isi pesan.");
      return;
    }

    setKirimLoading(true);
    try {
      const response = await fetch("/api/pesan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: formNama,
          email: formEmail,
          subjek: formSubjek,
          pesan: formPesan,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setKirimError(result.error || "Pesan gagal dikirim. Silakan coba lagi.");
        return;
      }

      setKirimSukses(
        "Pesan berhasil dikirim dan tersimpan di database. Terima kasih sudah menghubungi."
      );
      setFormNama("");
      setFormEmail("");
      setFormSubjek("");
      setFormPesan("");
    } catch {
      setKirimError("Tidak dapat terhubung ke server. Periksa koneksi Anda.");
    } finally {
      setKirimLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-sky-500 selection:text-white overflow-x-clip">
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
        .animate-marquee-jalan:hover,
        .animate-marquee-jalan.marquee-paused {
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

      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-900/10">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-white transition-all duration-150"
          style={{ width: `${scrollPersen}%` }}
        />
      </div>

      <header className="sticky top-0 z-40 bg-[#081226]/95 backdrop-blur-md border-b border-white/10 text-white pt-[env(safe-area-inset-top)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => scrollTo("top")}
            className="flex items-center gap-2 sm:gap-2.5 min-h-[44px] min-w-0 flex-1 sm:flex-initial text-left"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-white via-sky-300 to-blue-600 text-slate-950 flex items-center justify-center font-black text-base shadow-md shrink-0">
              {profil.namaDepan.charAt(0) || "Y"}
            </span>
            <span className="font-extrabold text-[11px] sm:text-sm tracking-wider sm:tracking-widest uppercase bg-gradient-to-r from-white via-sky-200 to-blue-400 bg-clip-text text-transparent truncate">
              {profil.brand}
            </span>
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-[11px] font-bold tracking-widest"
          >
            {MENU_NAVIGASI.map((nav) => {
              const aktif = bagianAktif === nav.target;
              return (
                <button
                  key={nav.target}
                  type="button"
                  onClick={() => scrollTo(nav.target)}
                  className={`relative py-2 transition-colors ${
                    aktif ? "text-sky-300" : "text-slate-200 hover:text-white"
                  }`}
                >
                  <span>{nav.label}</span>
                  {aktif && (
                    <motion.span
                      layoutId="garisMenuAktif"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-white via-sky-300 to-blue-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setModalResume(true)}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 min-h-[44px] min-w-[44px] rounded-sm bg-gradient-to-r from-blue-600 via-sky-400 to-white text-slate-950 text-[11px] font-extrabold tracking-wider uppercase shadow-md hover:opacity-95 active:scale-[0.98] transition-all"
            >
              <span
                aria-hidden="true"
                className="animate-shimmer-tombol pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-white/50 blur-[2px] -translate-x-full"
              />
              <FileText aria-hidden="true" className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10 hidden sm:inline">Riwayat Hidup</span>
              <span className="relative z-10 sm:hidden">CV</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuMobileTerbuka(!menuMobileTerbuka)}
              aria-label={menuMobileTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuMobileTerbuka}
              className="md:hidden inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] rounded-lg bg-white/10 active:bg-white/20 text-white text-xs font-bold"
            >
              {menuMobileTerbuka ? (
                <X aria-hidden="true" className="w-4 h-4" />
              ) : (
                <Menu aria-hidden="true" className="w-4 h-4" />
              )}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {menuMobileTerbuka && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden bg-[#0a1733] border-b border-white/15 px-4 py-3 space-y-1.5 max-h-[70dvh] overflow-y-auto shadow-xl"
          >
            {MENU_NAVIGASI.map((nav) => (
              <button
                key={nav.target}
                type="button"
                onClick={() => scrollTo(nav.target)}
                className={`flex items-center justify-between w-full text-left min-h-[44px] px-3.5 rounded-md text-xs font-bold tracking-wider transition-colors ${
                  bagianAktif === nav.target
                    ? "bg-blue-700 text-white"
                    : "text-slate-100 active:bg-white/15 hover:bg-white/10"
                }`}
              >
                <span>{nav.label}</span>
              </button>
            ))}
            <div className="pt-1.5 mt-1.5 border-t border-white/10">
              <Link
                href="/admin"
                onClick={() => setMenuMobileTerbuka(false)}
                className="flex items-center gap-2 w-full min-h-[44px] px-3.5 rounded-md text-xs font-bold tracking-wider text-sky-300 active:bg-white/15 hover:bg-white/10"
              >
                <ShieldCheck aria-hidden="true" className="w-4 h-4" />
                <span>PANEL ADMIN</span>
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative bg-gradient-to-br from-[#061024] via-[#0d254c] to-[#1d4ed8] text-white overflow-hidden">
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

          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-3.5 sm:space-y-4 text-center lg:text-left"
            >
              <p className="text-[11px] sm:text-xs font-bold tracking-wider text-sky-200 uppercase">
                Terbuka untuk Kerja &amp; Kolaborasi • NIM {profil.nim}
              </p>

              <div className="space-y-1">
                <p className="text-sm sm:text-xl lg:text-2xl font-light tracking-widest text-sky-200 uppercase">
                  {sapaanWaktu}
                </p>
                <h1 className="text-[clamp(1.75rem,7.5vw,3.25rem)] font-black tracking-tight leading-[1.08] uppercase break-words">
                  <span className="block text-white">{profil.namaDepan}</span>
                  <span className="block bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent">
                    {profil.namaBelakang}
                  </span>
                </h1>
              </div>

              <p className="text-[11px] sm:text-sm font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-sky-100/90 uppercase pt-0.5 leading-relaxed">
                {profil.subJudul}
              </p>

              <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("portofolio")}
                  className="group relative overflow-hidden w-full sm:w-auto px-6 min-h-[46px] rounded-sm bg-gradient-to-r from-white via-sky-100 to-sky-300 text-slate-950 text-xs font-extrabold tracking-widest uppercase shadow-lg active:scale-[0.98] sm:hover:scale-[1.02] transition-all"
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
                  className="w-full sm:w-auto px-6 min-h-[46px] rounded-sm border border-white/40 bg-white/10 active:bg-white/25 hover:bg-white/20 text-white text-xs font-bold tracking-widest uppercase transition-colors"
                >
                  Daftar Riwayat Hidup
                </button>

                <div className="flex items-center justify-center sm:justify-start gap-2.5 pt-1 sm:pt-0 sm:pl-1">
                  {sosialMedia.map((sosmed) => {
                    const IconSosmed = sosmed.icon;
                    return (
                      <a
                        key={sosmed.nama}
                        href={sosmed.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={sosmed.nama}
                        title={sosmed.nama}
                        className="w-11 h-11 rounded-sm bg-white/10 border border-white/25 active:bg-white active:text-blue-900 hover:bg-white hover:text-blue-900 text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                      >
                        <IconSosmed className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5 flex justify-center lg:justify-end items-end"
            >
              <div className="relative w-56 h-64 sm:w-80 sm:h-[390px] flex items-end justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 w-64 h-64 rounded-full bg-gradient-to-tr from-sky-400 to-white opacity-30 blur-2xl"
                />
                <img
                  src={profil.foto}
                  alt={`Foto profil ${profil.namaDepan} ${profil.namaBelakang}`}
                  width={320}
                  height={390}
                  fetchPriority="high"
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

          <div
            aria-hidden="true"
            className="relative z-20 w-full overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-10 sm:h-14"
              preserveAspectRatio="none"
            >
              <path
                d="M0 70L1440 70L1440 15C1120 65 480 -15 0 45L0 70Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        <section
          className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white relative"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-8">
            {EMPAT_PILAR.map((pilar, idx) => {
              const IconPilar = pilar.icon;
              return (
                <motion.div
                  key={pilar.judul}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="text-center space-y-2.5 sm:space-y-4 group p-4 sm:p-6 rounded-xl bg-white/95 border border-sky-100 hover:border-blue-400/50 hover:shadow-xl hover:shadow-sky-500/10 transition-all"
                >
                  <div className="relative w-14 h-14 sm:w-20 sm:h-20 mx-auto flex items-center justify-center">
                    <div className="w-11 h-11 sm:w-14 sm:h-14 rotate-45 rounded-md bg-gradient-to-br from-white via-sky-100 to-blue-100 border-2 border-blue-500/40 group-hover:border-blue-600 group-hover:rotate-[55deg] transition-all duration-300 flex items-center justify-center shadow-xs">
                      <IconPilar
                        aria-hidden="true"
                        className="-rotate-45 group-hover:-rotate-[55deg] transition-transform duration-300 w-5 h-5 sm:w-6 sm:h-6 text-blue-700"
                      />
                    </div>
                  </div>

                  <h2 className="text-[11px] sm:text-xs font-extrabold tracking-[0.12em] sm:tracking-[0.16em] text-slate-900 uppercase pt-1">
                    {pilar.judul}
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                    {pilar.deskripsi}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <div className="py-2 sm:py-3 bg-gradient-to-r from-blue-800 via-blue-700 to-blue-800 text-white overflow-hidden border-y border-sky-300/30 shadow-inner relative">
          <div className="flex items-center">
            <div className="flex-1 overflow-hidden">
              <div
                className={`animate-marquee-jalan items-center gap-6 sm:gap-8 ${
                  marqueeDijeda ? "marquee-paused" : ""
                }`}
              >
                {[...DERETAN_TEKNOLOGI, ...DERETAN_TEKNOLOGI].map((tech, idx) => (
                  <div
                    key={`${tech}-${idx}`}
                    className="flex items-center gap-6 sm:gap-8 shrink-0 text-[11px] font-extrabold tracking-[0.18em] sm:tracking-[0.22em] uppercase"
                  >
                    <span>{tech}</span>
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rotate-45 bg-white/80 inline-block"
                    />
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMarqueeDijeda((prev) => !prev)}
              className="shrink-0 mx-2.5 sm:mx-3 px-3.5 min-h-[44px] rounded bg-slate-950/60 active:bg-slate-950/90 hover:bg-slate-950/80 text-[11px] font-bold text-white border border-white/25"
            >
              {marqueeDijeda ? "Jalankan" : "Jeda"}
            </button>
          </div>
        </div>

        <section
          id="portofolio"
          className="scroll-mt-16 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-[#081329] via-[#0b1c3d] to-[#081329] text-white relative overflow-hidden"
        >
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
              <p className="text-xs text-sky-200 leading-relaxed">
                Kumpulan karya pengembangan web dan eksplorasi antarmuka modern yang diambil langsung dari database MySQL.
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 via-sky-300 to-white mx-auto" />
            </motion.div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
                {(
                  ["SEMUA", "APLIKASI WEB", "SISTEM WEB", "ANTARMUKA UI"] as const
                ).map((kat) => (
                  <button
                    key={kat}
                    type="button"
                    onClick={() => setFilterProyek(kat)}
                    className={`shrink-0 px-4 min-h-[44px] rounded-sm text-[11px] font-bold tracking-wider uppercase transition-all ${
                      filterProyek === kat
                        ? "bg-gradient-to-r from-blue-500 via-sky-400 to-white text-slate-950 shadow-md"
                        : "bg-white/10 text-slate-200 active:bg-white/25 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {kat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <label htmlFor="cari-proyek" className="sr-only">
                  Cari judul atau teknologi proyek
                </label>
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-sky-300 absolute left-3 top-1/2 -translate-y-1/2"
                />
                <input
                  id="cari-proyek"
                  type="search"
                  value={kataKunci}
                  onChange={(e) => setKataKunci(e.target.value)}
                  placeholder="Cari judul atau teknologi..."
                  className="w-full pl-9 pr-3 min-h-[44px] rounded-sm bg-white/10 border border-white/20 focus:border-sky-300 text-base sm:text-xs text-white placeholder:text-slate-300"
                />
              </div>
            </div>

            {proyek.length === 0 ? (
              <div className="text-center py-12 px-6 rounded-lg bg-white/5 border border-white/15 space-y-3">
                <p className="text-sm text-sky-100">
                  Belum ada proyek yang tersimpan di database. Tambahkan proyek pertama Anda melalui panel admin.
                </p>
                <Link
                  href="/admin"
                  className="inline-flex items-center px-4 min-h-[44px] rounded-sm bg-sky-400 text-slate-950 text-xs font-bold"
                >
                  Buka Panel Admin
                </Link>
              </div>
            ) : proyekTersaring.length === 0 ? (
              <div className="text-center py-12 px-6 rounded-lg bg-white/5 border border-white/15 space-y-3">
                <p className="text-sm text-sky-100">
                  Proyek dengan kata kunci{" "}
                  <strong>&ldquo;{kataKunci}&rdquo;</strong> tidak ditemukan.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterProyek("SEMUA");
                    setKataKunci("");
                  }}
                  className="px-4 min-h-[44px] rounded-sm bg-sky-400 text-slate-950 text-xs font-bold"
                >
                  Atur Ulang Pencarian
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {proyekTersaring.map((item, idx) => {
                  const IconProyek = PROYEK_ICON_MAP[item.iconKey] ?? Layers;
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="group relative rounded-lg overflow-hidden border border-white/15 bg-[#060e1f] shadow-xl hover:border-sky-300/60 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                    >
                      <div className="bg-[#0d1b36] px-3.5 sm:px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2 sm:gap-3">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>

                        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-sky-200 font-mono min-w-0 max-w-[180px] sm:max-w-[220px]">
                          <Lock aria-hidden="true" className="w-2.5 h-2.5 text-sky-400 shrink-0" />
                          <span className="truncate">{item.urlMockup}</span>
                        </div>

                        <span className="text-[10px] font-bold text-slate-300 shrink-0">
                          {item.tahun}
                        </span>
                      </div>

                      <div
                        className={`h-40 sm:h-44 bg-gradient-to-br ${item.gradasiKartu} p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden`}
                      >
                        <div className="flex items-center justify-between z-10">
                          <span className="px-2.5 py-1 rounded-sm bg-slate-950/85 text-white text-[10px] font-extrabold tracking-widest uppercase">
                            {item.kategori}
                          </span>
                          <div className="w-10 h-10 rounded-md bg-white/95 text-blue-900 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                            <IconProyek aria-hidden="true" className="w-5 h-5" />
                          </div>
                        </div>

                        <div className="z-10 flex items-end justify-between gap-2">
                          <div className="px-3.5 py-2 rounded-md bg-slate-950/85 border border-white/15">
                            <p className="text-[10px] text-sky-300 font-semibold">
                              {item.statLabel}
                            </p>
                            <p className="text-xs sm:text-sm font-extrabold text-white">
                              {item.statNilai}
                            </p>
                          </div>

                          <span
                            aria-hidden="true"
                            className="text-4xl font-black text-slate-950/30 select-none leading-none"
                          >
                            #{item.nomor}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 sm:p-6 space-y-3 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-sky-300 transition-colors">
                            {item.judul}
                          </h3>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="w-4 h-4 text-sky-300 shrink-0 mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                          />
                        </div>

                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed flex-1">
                          {item.deskripsi}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1 sm:pt-2">
                          {item.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-sm bg-sky-500/15 border border-sky-400/25 text-[11px] font-semibold text-sky-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="pt-2 sm:pt-3">
                          <button
                            type="button"
                            onClick={() => setProyekAktif(item)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-sm bg-white/10 active:bg-sky-400 active:text-slate-950 hover:bg-sky-400 hover:text-slate-950 text-sky-200 text-xs font-bold transition-colors"
                          >
                            <span>Lihat Rincian Proyek</span>
                            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section
          id="keahlian"
          className="scroll-mt-16 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto space-y-8 sm:space-y-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-3 max-w-xl mx-auto"
            >
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-[0.16em] sm:tracking-[0.18em] uppercase text-slate-900">
                KEAHLIAN
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tingkat penguasaan teknologi antarmuka dan perangkat pengembangan web modern.
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto" />
            </motion.div>

            {keahlian.length === 0 ? (
              <p className="text-center text-sm text-slate-600">
                Data keahlian belum ditambahkan. Anda dapat mengisinya dari panel admin.
              </p>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8 lg:gap-10">
                {keahlian.map((skill, idx) => {
                  const radius = 44;
                  const keliling = 2 * Math.PI * radius;
                  const offset = keliling - (skill.persen / 100) * keliling;

                  return (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="text-center space-y-2.5 sm:space-y-4 group p-3.5 sm:p-5 rounded-xl border border-slate-100 sm:border-transparent hover:border-sky-200 hover:bg-sky-50/70 transition-all"
                    >
                      <div className="relative w-20 h-20 sm:w-28 sm:h-28 mx-auto flex items-center justify-center">
                        <svg
                          className="w-20 h-20 sm:w-28 sm:h-28 -rotate-90"
                          viewBox="0 0 100 100"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient
                              id={`grad-skill-${skill.id}`}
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
                            stroke={`url(#grad-skill-${skill.id})`}
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={keliling}
                            strokeDashoffset={offset}
                          />
                        </svg>
                        <span className="absolute text-sm sm:text-lg font-extrabold text-blue-700">
                          {skill.persen}%
                        </span>
                      </div>

                      <h3 className="text-[11px] sm:text-xs font-extrabold tracking-wider sm:tracking-widest text-slate-900 uppercase">
                        {skill.nama}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                        {skill.keterangan}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section
          id="layanan"
          className="scroll-mt-16 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-sky-50/70 via-white to-sky-50/50"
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
              <p className="text-xs text-slate-600 leading-relaxed">
                Fokus utama saya dalam membangun solusi digital berbasis web yang fungsional dan estetis.
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-3">
                {layanan.length === 0 ? (
                  <p className="text-sm text-slate-600">
                    Daftar layanan belum diisi. Tambahkan layanan melalui panel admin.
                  </p>
                ) : (
                  layanan.map((item, idx) => {
                    const terbuka = akordeonAktif === idx;
                    return (
                      <div
                        key={item.id}
                        className="rounded-md border border-sky-200/80 bg-white shadow-xs overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={terbuka}
                          onClick={() => setAkordeonAktif(terbuka ? -1 : idx)}
                          className={`w-full px-5 min-h-[52px] flex items-center justify-between text-left text-xs font-extrabold tracking-wider uppercase transition-colors ${
                            terbuka
                              ? "bg-blue-700 text-white"
                              : "bg-white text-slate-800 hover:bg-sky-50"
                          }`}
                        >
                          <span>{item.judul}</span>
                          {terbuka ? (
                            <Minus aria-hidden="true" className="w-4 h-4 shrink-0" />
                          ) : (
                            <Plus
                              aria-hidden="true"
                              className="w-4 h-4 shrink-0 text-blue-700"
                            />
                          )}
                        </button>

                        {terbuka && (
                          <div className="px-5 py-4 text-xs sm:text-sm text-slate-700 leading-relaxed bg-white border-t border-sky-100">
                            {item.isi}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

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
                          src={profil.foto}
                          alt={`Potret ${profil.namaDepan} ${profil.namaBelakang}`}
                          width={112}
                          height={128}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="space-y-2 text-center sm:text-left">
                        <span className="text-[10px] font-extrabold tracking-widest text-sky-300 uppercase">
                          TENTANG SAYA • {profil.kampus}
                        </span>
                        <h3 className="text-lg font-extrabold text-white">
                          {profil.namaDepan} {profil.namaBelakang}
                        </h3>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {profil.tentangSingkat}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <div className="bg-sky-50/50 leading-none overflow-hidden" aria-hidden="true">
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

        <section
          id="riwayat"
          className="scroll-mt-16 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-br from-[#071126] via-[#0c2147] to-[#091733] text-white"
        >
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-1/2 top-16 bottom-4 w-px bg-gradient-to-b from-sky-300 via-blue-500 to-transparent -translate-x-1/2"
              />

              <div className="space-y-8">
                <div className="text-center lg:text-right lg:pr-8 space-y-2">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-[0.16em] uppercase text-white">
                    PENGALAMAN
                  </h2>
                  <p className="text-xs text-sky-200">
                    Pengalaman pengembangan proyek web dan praktikum
                  </p>
                </div>

                <div className="space-y-5 lg:pr-8">
                  {pengalaman.length === 0 ? (
                    <p className="text-xs text-slate-300 lg:text-right">
                      Belum ada catatan pengalaman.
                    </p>
                  ) : (
                    pengalaman.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.5, delay: idx * 0.08 }}
                        className="relative rounded-md bg-white/10 border border-white/15 hover:border-sky-300/60 p-5 lg:text-right transition-colors"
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
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-8">
                <div className="text-center lg:text-left lg:pl-8 space-y-2">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-[0.16em] uppercase text-white">
                    PENDIDIKAN
                  </h2>
                  <p className="text-xs text-sky-200">
                    Riwayat pendidikan formal dari TK hingga Perguruan Tinggi
                  </p>
                </div>

                <div className="space-y-4 lg:pl-8">
                  {pendidikan.length === 0 ? (
                    <p className="text-xs text-slate-300">
                      Belum ada catatan pendidikan.
                    </p>
                  ) : (
                    pendidikan.map((edu, idx) => (
                      <motion.div
                        key={edu.id}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.5, delay: idx * 0.06 }}
                        className="relative rounded-md bg-white/10 border border-white/15 hover:border-sky-300/60 p-5 transition-colors"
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
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="text-center pt-4">
              <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-sky-300/30 text-xs font-extrabold tracking-widest text-sky-200">
                2011 - 2026
              </span>
            </div>
          </div>
        </section>

        <section
          id="kontak"
          className="scroll-mt-16 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gradient-to-b from-white via-sky-50/60 to-white"
        >
          <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-3 max-w-xl mx-auto"
            >
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-[0.16em] sm:tracking-[0.18em] uppercase text-slate-900">
                KONTAK
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tertarik berkolaborasi atau berdiskusi seputar pengembangan situs web? Kirim pesan langsung melalui formulir atau gunakan kontak di bawah ini.
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-600 to-sky-400 mx-auto" />
            </motion.div>

            <div className="rounded-xl p-1 bg-gradient-to-r from-blue-700 via-sky-500 to-blue-600 shadow-lg">
              <div className="rounded-lg bg-white p-4 sm:p-8 space-y-5 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-lg bg-sky-50 border border-sky-200">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-blue-700 text-white flex items-center justify-center shrink-0">
                      <Mail aria-hidden="true" className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-wider text-blue-800 uppercase">
                        SUREL UTAMA
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {profil.email}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSalinEmail}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-sm bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow-sm transition-colors shrink-0"
                  >
                    {tersalin ? (
                      <>
                        <Check aria-hidden="true" className="w-3.5 h-3.5" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                        <span>Salin Surel</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center gap-2 text-blue-800 font-extrabold uppercase tracking-wider text-[10px]">
                      <MapPin aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>ALAMAT</span>
                    </div>
                    <p className="font-semibold text-slate-800">{profil.lokasi}</p>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center gap-2 text-blue-800 font-extrabold uppercase tracking-wider text-[10px]">
                      <MessageCircle aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>TELEPON / WA</span>
                    </div>
                    <p className="font-semibold text-slate-800">{profil.whatsapp}</p>
                  </div>

                  <a
                    href={profil.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-600 space-y-1 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-blue-800 font-extrabold uppercase tracking-wider text-[10px]">
                      <AtSign aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>INSTAGRAM</span>
                    </div>
                    <p className="font-semibold text-slate-800">{profil.instagram}</p>
                  </a>
                </div>

                <form
                  onSubmit={handleKirimPesan}
                  noValidate
                  className="pt-4 border-t border-slate-200 space-y-4"
                >
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Kirim Pesan Langsung
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Pesan yang Anda kirim akan tersimpan di database dan dapat dibaca melalui panel admin.
                    </p>
                  </div>

                  {kirimError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-300 text-red-800 text-xs font-medium"
                    >
                      <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{kirimError}</span>
                    </div>
                  )}

                  {kirimSukses && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 p-3.5 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-medium"
                    >
                      <CheckCircle2 aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{kirimSukses}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="kontak-nama"
                        className="block text-xs font-bold text-slate-800"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="kontak-nama"
                        type="text"
                        autoComplete="name"
                        required
                        value={formNama}
                        onChange={(e) => setFormNama(e.target.value)}
                        placeholder="Nama lengkap Anda"
                        className="w-full px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="kontak-email"
                        className="block text-xs font-bold text-slate-800"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="kontak-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="kontak-subjek"
                      className="block text-xs font-bold text-slate-800"
                    >
                      Subjek
                    </label>
                    <input
                      id="kontak-subjek"
                      type="text"
                      required
                      value={formSubjek}
                      onChange={(e) => setFormSubjek(e.target.value)}
                      placeholder="Topik diskusi atau kolaborasi"
                      className="w-full px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="kontak-pesan"
                      className="block text-xs font-bold text-slate-800"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="kontak-pesan"
                      rows={4}
                      required
                      value={formPesan}
                      onChange={(e) => setFormPesan(e.target.value)}
                      placeholder="Tulis pesan Anda minimal 10 karakter"
                      className="w-full p-3.5 rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500"
                    />
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <a
                      href={`mailto:${profil.email}`}
                      className="text-center sm:text-left text-xs font-bold text-blue-700 hover:underline py-2.5 min-h-[44px] inline-flex items-center justify-center sm:justify-start"
                    >
                      Atau buka aplikasi email bawaan
                    </a>

                    <button
                      type="submit"
                      disabled={kirimLoading}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-sm bg-blue-700 active:bg-blue-900 hover:bg-blue-800 disabled:bg-slate-400 text-white text-xs font-extrabold tracking-widest uppercase shadow-sm transition-colors"
                    >
                      <Send aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>{kirimLoading ? "Mengirim..." : "Kirim Pesan"}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#071126] text-white pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-3">
            {sosialMedia.map((sosmed) => {
              const IconSosmed = sosmed.icon;
              return (
                <a
                  key={sosmed.nama}
                  href={sosmed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={sosmed.nama}
                  title={sosmed.nama}
                  className="w-11 h-11 rounded-sm bg-white/10 border border-white/15 active:bg-sky-400 active:text-slate-950 hover:bg-sky-400 hover:text-slate-950 text-white flex items-center justify-center transition-all"
                >
                  <IconSosmed className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Hak Cipta Dilindungi © 2026 Oleh{" "}
            <strong className="text-sky-300">
              {profil.namaDepan} {profil.namaBelakang}
            </strong>{" "}
            (NIM {profil.nim})
          </p>

          <Link
            href="/admin"
            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-sm bg-white/10 active:bg-white/25 hover:bg-white/20 border border-white/15 text-xs font-semibold text-sky-200 transition-colors"
          >
            <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Kelola Konten (Admin)</span>
          </Link>
        </div>
      </footer>

      {tampilKeAtas && (
        <button
          type="button"
          onClick={() => scrollTo("top")}
          aria-label="Kembali ke atas"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-6 z-40 w-12 h-12 rounded-md bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white shadow-xl flex items-center justify-center transition-colors"
        >
          <ArrowUp aria-hidden="true" className="w-5 h-5" />
        </button>
      )}

      {proyekAktif && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-proyek-judul"
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setProyekAktif(null)}
        >
          <div
            className="bg-white text-slate-800 border-t sm:border border-sky-200 rounded-t-2xl sm:rounded-lg max-w-lg w-full p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-5 shadow-2xl max-h-[88dvh] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden w-10 h-1.5 rounded-full bg-slate-300 mx-auto -mt-1" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest text-blue-700 uppercase">
                  PROYEK #{proyekAktif.nomor} • {proyekAktif.kategori} •{" "}
                  {proyekAktif.tahun}
                </span>
                <h3
                  id="modal-proyek-judul"
                  className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1"
                >
                  {proyekAktif.judul}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup rincian proyek"
                onClick={() => setProyekAktif(null)}
                className="w-11 h-11 shrink-0 flex items-center justify-center rounded-md text-slate-600 active:bg-slate-200 hover:text-slate-900 hover:bg-slate-100"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {proyekAktif.detail}
            </p>

            {proyekAktif.fitur.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-blue-800">
                  Fitur Utama
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {proyekAktif.fitur.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {proyekAktif.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-sm bg-sky-50 border border-sky-200 text-blue-900 text-[11px] font-bold"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setProyekAktif(null)}
                className="w-full sm:w-auto px-5 min-h-[46px] rounded-sm bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
              >
                Tutup Rincian
              </button>
            </div>
          </div>
        </div>
      )}

      {modalResume && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-resume-judul"
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setModalResume(false)}
        >
          <div
            className="bg-white text-slate-800 border-t sm:border border-sky-200 rounded-t-2xl sm:rounded-lg max-w-lg w-full p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-5 shadow-2xl max-h-[88dvh] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden w-10 h-1.5 rounded-full bg-slate-300 mx-auto -mt-1" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-[10px] font-extrabold tracking-widest text-blue-700 uppercase">
                  DAFTAR RIWAYAT HIDUP • NIM {profil.nim}
                </p>
                <h3
                  id="modal-resume-judul"
                  className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5"
                >
                  {profil.namaDepan} {profil.namaBelakang}
                </h3>
                <p className="text-xs text-slate-600">
                  {profil.kampus} • {profil.lokasi}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup daftar riwayat hidup"
                onClick={() => setModalResume(false)}
                className="w-11 h-11 shrink-0 flex items-center justify-center rounded-md text-slate-600 active:bg-slate-200 hover:text-slate-900 hover:bg-slate-100"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div>
                <p className="font-extrabold text-blue-800 text-xs uppercase tracking-wider mb-2">
                  Riwayat Pendidikan
                </p>
                <ul className="space-y-2 text-xs">
                  {pendidikan.map((edu) => (
                    <li
                      key={edu.id}
                      className="p-2.5 rounded-md bg-sky-50 border border-sky-100"
                    >
                      <p className="font-bold text-slate-900">{edu.judul}</p>
                      <p className="text-slate-600 mt-0.5">{edu.deskripsi}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-extrabold text-blue-800 text-xs uppercase tracking-wider mb-1">
                  Fokus Keahlian
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {profil.fokusKeahlian}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[46px] rounded-sm bg-slate-100 active:bg-slate-200 hover:bg-slate-200 text-slate-900 text-xs font-bold"
              >
                <Printer aria-hidden="true" className="w-3.5 h-3.5 text-blue-700" />
                <span>Cetak / Simpan PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setModalResume(false)}
                className="w-full sm:w-auto px-5 min-h-[46px] rounded-sm bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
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

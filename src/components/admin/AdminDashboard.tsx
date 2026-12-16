"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Gauge,
  GraduationCap,
  Inbox,
  LogOut,
  MailOpen,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  User,
  Wrench,
  X,
} from "lucide-react";
import type {
  KeahlianDTO,
  LayananDTO,
  PendidikanDTO,
  PengalamanDTO,
  PesanKontakDTO,
  PortfolioBundleDTO,
  ProfilDTO,
  ProyekDTO,
} from "@/lib/portfolio-types";
import {
  KeahlianFormModal,
  ProyekFormModal,
  SimpleEntityModal,
} from "@/components/admin/AdminModals";

type SectionKey =
  | "profil"
  | "proyek"
  | "keahlian"
  | "layanan"
  | "pengalaman"
  | "pendidikan"
  | "pesan";

type Props = {
  user: { id: number; username: string; nama: string };
  initialData: PortfolioBundleDTO | null;
  initialPesan: PesanKontakDTO[];
};

const EMPTY_PROFIL: ProfilDTO = {
  id: 1,
  brand: "",
  namaDepan: "",
  namaBelakang: "",
  nim: "",
  subJudul: "",
  tentangSingkat: "",
  fokusKeahlian: "",
  kampus: "",
  lokasi: "",
  foto: "/profil.png",
  email: "",
  instagram: "",
  instagramUrl: "",
  githubUrl: "",
  whatsapp: "",
};

const NAV_GROUPS: {
  group: string;
  items: { key: SectionKey; label: string; icon: React.ElementType }[];
}[] = [
  {
    group: "Konten Portofolio",
    items: [
      { key: "proyek", label: "Proyek", icon: FolderKanban },
      { key: "profil", label: "Profil", icon: User },
      { key: "keahlian", label: "Keahlian", icon: Gauge },
      { key: "layanan", label: "Layanan", icon: Wrench },
      { key: "pengalaman", label: "Pengalaman", icon: Briefcase },
      { key: "pendidikan", label: "Pendidikan", icon: GraduationCap },
    ],
  },
  {
    group: "Komunikasi",
    items: [{ key: "pesan", label: "Pesan Masuk", icon: Inbox }],
  },
];

export default function AdminDashboard({
  user,
  initialData,
  initialPesan,
}: Props) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<SectionKey>("proyek");
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [profilForm, setProfilForm] = useState<ProfilDTO>(
    initialData?.profil ?? EMPTY_PROFIL
  );
  const [proyekList, setProyekList] = useState<ProyekDTO[]>(
    initialData?.proyek ?? []
  );
  const [keahlianList, setKeahlianList] = useState<KeahlianDTO[]>(
    initialData?.keahlian ?? []
  );
  const [layananList, setLayananList] = useState<LayananDTO[]>(
    initialData?.layanan ?? []
  );
  const [pengalamanList, setPengalamanList] = useState<PengalamanDTO[]>(
    initialData?.pengalaman ?? []
  );
  const [pendidikanList, setPendidikanList] = useState<PendidikanDTO[]>(
    initialData?.pendidikan ?? []
  );
  const [pesanList, setPesanList] = useState<PesanKontakDTO[]>(initialPesan);

  const [refreshing, setRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [savingProfil, setSavingProfil] = useState(false);
  const [filterPesan, setFilterPesan] = useState<"semua" | "belum" | "sudah">(
    "semua"
  );
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  const [proyekModal, setProyekModal] = useState<{
    open: boolean;
    item: ProyekDTO | null;
  }>({ open: false, item: null });
  const [keahlianModal, setKeahlianModal] = useState<{
    open: boolean;
    item: KeahlianDTO | null;
  }>({ open: false, item: null });
  const [simpleModal, setSimpleModal] = useState<{
    open: boolean;
    entity: "layanan" | "pengalaman" | "pendidikan";
    item: LayananDTO | PengalamanDTO | PendidikanDTO | null;
  } | null>(null);

  const unreadCount = pesanList.filter((m) => !m.sudahDibaca).length;

  const showStatus = (type: "success" | "error", text: string) => {
    setStatusMessage({ type, text });
  };

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setTimeout(() => mobileTriggerRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobileMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen, closeMobileMenu]);

  const reloadAll = useCallback(async () => {
    setRefreshing(true);
    setFetchError(null);
    try {
      const [portfolioRes, pesanRes] = await Promise.all([
        fetch("/api/portfolio", { cache: "no-store" }),
        fetch("/api/admin/pesan", { cache: "no-store" }),
      ]);

      if (pesanRes.status === 401) {
        router.refresh();
        return;
      }

      if (portfolioRes.ok) {
        const bundle = (await portfolioRes.json()) as PortfolioBundleDTO;
        setProfilForm(bundle.profil);
        setProyekList(bundle.proyek);
        setKeahlianList(bundle.keahlian);
        setLayananList(bundle.layanan);
        setPengalamanList(bundle.pengalaman);
        setPendidikanList(bundle.pendidikan);
      } else if (portfolioRes.status !== 404) {
        throw new Error("Gagal memuat data portofolio.");
      }

      if (pesanRes.ok) {
        const msgs = (await pesanRes.json()) as PesanKontakDTO[];
        setPesanList(msgs);
      }
    } catch {
      setFetchError(
        "Gagal memuat ulang data dari MySQL. Pastikan server database aktif lalu coba lagi."
      );
    } finally {
      setRefreshing(false);
    }
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const handleSaveProfil = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingProfil(true);
    setStatusMessage(null);
    try {
      const response = await fetch("/api/admin/profil", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profilForm),
      });
      const result = await response.json();
      if (!response.ok) {
        showStatus("error", result.error || "Gagal memperbarui profil.");
        return;
      }
      setProfilForm(result);
      showStatus("success", "Data profil berhasil diperbarui di MySQL.");
    } catch {
      showStatus("error", "Tidak dapat menghubungi server untuk menyimpan profil.");
    } finally {
      setSavingProfil(false);
    }
  };

  const handleDelete = async (
    endpoint: string,
    label: string
  ) => {
    setConfirmDeleteKey(null);
    try {
      const response = await fetch(endpoint, { method: "DELETE" });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        showStatus("error", result.error || `Gagal menghapus ${label}.`);
        return;
      }
      await reloadAll();
      showStatus("success", `${label} berhasil dihapus dari database.`);
    } catch {
      showStatus("error", `Terjadi kesalahan jaringan saat menghapus ${label}.`);
    }
  };

  const handleToggleDibaca = async (pesan: PesanKontakDTO) => {
    try {
      const response = await fetch(`/api/admin/pesan/${pesan.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sudahDibaca: !pesan.sudahDibaca }),
      });
      if (!response.ok) {
        showStatus("error", "Gagal memperbarui status pesan.");
        return;
      }
      const updated = (await response.json()) as PesanKontakDTO;
      setPesanList((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      showStatus(
        "success",
        updated.sudahDibaca
          ? "Pesan ditandai sudah dibaca."
          : "Pesan dikembalikan ke status belum dibaca."
      );
    } catch {
      showStatus("error", "Gagal menghubungi server saat mengubah status pesan.");
    }
  };

  const getCountForSection = (key: SectionKey): number | null => {
    switch (key) {
      case "proyek":
        return proyekList.length;
      case "keahlian":
        return keahlianList.length;
      case "layanan":
        return layananList.length;
      case "pengalaman":
        return pengalamanList.length;
      case "pendidikan":
        return pendidikanList.length;
      case "pesan":
        return unreadCount;
      default:
        return null;
    }
  };

  const sectionTitleMap: Record<SectionKey, { title: string; subtitle: string }> = {
    profil: {
      title: "Profil Utama",
      subtitle: "Atur identitas, foto, dan tautan kontak yang tampil di halaman depan.",
    },
    proyek: {
      title: "Daftar Proyek",
      subtitle: `Tersimpan ${proyekList.length} proyek di tabel MySQL proyek.`,
    },
    keahlian: {
      title: "Daftar Keahlian",
      subtitle: `Tersimpan ${keahlianList.length} keahlian di tabel MySQL keahlian.`,
    },
    layanan: {
      title: "Daftar Layanan",
      subtitle: `Tersimpan ${layananList.length} layanan di tabel MySQL layanan.`,
    },
    pengalaman: {
      title: "Riwayat Pengalaman",
      subtitle: `Tersimpan ${pengalamanList.length} catatan di tabel MySQL pengalaman.`,
    },
    pendidikan: {
      title: "Riwayat Pendidikan",
      subtitle: `Tersimpan ${pendidikanList.length} catatan di tabel MySQL pendidikan.`,
    },
    pesan: {
      title: "Pesan Masuk",
      subtitle: `${pesanList.length} total pesan (${unreadCount} belum dibaca).`,
    },
  };

  const filteredPesan = pesanList.filter((item) => {
    if (filterPesan === "belum") return !item.sudahDibaca;
    if (filterPesan === "sudah") return item.sudahDibaca;
    return true;
  });

  const renderNavItems = (collapsed: boolean, onSelect?: () => void) => (
    <nav aria-label="Menu panel admin" className="flex-1 px-2.5 py-4 space-y-5 overflow-y-auto">
      {NAV_GROUPS.map((group) => (
        <div key={group.group} className="space-y-1">
          {!collapsed && (
            <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {group.group}
            </p>
          )}
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.key;
            const badgeCount = getCountForSection(item.key);
            return (
              <button
                key={item.key}
                type="button"
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setActiveSection(item.key);
                  setStatusMessage(null);
                  setConfirmDeleteKey(null);
                  onSelect?.();
                }}
                className={`relative w-full min-h-[44px] px-3 rounded-md flex items-center gap-3 text-sm transition-colors ${
                  active
                    ? "bg-blue-700 text-white font-bold"
                    : "text-slate-200 hover:bg-white/10 hover:text-white font-medium"
                } ${collapsed ? "justify-center" : "justify-between"}`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-sky-300"
                  />
                )}
                <span className="flex items-center gap-3 min-w-0">
                  <Icon aria-hidden="true" className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!collapsed && badgeCount !== null && badgeCount > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      item.key === "pesan"
                        ? "bg-sky-300 text-slate-950"
                        : active
                        ? "bg-white/20 text-white"
                        : "bg-white/10 text-slate-200"
                    }`}
                  >
                    {badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-[100dvh] bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      <aside
        className={`hidden lg:flex lg:flex-col bg-[#081226] text-white border-r border-white/10 shrink-0 transition-all duration-200 ${
          railCollapsed ? "w-[72px]" : "w-64"
        }`}
      >
        <div className="h-16 px-3.5 border-b border-white/10 flex items-center justify-between gap-2">
          {!railCollapsed && (
            <div className="min-w-0">
              <p className="text-xs font-extrabold tracking-wider uppercase text-white truncate">
                Admin Portofolio
              </p>
              <p className="text-[11px] text-slate-300 truncate">{user.username}</p>
            </div>
          )}
          <button
            type="button"
            aria-label={railCollapsed ? "Perluas bilah navigasi" : "Ciutkan bilah navigasi"}
            aria-expanded={!railCollapsed}
            onClick={() => setRailCollapsed((prev) => !prev)}
            className="w-10 h-10 rounded-md flex items-center justify-center text-slate-200 hover:bg-white/10 hover:text-white shrink-0"
          >
            {railCollapsed ? (
              <PanelLeftOpen aria-hidden="true" className="w-4 h-4" />
            ) : (
              <PanelLeftClose aria-hidden="true" className="w-4 h-4" />
            )}
          </button>
        </div>

        {renderNavItems(railCollapsed)}

        <div className="p-2.5 border-t border-white/10 space-y-1">
          <Link
            href="/"
            title={railCollapsed ? "Lihat Situs" : undefined}
            aria-label={railCollapsed ? "Lihat Situs" : undefined}
            className={`w-full min-h-[44px] px-3 rounded-md flex items-center gap-3 text-xs font-semibold text-sky-200 hover:bg-white/10 hover:text-white ${
              railCollapsed ? "justify-center" : ""
            }`}
          >
            <ExternalLink aria-hidden="true" className="w-4 h-4 shrink-0" />
            {!railCollapsed && <span>Lihat Situs</span>}
          </Link>
          <button
            type="button"
            title={railCollapsed ? "Keluar" : undefined}
            aria-label={railCollapsed ? "Keluar" : undefined}
            onClick={handleLogout}
            className={`w-full min-h-[44px] px-3 rounded-md flex items-center gap-3 text-xs font-semibold text-red-200 hover:bg-red-500/20 hover:text-white ${
              railCollapsed ? "justify-center" : ""
            }`}
          >
            <LogOut aria-hidden="true" className="w-4 h-4 shrink-0" />
            {!railCollapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      <header className="lg:hidden sticky top-0 z-30 bg-[#081226] text-white border-b border-white/10 pt-[env(safe-area-inset-top)] px-4">
        <div className="h-16 flex items-center justify-between gap-2">
          <button
            ref={mobileTriggerRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label="Buka menu navigasi admin"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center gap-2 px-3 min-h-[44px] rounded-md bg-white/10 active:bg-white/20 text-white text-xs font-bold shrink-0"
          >
            <Menu aria-hidden="true" className="w-4 h-4" />
            <span>Menu</span>
          </button>

          <span className="text-xs font-extrabold tracking-wider uppercase truncate">
            {sectionTitleMap[activeSection].title}
          </span>

          <Link
            href="/"
            className="inline-flex items-center gap-1 px-3 min-h-[44px] rounded-md text-xs font-semibold text-sky-200 active:bg-white/20 hover:bg-white/10 shrink-0"
          >
            <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Situs</span>
          </Link>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Panel Admin"
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/75 flex"
          onClick={closeMobileMenu}
        >
          <div
            className="w-72 max-w-[85vw] bg-[#081226] text-white h-[100dvh] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] flex flex-col shadow-2xl overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-4 border-b border-white/10 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-wider truncate">
                  Admin Portofolio
                </p>
                <p className="text-[11px] text-slate-300 truncate">{user.nama}</p>
              </div>
              <button
                type="button"
                aria-label="Tutup menu navigasi"
                onClick={closeMobileMenu}
                className="w-11 h-11 rounded-md flex items-center justify-center text-slate-200 active:bg-white/20 hover:bg-white/10 shrink-0"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>

            {renderNavItems(false, closeMobileMenu)}

            <div className="p-3 border-t border-white/10 space-y-2 shrink-0">
              <Link
                href="/"
                className="w-full min-h-[44px] px-3 rounded-md flex items-center gap-3 text-xs font-semibold text-sky-200 active:bg-white/15 hover:bg-white/10"
              >
                <ExternalLink aria-hidden="true" className="w-4 h-4" />
                <span>Lihat Situs Portofolio</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full min-h-[44px] px-3 rounded-md flex items-center gap-3 text-xs font-semibold text-red-200 active:bg-red-500/30 hover:bg-red-500/20"
              >
                <LogOut aria-hidden="true" className="w-4 h-4" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 min-w-0 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 pb-4 sm:pb-5 border-b border-slate-200">
            <div>
              <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                {sectionTitleMap[activeSection].title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {sectionTitleMap[activeSection].subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={reloadAll}
                disabled={refreshing}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white active:bg-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-bold ${
                  activeSection === "profil" || activeSection === "pesan"
                    ? "col-span-2 sm:col-span-1"
                    : ""
                }`}
              >
                <RefreshCw
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                <span>{refreshing ? "Memuat..." : "Muat Ulang"}</span>
              </button>

              {activeSection === "proyek" && (
                <button
                  type="button"
                  onClick={() => setProyekModal({ open: true, item: null })}
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-md bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <Plus aria-hidden="true" className="w-4 h-4" />
                  <span>Tambah Proyek</span>
                </button>
              )}

              {activeSection === "keahlian" && (
                <button
                  type="button"
                  onClick={() => setKeahlianModal({ open: true, item: null })}
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-md bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <Plus aria-hidden="true" className="w-4 h-4" />
                  <span>Tambah Keahlian</span>
                </button>
              )}

              {(activeSection === "layanan" ||
                activeSection === "pengalaman" ||
                activeSection === "pendidikan") && (
                <button
                  type="button"
                  onClick={() =>
                    setSimpleModal({
                      open: true,
                      entity: activeSection,
                      item: null,
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-md bg-blue-700 active:bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <Plus aria-hidden="true" className="w-4 h-4" />
                  <span>Tambah Data</span>
                </button>
              )}
            </div>
          </div>

          {fetchError && (
            <div
              role="alert"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-red-50 border border-red-300 text-red-900 text-xs font-medium"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{fetchError}</span>
              </div>
              <button
                type="button"
                onClick={reloadAll}
                className="px-3 min-h-[40px] rounded bg-red-700 hover:bg-red-800 text-white text-xs font-bold shrink-0"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {statusMessage && (
            <div
              role={statusMessage.type === "error" ? "alert" : "status"}
              className={`flex items-center justify-between gap-3 p-3.5 rounded-lg border text-xs font-semibold ${
                statusMessage.type === "success"
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-red-50 border-red-300 text-red-900"
              }`}
            >
              <div className="flex items-center gap-2">
                {statusMessage.type === "success" ? (
                  <CheckCircle2 aria-hidden="true" className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={() => setStatusMessage(null)}
                className="w-8 h-8 rounded flex items-center justify-center hover:bg-black/5"
              >
                <X aria-hidden="true" className="w-4 h-4" />
              </button>
            </div>
          )}

          {activeSection === "profil" && (
            <form
              onSubmit={handleSaveProfil}
              className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5 shadow-xs"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: "brand", label: "Nama Brand Header" },
                  { id: "nim", label: "NIM" },
                  { id: "namaDepan", label: "Nama Depan" },
                  { id: "namaBelakang", label: "Nama Belakang" },
                  { id: "kampus", label: "Kampus / Institusi" },
                  { id: "lokasi", label: "Lokasi" },
                  { id: "email", label: "Alamat Email" },
                  { id: "whatsapp", label: "Nomor Telepon / WhatsApp" },
                  { id: "instagram", label: "Username Instagram" },
                  { id: "foto", label: "Path Foto Profil (misal /profil.png)" },
                  { id: "githubUrl", label: "Tautan GitHub" },
                  { id: "instagramUrl", label: "Tautan Instagram" },
                ].map((field) => (
                  <div key={field.id} className="space-y-1.5">
                    <label
                      htmlFor={`prof-${field.id}`}
                      className="block text-xs font-bold text-slate-800"
                    >
                      {field.label}
                    </label>
                    <input
                      id={`prof-${field.id}`}
                      type="text"
                      value={String(profilForm[field.id as keyof ProfilDTO] ?? "")}
                      onChange={(e) =>
                        setProfilForm((prev) => ({
                          ...prev,
                          [field.id]: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prof-subJudul"
                  className="block text-xs font-bold text-slate-800"
                >
                  Subjudul Hero
                </label>
                <input
                  id="prof-subJudul"
                  type="text"
                  value={profilForm.subJudul}
                  onChange={(e) =>
                    setProfilForm((prev) => ({
                      ...prev,
                      subJudul: e.target.value,
                    }))
                  }
                  className="w-full px-3.5 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prof-tentang"
                  className="block text-xs font-bold text-slate-800"
                >
                  Ringkasan Tentang Saya
                </label>
                <textarea
                  id="prof-tentang"
                  rows={3}
                  value={profilForm.tentangSingkat}
                  onChange={(e) =>
                    setProfilForm((prev) => ({
                      ...prev,
                      tentangSingkat: e.target.value,
                    }))
                  }
                  className="w-full p-3.5 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prof-fokus"
                  className="block text-xs font-bold text-slate-800"
                >
                  Fokus Keahlian (tampil di jendela Riwayat Hidup)
                </label>
                <textarea
                  id="prof-fokus"
                  rows={2}
                  value={profilForm.fokusKeahlian}
                  onChange={(e) =>
                    setProfilForm((prev) => ({
                      ...prev,
                      fokusKeahlian: e.target.value,
                    }))
                  }
                  className="w-full p-3.5 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
                />
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-200">
                <button
                  type="submit"
                  disabled={savingProfil}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md bg-blue-700 active:bg-blue-900 hover:bg-blue-800 disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <Save aria-hidden="true" className="w-4 h-4" />
                  <span>{savingProfil ? "Menyimpan..." : "Simpan Profil"}</span>
                </button>
              </div>
            </form>
          )}

          {activeSection === "proyek" && (
            <div className="space-y-3">
              {proyekList.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Belum ada proyek di database MySQL.
                  </p>
                  <p className="text-xs text-slate-600">
                    Tambahkan proyek pertama agar muncul di bagian Portofolio pada halaman utama.
                  </p>
                  <button
                    type="button"
                    onClick={() => setProyekModal({ open: true, item: null })}
                    className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                  >
                    <Plus aria-hidden="true" className="w-4 h-4" />
                    <span>Tambah Proyek Pertama</span>
                  </button>
                </div>
              ) : (
                proyekList.map((item) => {
                  const delKey = `proyek-${item.id}`;
                  return (
                    <article
                      key={item.id}
                      className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 shadow-xs"
                    >
                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold">
                            #{item.nomor}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-bold">
                            {item.kategori}
                          </span>
                          <span className="text-slate-600 font-medium">
                            {item.tahun} • {item.urlMockup}
                          </span>
                        </div>
                        <h2 className="text-base font-extrabold text-slate-900">
                          {item.judul}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.deskripsi}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-700"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 w-full md:w-auto">
                        <button
                          type="button"
                          onClick={() => setProyekModal({ open: true, item })}
                          className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white active:bg-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold"
                        >
                          <Pencil aria-hidden="true" className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        {confirmDeleteKey === delKey ? (
                          <div className="flex flex-1 md:flex-none items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(`/api/admin/proyek/${item.id}`, "Proyek")
                              }
                              className="flex-1 md:flex-none px-3 min-h-[44px] rounded-md bg-red-700 active:bg-red-900 hover:bg-red-800 text-white text-xs font-bold"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteKey(null)}
                              className="flex-1 md:flex-none px-3 min-h-[44px] rounded-md border border-slate-300 text-slate-700 text-xs font-bold"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-red-200 bg-red-50 active:bg-red-200 hover:bg-red-100 text-red-800 text-xs font-bold"
                          >
                            <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {activeSection === "keahlian" && (
            <div className="space-y-3">
              {keahlianList.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Belum ada data keahlian tersimpan.
                  </p>
                  <button
                    type="button"
                    onClick={() => setKeahlianModal({ open: true, item: null })}
                    className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                  >
                    <Plus aria-hidden="true" className="w-4 h-4" />
                    <span>Tambah Keahlian Pertama</span>
                  </button>
                </div>
              ) : (
                keahlianList.map((skill) => {
                  const delKey = `keahlian-${skill.id}`;
                  return (
                    <article
                      key={skill.id}
                      className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                    >
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <h2 className="text-sm font-extrabold text-slate-900">
                            {skill.nama}
                          </h2>
                          <span className="text-sm font-extrabold text-blue-700">
                            {skill.persen}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full bg-blue-700 rounded-full"
                            style={{ width: `${skill.persen}%` }}
                          />
                        </div>
                        <p className="text-xs text-slate-600">{skill.keterangan}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() =>
                            setKeahlianModal({ open: true, item: skill })
                          }
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white active:bg-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold"
                        >
                          <Pencil aria-hidden="true" className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        {confirmDeleteKey === delKey ? (
                          <div className="flex flex-1 sm:flex-none items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  `/api/admin/keahlian/${skill.id}`,
                                  "Keahlian"
                                )
                              }
                              className="flex-1 sm:flex-none px-3 min-h-[44px] rounded-md bg-red-700 active:bg-red-900 hover:bg-red-800 text-white text-xs font-bold"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteKey(null)}
                              className="flex-1 sm:flex-none px-3 min-h-[44px] rounded-md border border-slate-300 text-slate-700 text-xs font-bold"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-red-200 bg-red-50 active:bg-red-200 hover:bg-red-100 text-red-800 text-xs font-bold"
                          >
                            <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {(activeSection === "layanan" ||
            activeSection === "pengalaman" ||
            activeSection === "pendidikan") && (
            <div className="space-y-3">
              {(() => {
                const list =
                  activeSection === "layanan"
                    ? layananList
                    : activeSection === "pengalaman"
                    ? pengalamanList
                    : pendidikanList;

                if (list.length === 0) {
                  return (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-3">
                      <p className="text-sm font-semibold text-slate-800">
                        Belum ada data pada bagian ini.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setSimpleModal({
                            open: true,
                            entity: activeSection,
                            item: null,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                      >
                        <Plus aria-hidden="true" className="w-4 h-4" />
                        <span>Tambah Data Pertama</span>
                      </button>
                    </div>
                  );
                }

                return list.map((item) => {
                  const delKey = `${activeSection}-${item.id}`;
                  const bodyText =
                    "isi" in item ? item.isi : item.deskripsi;
                  return (
                    <article
                      key={item.id}
                      className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 shadow-xs"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <span className="text-[11px] font-bold text-slate-500">
                          Urutan #{item.urutan}
                        </span>
                        <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                          {item.judul}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {bodyText}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 w-full md:w-auto">
                        <button
                          type="button"
                          onClick={() =>
                            setSimpleModal({
                              open: true,
                              entity: activeSection,
                              item,
                            })
                          }
                          className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white active:bg-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold"
                        >
                          <Pencil aria-hidden="true" className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        {confirmDeleteKey === delKey ? (
                          <div className="flex flex-1 md:flex-none items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  `/api/admin/${activeSection}/${item.id}`,
                                  "Data"
                                )
                              }
                              className="flex-1 md:flex-none px-3 min-h-[44px] rounded-md bg-red-700 active:bg-red-900 hover:bg-red-800 text-white text-xs font-bold"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteKey(null)}
                              className="flex-1 md:flex-none px-3 min-h-[44px] rounded-md border border-slate-300 text-slate-700 text-xs font-bold"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-red-200 bg-red-50 active:bg-red-200 hover:bg-red-100 text-red-800 text-xs font-bold"
                          >
                            <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                });
              })()}
            </div>
          )}

          {activeSection === "pesan" && (
            <div className="space-y-4">
              <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0" role="tablist" aria-label="Filter status pesan">
                {(
                  [
                    { key: "semua", label: `Semua (${pesanList.length})` },
                    { key: "belum", label: `Belum Dibaca (${unreadCount})` },
                    {
                      key: "sudah",
                      label: `Sudah Dibaca (${pesanList.length - unreadCount})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={filterPesan === tab.key}
                    onClick={() => setFilterPesan(tab.key)}
                    className={`shrink-0 px-4 min-h-[44px] rounded-md text-xs font-bold transition-colors ${
                      filterPesan === tab.key
                        ? "bg-blue-700 text-white"
                        : "bg-white border border-slate-300 text-slate-700 active:bg-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {filteredPesan.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-2">
                  <p className="text-sm font-semibold text-slate-800">
                    {pesanList.length === 0
                      ? "Belum ada pesan masuk dari pengunjung."
                      : "Tidak ada pesan pada kategori ini."}
                  </p>
                  <p className="text-xs text-slate-600">
                    {pesanList.length === 0
                      ? "Pesan yang dikirim lewat formulir Kontak di halaman depan akan muncul di sini."
                      : "Pilih tab lain untuk melihat pesan lainnya."}
                  </p>
                </div>
              ) : (
                filteredPesan.map((pesan) => {
                  const delKey = `pesan-${pesan.id}`;
                  const tanggal = new Date(pesan.createdAt).toLocaleString(
                    "id-ID",
                    {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }
                  );

                  return (
                    <article
                      key={pesan.id}
                      className={`bg-white border rounded-lg p-5 space-y-3 shadow-xs ${
                        pesan.sudahDibaca
                          ? "border-slate-200"
                          : "border-blue-400"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                pesan.sudahDibaca
                                  ? "bg-slate-100 text-slate-700"
                                  : "bg-blue-700 text-white"
                              }`}
                            >
                              {pesan.sudahDibaca ? "Sudah Dibaca" : "Baru"}
                            </span>
                            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                              {pesan.subjek}
                            </h2>
                          </div>
                          <p className="text-xs text-slate-600">
                            Dari <strong className="text-slate-900">{pesan.nama}</strong> ({pesan.email}) • {tanggal}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 border border-slate-200 rounded-md p-3.5">
                        {pesan.pesan}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleToggleDibaca(pesan)}
                          className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold"
                        >
                          <MailOpen aria-hidden="true" className="w-3.5 h-3.5" />
                          <span>
                            {pesan.sudahDibaca
                              ? "Tandai Belum Dibaca"
                              : "Tandai Sudah Dibaca"}
                          </span>
                        </button>

                        <a
                          href={`mailto:${pesan.email}?subject=${encodeURIComponent(
                            `Re: ${pesan.subjek}`
                          )}`}
                          className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                        >
                          <span>Balas via Email</span>
                        </a>

                        {confirmDeleteKey === delKey ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(`/api/admin/pesan/${pesan.id}`, "Pesan")
                              }
                              className="px-3 min-h-[44px] rounded-md bg-red-700 hover:bg-red-800 text-white text-xs font-bold"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteKey(null)}
                              className="px-3 min-h-[44px] rounded-md border border-slate-300 text-slate-700 text-xs font-bold"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-red-200 bg-red-50 hover:bg-red-100 text-red-800 text-xs font-bold"
                          >
                            <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}
        </div>
      </main>

      {proyekModal.open && (
        <ProyekFormModal
          initial={proyekModal.item}
          defaultUrutan={proyekList.length + 1}
          onClose={() => setProyekModal({ open: false, item: null })}
          onSaved={async () => {
            setProyekModal({ open: false, item: null });
            await reloadAll();
            showStatus("success", "Data proyek berhasil disimpan ke MySQL.");
          }}
        />
      )}

      {keahlianModal.open && (
        <KeahlianFormModal
          initial={keahlianModal.item}
          defaultUrutan={keahlianList.length + 1}
          onClose={() => setKeahlianModal({ open: false, item: null })}
          onSaved={async () => {
            setKeahlianModal({ open: false, item: null });
            await reloadAll();
            showStatus("success", "Data keahlian berhasil disimpan ke MySQL.");
          }}
        />
      )}

      {simpleModal && (
        <SimpleEntityModal
          entity={simpleModal.entity}
          initial={simpleModal.item}
          defaultUrutan={
            (simpleModal.entity === "layanan"
              ? layananList.length
              : simpleModal.entity === "pengalaman"
              ? pengalamanList.length
              : pendidikanList.length) + 1
          }
          onClose={() => setSimpleModal(null)}
          onSaved={async () => {
            setSimpleModal(null);
            await reloadAll();
            showStatus("success", "Perubahan berhasil disimpan ke MySQL.");
          }}
        />
      )}
    </div>
  );
}

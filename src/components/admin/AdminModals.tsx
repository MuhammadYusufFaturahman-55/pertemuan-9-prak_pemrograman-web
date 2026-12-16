"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, X } from "lucide-react";
import type {
  KeahlianDTO,
  LayananDTO,
  PendidikanDTO,
  PengalamanDTO,
  ProyekDTO,
  ProyekIconKey,
} from "@/lib/portfolio-types";

const GRADASI_OPTIONS = [
  { label: "Biru Tua ke Biru Muda", value: "from-blue-700 via-sky-500 to-blue-200" },
  { label: "Langit ke Gelap", value: "from-sky-600 via-blue-700 to-slate-900" },
  { label: "Biru ke Putih", value: "from-blue-600 via-sky-400 to-white" },
  { label: "Indigo ke Langit", value: "from-indigo-800 via-blue-600 to-sky-300" },
];

const ICON_OPTIONS: { label: string; value: ProyekIconKey }[] = [
  { label: "Dompet (Keuangan)", value: "Wallet" },
  { label: "Toga (Akademik)", value: "GraduationCap" },
  { label: "CPU (Antarmuka / Sistem)", value: "Cpu" },
  { label: "Lapisan (Aplikasi Web)", value: "Layers" },
  { label: "Kode (Pemrograman)", value: "Code2" },
  { label: "Globe (Situs Web)", value: "Globe" },
];

type ProyekModalProps = {
  initial: ProyekDTO | null;
  defaultUrutan: number;
  onClose: () => void;
  onSaved: () => void;
};

export function ProyekFormModal({
  initial,
  defaultUrutan,
  onClose,
  onSaved,
}: ProyekModalProps) {
  const [nomor, setNomor] = useState(
    initial?.nomor ?? String(defaultUrutan).padStart(2, "0")
  );
  const [tahun, setTahun] = useState(initial?.tahun ?? "2026");
  const [urlMockup, setUrlMockup] = useState(initial?.urlMockup ?? "");
  const [kategori, setKategori] = useState<ProyekDTO["kategori"]>(
    initial?.kategori ?? "APLIKASI WEB"
  );
  const [judul, setJudul] = useState(initial?.judul ?? "");
  const [deskripsi, setDeskripsi] = useState(initial?.deskripsi ?? "");
  const [detail, setDetail] = useState(initial?.detail ?? "");
  const [fiturText, setFiturText] = useState(
    initial ? initial.fitur.join("\n") : ""
  );
  const [techText, setTechText] = useState(
    initial ? initial.tech.join(", ") : ""
  );
  const [iconKey, setIconKey] = useState<ProyekIconKey>(
    initial?.iconKey ?? "Layers"
  );
  const [gradasiKartu, setGradasiKartu] = useState(
    initial?.gradasiKartu ?? GRADASI_OPTIONS[0].value
  );
  const [statLabel, setStatLabel] = useState(initial?.statLabel ?? "");
  const [statNilai, setStatNilai] = useState(initial?.statNilai ?? "");
  const [urutan, setUrutan] = useState(initial?.urutan ?? defaultUrutan);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!nomor.trim() || !tahun.trim() || !urlMockup.trim() || !judul.trim() || !deskripsi.trim() || !detail.trim()) {
      setError("Nomor, tahun, URL mockup, judul, deskripsi, dan detail wajib diisi.");
      return;
    }

    const fitur = fiturText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const tech = techText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      const endpoint = initial
        ? `/api/admin/proyek/${initial.id}`
        : "/api/admin/proyek";
      const response = await fetch(endpoint, {
        method: initial ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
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
          statLabel,
          statNilai,
          urutan: Number(urutan) || 0,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Gagal menyimpan proyek.");
        return;
      }
      onSaved();
    } catch {
      setError("Gagal menghubungi server saat menyimpan proyek.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="proyek-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/75 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border-t sm:border border-slate-200 rounded-t-2xl sm:rounded-lg max-w-2xl w-full max-h-[92dvh] overflow-y-auto overscroll-contain shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between">
          <h2 id="proyek-modal-title" className="text-base font-extrabold text-slate-900">
            {initial ? "Edit Proyek" : "Tambah Proyek Baru"}
          </h2>
          <button
            type="button"
            aria-label="Tutup formulir proyek"
            onClick={onClose}
            className="w-11 h-11 rounded-md flex items-center justify-center text-slate-600 active:bg-slate-200 hover:bg-slate-100 hover:text-slate-900"
          >
            <X aria-hidden="true" className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-300 text-red-800 text-xs font-medium"
            >
              <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label htmlFor="p-nomor" className="block text-xs font-bold text-slate-800">
                Nomor
              </label>
              <input
                id="p-nomor"
                type="text"
                value={nomor}
                onChange={(e) => setNomor(e.target.value)}
                placeholder="05"
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="p-tahun" className="block text-xs font-bold text-slate-800">
                Tahun
              </label>
              <input
                id="p-tahun"
                type="text"
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                placeholder="2026"
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="p-urutan" className="block text-xs font-bold text-slate-800">
                Urutan Tampil
              </label>
              <input
                id="p-urutan"
                type="number"
                value={urutan}
                onChange={(e) => setUrutan(Number(e.target.value))}
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="p-kategori" className="block text-xs font-bold text-slate-800">
                Kategori
              </label>
              <select
                id="p-kategori"
                value={kategori}
                onChange={(e) =>
                  setKategori(e.target.value as ProyekDTO["kategori"])
                }
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900"
              >
                <option value="APLIKASI WEB">APLIKASI WEB</option>
                <option value="SISTEM WEB">SISTEM WEB</option>
                <option value="ANTARMUKA UI">ANTARMUKA UI</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="p-url" className="block text-xs font-bold text-slate-800">
                URL Mockup
              </label>
              <input
                id="p-url"
                type="text"
                value={urlMockup}
                onChange={(e) => setUrlMockup(e.target.value)}
                placeholder="contoh.web.id"
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="p-judul" className="block text-xs font-bold text-slate-800">
              Judul Proyek
            </label>
            <input
              id="p-judul"
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Nama proyek Anda"
              className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="p-deskripsi" className="block text-xs font-bold text-slate-800">
              Deskripsi Singkat (tampil di kartu)
            </label>
            <textarea
              id="p-deskripsi"
              rows={2}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Ringkasan singkat tujuan proyek"
              className="w-full p-3 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="p-detail" className="block text-xs font-bold text-slate-800">
              Detail Lengkap (tampil di jendela rincian)
            </label>
            <textarea
              id="p-detail"
              rows={3}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Penjelasan lengkap mengenai proyek dan arsitekturnya"
              className="w-full p-3 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="p-fitur" className="block text-xs font-bold text-slate-800">
                Fitur Utama (pisahkan per baris)
              </label>
              <textarea
                id="p-fitur"
                rows={3}
                value={fiturText}
                onChange={(e) => setFiturText(e.target.value)}
                placeholder={"Autentikasi admin\nPenyimpanan MySQL"}
                className="w-full p-3 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="p-tech" className="block text-xs font-bold text-slate-800">
                Teknologi (pisahkan dengan koma)
              </label>
              <textarea
                id="p-tech"
                rows={3}
                value={techText}
                onChange={(e) => setTechText(e.target.value)}
                placeholder="Next.js 16, Prisma, MySQL, Tailwind CSS"
                className="w-full p-3 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="p-stat-label" className="block text-xs font-bold text-slate-800">
                Label Sorotan Kartu
              </label>
              <input
                id="p-stat-label"
                type="text"
                value={statLabel}
                onChange={(e) => setStatLabel(e.target.value)}
                placeholder="Contoh: Cakupan Modul"
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="p-stat-nilai" className="block text-xs font-bold text-slate-800">
                Nilai Sorotan Kartu
              </label>
              <input
                id="p-stat-nilai"
                type="text"
                value={statNilai}
                onChange={(e) => setStatNilai(e.target.value)}
                placeholder="Contoh: MySQL + Prisma"
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="p-icon" className="block text-xs font-bold text-slate-800">
                Ikon Proyek
              </label>
              <select
                id="p-icon"
                value={iconKey}
                onChange={(e) => setIconKey(e.target.value as ProyekIconKey)}
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900"
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="p-gradasi" className="block text-xs font-bold text-slate-800">
                Warna Kartu Mockup
              </label>
              <select
                id="p-gradasi"
                value={gradasiKartu}
                onChange={(e) => setGradasiKartu(e.target.value)}
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900"
              >
                {GRADASI_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2.5 sm:gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 min-h-[44px] rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider"
            >
              {saving ? "Menyimpan..." : initial ? "Simpan Perubahan" : "Tambah Proyek"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

type KeahlianModalProps = {
  initial: KeahlianDTO | null;
  defaultUrutan: number;
  onClose: () => void;
  onSaved: () => void;
};

export function KeahlianFormModal({
  initial,
  defaultUrutan,
  onClose,
  onSaved,
}: KeahlianModalProps) {
  const [nama, setNama] = useState(initial?.nama ?? "");
  const [persen, setPersen] = useState(initial?.persen ?? 80);
  const [keterangan, setKeterangan] = useState(initial?.keterangan ?? "");
  const [urutan, setUrutan] = useState(initial?.urutan ?? defaultUrutan);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!nama.trim() || !keterangan.trim()) {
      setError("Nama keahlian dan keterangan wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const endpoint = initial
        ? `/api/admin/keahlian/${initial.id}`
        : "/api/admin/keahlian";
      const response = await fetch(endpoint, {
        method: initial ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama,
          persen: Number(persen),
          keterangan,
          urutan: Number(urutan) || 0,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Gagal menyimpan keahlian.");
        return;
      }
      onSaved();
    } catch {
      setError("Gagal menghubungi server saat menyimpan keahlian.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="keahlian-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/75 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border-t sm:border border-slate-200 rounded-t-2xl sm:rounded-lg max-w-lg w-full max-h-[90dvh] overflow-y-auto overscroll-contain shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between">
          <h2 id="keahlian-modal-title" className="text-base font-extrabold text-slate-900">
            {initial ? "Edit Keahlian" : "Tambah Keahlian"}
          </h2>
          <button
            type="button"
            aria-label="Tutup formulir keahlian"
            onClick={onClose}
            className="w-11 h-11 rounded-md flex items-center justify-center text-slate-600 active:bg-slate-200 hover:bg-slate-100"
          >
            <X aria-hidden="true" className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-300 text-red-800 text-xs font-medium"
            >
              <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="k-nama" className="block text-xs font-bold text-slate-800">
              Nama Keahlian
            </label>
            <input
              id="k-nama"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: MYSQL & PRISMA"
              className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="k-persen" className="block text-xs font-bold text-slate-800">
                Tingkat Penguasaan (0 sampai 100%)
              </label>
              <input
                id="k-persen"
                type="number"
                min={0}
                max={100}
                value={persen}
                onChange={(e) => setPersen(Number(e.target.value))}
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="k-urutan" className="block text-xs font-bold text-slate-800">
                Urutan Tampil
              </label>
              <input
                id="k-urutan"
                type="number"
                value={urutan}
                onChange={(e) => setUrutan(Number(e.target.value))}
                className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="k-ket" className="block text-xs font-bold text-slate-800">
              Keterangan Singkat
            </label>
            <textarea
              id="k-ket"
              rows={3}
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Jelaskan ruang lingkup keahlian ini"
              className="w-full p-3 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2.5 sm:gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 min-h-[44px] rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider"
            >
              {saving ? "Menyimpan..." : initial ? "Simpan Perubahan" : "Tambah Keahlian"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

type SimpleEntityType = "layanan" | "pengalaman" | "pendidikan";

type SimpleModalProps = {
  entity: SimpleEntityType;
  initial: LayananDTO | PengalamanDTO | PendidikanDTO | null;
  defaultUrutan: number;
  onClose: () => void;
  onSaved: () => void;
};

const ENTITY_COPY: Record<
  SimpleEntityType,
  { label: string; bodyField: "isi" | "deskripsi"; bodyLabel: string; judulPlaceholder: string }
> = {
  layanan: {
    label: "Layanan",
    bodyField: "isi",
    bodyLabel: "Penjelasan Layanan",
    judulPlaceholder: "Contoh: INTEGRASI API & DATABASE",
  },
  pengalaman: {
    label: "Pengalaman",
    bodyField: "deskripsi",
    bodyLabel: "Deskripsi Pengalaman",
    judulPlaceholder: "Contoh: ASISTEN PRAKTIKUM WEB (2026)",
  },
  pendidikan: {
    label: "Pendidikan",
    bodyField: "deskripsi",
    bodyLabel: "Deskripsi Pendidikan",
    judulPlaceholder: "Contoh: S1 TEKNIK INFORMATIKA, ITG (2024 - SEKARANG)",
  },
};

export function SimpleEntityModal({
  entity,
  initial,
  defaultUrutan,
  onClose,
  onSaved,
}: SimpleModalProps) {
  const cfg = ENTITY_COPY[entity];
  const initialBody = initial
    ? "isi" in initial
      ? initial.isi
      : initial.deskripsi
    : "";

  const [judul, setJudul] = useState(initial?.judul ?? "");
  const [isiText, setIsiText] = useState(initialBody);
  const [urutan, setUrutan] = useState(initial?.urutan ?? defaultUrutan);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!judul.trim() || !isiText.trim()) {
      setError(`Judul dan ${cfg.bodyLabel.toLowerCase()} wajib diisi.`);
      return;
    }

    setSaving(true);
    try {
      const endpoint = initial
        ? `/api/admin/${entity}/${initial.id}`
        : `/api/admin/${entity}`;
      const payload = {
        judul,
        [cfg.bodyField]: isiText,
        urutan: Number(urutan) || 0,
      };
      const response = await fetch(endpoint, {
        method: initial ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || `Gagal menyimpan ${cfg.label.toLowerCase()}.`);
        return;
      }
      onSaved();
    } catch {
      setError("Gagal menghubungi server saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="simple-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/75 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border-t sm:border border-slate-200 rounded-t-2xl sm:rounded-lg max-w-lg w-full max-h-[90dvh] overflow-y-auto overscroll-contain shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between">
          <h2 id="simple-modal-title" className="text-base font-extrabold text-slate-900">
            {initial ? `Edit ${cfg.label}` : `Tambah ${cfg.label}`}
          </h2>
          <button
            type="button"
            aria-label={`Tutup formulir ${cfg.label.toLowerCase()}`}
            onClick={onClose}
            className="w-11 h-11 rounded-md flex items-center justify-center text-slate-600 active:bg-slate-200 hover:bg-slate-100"
          >
            <X aria-hidden="true" className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-300 text-red-800 text-xs font-medium"
            >
              <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="s-judul" className="block text-xs font-bold text-slate-800">
              Judul
            </label>
            <input
              id="s-judul"
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder={cfg.judulPlaceholder}
              className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="s-body" className="block text-xs font-bold text-slate-800">
              {cfg.bodyLabel}
            </label>
            <textarea
              id="s-body"
              rows={4}
              value={isiText}
              onChange={(e) => setIsiText(e.target.value)}
              placeholder={`Tulis ${cfg.bodyLabel.toLowerCase()} secara ringkas`}
              className="w-full p-3 rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1 max-w-[160px]">
            <label htmlFor="s-urutan" className="block text-xs font-bold text-slate-800">
              Urutan Tampil
            </label>
            <input
              id="s-urutan"
              type="number"
              value={urutan}
              onChange={(e) => setUrutan(Number(e.target.value))}
              className="w-full px-3 min-h-[44px] rounded-md border border-slate-300 text-base sm:text-sm text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2.5 sm:gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 min-h-[44px] rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider"
            >
              {saving ? "Menyimpan..." : initial ? "Simpan Perubahan" : `Tambah ${cfg.label}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

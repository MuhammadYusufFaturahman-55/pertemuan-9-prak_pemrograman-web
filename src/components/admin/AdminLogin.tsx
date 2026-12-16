"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Masukkan username dan kata sandi terlebih dahulu.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Login gagal. Periksa kembali akun Anda.");
        return;
      }

      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-[#081226] text-white border-b border-white/10 pt-[env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <span className="font-extrabold text-xs sm:text-sm tracking-wider uppercase text-white truncate">
            Panel Admin Portofolio
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white min-h-[44px] px-2 shrink-0"
          >
            <ArrowLeft aria-hidden="true" className="w-4 h-4" />
            <span className="hidden sm:inline">Kembali ke Portofolio</span>
            <span className="sm:hidden">Situs</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-6">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
          <div className="bg-[#081226] px-6 py-5 text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-blue-700 flex items-center justify-center shrink-0">
              <Lock aria-hidden="true" className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white">
                Masuk ke Panel Admin
              </h1>
              <p className="text-xs text-slate-300">
                Kelola proyek, keahlian, riwayat, dan pesan masuk di MySQL.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-300 text-red-800 text-xs font-medium"
              >
                <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold text-slate-800"
              >
                Username
              </label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username admin"
                className="w-full px-3.5 min-h-[46px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-slate-800"
              >
                Kata Sandi
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full px-3.5 min-h-[46px] rounded-md border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[46px] rounded-md bg-blue-700 hover:bg-blue-800 active:bg-blue-900 disabled:bg-slate-400 text-white text-xs font-extrabold tracking-wider uppercase transition-colors"
            >
              {loading ? "Memverifikasi..." : "Masuk ke Dasbor"}
            </button>

            <p className="text-xs text-slate-600 text-center pt-1">
              Akun bawaan hasil seed:{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-900 font-semibold">
                admin
              </code>{" "}
              /{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-900 font-semibold">
                admin123
              </code>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

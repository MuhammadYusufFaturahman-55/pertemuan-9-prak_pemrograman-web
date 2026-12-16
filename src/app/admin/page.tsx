import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { getPortfolioBundle } from "@/lib/portfolio-data";
import { prisma } from "@/lib/prisma";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel Admin | Portofolio",
  description: "Kelola data portofolio dan pesan masuk di database MySQL",
};

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminLogin />;
  }

  try {
    const [bundle, pesanList] = await Promise.all([
      getPortfolioBundle(),
      prisma.pesanKontak.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

    return (
      <AdminDashboard
        user={{
          id: session.userId,
          username: session.username,
          nama: session.nama,
        }}
        initialData={bundle}
        initialPesan={pesanList.map((item) => ({
          ...item,
          createdAt: item.createdAt.toISOString(),
        }))}
      />
    );
  } catch (error) {
    console.error("Gagal memuat data panel admin:", error);
    return (
      <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-red-200 rounded-lg p-6 space-y-4 shadow-sm">
          <h1 className="text-lg font-extrabold text-red-800">
            Gagal Memuat Panel Admin
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed">
            Koneksi ke database MySQL bermasalah. Pastikan MySQL Laragon atau XAMPP aktif lalu muat ulang halaman ini.
          </p>
          <a
            href="/admin"
            className="inline-flex items-center justify-center px-4 min-h-[44px] rounded-sm bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
          >
            Coba Lagi
          </a>
        </div>
      </main>
    );
  }
}

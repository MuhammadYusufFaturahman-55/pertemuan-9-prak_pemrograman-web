import Link from "next/link";
import PortfolioClient from "@/components/PortfolioClient";
import { getPortfolioBundle } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  try {
    const data = await getPortfolioBundle();

    if (!data) {
      return (
        <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-6 space-y-4 shadow-sm">
            <h1 className="text-lg font-extrabold text-slate-900">
              Data Portofolio Belum Tersedia
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Database MySQL sudah terhubung, tetapi tabel profil belum memiliki data awal. Jalankan{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-900 text-xs">
                npm run db:seed
              </code>{" "}
              atau isi langsung melalui panel admin.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center justify-center px-4 min-h-[44px] rounded-sm bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
            >
              Buka Panel Admin
            </Link>
          </div>
        </main>
      );
    }

    return <PortfolioClient data={data} />;
  } catch (error) {
    console.error("Gagal memuat halaman utama dari MySQL:", error);
    return (
      <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-red-200 rounded-lg p-6 space-y-4 shadow-sm">
          <h1 className="text-lg font-extrabold text-red-800">
            Koneksi Database MySQL Gagal
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed">
            Pastikan layanan MySQL di Laragon atau XAMPP sedang aktif, lalu muat ulang halaman ini.
          </p>
          <a
            href="/"
            className="inline-flex items-center justify-center px-4 min-h-[44px] rounded-sm bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider"
          >
            Muat Ulang Halaman
          </a>
        </div>
      </main>
    );
  }
}

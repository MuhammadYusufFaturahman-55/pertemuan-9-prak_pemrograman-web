import { NextResponse } from "next/server";
import { getPortfolioBundle } from "@/lib/portfolio-data";

export async function GET() {
  try {
    const data = await getPortfolioBundle();
    if (!data) {
      return NextResponse.json(
        { error: "Data profil belum tersedia di database." },
        { status: 404 }
      );
    }
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/portfolio gagal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data portofolio dari MySQL." },
      { status: 500 }
    );
  }
}

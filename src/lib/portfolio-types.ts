export type KategoriProyek =
  | "SEMUA"
  | "APLIKASI WEB"
  | "SISTEM WEB"
  | "ANTARMUKA UI";

export type ProyekIconKey =
  | "Wallet"
  | "GraduationCap"
  | "Cpu"
  | "Layers"
  | "Code2"
  | "Globe";

export type ProfilDTO = {
  id: number;
  brand: string;
  namaDepan: string;
  namaBelakang: string;
  nim: string;
  subJudul: string;
  tentangSingkat: string;
  fokusKeahlian: string;
  kampus: string;
  lokasi: string;
  foto: string;
  email: string;
  instagram: string;
  instagramUrl: string;
  githubUrl: string;
  whatsapp: string;
};

export type ProyekDTO = {
  id: number;
  nomor: string;
  tahun: string;
  urlMockup: string;
  kategori: Exclude<KategoriProyek, "SEMUA">;
  judul: string;
  deskripsi: string;
  detail: string;
  fitur: string[];
  tech: string[];
  iconKey: ProyekIconKey;
  gradasiKartu: string;
  statLabel: string;
  statNilai: string;
  urutan: number;
};

export type KeahlianDTO = {
  id: number;
  nama: string;
  persen: number;
  keterangan: string;
  urutan: number;
};

export type LayananDTO = {
  id: number;
  judul: string;
  isi: string;
  urutan: number;
};

export type PengalamanDTO = {
  id: number;
  judul: string;
  deskripsi: string;
  urutan: number;
};

export type PendidikanDTO = {
  id: number;
  judul: string;
  deskripsi: string;
  urutan: number;
};

export type PesanKontakDTO = {
  id: number;
  nama: string;
  email: string;
  subjek: string;
  pesan: string;
  sudahDibaca: boolean;
  createdAt: string;
};

export type PortfolioBundleDTO = {
  profil: ProfilDTO;
  proyek: ProyekDTO[];
  keahlian: KeahlianDTO[];
  layanan: LayananDTO[];
  pengalaman: PengalamanDTO[];
  pendidikan: PendidikanDTO[];
};

export function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item).trim()).filter(Boolean);
}

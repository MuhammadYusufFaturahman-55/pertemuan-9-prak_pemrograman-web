# Web Portofolio Pribadi (Muhammad Yusuf Faturahman)

Aplikasi web full-stack yang dikembangkan menggunakan **Next.js 16 (App Router)**, **Tailwind CSS**, dan basis data **MySQL (Laragon)** sebagai luaran **Praktikum Pemrograman Web (IFRWP5151)**, Institut Teknologi Garut (NIM `2406002`).

Website ini menampilkan profil pengembang, daftar proyek portofolio, keahlian teknis, layanan, riwayat pengalaman dan pendidikan, serta formulir pesan kontak yang terhubung ke database MySQL menggunakan Prisma ORM (dengan data fallback otomatis agar tetap tampil rapi saat dibuka di Vercel tanpa koneksi MySQL lokal).

## 1. Fitur Utama Aplikasi

- **Integrasi Basis Data MySQL dengan Prisma ORM:** Konten profil, proyek, keahlian, layanan, pengalaman, dan pendidikan dibaca langsung dari database MySQL melalui Server Component dan endpoint `GET /api/portfolio`.
- **Formulir Kontak Terintegrasi Database:** Pengunjung dapat mengirim pesan langsung dari bagian Kontak (`POST /api/pesan`) dengan validasi input di sisi klien maupun server, lalu pesan tersimpan ke tabel `pesan_kontak` MySQL.
- **Filter & Pencarian Proyek Interaktif:** Penyaringan proyek berdasarkan kategori (`SEMUA`, `APLIKASI WEB`, `SISTEM WEB`, `ANTARMUKA UI`), pencarian kata kunci secara langsung, dan jendela rincian proyek.
- **Daftar Riwayat Hidup (CV) & Cetak PDF:** Modal ringkasan riwayat pendidikan dan fokus keahlian yang dapat dicetak atau disimpan sebagai PDF.
- **Antarmuka Responsif Android, iOS, & Desktop:** Dirancang dengan Tailwind CSS, safe-area inset iOS/Android, ukuran input 16px di mobile (mencegah auto-zoom iOS Safari), target sentuh minimal 44px, dan modal gaya bottom-sheet.

## 2. Teknologi yang Digunakan (Tech Stack)

- **Framework:** Next.js 16 (React 19, TypeScript, App Router)
- **Styling & UI:** Tailwind CSS v4, Komponen UI modular (`src/components/ui`), Lucide React, Motion
- **Database & ORM:** MySQL 8.4 (Laragon), Prisma ORM v6
- **Deployment:** Vercel Cloud Platform

## 3. Struktur Basis Data MySQL (`db_portofolio`)

Skema didefinisikan di `prisma/schema.prisma` dan tersedia dalam bentuk dump SQL di `database.sql`:

| Nama Tabel | Fungsi |
| :--- | :--- |
| `profil` | Menyimpan identitas utama, foto profil, ringkasan diri, dan informasi kontak |
| `proyek` | Menyimpan daftar karya portofolio, kategori, fitur, dan daftar teknologi |
| `keahlian` | Menyimpan daftar keahlian teknis beserta persentase penguasaan |
| `layanan` | Menyimpan daftar layanan pada bagian akordeon |
| `pengalaman` | Menyimpan riwayat pengalaman proyek dan praktikum |
| `pendidikan` | Menyimpan riwayat pendidikan formal |
| `pesan_kontak` | Menyimpan pesan pengunjung dari formulir kontak |

## 4. Panduan Instalasi Lokal

1. Clone repositori ini ke komputer lokal:
   ```bash
   git clone https://github.com/MuhammadYusufFaturahman-55/pertemuan-9-prak_pemrograman-web.git
   ```
2. Masuk ke direktori proyek dan instal dependensi:
   ```bash
   cd pertemuan-9-prak_pemrograman-web
   npm install
   ```
3. Aktifkan layanan **MySQL** di **Laragon** (Start All, port `3306`) dan buat database `db_portofolio` (atau impor langsung dari `database.sql`).
4. Salin berkas `.env.example` menjadi `.env` lalu sesuaikan koneksi MySQL Laragon:
   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/db_portofolio"
   ```
5. Sinkronkan skema tabel ke MySQL Laragon dan isi data awal (pilih salah satu cara):
   - **Cara A (via Prisma ORM):**
     ```bash
     npx prisma db push
     npm run db:seed
     ```
   - **Cara B (impor SQL via HeidiSQL / phpMyAdmin):**
     Impor berkas `database.sql` yang tersedia di direktori akar proyek ke database `db_portofolio`.
6. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
7. Akses aplikasi melalui peramban:
   - Halaman Utama Portofolio: `http://localhost:3000`
   - Prisma Studio (kelola isi tabel secara visual): `npm run db:studio`

## 5. Batasan Sistem (System Limitations)

- Aplikasi dijalankan pada lingkungan server lokal Laragon (Port `3306`) untuk penyimpanan basis data relasional MySQL; saat dijalankan di Vercel tanpa MySQL cloud, halaman utama menampilkan data fallback statis.
- Pengelolaan isi tabel basis data dilakukan melalui Prisma Studio (`npm run db:studio`) atau HeidiSQL/phpMyAdmin tanpa panel admin berbasis web.
- Belum mendukung notifikasi email otomatis melalui layanan SMTP eksternal saat pesan kontak masuk.

## 6. Tautan Live Deployment & Dokumentasi

- **Live Deployment (Vercel):** `[Isi tautan Vercel Anda di sini, contoh: https://pertemuan-9-prak-pemrograman-web.vercel.app]`
- **Laporan Pengujian Black-Box Testing:** [TESTING.md](./TESTING.md)
- **Laporan Lengkap Pengujian & Panduan Pengguna (User Manual):** [docs/LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md](./docs/LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md)
- **Dump Skema & Data Awal MySQL:** [database.sql](./database.sql)

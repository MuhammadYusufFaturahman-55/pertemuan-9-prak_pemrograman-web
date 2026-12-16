# Web Portofolio & Panel Manajemen Konten (Muhammad Yusuf Faturahman)

Aplikasi web full-stack yang dikembangkan menggunakan **Next.js 16 (App Router)**, **Tailwind CSS**, dan basis data **MySQL (Laragon)** sebagai luaran **Praktikum Pemrograman Web (IFRWP5151)**, Institut Teknologi Garut (NIM `2406002`).

Website ini menampilkan profil pengembang, daftar proyek portofolio, keahlian teknis, layanan, riwayat pengalaman dan pendidikan, serta formulir pesan kontak yang terhubung penuh ke database MySQL dan dapat dikelola melalui panel `/admin`.

## 1. Fitur Utama Aplikasi

- **Autentikasi Admin:** Halaman login di `/admin` dengan verifikasi hash kata sandi menggunakan `bcryptjs` serta fitur keluar (logout).
- **Manajemen Sesi Aman & Proteksi Rute:** Menggunakan cookie `httpOnly` bertanda tangan HMAC-SHA256 (`portofolio_admin_session`) yang diverifikasi di sisi server untuk melindungi halaman `/admin` dan seluruh endpoint `/api/admin/*`.
- **Operasi CRUD Data Terintegrasi MySQL:** Pengelolaan penuh (tambah, lihat, ubah, hapus) untuk Profil, Proyek, Keahlian, Layanan, Pengalaman, dan Pendidikan melalui Prisma ORM ke MySQL Laragon.
- **Formulir Kontak & Pesan Masuk:** Pengunjung dapat mengirim pesan melalui halaman utama (`POST /api/pesan`), lalu admin dapat menyaring status baca, menandai sudah/belum dibaca, membalas lewat email, atau menghapus pesan.
- **Antarmuka Responsif & Interaktif:** Penyaringan proyek berdasarkan kategori, pencarian kata kunci langsung, modal detail proyek, modal Daftar Riwayat Hidup (cetak/simpan PDF), dan navigasi responsif untuk ponsel maupun desktop.

## 2. Teknologi yang Digunakan (Tech Stack)

- **Framework:** Next.js 16 (React 19, TypeScript, App Router)
- **Styling & UI:** Tailwind CSS v4, Komponen UI modular (`src/components/ui`), Lucide React, Motion
- **Database & ORM:** MySQL 8.4 (Laragon), Prisma ORM v6
- **Keamanan & Autentikasi:** `bcryptjs`, signed `httpOnly` cookie (Node.js `crypto` HMAC-SHA256)
- **Deployment:** Vercel Cloud Platform

## 3. Struktur Basis Data MySQL (`db_portofolio`)

Skema didefinisikan di `prisma/schema.prisma` dan juga tersedia dalam bentuk dump SQL di `database.sql`:

| Nama Tabel | Fungsi |
| :--- | :--- |
| `admin_users` | Menyimpan kredensial admin (`username`, `passwordHash`, `nama`) |
| `profil` | Menyimpan identitas utama, foto profil, ringkasan diri, dan kontak |
| `proyek` | Menyimpan daftar karya portofolio, kategori, fitur, dan daftar teknologi |
| `keahlian` | Menyimpan daftar keahlian teknis beserta persentase penguasaan |
| `layanan` | Menyimpan daftar layanan pada bagian akordeon |
| `pengalaman` | Menyimpan riwayat pengalaman proyek dan praktikum |
| `pendidikan` | Menyimpan riwayat pendidikan formal |
| `pesan_kontak` | Menyimpan pesan pengunjung dari formulir kontak beserta status baca |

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
3. Aktifkan layanan **MySQL** di **Laragon** (Start All, port `3306`) dan buat database `db_portofolio` (atau gunakan skema dari `database.sql`).
4. Salin berkas `.env.example` menjadi `.env` lalu sesuaikan koneksi MySQL Laragon:
   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/db_portofolio"
   ADMIN_SESSION_SECRET="ganti-dengan-string-acak-panjang"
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
   - Panel Admin CRUD: `http://localhost:3000/admin`
     - Username bawaan hasil seed: `admin`
     - Kata sandi bawaan hasil seed: `admin123`
   - Prisma Studio (inspeksi tabel visual): `npm run db:studio`

## 5. Batasan Sistem (System Limitations)

- Aplikasi dijalankan pada lingkungan server lokal Laragon (Port `3306`) untuk modul yang membutuhkan basis data relasional MySQL; untuk deployment produksi daring dengan database aktif, diperlukan host MySQL cloud (seperti Railway, Aiven, atau PlanetScale) yang diisikan ke `DATABASE_URL` pada Vercel.
- Belum mendukung fitur pemulihan kata sandi (forgot password) melalui layanan SMTP email eksternal.
- Hak akses pada panel administrasi terbatas pada satu peran pengelola (Admin tunggal) tanpa registrasi akun publik.
- Pengunggahan berkas gambar foto profil dari perangkat lokal belum tersedia; perubahan foto dilakukan melalui path/URL gambar pada tab Profil.

## 6. Tautan Live Deployment & Dokumentasi

- **Live Deployment (Vercel):** `[https://pertemuan-9-prak-pemrograman-web.vercel.app/]`
- **Laporan Pengujian Black-Box Testing:** [TESTING.md](./TESTING.md)
- **Laporan Lengkap Pengujian & Panduan Pengguna (User Manual):** [docs/LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md](./docs/LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md)
- **Dump Skema & Data Awal MySQL:** [database.sql](./database.sql)

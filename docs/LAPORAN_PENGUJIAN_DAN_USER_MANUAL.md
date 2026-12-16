# Laporan Pengujian Black-Box & Panduan Pengguna (User Manual)

**Proyek:** Web Portofolio & Panel Manajemen Konten (Next.js 16 + Prisma + MySQL Laragon)
**Pengembang:** Muhammad Yusuf Faturahman (NIM `2406002`, S1 Teknik Informatika, Institut Teknologi Garut)
**Modul:** Modul 11 Praktikum Pemrograman Web (IFRWP5151)

---

## Bagian A: Laporan Hasil Pengujian Black-Box Testing

### 1. Tujuan & Ruang Lingkup Pengujian
Pengujian Black-Box Testing bertujuan memastikan setiap fitur fungsional pada sisi pengunjung maupun sisi administrator bekerja sesuai spesifikasi masukan (input) dan keluaran (output), baik pada kondisi normal (**Positive Testing**) maupun kondisi kesalahan masukan atau akses tanpa izin (**Negative Testing**).

### 2. Tabel Hasil Pengujian

| ID | Fitur Diuji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Tampilan Beranda & Integrasi MySQL | Membuka `/` dan `GET /api/portfolio` saat MySQL Laragon aktif. | Seluruh konten portofolio dimuat dari MySQL tanpa galat. | HTTP 200; NIM `2406002`, 4 proyek, 4 keahlian, 3 layanan, 3 pengalaman, dan 5 pendidikan tampil sesuai isi database. | **PASS** |
| **TC-02** | Validasi Input Kosong & Email Tidak Valid | Menekan tombol Kirim Pesan dengan kolom kosong, lalu mengisi email `bukan-email`. | Sistem menolak pengiriman dan menampilkan pesan validasi. | Ditolak HTTP 400 dengan pesan `"Semua kolom wajib diisi sebelum mengirim pesan."` dan `"Format alamat email tidak valid."`. | **PASS** |
| **TC-03** | Pengiriman Pesan Kontak | Mengisi form kontak dengan nama, email valid (`penguji@itg.ac.id`), subjek, dan pesan >= 10 karakter lalu klik Kirim Pesan. | Pesan tersimpan di tabel `pesan_kontak` MySQL Laragon dan notifikasi sukses tampil. | HTTP 201 (`"Pesan Anda berhasil tersimpan."`) dan data masuk ke tabel `pesan_kontak`. | **PASS** |
| **TC-04** | Login Kredensial Salah & Kosong | Mengirim login dengan form kosong dan dengan password salah (`salah123`). | Login ditolak, sesi tidak dibuat, pesan galat tampil. | Kosong: HTTP 400; password salah: HTTP 401 (`"Username atau kata sandi salah."`). | **PASS** |
| **TC-05** | Proteksi Halaman & Endpoint Admin | Mengakses `/admin`, `GET /api/admin/pesan`, dan `POST /api/admin/proyek` tanpa login. | `/admin` menampilkan form login; endpoint admin menolak dengan HTTP 401. | `/admin` menampilkan form `"Masuk ke Panel Admin"`, seluruh API admin mengembalikan HTTP 401. | **PASS** |
| **TC-06** | Login Admin Valid & Sesi Cookie | Login menggunakan `admin` / `admin123` lalu memuat `/admin`. | Cookie `httpOnly` terbentuk dan dasbor admin tampil. | Login HTTP 200, `/api/admin/me` mengembalikan `authenticated: true`, dasbor `/admin` memuat `"Daftar Proyek"`. | **PASS** |
| **TC-07** | Operasi CRUD Penuh (Proyek & Pesan) | Menambah proyek (`POST`), mengubah proyek (`PUT`), mengubah status baca pesan (`PATCH`), lalu menghapus data uji (`DELETE`). | Perubahan langsung tersinkronisasi di tabel MySQL Laragon dan antarmuka. | Semua aksi mengembalikan HTTP 201/200 dan perubahan tercatat akurat di MySQL. | **PASS** |
| **TC-08** | Validasi ID Tidak Valid & Logout | Menghapus ID non-numerik (`DELETE /api/admin/proyek/abc`), lalu klik Keluar (`POST /api/admin/logout`). | ID tidak valid ditolak HTTP 400; logout menghapus sesi dan akses ulang ditolak HTTP 401. | ID salah HTTP 400 (`"ID proyek tidak valid."`), logout HTTP 200, akses ulang `/api/admin/me` HTTP 401. | **PASS** |

### 3. Kesimpulan Persentase Keberhasilan & Perbaikan Bug
- **Hasil Akhir:** 8 dari 8 skenario lulus (**100% PASS**, **0% FAIL**).
- **Catatan Perbaikan Bug:** Pada pengujian awal mode produksi lokal (`next start` di HTTP `localhost`), ditemukan bug cookie sesi yang tidak tersimpan akibat flag `secure: true` aktif secara statis pada `NODE_ENV=production`. Bug telah diperbaiki di `src/lib/auth.ts` dengan mendeteksi protokol HTTPS permintaan secara dinamis, kemudian diuji ulang hingga seluruh skenario autentikasi dan CRUD lulus 100%.

---

## Bagian B: Panduan Penggunaan (User Manual)

### 1. Panduan untuk Pengunjung (Halaman Utama `/`)

1. **Membuka Beranda:**
   Buka `http://localhost:3000` di peramban. Halaman menampilkan spanduk utama profil, empat pilar keunggulan, pita teknologi (dilengkapi tombol **Jeda / Jalankan**), portofolio karya, keahlian, layanan, riwayat pengalaman & pendidikan, serta kontak.
   > *[Tempat Tangkapan Layar: Beranda Utama Portofolio]*

2. **Menyaring & Melihat Detail Proyek:**
   - Pada bagian **PORTOFOLIO**, pilih tombol kategori (`SEMUA`, `APLIKASI WEB`, `SISTEM WEB`, `ANTARMUKA UI`) atau ketik kata kunci di kotak pencarian untuk menyaring daftar proyek secara langsung.
   - Klik tombol **Lihat Rincian Proyek** pada salah satu kartu untuk membuka jendela rincian berisi penjelasan lengkap, daftar fitur utama, dan teknologi yang dipakai. Tekan tombol **Tutup Rincian** atau tombol `Escape` pada papan ketik untuk menutupnya.
   > *[Tempat Tangkapan Layar: Filter Portofolio & Modal Detail Proyek]*

3. **Melihat & Mencetak Daftar Riwayat Hidup (CV):**
   - Klik tombol **Riwayat Hidup** di bilah navigasi atas atau **Daftar Riwayat Hidup** pada bagian Hero.
   - Klik **Cetak / Simpan PDF** jika ingin mencetak atau menyimpan ringkasan CV sebagai berkas PDF.

4. **Mengirim Pesan Melalui Formulir Kontak:**
   - Gulir ke bagian **KONTAK**.
   - Isi kolom **Nama Lengkap**, **Alamat Email**, **Subjek**, dan **Pesan** (minimal 10 karakter), lalu klik **Kirim Pesan**.
   - Apabila data lengkap dan valid, notifikasi hijau akan tampil dan pesan tersimpan otomatis ke database MySQL. Anda juga dapat menyalin alamat email utama lewat tombol **Salin Surel**.
   > *[Tempat Tangkapan Layar: Bagian Kontak & Notifikasi Pesan Terkirim]*

### 2. Panduan untuk Administrator (Panel `/admin`)

1. **Masuk ke Panel Admin:**
   - Klik tautan **Kelola Konten (Admin)** di bagian bawah (footer) halaman utama, atau buka langsung `http://localhost:3000/admin`.
   - Masukkan **Username** (`admin`) dan **Kata Sandi** (`admin123`), lalu klik **Masuk ke Dasbor**.
   > *[Tempat Tangkapan Layar: Halaman Login Panel Admin]*

2. **Navigasi Panel Admin:**
   - Pada layar desktop, gunakan bilah navigasi kiri (dapat diciutkan lewat tombol ikon collapse di kanan atas rail) untuk berpindah antarbagian: **Proyek**, **Profil**, **Keahlian**, **Layanan**, **Pengalaman**, **Pendidikan**, dan **Pesan Masuk**.
   - Pada layar ponsel, tekan tombol **Menu** di pojok kiri atas untuk membuka drawer navigasi (tekan `Escape` atau tombol tutup untuk menutupnya).
   > *[Tempat Tangkapan Layar: Dasbor Admin Manajemen Proyek]*

3. **Mengelola Data (Create, Update, Delete):**
   - **Profil:** Buka menu **Profil**, ubah kolom yang diperlukan (nama, NIM, kampus, email, tautan sosial media, ringkasan), lalu tekan **Simpan Profil**.
   - **Tambah Data Baru:** Pada menu **Proyek**, **Keahlian**, **Layanan**, **Pengalaman**, atau **Pendidikan**, tekan tombol biru **Tambah Proyek** / **Tambah Keahlian** / **Tambah Data**, isi formulir pada modal, lalu simpan.
   - **Edit Data:** Klik tombol **Edit** pada baris data yang ingin diperbarui, ubah isinya, lalu klik **Simpan Perubahan**.
   - **Hapus Data:** Klik tombol **Hapus**, lalu konfirmasi dengan menekan **Ya, Hapus** (atau **Batal** untuk membatalkan).

4. **Membaca & Mengelola Pesan Masuk:**
   - Buka menu **Pesan Masuk** (angka pada lencana menunjukkan jumlah pesan yang belum dibaca).
   - Gunakan tab **Semua**, **Belum Dibaca**, atau **Sudah Dibaca** untuk menyaring pesan.
   - Klik **Tandai Sudah Dibaca** / **Tandai Belum Dibaca** untuk mengubah status pesan, **Balas via Email** untuk membuka aplikasi email, atau **Hapus** untuk menghapus pesan dari database.
   > *[Tempat Tangkapan Layar: Daftar Pesan Masuk pada Panel Admin]*

5. **Keluar dari Sesi Admin:**
   - Klik tombol **Keluar** di bagian bawah bilah navigasi. Sesi cookie akan dihapus dan layar kembali ke halaman login.

---

## Bagian C: Batasan Sistem (System Limitations)

1. **Lingkungan Basis Data Relasional Lokal:** Database MySQL `db_portofolio` dijalankan secara lokal melalui Laragon (Port `3306`). Untuk menjalankan fitur database secara penuh pada deployment cloud (Vercel), diperlukan koneksi ke server MySQL cloud yang dapat diakses dari internet.
2. **Pemulihan Kata Sandi:** Sistem belum menyediakan mekanisme reset kata sandi (forgot password) melalui layanan SMTP email eksternal.
3. **Hak Akses Tunggal:** Panel administrasi dirancang untuk satu peran pengelola (Admin) tanpa fitur registrasi pengguna baru dari sisi publik.
4. **Unggah Media:** Foto profil saat ini menggunakan berkas statis di folder `public/` (`/profil.png`) atau URL gambar, belum dilengkapi fitur unggah berkas gambar langsung ke penyimpanan objek.

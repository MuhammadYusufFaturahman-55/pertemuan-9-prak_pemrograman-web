# Laporan Pengujian Black-Box Testing (`TESTING.md`)

**Nama Aplikasi:** Web Portofolio & Panel Manajemen Konten (Next.js 16 + Prisma + MySQL)
**Pengembang:** Muhammad Yusuf Faturahman (NIM `2406002`)
**Mata Kuliah:** Praktikum Pemrograman Web (IFRWP5151) - Modul 11
**Lingkungan Uji:** Next.js `16.4.6` (Production Build `next start`), MySQL `8.4.3` (Laragon, Port `3306`), Node.js `v24.21.0`
**Tanggal Pengujian:** 16 Desember 2026

## 1. Tabel Skenario & Hasil Pengujian Black-Box

Pengujian dilakukan menggunakan metode Black-Box Testing yang mencakup skenario normal (**Positive Testing**) dan skenario kesalahan masukan atau akses ilegal (**Negative Testing**) terhadap seluruh fitur utama aplikasi.

| ID | Fitur Diuji | Jenis Uji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Tampilan Beranda & Integrasi MySQL | Positive | Mengakses halaman utama `/` dan endpoint `GET /api/portfolio` saat layanan MySQL Laragon aktif. | Halaman utama (HTTP 200) memuat data profil (NIM `2406002`), 4 proyek, 4 keahlian, 3 layanan, 3 pengalaman, dan 5 pendidikan dari MySQL. | Halaman `/` mengembalikan HTTP 200 dan `GET /api/portfolio` menampilkan seluruh data (NIM `2406002`, 4 proyek, 4 keahlian, 3 layanan, 3 pengalaman, 5 pendidikan) sesuai tabel MySQL. | **PASS** |
| **TC-02** | Validasi Input Kosong & Email Tidak Valid (Form Kontak) | Negative | Mengirim formulir kontak (`POST /api/pesan`) dengan seluruh kolom kosong, lalu menguji dengan alamat email tidak valid (`bukan-email`). | Sistem menolak permintaan (HTTP 400), menampilkan pesan peringatan validasi yang jelas, dan tidak menyimpan data ke MySQL. | Input kosong ditolak HTTP 400 (`"Semua kolom wajib diisi sebelum mengirim pesan."`) dan email tidak valid ditolak HTTP 400 (`"Format alamat email tidak valid."`). | **PASS** |
| **TC-03** | Pengiriman Pesan Kontak ke MySQL | Positive | Mengisi formulir kontak dengan data valid: Nama `Penguji Modul 11`, Email `penguji@itg.ac.id`, Subjek `Uji Black-Box TC-03`, dan Pesan minimal 10 karakter, lalu klik Kirim Pesan. | Sistem menerima permintaan (HTTP 201), menyimpan baris baru ke tabel `pesan_kontak`, dan menampilkan notifikasi sukses. | Endpoint `POST /api/pesan` mengembalikan HTTP 201 (`"Pesan Anda berhasil tersimpan."`) dan data tercatat pada tabel `pesan_kontak` MySQL Laragon. | **PASS** |
| **TC-04** | Login Admin Kredensial Salah & Input Kosong | Negative | Mengirim `POST /api/admin/login` dengan input kosong, lalu mencoba login dengan username `admin` dan kata sandi salah `salah123`. | Akses ditolak (HTTP 400 untuk kosong, HTTP 401 untuk sandi salah), cookie sesi tidak dibuat, dan pesan galat tampil di layar. | Input kosong mengembalikan HTTP 400 (`"Username dan kata sandi wajib diisi."`) dan kata sandi salah mengembalikan HTTP 401 (`"Username atau kata sandi salah."`) tanpa membuat cookie sesi. | **PASS** |
| **TC-05** | Proteksi Halaman & Endpoint Admin | Negative | Mengakses URL `/admin`, `GET /api/admin/pesan`, dan `POST /api/admin/proyek` secara langsung sebelum melakukan login. | Halaman `/admin` memblokir tampilan dasbor dan menampilkan form login; seluruh endpoint `/api/admin/*` menolak akses dengan HTTP 401 Unauthorized. | Akses `/admin` menampilkan halaman `"Masuk ke Panel Admin"`, sedangkan `GET /api/admin/pesan` dan `POST /api/admin/proyek` keduanya ditolak dengan HTTP 401. | **PASS** |
| **TC-06** | Login Admin Valid & Manajemen Sesi | Positive | Mengisi form login `/admin` dengan username `admin` dan kata sandi `admin123`, lalu membuka `/admin` dan `GET /api/admin/me`. | Login berhasil (HTTP 200), cookie `httpOnly` `portofolio_admin_session` terbentuk, `/admin` menampilkan Dasbor Manajemen Konten, dan `/api/admin/me` mengembalikan `authenticated: true`. | Login mengembalikan HTTP 200, cookie sesi aktif, `GET /api/admin/me` mengembalikan `authenticated: true` untuk user `admin`, dan `/admin` memuat tampilan `"Daftar Proyek"`. | **PASS** |
| **TC-07** | Operasi CRUD Penuh (Proyek & Pesan Masuk) | Positive | Di panel admin terautentikasi: menambah proyek baru (`POST /api/admin/proyek`), mengubah data proyek (`PUT /api/admin/proyek/:id`), menandai pesan sudah dibaca (`PATCH /api/admin/pesan/:id`), lalu menghapus data uji (`DELETE`). | Seluruh operasi tambah, ubah, perbarui status, dan hapus berhasil serta tersinkronisasi langsung dengan tabel MySQL Laragon. | Create Proyek HTTP 201, Update Proyek HTTP 200, Delete Proyek HTTP 200, Patch status Pesan HTTP 200, dan Delete Pesan HTTP 200; baris MySQL kembali sinkron dan bersih. | **PASS** |
| **TC-08** | Validasi ID Tidak Valid & Logout Sesi | Negative & Positive | Mengirim permintaan hapus dengan ID non-numerik (`DELETE /api/admin/proyek/abc`), lalu melakukan logout (`POST /api/admin/logout`) dan mencoba akses ulang `GET /api/admin/me`. | ID tidak valid ditolak HTTP 400 tanpa crash; logout menghapus cookie sesi sehingga permintaan berikutnya ke `/api/admin/me` ditolak HTTP 401. | `DELETE /api/admin/proyek/abc` mengembalikan HTTP 400 (`"ID proyek tidak valid."`), logout mengembalikan HTTP 200, dan pengecekan ulang `/api/admin/me` ditolak HTTP 401. | **PASS** |

## 2. Ringkasan Persentase Keberhasilan

- **Total Skenario Diuji:** 8 Test Case (5 Positive Testing, 3 Negative Testing)
- **Berhasil (PASS):** 8
- **Gagal (FAIL):** 0
- **Persentase Keberhasilan:** **100%**

## 3. Catatan Perbaikan Bug Selama Pengujian

| No | Temuan Bug | Penyebab | Perbaikan yang Dilakukan | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Cookie sesi login admin tidak tersimpan saat menjalankan mode produksi lokal (`npm run build && npm run start`) pada protokol HTTP `http://localhost`. | Opsi cookie sebelumnya mengatur `secure: process.env.NODE_ENV === "production"`, sehingga klien HTTP lokal menolak menyimpan cookie karena bukan HTTPS. | Memperbarui `getSessionCookieOptions(request)` di `src/lib/auth.ts` agar flag `secure` aktif otomatis saat permintaan menggunakan HTTPS (`x-forwarded-proto: https` atau URL `https://`) atau saat variabel `COOKIE_SECURE="true"` diatur. | **Selesai & Lulus Uji Ulang** |

# Laporan Pengujian Black-Box Testing (`TESTING.md`)

**Nama Aplikasi:** Web Portofolio Pribadi (Next.js 16 + Prisma + MySQL)
**Pengembang:** Muhammad Yusuf Faturahman (NIM `2406002`)
**Mata Kuliah:** Praktikum Pemrograman Web (IFRWP5151) - Modul 11
**Lingkungan Uji:** Next.js `16.4.6` (Production Build `next start`), MySQL `8.4.3` (Laragon, Port `3306`), Node.js `v24.21.0`
**Tanggal Pengujian:** 16 Desember 2026

## 1. Tabel Skenario & Hasil Pengujian Black-Box

Pengujian dilakukan menggunakan metode Black-Box Testing yang mencakup skenario normal (**Positive Testing**) dan skenario kesalahan masukan atau rute tidak tersedia (**Negative Testing**) terhadap seluruh fitur utama aplikasi.

| ID | Fitur Diuji | Jenis Uji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Tampilan Beranda & SSR MySQL | Positive | Mengakses halaman utama `/` saat layanan MySQL Laragon aktif. | Halaman utama (HTTP 200) memuat data profil (NIM `2406002`), daftar proyek, keahlian, layanan, pengalaman, dan pendidikan dari MySQL. | Halaman `/` mengembalikan HTTP 200 dan menampilkan nama `MUHAMMAD YUSUF`, proyek `CatatKos`, serta seluruh bagian portofolio tanpa galat. | **PASS** |
| **TC-02** | Endpoint Data Portofolio (`GET /api/portfolio`) | Positive | Mengirim permintaan `GET` ke `/api/portfolio`. | API mengembalikan HTTP 200 beserta objek JSON lengkap (`profil`, `proyek`, `keahlian`, `layanan`, `pengalaman`, `pendidikan`) dari MySQL. | Mengembalikan HTTP 200 dengan NIM `2406002`, 4 proyek, 4 keahlian, 3 layanan, 3 pengalaman, dan 5 pendidikan. | **PASS** |
| **TC-03** | Validasi Input Kosong pada Formulir Kontak | Negative | Mengirim `POST /api/pesan` dengan seluruh kolom kosong (`nama`, `email`, `subjek`, `pesan` kosong). | Sistem menolak permintaan (HTTP 400), menampilkan pesan peringatan validasi, dan tidak menyimpan baris baru ke MySQL. | Ditolak dengan HTTP 400 dan respons `{"error":"Semua kolom wajib diisi sebelum mengirim pesan."}`. | **PASS** |
| **TC-04** | Validasi Format Email & Panjang Minimal Pesan | Negative | Mengirim `POST /api/pesan` dengan email tidak valid (`bukan-email`), lalu mengirim email valid dengan isi pesan kurang dari 10 karakter (`Halo`). | Sistem menolak kedua masukan tidak valid dengan HTTP 400 dan pesan validasi spesifik. | Email tidak valid ditolak HTTP 400 (`"Format alamat email tidak valid."`) dan pesan pendek ditolak HTTP 400 (`"Isi pesan minimal 10 karakter."`). | **PASS** |
| **TC-05** | Pengiriman Pesan Kontak Valid ke MySQL | Positive | Mengirim `POST /api/pesan` dengan Nama `Penguji Modul 11`, Email `penguji@itg.ac.id`, Subjek `Uji Black-Box TC-05`, dan pesan >= 10 karakter. | Sistem mengembalikan HTTP 201, menampilkan notifikasi sukses, dan menyimpan data pada tabel `pesan_kontak` MySQL Laragon. | Mengembalikan HTTP 201 (`"Pesan Anda berhasil tersimpan."`) dan baris data terverifikasi masuk di tabel `pesan_kontak` MySQL Laragon. | **PASS** |
| **TC-06** | Penanganan Rute Tidak Tersedia (`404`) | Negative | Mengakses URL yang tidak ada di aplikasi (misal `/admin` atau `/halaman-tidak-ada`). | Aplikasi tidak crash dan mengembalikan halaman 404 (Not Found) secara bersih. | Mengembalikan HTTP 404 Not Found dengan halaman bawaan Next.js tanpa error server. | **PASS** |

## 2. Ringkasan Persentase Keberhasilan

- **Total Skenario Diuji:** 6 Test Case (3 Positive Testing, 3 Negative Testing)
- **Berhasil (PASS):** 6
- **Gagal (FAIL):** 0
- **Persentase Keberhasilan:** **100%**

## 3. Catatan Peningkatan Selama Pengujian

| No | Temuan | Penyebab | Perbaikan yang Dilakukan | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Tampilan di perangkat mobile iOS Safari berpotensi melakukan auto-zoom saat mengetuk kolom input pencarian/kontak. | Ukuran font input sebelumnya berada di bawah `16px` (`text-xs` / `text-sm`). | Menyesuaikan seluruh input dan textarea menjadi `text-base sm:text-sm` (16px di mobile), menambahkan `viewportFit: "cover"`, safe-area inset, dan modal gaya bottom-sheet. | **Selesai & Lulus Build** |
| 2 | Halaman utama perlu tetap tampil saat dideploy ke Vercel tanpa koneksi MySQL lokal. | Server MySQL Laragon hanya aktif di jaringan lokal. | Menyediakan `FALLBACK_DATA` pada `src/app/page.tsx` agar halaman tetap terender rapi ketika database MySQL tidak terjangkau. | **Selesai & Lulus Uji** |

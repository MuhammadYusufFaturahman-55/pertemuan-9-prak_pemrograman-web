# Laporan Pengujian Black-Box & Panduan Pengguna (User Manual)

**Proyek:** Web Portofolio Pribadi (Next.js 16 + Prisma + MySQL Laragon)
**Pengembang:** Muhammad Yusuf Faturahman (NIM `2406002`, S1 Teknik Informatika, Institut Teknologi Garut)
**Modul:** Modul 11 Praktikum Pemrograman Web (IFRWP5151)

---

## Bagian A: Laporan Hasil Pengujian Black-Box Testing

### 1. Tujuan & Ruang Lingkup Pengujian
Pengujian Black-Box Testing bertujuan memastikan setiap fitur fungsional pada website portofolio dan penyimpanan basis data MySQL bekerja sesuai spesifikasi masukan (input) dan keluaran (output), baik pada skenario normal (**Positive Testing**) maupun skenario kesalahan masukan (**Negative Testing**).

### 2. Tabel Hasil Pengujian

| ID | Fitur Diuji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Tampilan Beranda & SSR MySQL | Membuka halaman utama `/` saat MySQL Laragon aktif. | Seluruh konten portofolio dimuat dari MySQL tanpa galat. | HTTP 200; identitas `MUHAMMAD YUSUF`, proyek `CatatKos`, keahlian, layanan, riwayat, dan kontak tampil rapi. | **PASS** |
| **TC-02** | Endpoint Data Portofolio | Mengirim `GET /api/portfolio`. | API mengembalikan seluruh data portofolio dalam format JSON. | HTTP 200 dengan NIM `2406002`, 4 proyek, 4 keahlian, 3 layanan, 3 pengalaman, dan 5 pendidikan. | **PASS** |
| **TC-03** | Validasi Input Kosong Form Kontak | Menekan Kirim Pesan dengan semua kolom kosong (`POST /api/pesan`). | Sistem menolak pengiriman dan menampilkan pesan peringatan validasi. | HTTP 400 (`"Semua kolom wajib diisi sebelum mengirim pesan."`). | **PASS** |
| **TC-04** | Validasi Email & Panjang Pesan | Mengisi email `bukan-email`, lalu mengisi pesan kurang dari 10 karakter (`Halo`). | Sistem menolak input tidak valid dan menampilkan alasan spesifik. | HTTP 400 (`"Format alamat email tidak valid."` dan `"Isi pesan minimal 10 karakter."`). | **PASS** |
| **TC-05** | Pengiriman Pesan Kontak Valid | Mengisi nama, email valid (`penguji@itg.ac.id`), subjek, dan pesan >= 10 karakter lalu klik Kirim Pesan. | Pesan tersimpan di tabel `pesan_kontak` MySQL Laragon dan notifikasi sukses tampil. | HTTP 201 (`"Pesan Anda berhasil tersimpan."`) dan data masuk ke tabel `pesan_kontak`. | **PASS** |
| **TC-06** | Penanganan Rute Tidak Tersedia | Mengakses URL `/admin` atau rute lain yang tidak terdaftar. | Aplikasi menampilkan halaman 404 tanpa crash. | HTTP 404 Not Found tampil bersih tanpa error server. | **PASS** |

### 3. Kesimpulan Persentase Keberhasilan
- **Hasil Akhir:** 6 dari 6 skenario lulus (**100% PASS**, **0% FAIL**).

---

## Bagian B: Panduan Penggunaan (User Manual)

### 1. Panduan untuk Pengunjung (Halaman Utama `/`)

1. **Membuka Beranda:**
   Buka `http://localhost:3000` di peramban desktop maupun ponsel (Android/iOS). Halaman menampilkan spanduk utama profil, empat pilar keunggulan, pita teknologi (dilengkapi tombol **Jeda / Jalankan**), daftar portofolio, keahlian, layanan, riwayat pengalaman & pendidikan, serta kontak.
   > *[Tempat Tangkapan Layar: Beranda Utama Portofolio Desktop & Mobile]*

2. **Menyaring & Melihat Detail Proyek:**
   - Pada bagian **PORTOFOLIO**, pilih kategori (`SEMUA`, `APLIKASI WEB`, `SISTEM WEB`, `ANTARMUKA UI`) atau ketik kata kunci di kotak pencarian untuk menyaring proyek secara langsung.
   - Klik tombol **Lihat Rincian Proyek** untuk membuka jendela rincian berisi penjelasan lengkap, daftar fitur utama, dan teknologi yang digunakan. Pada perangkat Android/iOS jendela muncul dari bawah layar (bottom-sheet). Tekan **Tutup Rincian** atau tombol `Escape` untuk menutupnya.
   > *[Tempat Tangkapan Layar: Filter Portofolio & Modal Detail Proyek]*

3. **Melihat & Mencetak Daftar Riwayat Hidup (CV):**
   - Klik tombol **Riwayat Hidup** (atau **CV** pada ponsel) di bilah navigasi atas, atau tombol **Daftar Riwayat Hidup** pada bagian Hero.
   - Klik **Cetak / Simpan PDF** untuk mencetak atau menyimpan CV sebagai berkas PDF.

4. **Mengirim Pesan Melalui Formulir Kontak:**
   - Gulir ke bagian **KONTAK**.
   - Isi kolom **Nama Lengkap**, **Alamat Email**, **Subjek**, dan **Pesan** (minimal 10 karakter), lalu klik **Kirim Pesan**.
   - Apabila data lengkap dan valid, notifikasi hijau akan tampil dan pesan tersimpan ke tabel `pesan_kontak` MySQL. Anda juga dapat menyalin alamat email utama lewat tombol **Salin Surel**.
   > *[Tempat Tangkapan Layar: Formulir Kontak & Notifikasi Pesan Terkirim]*

### 2. Pengelolaan Data Basis Data (Pengembang)

Pengembang dapat melihat, menambah, mengubah, atau menghapus isi tabel (`profil`, `proyek`, `keahlian`, `layanan`, `pengalaman`, `pendidikan`, `pesan_kontak`) melalui:
- **Prisma Studio:** Jalankan `npm run db:studio` di folder proyek lalu buka antarmuka visual di peramban.
- **HeidiSQL / phpMyAdmin (Laragon):** Hubungkan ke `127.0.0.1:3306` dengan user `root` dan pilih database `db_portofolio`.

---

## Bagian C: Batasan Sistem (System Limitations)

1. **Lingkungan Basis Data Relasional Lokal:** Database MySQL `db_portofolio` dijalankan secara lokal melalui Laragon (Port `3306`). Ketika diakses di Vercel tanpa koneksi MySQL cloud, aplikasi menampilkan data fallback bawaan agar halaman tetap dapat dibuka.
2. **Pengelolaan Data via Database Client:** Tidak terdapat panel admin berbasis web; pembaruan konten database dan pembacaan pesan masuk dilakukan lewat Prisma Studio atau HeidiSQL/phpMyAdmin.
3. **Notifikasi Email Eksternal:** Formulir kontak menyimpan pesan ke database MySQL dan belum mengirimkan notifikasi email otomatis melalui server SMTP eksternal.

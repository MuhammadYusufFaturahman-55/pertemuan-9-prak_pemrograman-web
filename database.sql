-- MySQL dump 10.13  Distrib 8.4.3, for Win64 (x86_64)
--
-- Host: localhost    Database: db_portofolio
-- ------------------------------------------------------
-- Server version	8.4.3

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin_users`
--

DROP TABLE IF EXISTS `admin_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `admin_users_username_key` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_users`
--

LOCK TABLES `admin_users` WRITE;
/*!40000 ALTER TABLE `admin_users` DISABLE KEYS */;
INSERT INTO `admin_users` VALUES (1,'admin','$2b$10$rnwI7hqMBfbrWDdiygTxjOFNTtWXDAj478QQ06CIqb92YSHMV2X2W','Muhammad Yusuf Faturahman','2026-12-16 02:31:32.661','2026-12-16 02:31:32.661');
/*!40000 ALTER TABLE `admin_users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `keahlian`
--

DROP TABLE IF EXISTS `keahlian`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `keahlian` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `persen` int NOT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `keahlian`
--

LOCK TABLES `keahlian` WRITE;
/*!40000 ALTER TABLE `keahlian` DISABLE KEYS */;
INSERT INTO `keahlian` VALUES (1,'NEXT.JS & REACT',88,'Pengembangan aplikasi web modern berbasis komponen modular.',1,'2026-12-16 02:31:32.737','2026-12-16 02:31:32.737'),(2,'TAILWIND CSS',94,'Perancangan tata letak responsif dan estetika gradasi antarmuka.',2,'2026-12-16 02:31:32.737','2026-12-16 02:31:32.737'),(3,'HTML5 & CSS3',95,'Fondasi struktur semantik web dan animasi tampilan.',3,'2026-12-16 02:31:32.737','2026-12-16 02:31:32.737'),(4,'JAVASCRIPT & TS',85,'Logika interaktif, manipulasi DOM, dan tipe data terstruktur.',4,'2026-12-16 02:31:32.737','2026-12-16 02:31:32.737');
/*!40000 ALTER TABLE `keahlian` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `layanan`
--

DROP TABLE IF EXISTS `layanan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `layanan` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `layanan`
--

LOCK TABLES `layanan` WRITE;
/*!40000 ALTER TABLE `layanan` DISABLE KEYS */;
INSERT INTO `layanan` VALUES (1,'PENGEMBANGAN ANTARMUKA WEB','Membangun tampilan situs web modern menggunakan Next.js 16, React, dan TypeScript dengan performa tinggi, struktur kode rapi, serta navigasi yang mudah digunakan.',1,'2026-12-16 02:31:32.746','2026-12-16 02:31:32.746'),(2,'DESAIN UI/UX RESPONSIF','Merancang tampilan visual yang adaptif di berbagai ukuran perangkat menggunakan Tailwind CSS, memastikan keterbacaan dan kenyamanan pengguna.',2,'2026-12-16 02:31:32.746','2026-12-16 02:31:32.746'),(3,'APLIKASI WEB INTERAKTIF','Mengembangkan aplikasi utilitas berbasis web seperti pencatatan keuangan, simulasi akademik, dan dasbor interaktif berbasis penyimpanan lokal maupun API.',3,'2026-12-16 02:31:32.746','2026-12-16 02:31:32.746');
/*!40000 ALTER TABLE `layanan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pendidikan`
--

DROP TABLE IF EXISTS `pendidikan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pendidikan` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pendidikan`
--

LOCK TABLES `pendidikan` WRITE;
/*!40000 ALTER TABLE `pendidikan` DISABLE KEYS */;
INSERT INTO `pendidikan` VALUES (1,'S1 TEKNIK INFORMATIKA, ITG (2024 - SEKARANG)','Mahasiswa aktif Institut Teknologi Garut (NIM 2406002) semester 5 yang mendalami pemrograman web modern dan rekayasa perangkat lunak.',1,'2026-12-16 02:31:32.771','2026-12-16 02:31:32.771'),(2,'SMAN 17 GARUT (2021 - 2024)','Menyelesaikan pendidikan menengah atas dan mulai menekuni logika pemrograman serta pengembangan situs web.',2,'2026-12-16 02:31:32.771','2026-12-16 02:31:32.771'),(3,'SMPN 1 SAMARANG (2018 - 2021)','Menempuh pendidikan menengah pertama di Samarang, Garut dengan membangun fondasi akademik dan komputer dasar.',3,'2026-12-16 02:31:32.771','2026-12-16 02:31:32.771'),(4,'SDN 02 SAMARANG (2012 - 2018)','Menyelesaikan pendidikan dasar di SDN 02 Samarang sebagai landasan awal pembelajaran.',4,'2026-12-16 02:31:32.771','2026-12-16 02:31:32.771'),(5,'TAMAN KANAK-KANAK (2011 - 2012)','Menempuh pendidikan anak usia dini di Samarang untuk pengembangan kreativitas dan dasar sosialisasi.',5,'2026-12-16 02:31:32.771','2026-12-16 02:31:32.771');
/*!40000 ALTER TABLE `pendidikan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pengalaman`
--

DROP TABLE IF EXISTS `pengalaman`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pengalaman` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pengalaman`
--

LOCK TABLES `pengalaman` WRITE;
/*!40000 ALTER TABLE `pengalaman` DISABLE KEYS */;
INSERT INTO `pengalaman` VALUES (1,'PENGEMBANG ANTARMUKA WEB (2025 - SEKARANG)','Mengembangkan aplikasi web modern berbasis Next.js 16, TypeScript, dan Tailwind CSS di lingkungan praktikum Institut Teknologi Garut.',1,'2026-12-16 02:31:32.760','2026-12-16 02:31:32.760'),(2,'PENGEMBANG APLIKASI CATATKOS (2025)','Merancang dan membangun aplikasi web pencatatan keuangan harian mahasiswa dengan fitur perhitungan otomatis batas pengeluaran.',2,'2026-12-16 02:31:32.760','2026-12-16 02:31:32.760'),(3,'PERANCANG & PURWARUPA UI WEB (2024 - 2025)','Mengeksplorasi perancangan kerangka tampilan dan sistem komponen antarmuka responsif untuk berbagai kebutuhan sistem informasi kampus.',3,'2026-12-16 02:31:32.760','2026-12-16 02:31:32.760');
/*!40000 ALTER TABLE `pengalaman` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pesan_kontak`
--

DROP TABLE IF EXISTS `pesan_kontak`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pesan_kontak` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subjek` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pesan` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `sudahDibaca` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pesan_kontak`
--

LOCK TABLES `pesan_kontak` WRITE;
/*!40000 ALTER TABLE `pesan_kontak` DISABLE KEYS */;
/*!40000 ALTER TABLE `pesan_kontak` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `profil`
--

DROP TABLE IF EXISTS `profil`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `profil` (
  `id` int NOT NULL DEFAULT '1',
  `brand` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaDepan` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaBelakang` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nim` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subJudul` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tentangSingkat` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `fokusKeahlian` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `kampus` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lokasi` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `foto` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `instagram` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `instagramUrl` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `githubUrl` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `whatsapp` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `profil`
--

LOCK TABLES `profil` WRITE;
/*!40000 ALTER TABLE `profil` DISABLE KEYS */;
INSERT INTO `profil` VALUES (1,'MuhammadYusufFaturahmanDev','MUHAMMAD YUSUF','FATURAHMAN','2406002','PENGEMBANG WEB, SPESIALIS ANTARMUKA & MAHASISWA TEKNIK INFORMATIKA','Mahasiswa Teknik Informatika semester 5 yang antusias merancang aplikasi web modern dengan Next.js dan Tailwind CSS.','Next.js 16 (App Router), React, TypeScript, Tailwind CSS, JavaScript ES6+, Manipulasi DOM, dan Perancangan UI/UX Responsif.','Institut Teknologi Garut','Garut, Jawa Barat, Indonesia','/profil.png','2406002@itg.ac.id','@mysfftrhmn','https://www.instagram.com/mysfftrhmn?jplx=aG1oZmVmYnVodjRz&utm_source=qr','https://github.com/MuhammadYusufFaturahman-55','+62 856-0230-1709','2026-12-16 02:31:32.695');
/*!40000 ALTER TABLE `profil` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `proyek`
--

DROP TABLE IF EXISTS `proyek`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `proyek` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nomor` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahun` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `urlMockup` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `judul` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `detail` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `fitur` json NOT NULL,
  `tech` json NOT NULL,
  `iconKey` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Layers',
  `gradasiKartu` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'from-blue-700 via-sky-500 to-blue-200',
  `statLabel` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `statNilai` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `urutan` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `proyek`
--

LOCK TABLES `proyek` WRITE;
/*!40000 ALTER TABLE `proyek` DISABLE KEYS */;
INSERT INTO `proyek` VALUES (1,'01','2025','catatkost.web.id','APLIKASI WEB','CatatKos: Manajemen Keuangan Mahasiswa','Aplikasi pengelolaan anggaran bulanan, target tabungan, dan perhitungan otomatis batas pengeluaran harian anak kos secara langsung.','Dirancang untuk membantu mahasiswa mengelola keuangan bulanan secara mandiri. Sistem menghitung sisa hari menuju akhir bulan dan membagi saldo menjadi batas pengeluaran harian secara otomatis.','[\"Perhitungan otomatis batas pengeluaran harian secara langsung\", \"Penyimpanan data persisten berbasis penyimpanan lokal di peramban\", \"Riwayat transaksi pemasukan dan pengeluaran yang terstruktur\"]','[\"HTML5\", \"Tailwind CSS\", \"JavaScript DOM\", \"LocalStorage\"]','Wallet','from-blue-700 via-sky-500 to-blue-200','Batas Harian Otomatis','Rp 45.000 / hari',1,'2026-12-16 02:31:32.722','2026-12-16 02:31:32.722'),(2,'02','2026','siakad.itg.ac.id','SISTEM WEB','SIAKAD ITG: Sistem Informasi Akademik','Platform pengelolaan Kartu Rencana Studi (KRS), jadwal perkuliahan mingguan, dan rekapitulasi nilai mahasiswa terintegrasi.','Purwarupa sistem informasi akademik berbasis web yang mempermudah mahasiswa Institut Teknologi Garut memantau beban SKS, jadwal kuliah, dan transkrip nilai dalam satu dasbor terpadu.','[\"Antarmuka dasbor responsif untuk komputer maupun perangkat seluler\", \"Penyaringan jadwal perkuliahan berdasarkan hari dan semester\", \"Validasi otomatis batas maksimal pengambilan SKS\"]','[\"Next.js 16\", \"TypeScript\", \"Tailwind CSS\"]','GraduationCap','from-sky-600 via-blue-700 to-slate-900','Total Beban Studi Aktif','20 SKS • Semester 5',2,'2026-12-16 02:31:32.722','2026-12-16 02:31:32.722'),(3,'03','2026','yusufdev.vercel.app','ANTARMUKA UI','Portofolio Interaktif & Animasi UI','Situs web portofolio pribadi dengan efek animasi halus, tipografi gradasi biru-putih, dan arsitektur komponen modular.','Proyek praktikum Modul 9 yang mengeksplorasi struktur komponen modular pada Next.js App Router, penggabungan utilitas kelas Tailwind CSS, serta jendela detail karya.','[\"Arsitektur komponen modular yang bersih dan mudah dikembangkan\", \"Efek visual gradasi biru dan putih yang kontras dan bersih\", \"Jendela pratinjau interaktif untuk melihat rincian tiap proyek\"]','[\"Next.js 16\", \"Motion\", \"Lucide React\", \"TypeScript\"]','Cpu','from-blue-600 via-sky-400 to-white','Skor Performa Antarmuka','99 / 100 Lighthouse',3,'2026-12-16 02:31:32.722','2026-12-16 02:31:32.722'),(4,'04','2025','hitungipk.web.id','APLIKASI WEB','Kalkulator Simulasi IPK Mahasiswa','Aplikasi utilitas web untuk menghitung simulasi Indeks Prestasi Semester (IPS) dan merencanakan target nilai akhir.','Alat bantu berbasis web dengan antarmuka bersih yang memudahkan mahasiswa menghitung simulasi IP semester berdasarkan bobot SKS dan nilai mutu.','[\"Perhitungan otomatis bobot nilai mutu dan total SKS\", \"Tampilan kartu interaktif dengan validasi masukan langsung\", \"Kompatibel penuh di perangkat seluler maupun komputer desktop\"]','[\"React\", \"TypeScript\", \"Tailwind CSS\"]','Layers','from-indigo-800 via-blue-600 to-sky-300','Simulasi Target IPS','IPK 3.85 • Cumlaude',4,'2026-12-16 02:31:32.722','2026-12-16 02:31:32.722');
/*!40000 ALTER TABLE `proyek` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'db_portofolio'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-16 11:20:38

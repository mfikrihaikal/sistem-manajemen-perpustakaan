-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 10 Feb 2026 pada 11.27
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `library`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `pelanggan`
--

CREATE TABLE `pelanggan` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `no_hp` varchar(20) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `pelanggan`
--

INSERT INTO `pelanggan` (`id`, `nama`, `no_hp`, `created_at`) VALUES
(1, 'Ahmad Fauzi', '081234567890', '2026-02-10 07:43:25'),
(2, 'Siti Nurhaliza', '082345678901', '2026-02-10 07:43:25'),
(3, 'Budi Santoso', '083456789012', '2026-02-10 07:43:25'),
(4, 'Haikal Hidasalim', '081234567865', '2026-02-10 08:59:50'),
(5, 'Yusuf Rafi', '098765432112', '2026-02-10 09:56:32');

-- --------------------------------------------------------

--
-- Struktur dari tabel `transaksi`
--

CREATE TABLE `transaksi` (
  `id` int(11) NOT NULL,
  `pelanggan_id` int(11) NOT NULL,
  `judul_buku` varchar(100) NOT NULL,
  `tanggal_pinjam` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `transaksi`
--

INSERT INTO `transaksi` (`id`, `pelanggan_id`, `judul_buku`, `tanggal_pinjam`, `created_at`) VALUES
(1, 1, 'Pemrograman PHP Modern', '2025-02-08', '2026-02-10 07:43:25'),
(2, 2, 'Panduan MySQL Database', '2025-02-09', '2026-02-10 07:43:25'),
(3, 1, 'JavaScript untuk Pemula', '2025-02-10', '2026-02-10 07:43:25'),
(4, 4, 'Pandua Web Service', '2026-02-10', '2026-02-10 09:00:11'),
(6, 4, 'Resep Masakan Rumahan', '2026-02-10', '2026-02-10 09:59:56'),
(27, 2, 'Mastering React Native', '2026-02-11', '2026-02-10 10:04:08'),
(28, 3, 'Clean Code: A Handbook of Agile Software Craftsmanship', '2026-02-11', '2026-02-10 10:04:08'),
(29, 5, 'Belajar Data Science dengan Python', '2026-02-12', '2026-02-10 10:04:08'),
(30, 1, 'Logika Pemrograman Java', '2026-02-12', '2026-02-10 10:04:08'),
(31, 4, 'UI/UX Design for Beginners', '2026-02-13', '2026-02-10 10:04:08'),
(32, 2, 'Seni Perang Sun Tzu', '2026-02-13', '2026-02-10 10:04:08'),
(33, 3, 'Pengantar Kecerdasan Buatan', '2026-02-14', '2026-02-10 10:04:08'),
(34, 3, 'Dasar-Dasar Mikrokontroler', '2026-02-14', '2026-02-10 10:04:08'),
(35, 1, 'Algoritma dan Struktur Data', '2026-02-15', '2026-02-10 10:04:08'),
(36, 5, 'Manajemen Basis Data Relasional', '2026-02-15', '2026-02-10 10:04:08');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `pelanggan`
--
ALTER TABLE `pelanggan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_nama` (`nama`);

--
-- Indeks untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pelanggan` (`pelanggan_id`),
  ADD KEY `idx_tanggal` (`tanggal_pinjam`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `pelanggan`
--
ALTER TABLE `pelanggan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  ADD CONSTRAINT `fk_transaksi_pelanggan` FOREIGN KEY (`pelanggan_id`) REFERENCES `pelanggan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

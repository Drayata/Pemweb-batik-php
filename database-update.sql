-- Untuk database yang dibuat sebelum Desember 2026. Jalankan SEKALI. Database baru cukup memakai database.sql.
USE db_batik;

ALTER TABLE `produk`
  ADD COLUMN `teknik` varchar(20) NOT NULL DEFAULT '',
  ADD COLUMN `terlaris` tinyint(1) NOT NULL DEFAULT 0,
  ADD COLUMN `foto_model` varchar(255) NOT NULL DEFAULT '',
  ADD COLUMN `foto_kain` varchar(255) NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS `pengaturan` (
  `kunci` varchar(50) NOT NULL,
  `nilai` varchar(1000) NOT NULL,
  PRIMARY KEY (`kunci`)
);

-- Lengkapi tiga produk contoh dari database.sql. Produk lain diisi lewat /admin.
UPDATE `produk` SET `teknik` = 'Tulis', `terlaris` = 1, `foto_model` = 'Elegant Jlamprang Batik Portrait.png', `foto_kain` = 'closeup_jlamprang.jpg'
  WHERE `nama_batik` = 'Kemeja Batik Tulis Jlamprang Eksklusif';
UPDATE `produk` SET `teknik` = 'Cap', `terlaris` = 1, `foto_model` = 'Elegant Batik Portrait with Dramatic Shadows.png', `foto_kain` = 'closeup_tujuhrupa.jpg'
  WHERE `nama_batik` = 'Blouse Batik Cap Tujuh Rupa Modern';
UPDATE `produk` SET `teknik` = 'Kombinasi', `terlaris` = 1, `foto_model` = 'Coastal Buketan Batik Display.png', `foto_kain` = 'closeup_buketan.jpg'
  WHERE `nama_batik` = 'Kain Batik Pesisir Buketan Halus';

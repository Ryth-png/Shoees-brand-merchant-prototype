# Progres Proyek - Shoees

Terakhir diperbarui: 1 Desember 2026  
Posisi saat ini: **Step 4 - Deploy & Maintenance (Production berhasil diuji, perlu inisialisasi data)**

---

## Checklist Proyek
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Hero, About, Service, Berita/Post, Contact, Footer
  - [x] Google Maps embed pada bagian kontak
  - [x] Halaman 404 aksesibel
  - [x] Responsif diuji pada 375px, 768px, dan 1280px
  - [x] Dikonfirmasi pengguna
- [x] STEP 2 - Sistem akun dan dashboard terhubung
- [x] STEP 3 - Pemesanan (dilewati sementara, QRIS belum tersedia)
- [ ] STEP 4 - Deploy & maintenance
  - [x] Website production aktif di Vercel
  - [x] Environment secret production dikonfigurasi
  - [x] Login admin production berhasil dan dashboard terbuka
  - [ ] Jalankan `initTables()` dan seed data awal Google Spreadsheet
  - [ ] Ganti password admin bawaan
  - [ ] Uji CRUD berita dan pengujian production akhir

---

## Ringkasan Struktur Berkas Proyek

```
Shoees Prototype Project/
├── documentation/
│   ├── PROGRESS.md        <- Lembar pantauan progres proyek
│   ├── SETUP.md           <- Panduan setup Google Apps Script & Spreadsheet
│   ├── DEPLOYMENT.md      <- Panduan deploy ke Vercel langkah demi langkah
│   └── MAINTENANCE.md     <- Log pemeliharaan, bug tracker, dan backlog fitur
├── public/
│   ├── images/
│   │   ├── hero-sneaker.png       <- Foto sepatu utama
│   │   ├── artisan-workshop.png   <- Foto pengrajin workshop Bandung
│   │   └── qris-shoees.svg        <- Barcode QRIS Standar Nasional
│   ├── logo/                      <- Aset logo resmi Shoees (SVG & WebP)
│   └── uploads/                   <- Folder lokal upload gambar thumbnail berita
├── src/
│   ├── app/
│   │   ├── api/                   <- Backend API (Auth, News, Users, Roles, Orders)
│   │   ├── dashboard/             <- Halaman Admin Dashboard
│   │   ├── login/                 <- Halaman Masuk Akun
│   │   ├── register/              <- Halaman Daftar Akun Baru
│   │   ├── order/                 <- Formulir Pemesanan Sneaker
│   │   │   └── pay/[id]/          <- Halaman Pembayaran QRIS
│   │   ├── orders/                <- Halaman Pesanan Anda (Status Tiket)
│   │   ├── unauthorized/          <- Halaman Akses Terbatas (Bukan Admin)
│   │   ├── layout.tsx             <- Root layout dengan Plus Jakarta Sans
│   │   └── page.tsx               <- Landing Page Utama
│   ├── components/                <- Komponen UI (Navbar, Hero, About, Service, News, Contact, Footer)
│   ├── config/
│   │   └── site.ts                <- Pusat pengaturan teks, info kontak, dan produk
│   ├── lib/
│   │   ├── auth.ts                <- Bcrypt hash & Jose JWT cookie
│   │   ├── db.ts                  <- Database client (Google Apps Script / Local)
│   │   └── storage.ts             <- Penyimpanan media lokal aman
│   └── middleware.ts              <- Proteksi rute server (Dashboard, Admin API, Orders)
├── code.gs                        <- Router backend Google Apps Script
├── setup.gs                       <- Inisiasi tabel database Google Sheets
├── package.json
└── tailwind.config.ts             <- Design tokens (M3 Plus Jakarta Sans, Blue #00288E, Pink #E40B63)
```

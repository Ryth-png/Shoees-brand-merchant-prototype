# Progres Proyek - Shoees

Terakhir diperbarui: 13 November 2026  
Posisi saat ini: **Step 4 - Deploy & Maintenance (Siap Meluncur)**

---

## Checklist Proyek
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Hero, About, Service, Berita/Post, Contact, Footer
  - [x] Responsif & aksesibilitas dicek
  - [x] Dikonfirmasi pengguna
- [x] STEP 2 - User management & dashboard
  - [x] Apps Script (`code.gs`, `setup.gs`) + inisiasi tabel
  - [x] Login & register dengan bcrypt & JWT cookie
  - [x] Dashboard: manajemen user, manajemen role, CRUD berita
  - [x] Upload media lokal
  - [x] Dikonfirmasi pengguna
- [x] STEP 3 - Pemesanan Sepatu & Pembayaran QRIS
  - [x] Barcode QRIS Resmi Shoees Standar Nasional (`/images/qris-shoees.svg`)
  - [x] Formulir pemesanan sneaker lengkap (`/order`)
  - [x] Halaman pembayaran QRIS (`/order/pay/[id]`)
  - [x] Halaman "Pesanan Anda" (`/orders`) dengan status real-time
  - [x] Dashboard Admin: Tab Manajemen Pesanan Masuk dengan tombol verifikasi & WhatsApp
  - [x] Dikonfirmasi pengguna
- [x] STEP 4 - Deploy & Maintenance
  - [x] Panduan Deploy ke Vercel langkah demi langkah di [documentation/DEPLOYMENT.md](file:///c:/Users/rfryu/OneDrive/Desktop/Shooes%20Prototype%20Project/documentation/DEPLOYMENT.md)
  - [x] Panduan Pemeliharaan & Backlog Fitur di [documentation/MAINTENANCE.md](file:///c:/Users/rfryu/OneDrive/Desktop/Shooes%20Prototype%20Project/documentation/MAINTENANCE.md)
  - [x] Konfigurasi Vercel-friendly (Next.js App Router, Tailwind CSS, no perpetual background processes)
  - [x] Checklist QA Keamanan (semua rahasia aman di `.gitignore`)
  - [x] Siap dipublikasikan ke Vercel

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

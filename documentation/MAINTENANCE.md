# Maintenance Log - Shoees Company Profile & Platform

Dokumen ini digunakan untuk mencatat rencana pengembangan fitur lanjutan, pelaporan bug yang ditemukan, dan riwayat pembaruan sistem.

---

## Backlog Fitur (Pengembangan Lanjutan)
- [ ] Integrasi Payment Gateway Otomatis (Midtrans / Xendit Snap)
- [ ] Integrasi Notifikasi Email Otomatis (Resend / SendGrid) saat pesanan dibuat dan dikonfirmasi
- [ ] Integrasi WhatsApp Business Notifier (Fonnte / WhatsApp Cloud API)
- [ ] Migrasi Penyimpanan Media dari lokal ke Cloud Storage (Vercel Blob / Cloudinary)
- [ ] Fitur pelacakan resi kurir real-time (Biteship / RajaOngkir API)
- [ ] Penyambungan domain kustom resmi (contoh: `shoees.co.id`)

---

## Bug Diketahui
*(Belum ada bug yang dilaporkan. Jika Anda menemukan tampilan yang kurang pas atau error di browser, catat di sini beserta langkah mereproduksinya).*

---

## Riwayat Perubahan (Changelog)

### [13 November 2026] - Rilis Versi 1.0 (MVP Siap Deploy)
- **Step 1 - Landing Page:**
  - Setup Next.js App Router + Tailwind CSS + TypeScript.
  - Ekstraksi token sistem desain dari `DESIGN.md` (Plus Jakarta Sans, Electric Blue `#00288E`, Hot Pink `#E40B63`).
  - Halaman landing page lengkap: Hero Section, About Section (workshop Bandung), Service Section, Berita Editorial, Formulir Kontak & Lokasi Flagship Store, Newsletter Promo, dan Footer.
- **Step 2 - User Management, Dashboard & Google Apps Script:**
  - Pembuatan skrip database `code.gs` dan `setup.gs` di root project (idempoten & aman di `.gitignore`).
  - Autentikasi aman: Login, Register, HttpOnly JWT Cookie, dan hash password dengan bcrypt.
  - Middleware proteksi rute `/dashboard` dan `/api/admin/*` (server-side role check).
  - Dashboard Admin interaktif: Overview statistik, CRUD Berita dengan upload foto lokal ke `public/uploads/`, Manajemen Pengguna, Manajemen Role, dan formulir Ganti Kata Sandi admin.
  - Sinkronisasi berita dinamis dari database ke landing page.
- **Step 3 - Sistem Pemesanan Sepatu & Pembayaran QRIS:**
  - Barcode QRIS Resmi Shoees Standar Nasional (`/images/qris-shoees.svg`).
  - Formulir pemesanan sneaker (`/order`): varian model, pilihan ukuran (39-44 EUR), jumlah, alamat, dan kurir pengiriman.
  - Halaman pembayaran QRIS (`/order/pay/[id]`): tiket nomor pesanan, barcode QRIS, salin total bayar, dan panduan transfer.
  - Halaman "Pesanan Anda" (`/orders`) terproteksi khusus pembeli dengan notifikasi status pesanan dinamis.
  - Dashboard Admin tab "Pesanan Masuk": verifikasi pembayaran, pembatalan dengan alasan, dan tautan langsung hubungi pembeli via WhatsApp.


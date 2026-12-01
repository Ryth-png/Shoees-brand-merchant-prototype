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
- ✅ [30 November 2026] Login `admin@gmail.com` ditolak meski password `123456` digunakan. Penyebab: hash bcrypt akun bawaan tidak cocok. Sudah diperbaiki pada seed database lokal, `setup.gs`, dan pemulihan login otomatis di API autentikasi.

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

### [30 November 2026] - Penyelesaian langkah landing page
- Menambahkan Google Maps embed pada bagian kontak melalui `src/config/site.ts` dan `ContactSection.tsx`.
- Menambahkan tautan petunjuk arah Google Maps untuk pengguna mobile dan desktop.
- Menambahkan halaman 404 aksesibel dengan tautan kembali ke beranda.
- Menguji halaman utama pada lebar 375px, 768px, dan 1280px tanpa horizontal overflow yang terdeteksi.
- Memastikan halaman yang tidak ditemukan menampilkan judul dan tautan kembali yang benar.

### [30 November 2026] - Login production berhasil dibuka tetapi backend ditolak
- Website production Vercel dapat membuka halaman login.
- Login produksi mengembalikan error: `Unauthorized: Invalid secret token`.
- Penyebab: nilai `APPS_SCRIPT_SECRET` pada Vercel tidak sama dengan Google Apps Script Script Properties.
- Belum dinyatakan selesai sampai login production berhasil dan dashboard terbuka.

### [1 Desember 2026] - Login production berhasil
- Login `admin@gmail.com` berhasil melalui URL production Vercel.
- Dashboard admin terbuka dan koneksi Google Apps Script dilaporkan aktif.
- Dashboard masih menampilkan 0 pengguna dan 0 berita sampai `initTables()` dijalankan dan seed database tersedia.
- Password bawaan `123456` masih harus segera diganti melalui menu Ganti Kata Sandi.


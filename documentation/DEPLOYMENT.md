# Panduan Deploy Website Shoees ke Vercel

Panduan ini disusun dengan bahasa yang lugas dan mudah diikuti, khusus untuk desainer atau pemilik produk yang ingin mempublikasikan website **Shoees** agar bisa diakses oleh siapa saja di internet melalui platform cloud **Vercel**.

---

## Ringkasan Alur Deploy

```
Komputer Anda (Lokal) -> GitHub (Penyimpan Kode) -> Vercel (Server Cloud yang Menjalankan Website)
```

---

## Langkah 1: Persiapan & Pengecekan Keamanan

Sebelum mengunggah kode, pastikan semua kunci rahasia tidak ikut terunggah ke publik:
1. File `.env*.local`, `code.gs`, `setup.gs`, dan folder `public/uploads/*` sudah otomatis dilindungi oleh file `.gitignore`.
2. Buka terminal di folder proyek ini dan jalankan perintah build untuk memastikan tidak ada error:
   ```bash
   npm run build
   ```

---

## Langkah 2: Unggah Kode ke GitHub

GitHub berfungsi seperti "Google Drive khusus kode" yang akan dihubungkan ke Vercel:

1. Buka [GitHub.com](https://github.com) dan masuk ke akun Anda (buat akun gratis jika belum punya).
2. Klik tombol hijau **New** (Buat Repository Baru):
   - **Repository name:** `shoees-company-profile`
   - Pilih **Private** (agar kode dan data Anda tidak dilihat sembarang orang).
   - Jangan centang "Add a README file" karena kita sudah punya file di komputer.
   - Klik **Create repository**.
3. Di terminal komputer Anda, jalankan perintah berikut secara berurutan:
   ```bash
   git init
   git add .
   git commit -m "feat: Shoees company profile with admin dashboard & QRIS ordering"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/shoees-company-profile.git
   git push -u origin main
   ```
   *(Ganti `USERNAME_ANDA` dengan username GitHub Anda).*

---

## Langkah 3: Sambungkan ke Vercel

1. Buka [Vercel.com](https://vercel.com) dan login (disarankan login menggunakan akun GitHub Anda).
2. Di dashboard Vercel, klik tombol **Add New...** > pilih **Project**.
3. Di daftar repository GitHub yang muncul, temukan **`shoees-company-profile`** > klik **Import**.

---

## Langkah 4: Isi Environment Variables (Kunci Brankas)

Sebelum menekan tombol Deploy, buka bagian **Environment Variables** di layar konfigurasi Vercel, lalu tambahkan 3 baris variabel berikut:

| Nama Variabel (Key) | Nilai (Value) | Keterangan |
|---|---|---|
| `APPS_SCRIPT_URL` | `https://script.google.com/macros/s/.../exec` | URL Web App Google Apps Script Anda (lihat [documentation/SETUP.md](file:///c:/Users/rfryu/OneDrive/Desktop/Shooes%20Prototype%20Project/documentation/SETUP.md)) |
| `APPS_SCRIPT_SECRET` | *(Gunakan nilai rahasia acak yang sama dengan Script Properties)* | Token rahasia server—jangan gunakan nilai demo saat production |
| `JWT_SECRET` | *(Ketik teks acak panjang)* | Kunci pengaman sesi login pengguna |

---

## Langkah 5: Tekan Tombol Deploy!

1. Klik tombol **Deploy**.
2. Tunggu sekitar 1–2 menit hingga animasi confetti muncul dengan tulisan:  
   **"Congratulations! Your project has been deployed."**
3. Klik pratinjau layar atau link domain gratis yang diberikan Vercel (contoh: `https://shoees-company-profile.vercel.app`).

---

## Langkah 6: Pengujian Setelah Website Live (Checklist Produksi)

Buka link website Vercel Anda dan coba langkah berikut:
- [ ] Buka beranda utama dan coba navigasi menu (Home, Tentang, Layanan, Berita, Kontak).
- [ ] Masuk ke `/login` menggunakan kredensial admin bawaan lalu segera ganti password.
  - [ ] Email: `admin@gmail.com`
  - [ ] Gunakan password lama hanya untuk login pertama, lalu ganti menjadi password kuat.
- [ ] Coba buat artikel berita baru dengan foto untuk memastikan data tersimpan.
- [ ] (Dilewati untuk sementara) Pengujian pemesanan/QRIS sampai QRIS resmi tersedia.
- [ ] (Dilewati untuk sementara) Pengujian pesanan masuk sampai sistem pemesanan diaktifkan.

---

## Langkah 7 (Opsional): Sambungkan Domain Kustom

Jika Anda memiliki domain seperti `shoees.co.id` atau `shoees.com`:
1. Di project Vercel, buka tab **Settings** > pilih **Domains**.
2. Masukkan nama domain Anda dan ikuti panduan pengaturan DNS (biasanya cukup menambahkan CNAME record ke `cname.vercel-dns.com`).


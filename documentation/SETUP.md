# Panduan Pengaturan Database Google Spreadsheet (Shoees)

Dokumen ini menjelaskan langkah demi langkah cara menghubungkan website **Shoees** ke Google Spreadsheet menggunakan Google Apps Script sebagai database backend.

---

## 1. Buat Google Spreadsheet Baru

1. Buka [Google Sheets](https://sheets.new) di browser Anda.
2. Beri nama spreadsheet Anda, misalnya: **Shoees Database**.
3. Buka menu **Ekstensi (Extensions)** > pilih **Apps Script**.

---

## 2. Masukkan Kode Apps Script

Di editor Apps Script yang baru terbuka:

1. Di file default `Code.gs`:
   - Hapus semua isi default.
   - Buka file `code.gs` yang ada di root proyek ini, salin seluruh kodenya, dan tempelkan ke editor.
2. Klik tombol **+ (Tambahkan file)** di sebelah kiri > pilih **Skrip (Script)**:
   - Beri nama: `setup.gs`
   - Buka file `setup.gs` di root proyek ini, salin seluruh isinya, dan tempelkan.
3. Klik ikon disket **Simpan proyek (Save project)**.

---

## 3. Atur Kunci Rahasia (Script Properties)

Lapisan ini berfungsi seperti brankas agar database spreadsheet Anda aman dan tidak bisa ditembus sembarang orang dari luar:

1. Di editor Apps Script, klik ikon **Roda Gigi (Project Settings)** di menu sebelah kiri.
2. Gulir ke bawah ke bagian **Properti Skrip (Script Properties)**.
3. Klik tombol **Tambahkan properti skrip (Add script property)**:
   - **Properti:** `APPS_SCRIPT_SECRET`
   - **Nilai:** Buat kata sandi rahasia yang kuat, atau samakan dengan yang ada di `.env.local` (contoh: `shoees_secure_local_dev_secret_2026`).
4. Klik **Simpan properti skrip**.

---

## 4. Inisiasi Tabel Otomatis (`initTables`)

1. Kembali ke editor kode (ikon `<>` di kiri atas).
2. Di bagian atas, pilih file atau fungsi **`initTables`** pada dropdown fungsi yang ingin dijalankan.
3. Klik tombol **Jalankan (Run)**.
4. Google akan meminta izin akses (*Review Permissions*):
   - Pilih akun Google Anda.
   - Jika muncul peringatan "Google hasn't verified this app", klik **Advanced** > lalu klik **Go to Shoees Database (unsafe)**.
   - Klik **Allow**.
5. Tunggu hingga log eksekusi bertuliskan:  
   `✅ Inisiasi tabel database Shoees berhasil diselesaikan!`
6. Cek kembali tab Google Spreadsheet Anda: Anda akan melihat sheet **Roles**, **Users** (dengan akun admin awal), **News**, dan **Orders** sudah terbuat rapi secara otomatis.

---

## 5. Publikasikan sebagai Web App (Deploy)

1. Di pojok kanan atas editor Apps Script, klik tombol biru **Terapkan (Deploy)** > pilih **Penerapan baru (New deployment)**.
2. Klik ikon gerigi di sebelah kiri **Pilih jenis (Select type)** > pilih **Aplikasi web (Web app)**.
3. Isi kolom berikut:
   - **Deskripsi:** `Shoees Production API v1`
   - **Jalankan sebagai (Execute as):** `Saya (Me)` (*Penting!*)
   - **Yang memiliki akses (Who has access):** `Siapa saja (Anyone)` (*Penting agar server Next.js bisa memanggil*)
4. Klik **Terapkan (Deploy)**.
5. Salin **URL Aplikasi Web (Web App URL)** yang berformat:  
   `https://script.google.com/macros/s/.../exec`

---

## 6. Masukkan URL ke Website Anda

Buka file `.env.local` di proyek website Anda, lalu tempelkan URL tersebut:

```env
APPS_SCRIPT_URL=https://script.google.com/macros/s/KODE_DEPLOYMENT_ANDA/exec
APPS_SCRIPT_SECRET=shoees_secure_local_dev_secret_2026
JWT_SECRET=shoees_jwt_local_session_secret_key_123456789
```

> **Tips Saat Memperbarui Kode Apps Script Nanti:**  
> Jika Anda mengedit `code.gs`, Anda harus klik **Deploy** > **Manage deployments** > klik ikon pensil (Edit) > pilih **Version: New version** > lalu klik **Deploy** agar perubahan langsung aktif.


import Link from 'next/link';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-surface-container-high/60 text-center">
        <div className="w-16 h-16 rounded-2xl bg-secondary-fixed text-secondary mx-auto flex items-center justify-center mb-6">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <h1 className="text-2xl font-bold text-on-surface mb-2">
          Akses Terbatas
        </h1>
        <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
          Halaman Dashboard Admin hanya dapat diakses oleh akun dengan peran (role){' '}
          <strong className="text-primary">Administrator</strong>. Akun Anda saat ini
          terdaftar sebagai Member / Pengguna biasa.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-primary text-on-primary font-bold text-sm shadow-sm hover:bg-primary-container transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda Utama</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center w-full py-3 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant font-semibold text-xs transition-all"
          >
            Masuk dengan Akun Admin Lain
          </Link>
        </div>
      </div>
    </div>
  );
}


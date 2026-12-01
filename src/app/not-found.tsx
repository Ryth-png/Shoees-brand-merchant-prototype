import Link from 'next/link';
import { ArrowLeft, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-surface flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center bg-surface-container-lowest border border-surface-container-high rounded-3xl p-8 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-secondary-fixed text-secondary mx-auto flex items-center justify-center mb-6">
          <SearchX className="w-8 h-8" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Kesalahan 404</p>
        <h1 className="text-3xl font-extrabold text-on-surface mb-3">Halaman tidak ditemukan</h1>
        <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
          Alamat yang Anda buka mungkin sudah berpindah atau tidak tersedia.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </main>
  );
}

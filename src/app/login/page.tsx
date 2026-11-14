'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Lock, Mail, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal masuk');
      }

      if (data.user?.roleId === 'admin') {
        router.push(redirectPath);
      } else {
        router.push('/');
      }
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fillDefaultAdmin = () => {
    setEmail('admin@gmail.com');
    setPassword('123456');
    setErrorMsg('');
  };

  return (
    <div className="w-full max-w-md bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-surface-container-high/60">
      <div className="relative h-9 w-44 sm:h-10 sm:w-48 mx-auto mb-6">
        <Image
          src={siteConfig.logo.main}
          alt={siteConfig.name}
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-extrabold text-on-surface mb-1">
          Selamat Datang Kembali
        </h1>
        <p className="text-xs text-on-surface-variant">
          Masuk ke akun Anda untuk mengelola dashboard dan pesanan
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-error-container text-on-error-container text-xs font-medium flex items-center gap-2.5 mb-5 border border-error/20">
          <AlertCircle className="w-4 h-4 shrink-0 text-error" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-bold text-on-surface">
            Alamat Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
            <input
              id="email"
              type="email"
              required
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-xs font-bold text-on-surface">
              Kata Sandi
            </label>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 pl-10 pr-10 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface focus:outline-none"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 mt-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-sm shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-60"
        >
          {isLoading ? (
            <span>Memproses...</span>
          ) : (
            <>
              <span>Masuk Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-surface-container-high/80">
        <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3 border border-surface-container-high/60">
          <div className="text-left">
            <span className="text-[11px] font-bold text-on-surface block">
              Akun Admin Awal:
            </span>
            <span className="text-[11px] text-on-surface-variant font-mono">
              admin@gmail.com / 123456
            </span>
          </div>
          <button
            type="button"
            onClick={fillDefaultAdmin}
            className="px-3 py-1.5 rounded-lg bg-surface-container-highest hover:bg-secondary-fixed text-primary hover:text-secondary text-xs font-bold transition-colors"
          >
            Isi Otomatis
          </button>
        </div>
      </div>

      <p className="text-xs text-center text-on-surface-variant mt-6">
        Belum punya akun?{' '}
        <Link
          href="/register"
          className="text-secondary font-bold hover:underline"
        >
          Daftar sebagai Member baru
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center px-4 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Beranda</span>
      </Link>

      <Suspense
        fallback={
          <div className="w-full max-w-md bg-surface-container-lowest p-8 rounded-3xl shadow-sm text-center">
            <p className="text-xs text-on-surface-variant">Memuat formulir login...</p>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}

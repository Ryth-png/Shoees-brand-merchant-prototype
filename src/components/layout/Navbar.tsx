'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, User, LayoutDashboard, LogOut, ShoppingBag, PackageCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; roleId: string } | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const json = await res.json();
          if (json.authenticated && json.user) {
            setUser(json.user);
          } else {
            setUser(null);
          }
        }
      } catch {
        setUser(null);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    window.location.reload();
  };

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'Tentang', href: '/#tentang' },
    { name: 'Layanan', href: '/#layanan' },
    { name: 'Berita', href: '/#berita' },
    { name: 'Kontak', href: '/#kontak' },
    { name: 'Beli Sepatu', href: '/order' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface/90 backdrop-blur-md shadow-[0_2px_12px_rgba(15,23,42,0.06)] py-3'
          : 'bg-surface/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/#home"
          className="flex items-center gap-2 group focus:outline-none"
          aria-label="Shoees Home"
        >
          <div className="relative h-8 w-40 sm:h-9 sm:w-44 flex items-center">
            <Image
              src={siteConfig.logo.main}
              alt={siteConfig.name}
              fill
              className="object-contain object-left group-hover:scale-[1.02] transition-transform"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Navigasi Utama"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary hover:after:w-full after:transition-all ${
                link.name === 'Beli Sepatu'
                  ? 'text-secondary font-bold hover:text-secondary-container'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Menu "Pesanan Anda" - Hanya muncul jika pengguna sudah login */}
          {user && (
            <Link
              href="/orders"
              className="text-sm font-bold text-primary hover:text-primary-container transition-colors py-1 flex items-center gap-1.5"
            >
              <PackageCheck className="w-4 h-4 text-secondary" />
              <span>Pesanan Anda</span>
            </Link>
          )}
        </nav>

        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              {user.roleId === 'admin' ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold shadow-sm hover:bg-primary-container transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard Admin</span>
                </Link>
              ) : (
                <Link
                  href="/orders"
                  className="px-3.5 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-variant text-on-surface text-xs font-bold transition-colors"
                >
                  Halo, {user.name.split(' ')[0]}
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors"
                title="Keluar"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary-container text-on-secondary text-sm font-bold shadow-[0_4px_12px_-2px_rgba(228,11,99,0.3)] hover:bg-secondary hover:shadow-[0_6px_16px_-2px_rgba(228,11,99,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-on-surface hover:bg-surface-container-high transition-colors focus:ring-2 focus:ring-primary focus:outline-none"
            aria-expanded={mobileMenuOpen}
            aria-label="Buka menu navigasi"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-on-surface" />
            ) : (
              <Menu className="w-6 h-6 text-on-surface" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-surface-container-high shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="px-6 py-6 flex flex-col gap-4">
            <nav className="flex flex-col gap-3" aria-label="Navigasi Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-semibold text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}

              {/* Menu Pesanan Anda di Mobile */}
              {user && (
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-bold text-primary hover:bg-surface-container-low transition-colors flex items-center gap-2"
                >
                  <PackageCheck className="w-5 h-5 text-secondary" />
                  <span>Pesanan Anda</span>
                </Link>
              )}
            </nav>
            <div className="pt-3 border-t border-surface-container-high">
              {user ? (
                <div className="flex flex-col gap-2">
                  {user.roleId === 'admin' && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-bold text-sm shadow-md"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Masuk ke Dashboard Admin</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-error-container text-error font-bold text-xs"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar ({user.name})</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-secondary-container text-on-secondary font-bold shadow-md hover:bg-secondary transition-all"
                >
                  <User className="w-4 h-4" />
                  <span>Masuk ke Akun</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Youtube, Twitter, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-container-low border-t border-surface-container-high mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="#home" className="flex items-center gap-2 mb-4">
              <div className="relative h-9 w-44 sm:h-10 sm:w-48">
                <Image
                  src={siteConfig.logo.main}
                  alt={siteConfig.name}
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-on-surface-variant max-w-sm mb-6 leading-relaxed">
              Authentic Indonesian handcrafted & engineered sneakers. Fusing
              urban streetwear agility, ergonomic craftsmanship, and
              contemporary movement.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-secondary-container hover:text-on-secondary hover:scale-105 transition-all"
                aria-label="Instagram Shoees"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-secondary-container hover:text-on-secondary hover:scale-105 transition-all"
                aria-label="Twitter Shoees"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-secondary-container hover:text-on-secondary hover:scale-105 transition-all"
                aria-label="Youtube Shoees"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-secondary-container hover:text-on-secondary hover:scale-105 transition-all"
                aria-label="WhatsApp Shoees"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Navigasi Cepat
            </span>
            <nav className="flex flex-col gap-2.5">
              <Link
                href="#home"
                className="text-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Beranda Utama
              </Link>
              <Link
                href="#tentang"
                className="text-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Tentang Brand
              </Link>
              <Link
                href="#layanan"
                className="text-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Layanan Unggulan
              </Link>
              <Link
                href="#berita"
                className="text-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Kabar & Inspirasi
              </Link>
              <Link
                href="#kontak"
                className="text-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Hubungi Kami
              </Link>
              <Link
                href="/login"
                className="text-sm text-secondary-container font-semibold hover:text-secondary transition-colors"
              >
                Portal Admin & Member
              </Link>
            </nav>
          </div>

          {/* Atelier & Workshop */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Footwear Atelier & Store
            </span>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-on-surface font-semibold">
                Flagship Store Bandung:
              </strong>
              <br />
              {siteConfig.contact.address}
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed mt-1">
              <strong className="text-on-surface font-semibold">
                Creative Studio Jakarta:
              </strong>
              <br />
              {siteConfig.contact.atelierAddress}
            </p>
            <p className="text-xs text-primary font-medium mt-2">
              Dibuat dengan bangga di sentra kerajinan Bandung & Tangerang.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-on-surface-variant text-center sm:text-left">
            © {currentYear} {siteConfig.name} Indonesia. Hak cipta dilindungi undang-undang.
          </p>
          <div className="flex items-center gap-4 text-xs text-on-surface-variant font-medium">
            <span>Designed for Movers</span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
            <span className="text-secondary-container font-bold">JKT / BDO • ID</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


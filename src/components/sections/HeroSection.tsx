import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, Star, Wind } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-surface pt-32 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Ambient background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-secondary-container/10 blur-[100px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed mb-6 shadow-sm border border-secondary-fixed-dim/30">
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-ping" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Koleksi Terbaru 2025 • Urban Kinetic
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-extrabold text-on-surface tracking-tight mb-6">
              Langkah Pasti, Gaya Tanpa Batas Bersama{' '}
              <span className="text-primary tracking-tight">{siteConfig.name}</span>
              <span className="text-secondary-container">.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
              {siteConfig.subdescription}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-secondary-container to-secondary text-on-secondary font-bold text-sm shadow-[0_10px_25px_-5px_rgba(228,11,99,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(228,11,99,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Beli Sepatu Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#tentang"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-surface-container-high text-primary font-bold text-sm hover:bg-surface-variant transition-all"
              >
                <Play className="w-4 h-4 fill-primary" />
                <span>Cerita Brand Kami</span>
              </Link>
            </div>

            {/* Micro Stats Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 w-full max-w-lg bg-surface-container-lowest/80 backdrop-blur-md rounded-2xl p-5 shadow-sm border border-surface-container-high/50">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-primary">
                  150K+
                </span>
                <span className="text-xs text-on-surface-variant font-medium mt-0.5">
                  Pasang Terjual
                </span>
              </div>
              <div className="flex flex-col border-x border-surface-container-high px-3">
                <div className="flex items-center gap-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                    4.9
                  </span>
                  <Star className="w-5 h-5 text-secondary-container fill-secondary-container" />
                </div>
                <span className="text-xs text-on-surface-variant font-medium mt-0.5">
                  Rating Pembeli
                </span>
              </div>
              <div className="flex flex-col pl-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-tertiary-container">
                  100%
                </span>
                <span className="text-xs text-on-surface-variant font-medium mt-0.5">
                  Garansi Ukuran
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Floating Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[460px] aspect-square rounded-3xl bg-gradient-to-tr from-surface-container via-surface-container-high to-surface-bright p-6 shadow-[0_20px_50px_rgba(30,64,175,0.12)] flex items-center justify-center group border border-surface-container-highest">
              {/* Sneaker Hero Image */}
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/images/hero-sneaker.png"
                  alt="Sepatu Shoees Urban Kinetic"
                  width={420}
                  height={420}
                  className="object-contain drop-shadow-[0_25px_35px_rgba(15,23,42,0.22)] transform group-hover:scale-105 group-hover:-rotate-2 transition-transform duration-500 ease-out"
                  priority
                />
              </div>

              {/* Floating Tech Capsule */}
              <div className="absolute -bottom-4 -left-4 sm:bottom-6 sm:left-6 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 border border-surface-container-high">
                <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant font-medium">
                    AeroBreath Mesh™
                  </p>
                  <p className="text-sm font-bold text-on-surface">
                    Ultra Ringan 210g
                  </p>
                </div>
              </div>

              {/* Floating Price Tag Capsule */}
              <Link
                href="/order"
                className="absolute -top-3 -right-3 sm:top-6 sm:right-6 bg-primary hover:bg-primary-container text-on-primary px-4 py-1.5 rounded-full shadow-md flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="text-xs uppercase tracking-wider font-semibold">
                  Ready Stock
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed" />
                <span className="text-xs font-bold">IDR 599K</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

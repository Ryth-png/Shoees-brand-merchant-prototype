'use client';

import React, { useState } from 'react';
import { Tag, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function NewsletterPromo() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="w-full pb-20 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary-container to-inverse-surface p-8 sm:p-12 text-on-primary shadow-xl border border-primary/30">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/25 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-widest text-secondary-fixed font-bold mb-2 block">
                Gabung Komunitas {siteConfig.name} Club
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3">
                Dapatkan Diskon 15% Untuk Pembelian Pertama Anda
              </h3>
              <p className="text-sm sm:text-base text-primary-fixed-dim leading-relaxed">
                Jadilah yang pertama mendapatkan info drop rilisan terbatas, undangan
                eksklusif event sneakerhead, dan voucher potongan harga istimewa.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {submitted ? (
                <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-white text-sm font-semibold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary-container" />
                  <span>Voucher 15% telah dikirimkan ke email Anda!</span>
                </div>
              ) : (
                <form
                  onSubmit={handleClaim}
                  className="flex flex-col sm:flex-row gap-3 w-full"
                >
                  <input
                    type="email"
                    required
                    placeholder="Masukkan alamat email Anda"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 px-5 rounded-full bg-surface-container-lowest text-on-surface placeholder:text-outline text-sm focus:outline-none min-w-[260px] border border-transparent focus:border-secondary-container shadow-inner"
                  />
                  <button
                    type="submit"
                    className="h-12 px-7 rounded-full bg-secondary-container text-on-secondary font-bold text-sm shadow-md hover:bg-secondary hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 inline-flex items-center justify-center gap-2"
                  >
                    <Tag className="w-4 h-4" />
                    <span>Klaim Voucher</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


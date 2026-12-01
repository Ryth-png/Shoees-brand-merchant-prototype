'use client';

import React, { useState } from 'react';
import {
  Store,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MapPin,
  Compass,
} from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    emailAddr: '',
    waNumber: '',
    subjectSelect: 'pesanan',
    messageText: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({
        fullName: '',
        emailAddr: '',
        waNumber: '',
        subjectSelect: 'pesanan',
        messageText: '',
      });
      setTimeout(() => setIsSubmitted(false), 6000);
    }, 600);
  };

  return (
    <section id="kontak" className="w-full py-20 lg:py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">
            Hubungi Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight mb-3">
            Mari Terhubung Bersama {siteConfig.name}
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Kunjungi flagship store kami untuk fitting langsung atau kirimkan
            pertanyaan, pesanan kustomisasi, dan kerja sama melalui formulir di bawah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Details & Quick Form */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Contact Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-surface-container-low flex items-start gap-3.5 border border-surface-container-high/60">
                <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                    Flagship Store
                  </span>
                  <p className="text-xs sm:text-sm text-on-surface font-semibold mt-0.5 leading-snug">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low flex items-start gap-3.5 border border-surface-container-high/60">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                    WhatsApp & Telp
                  </span>
                  <p className="text-xs sm:text-sm text-on-surface font-semibold mt-0.5">
                    {siteConfig.contact.phone}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {siteConfig.contact.telephone}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low flex items-start gap-3.5 border border-surface-container-high/60">
                <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary-container flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                    Email Resmi
                  </span>
                  <p className="text-xs sm:text-sm text-on-surface font-semibold mt-0.5">
                    {siteConfig.contact.email}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {siteConfig.contact.partnershipEmail}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low flex items-start gap-3.5 border border-surface-container-high/60">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                    Jam Operasional
                  </span>
                  <p className="text-xs sm:text-sm text-on-surface font-semibold mt-0.5">
                    {siteConfig.contact.operationalHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="p-8 rounded-3xl bg-surface-container-lowest shadow-sm border border-surface-container-high/60">
              <h3 className="text-xl font-bold text-on-surface mb-6">
                Kirimkan Pesan Anda
              </h3>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fullName"
                      className="text-xs font-bold text-on-surface"
                    >
                      Nama Lengkap <span className="text-secondary">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      placeholder="Contoh: Dimas Aditya"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="emailAddr"
                      className="text-xs font-bold text-on-surface"
                    >
                      Alamat Email <span className="text-secondary">*</span>
                    </label>
                    <input
                      id="emailAddr"
                      type="email"
                      required
                      placeholder="dimas@email.com"
                      value={formData.emailAddr}
                      onChange={(e) =>
                        setFormData({ ...formData, emailAddr: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="waNumber"
                      className="text-xs font-bold text-on-surface"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="waNumber"
                      type="tel"
                      placeholder="081234567890"
                      value={formData.waNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, waNumber: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="subjectSelect"
                      className="text-xs font-bold text-on-surface"
                    >
                      Subjek Kepentingan
                    </label>
                    <select
                      id="subjectSelect"
                      value={formData.subjectSelect}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          subjectSelect: e.target.value,
                        })
                      }
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary cursor-pointer"
                    >
                      <option value="pesanan">Pertanyaan Ukuran & Produk</option>
                      <option value="care">Layanan Shoe Care & Reparasi</option>
                      <option value="kolaborasi">Kolaborasi & Partnership</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="messageText"
                    className="text-xs font-bold text-on-surface"
                  >
                    Pesan Anda <span className="text-secondary">*</span>
                  </label>
                  <textarea
                    id="messageText"
                    rows={4}
                    required
                    placeholder="Tuliskan pertanyaan atau kebutuhan Anda di sini..."
                    value={formData.messageText}
                    onChange={(e) =>
                      setFormData({ ...formData, messageText: e.target.value })
                    }
                    className="w-full p-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all border border-transparent focus:border-primary"
                  />
                </div>

                {isSubmitted && (
                  <div className="p-4 rounded-xl bg-primary-fixed text-primary text-xs sm:text-sm font-medium flex items-center gap-3 animate-in fade-in duration-200">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-primary" />
                    <span>
                      Terima kasih! Pesan Anda telah diterima oleh tim {siteConfig.name}.
                      Kami akan membalas via WhatsApp/Email maksimal 1x24 jam kerja.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-secondary-container hover:bg-secondary text-on-secondary font-bold text-sm shadow-[0_8px_20px_-4px_rgba(228,11,99,0.35)] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isLoading ? 'Mengirim...' : 'Kirim Pesan Sekarang'}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: Store Map Experience & Facilities */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Visual Store Location Experience Card */}
            <div className="relative w-full h-[360px] rounded-3xl overflow-hidden shadow-sm bg-surface-container-low border border-surface-container-high/60">
              {siteConfig.contact.mapLink ? (
                <>
                  <iframe
                    src={siteConfig.contact.mapLink}
                    title={`Peta lokasi ${siteConfig.name} Flagship Store`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen
                  />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Jl.%20Riau%20No.%2088,%20Citarum,%20Bandung"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-4 bottom-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold shadow-lg hover:bg-primary-container transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Buka Petunjuk Arah</span>
                  </a>
                </>
              ) : (
                <div className="w-full h-full p-8 flex flex-col justify-between bg-gradient-to-br from-primary-container via-primary to-inverse-surface text-on-primary">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white">
                      <MapPin className="w-4 h-4 text-secondary-fixed" />
                      <span>Flagship Destination</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-secondary-fixed font-bold block mb-1">
                      Bandung Atelier &amp; Hub
                    </span>
                    <h4 className="text-2xl font-extrabold text-white mb-2">
                      {siteConfig.name} Flagship Store
                    </h4>
                    <p className="text-xs sm:text-sm text-primary-fixed-dim leading-relaxed max-w-sm">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Store Facilities Box */}
            <div className="p-6 rounded-3xl bg-surface-container-low flex flex-col gap-4 border border-surface-container-high/60">
              <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Fasilitas Flagship Store
              </span>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="flex items-center gap-2.5 text-on-surface text-xs sm:text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                  <span>Area Parkir Luas</span>
                </div>
                <div className="flex items-center gap-2.5 text-on-surface text-xs sm:text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                  <span>Free Sizing Hub</span>
                </div>
                <div className="flex items-center gap-2.5 text-on-surface text-xs sm:text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                  <span>Lounge & Kopi Gratis</span>
                </div>
                <div className="flex items-center gap-2.5 text-on-surface text-xs sm:text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                  <span>Drop Point Shoe Care</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ShoppingBag,
  Truck,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Plus,
  Minus,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';

const SNEAKER_CATALOG = [
  {
    id: 'aura-01',
    name: 'Shoees Aura 01 Kinetic',
    variant: 'Cyber Neon White',
    price: 599000,
    originalPrice: 649000,
    image: '/images/hero-sneaker.png',
    badge: 'BEST SELLER',
  },
  {
    id: 'aerostride-neo',
    name: 'Shoees AeroStride Neo',
    variant: 'Hyper Cobalt Blue',
    price: 689000,
    originalPrice: 749000,
    image: '/images/hero-sneaker.png',
    badge: 'NEW DROP',
  },
  {
    id: 'artisan-craft',
    name: 'Shoees StreetCraft Low',
    variant: 'Handcrafted Bandung Black',
    price: 549000,
    originalPrice: 599000,
    image: '/images/artisan-workshop.png',
    badge: 'LIMITED',
  },
];

const AVAILABLE_SIZES = ['39 EUR', '40 EUR', '41 EUR', '42 EUR', '43 EUR', '44 EUR'];

function OrderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedProduct, setSelectedProduct] = useState(SNEAKER_CATALOG[0]);
  const [selectedSize, setSelectedSize] = useState('42 EUR');
  const [quantity, setQuantity] = useState(1);
  const [user, setUser] = useState<any>(null);

  // Form Fields
  const [recipientName, setRecipientName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('Packing double box mohon dipastikan rapi');
  const [courier, setCourier] = useState('SiCepat Kilat Express (Bebas Ongkir Rp 0)');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Check auth status
  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setUser(data.user);
          setRecipientName(data.user.name || '');
        }
      });
  }, []);

  const subtotal = selectedProduct.price * quantity;
  const shippingFee = 0; // Promo Bebas Ongkir
  const platformFee = 1000;
  const totalAmount = subtotal + shippingFee + platformFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!user) {
      // Belum login, arahkan ke login dengan redirect
      router.push('/login?redirect=/order');
      return;
    }

    if (!recipientName || !whatsapp || !address) {
      setErrorMsg('Harap lengkapi nama penerima, nomor WhatsApp, dan alamat pengiriman.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        recipient_name: recipientName,
        whatsapp,
        address,
        notes,
        courier,
        items: [
          {
            name: `${selectedProduct.name} (${selectedProduct.variant})`,
            size: selectedSize,
            quantity,
            price: selectedProduct.price,
            image: selectedProduct.image,
          },
        ],
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal membuat pesanan');

      // Arahkan langsung ke halaman pembayaran QRIS
      router.push(`/order/pay/${resJson.data.id}`);
    } catch (err: any) {
      setErrorMsg(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 py-10">
      {/* Header Breadcrumb */}
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
        <span className="text-xs text-on-surface-variant font-medium">
          Step 1 dari 2: Formulir Pemesanan
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Pemesanan & Pilihan Produk */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Card Pilih Produk */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
            <h2 className="text-xl font-extrabold text-on-surface mb-2 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <span>Pilih Model Sepatu Shoees</span>
            </h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Pilih seri siluet sneaker favorit Anda dengan material premium anak bangsa
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {SNEAKER_CATALOG.map((item) => {
                const isSelected = selectedProduct.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedProduct(item)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all border flex flex-col justify-between ${
                      isSelected
                        ? 'border-primary bg-primary-fixed/20 ring-2 ring-primary/20'
                        : 'border-surface-container-high bg-surface-container-low hover:border-outline'
                    }`}
                  >
                    <div>
                      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container mb-3">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-2"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary text-[9px] font-extrabold uppercase">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-on-surface line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-on-surface-variant line-clamp-1">
                        {item.variant}
                      </p>
                    </div>
                    <p className="text-xs font-bold text-primary mt-3">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Pilihan Ukuran & Jumlah */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-surface-container-high">
              <div>
                <label className="text-xs font-bold text-on-surface block mb-2">
                  Pilih Ukuran Sepatu (EUR)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {AVAILABLE_SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedSize === sz
                          ? 'bg-on-surface text-surface border-on-surface ring-2 ring-secondary-container'
                          : 'bg-surface-container-low text-on-surface border-surface-container-high hover:border-primary'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-on-surface block mb-2">
                  Jumlah Pasang
                </label>
                <div className="flex items-center gap-3 bg-surface-container-low p-2 rounded-xl border border-surface-container-high w-fit">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container font-bold"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-bold text-on-surface px-3">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Form Informasi Pengiriman */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
            <h3 className="text-lg font-bold text-on-surface mb-2 flex items-center gap-2">
              <Truck className="w-5 h-5 text-secondary" />
              <span>Informasi Pengiriman</span>
            </h3>
            <p className="text-xs text-on-surface-variant mb-6">
              Sepatu akan dikirim langsung dengan proteksi double hardbox anti penyok
            </p>

            {errorMsg && (
              <div className="p-4 rounded-2xl bg-error-container text-on-error-container text-xs font-medium flex items-center gap-2.5 mb-5 border border-error/20">
                <AlertCircle className="w-4 h-4 shrink-0 text-error" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmitOrder} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">
                    Nama Penerima <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">
                    Nomor WhatsApp <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">
                  Alamat Lengkap Pengiriman <span className="text-secondary">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota, dan kode pos"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full p-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">
                  Opsi Kurir Pengiriman
                </label>
                <select
                  value={courier}
                  onChange={(e) => setCourier(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary cursor-pointer"
                >
                  <option value="SiCepat Kilat Express (Bebas Ongkir Rp 0)">
                    SiCepat Kilat Express (Bebas Ongkir Rp 0 • 1-2 Hari)
                  </option>
                  <option value="J&T Cargo Express (Bebas Ongkir Rp 0)">
                    J&T Cargo Express (Bebas Ongkir Rp 0 • 2-3 Hari)
                  </option>
                  <option value="GoSend Instant Kurir (Khusus Bandung/Jakarta)">
                    GoSend Instant Kurir (Same Day)
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">
                  Catatan untuk Tim Shoees (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Titipkan di pos satpam bila tidak ada orang di rumah"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-secondary-container to-secondary text-on-secondary font-bold text-sm shadow-[0_10px_25px_-5px_rgba(228,11,99,0.4)] hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-60"
              >
                <CreditCard className="w-5 h-5" />
                <span>
                  {isSubmitting
                    ? 'Membuat Tiket Pesanan...'
                    : 'Lanjut ke Pembayaran QRIS'}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Ringkasan Biaya & Panduan */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
            <h3 className="text-base font-bold text-on-surface mb-4">
              Ringkasan Pembayaran
            </h3>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>
                  {selectedProduct.name} ({quantity}x)
                </span>
                <span className="font-semibold text-on-surface">
                  Rp {subtotal.toLocaleString('id-ID')}
                </span>
              </div>

              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Ukuran Terpilih</span>
                <span className="font-bold text-primary">{selectedSize}</span>
              </div>

              <div className="flex items-center justify-between text-emerald-700">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Promo Bebas Ongkir Seluruh Indonesia</span>
                </span>
                <span className="font-bold">Gratis</span>
              </div>

              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Biaya Layanan & Verifikasi Sistem</span>
                <span className="font-semibold text-on-surface">Rp 1.000</span>
              </div>

              <div className="h-px bg-surface-container-high my-2" />

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-sm font-bold text-on-surface block">
                    Total Tagihan
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    Sudah termasuk PPN 11%
                  </span>
                </div>
                <span className="text-2xl font-extrabold text-primary">
                  Rp {totalAmount.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Jaminan Shoees */}
            <div className="mt-6 pt-5 border-t border-surface-container-high space-y-3">
              <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Garansi 100% Original Produk Anak Bangsa</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Tukar Ukuran Gratis dalam 14 Hari</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>Pembayaran Aman Menggunakan QRIS Nasional</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-surface min-h-screen">
        <Suspense
          fallback={
            <div className="p-12 text-center text-xs text-on-surface-variant">
              Memuat formulir pemesanan...
            </div>
          }
        >
          <OrderContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}


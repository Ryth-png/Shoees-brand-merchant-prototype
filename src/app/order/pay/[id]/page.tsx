'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Copy,
  CheckCircle2,
  Clock,
  Download,
  MessageCircle,
  QrCode,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';

export default function OrderPayPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Pesanan tidak ditemukan');
        return res.json();
      })
      .then((data) => {
        setOrder(data.data);
      })
      .catch(() => {
        router.push('/orders');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [orderId, router]);

  const handleCopyTotal = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.total_amount.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="w-full pt-32 pb-20 min-h-screen bg-surface flex items-center justify-center">
          <p className="text-sm font-semibold text-on-surface-variant">
            Memuat detail pembayaran tiket pesanan...
          </p>
        </main>
        <Footer />
      </>
    );
  }

  if (!order) {
    return null;
  }

  const items = Array.isArray(order.items_json)
    ? order.items_json
    : typeof order.items_json === 'string'
    ? (() => {
        try {
          const parsed = JSON.parse(order.items_json || '[]');
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      })()
    : [];

  const adminWhatsapp = siteConfig.contact.whatsappNumber || '628980309200';
  const whatsappConfirmLink = `https://wa.me/${adminWhatsapp}?text=${encodeURIComponent(
    `Halo Admin Shoees, saya telah melakukan pembayaran via QRIS untuk pesanan ${order.order_number} sebesar Rp ${order.total_amount.toLocaleString('id-ID')}. Mohon bantuannya untuk diverifikasi. Terima kasih!`
  )}`;

  return (
    <>
      <Navbar />
      <main className="w-full pt-28 pb-20 bg-surface min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Top Return */}
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Daftar Pesanan Saya</span>
            </Link>
            <span className="text-xs text-on-surface-variant font-medium">
              Step 2 dari 2: Pembayaran QRIS
            </span>
          </div>

          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-10 border border-surface-container-high shadow-sm text-center">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold uppercase tracking-wider mb-4">
              <Clock className="w-3.5 h-3.5 animate-spin" />
              <span>Menunggu Konfirmasi Pembayaran</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface mb-1">
              Tiket Pesanan Diterbitkan
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto mb-6">
              Silakan pindai kode QRIS di bawah menggunakan aplikasi e-Wallet atau Mobile Banking Anda
            </p>

            {/* Order Code Box */}
            <div className="p-4 rounded-2xl bg-surface-container-low max-w-sm mx-auto mb-8 border border-surface-container-high flex items-center justify-between">
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block">
                  Nomor Pesanan
                </span>
                <span className="text-base font-extrabold text-primary font-mono">
                  {order.order_number}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block">
                  Penerima
                </span>
                <span className="text-xs font-bold text-on-surface">
                  {order.user_name}
                </span>
              </div>
            </div>

            {/* QRIS Card Visual */}
            <div className="max-w-[340px] mx-auto rounded-3xl overflow-hidden shadow-lg border border-surface-container-high mb-8 bg-white p-4">
              <div className="relative w-full aspect-[400/480]">
                <Image
                  src={order.qris_path || '/images/qris-shoees.svg'}
                  alt="QRIS Shoees Official"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-center gap-3">
                <a
                  href="/images/qris-shoees.svg"
                  download="qris-shoees-official.svg"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Barcode QRIS</span>
                </a>
              </div>
            </div>

            {/* Total Amount Card */}
            <div className="p-6 rounded-2xl bg-primary-fixed/20 border border-primary/20 max-w-md mx-auto mb-8">
              <span className="text-xs text-on-surface-variant font-medium block mb-1">
                Total Tagihan yang Harus Ditransfer
              </span>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl font-extrabold text-primary">
                  Rp {order.total_amount.toLocaleString('id-ID')}
                </span>
                <button
                  type="button"
                  onClick={handleCopyTotal}
                  className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                  title="Salin Total Tagihan"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-primary" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Step-by-Step Payment Instructions */}
            <div className="text-left max-w-md mx-auto space-y-3 mb-8 bg-surface-container-low p-5 rounded-2xl border border-surface-container-high text-xs">
              <p className="font-bold text-on-surface flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-primary" />
                <span>Cara Membayar dengan QRIS:</span>
              </p>
              <ol className="list-decimal list-inside space-y-1.5 text-on-surface-variant leading-relaxed">
                <li>Buka aplikasi m-Banking (BCA, Mandiri, BRI, BNI) atau e-Wallet (GoPay, OVO, Dana, ShopeePay).</li>
                <li>Pilih menu <strong>Scan / Bayar QRIS</strong>.</li>
                <li>Arahkan kamera ke gambar QRIS di atas atau upload tangkapan layar barcode.</li>
                <li>Pastikan nama merchant tertera <strong>SHOEES OFFICIAL STORE</strong>.</li>
                <li>Selesaikan pembayaran, lalu konfirmasi pesanan Anda.</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <Link
                href="/orders"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Lihat Pesanan Anda</span>
              </Link>
              <a
                href={whatsappConfirmLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konfirmasi via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}


'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  QrCode,
  Truck,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';

export default function UserOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((authData) => {
        if (!authData.authenticated) {
          router.push('/login?redirect=/orders');
          return;
        }
        return fetch('/api/orders');
      })
      .then((res) => (res ? res.json() : null))
      .then((data) => {
        if (data && data.data) {
          setOrders(data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, [router]);

  return (
    <>
      <Navbar />
      <main className="w-full pt-28 pb-24 bg-surface min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                Pesanan Anda
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Lacak riwayat tiket pembelian dan status verifikasi pembayaran sepatu Shoees Anda
              </p>
            </div>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary text-xs sm:text-sm font-bold shadow-md hover:scale-[1.02] transition-all w-fit"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Beli Sepatu Baru</span>
            </Link>
          </div>

          {isLoading ? (
            <div className="p-16 rounded-3xl bg-surface-container-lowest border border-surface-container-high text-center">
              <p className="text-xs sm:text-sm text-on-surface-variant font-medium">
                Memuat daftar pesanan Anda...
              </p>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-16 rounded-3xl bg-surface-container-lowest border border-surface-container-high text-center">
              <div className="w-16 h-16 rounded-2xl bg-surface-container text-on-surface-variant mx-auto flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-2">
                Belum Ada Pesanan Aktif
              </h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto mb-6">
                Anda belum memiliki tiket pemesanan sepatu. Jelajahi model sneaker favorit Anda sekarang!
              </p>
              <Link
                href="/order"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold shadow-sm"
              >
                <span>Pesan Sepatu Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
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
                const waMessage = `Halo Admin Shoees, saya ingin menanyakan perihal pesanan saya dengan nomor ${order.order_number}.`;
                const waLink = `https://wa.me/${adminWhatsapp}?text=${encodeURIComponent(waMessage)}`;

                return (
                  <div
                    key={order.id}
                    className="p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm flex flex-col gap-6"
                  >
                    {/* Header Card: Order Number & Status Pill */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-surface-container-high">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant block">
                          Tiket Pesanan
                        </span>
                        <span className="text-lg font-extrabold text-primary font-mono">
                          {order.order_number}
                        </span>
                        <span className="text-xs text-on-surface-variant ml-2">
                          • {order.created_at ? new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                        </span>
                      </div>

                      {/* Status Badges */}
                      <div>
                        {order.status === 'menunggu_konfirmasi' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold uppercase">
                            <Clock className="w-3.5 h-3.5 animate-spin" />
                            <span>Menunggu Konfirmasi</span>
                          </span>
                        )}
                        {order.status === 'dikonfirmasi' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Pembayaran Dikonfirmasi</span>
                          </span>
                        )}
                        {order.status === 'dibatalkan' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-800 border border-red-200 text-xs font-bold uppercase">
                            <XCircle className="w-3.5 h-3.5 text-red-600" />
                            <span>Pesanan Dibatalkan</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Status Highlights */}
                    {order.status === 'dikonfirmasi' && (
                      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">
                            Selamat, pembayaran Anda telah dikonfirmasi!
                          </p>
                          <p className="text-xs text-emerald-800 mt-0.5 leading-relaxed font-normal">
                            Pesanan sedang disiapkan di workshop Shoees. Silakan tunggu informasi nomor resi dan pengiriman selanjutnya dari admin melalui email / WhatsApp.
                          </p>
                        </div>
                      </div>
                    )}

                    {order.status === 'menunggu_konfirmasi' && (
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>
                            Silakan selesaikan pembayaran QRIS Anda dan simpan bukti transaksi.
                          </span>
                        </div>
                        <Link
                          href={`/order/pay/${order.id}`}
                          className="shrink-0 px-3.5 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 transition-colors inline-flex items-center gap-1"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>Buka QRIS</span>
                        </Link>
                      </div>
                    )}

                    {order.status === 'dibatalkan' && order.rejection_reason && (
                      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs">
                        <strong className="block font-bold mb-0.5">Alasan Pembatalan:</strong>
                        <span>{order.rejection_reason}</span>
                      </div>
                    )}

                    {/* Items List */}
                    <div className="space-y-3">
                      {items.map((item: any, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-surface-container-low"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-xl bg-surface-container overflow-hidden shrink-0">
                              <Image
                                src={item.image || '/images/hero-sneaker.png'}
                                alt={item.name}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-on-surface">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-on-surface-variant">
                                Size: <span className="font-bold text-primary">{item.size || '42 EUR'}</span> • Jumlah: {item.quantity}x
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-on-surface">
                            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Address & Delivery Info */}
                    <div className="p-4 rounded-2xl bg-surface-container-low/60 text-xs text-on-surface-variant space-y-1">
                      <p className="font-semibold text-on-surface flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-primary" />
                        <span>Alamat Pengiriman ({order.shipping_courier})</span>
                      </p>
                      <p className="leading-relaxed">{order.shipping_address}</p>
                      <p className="text-[11px] text-outline pt-1">
                        Penerima: {order.user_name} • WhatsApp: {order.user_whatsapp}
                      </p>
                    </div>

                    {/* Card Footer: Total & Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-surface-container-high">
                      <div>
                        <span className="text-[11px] text-on-surface-variant block">
                          Total Pembayaran
                        </span>
                        <span className="text-xl font-extrabold text-primary">
                          Rp {order.total_amount.toLocaleString('id-ID')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Hubungi Admin WA</span>
                        </a>

                        <Link
                          href={`/order/pay/${order.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface text-xs font-bold transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Detail Tiket</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}


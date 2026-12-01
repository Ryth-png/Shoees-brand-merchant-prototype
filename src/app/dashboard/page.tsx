'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Newspaper,
  Users,
  ShieldCheck,
  KeyRound,
  LogOut,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Upload,
  ExternalLink,
  RefreshCw,
  X,
  Lock,
  ShoppingBag,
  MessageCircle,
  XCircle,
  Truck,
  Check,
} from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function DashboardPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'news' | 'users' | 'roles' | 'security'>('overview');
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Data states
  const [ordersList, setOrdersList] = useState<any[]>([]);
  const [newsList, setNewsList] = useState<any[]>([]);
  const [userList, setUserList] = useState<any[]>([]);
  const [roleList, setRoleList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Search & Filters
  const [userSearch, setUserSearch] = useState('');
  const [newsSearch, setNewsSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState<'all' | 'menunggu_konfirmasi' | 'dikonfirmasi' | 'dibatalkan'>('all');

  // Modals & Forms
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<any>(null);
  const [newsForm, setNewsForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    status: 'published',
  });
  const [newsThumbnailFile, setNewsThumbnailFile] = useState<File | null>(null);
  const [newsThumbnailPreview, setNewsThumbnailPreview] = useState<string>('');

  // Role Form
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [roleForm, setRoleForm] = useState({
    name: '',
    description: '',
    permissions: 'read, order',
  });

  // Rejection Modal
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [targetOrderId, setTargetOrderId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('Bukti transfer QRIS tidak sesuai atau tidak terbaca.');

  // Password Form
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [passwordNotice, setPasswordNotice] = useState<{ text: string; error: boolean } | null>(null);

  // Generic notifications
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);

  const showToast = (text: string, error = false) => {
    setToast({ text, error });
    setTimeout(() => setToast(null), 4000);
  };

  // Fetch initial data
  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [meRes, usersRes, rolesRes, newsRes, ordersRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/admin/users'),
        fetch('/api/admin/roles'),
        fetch('/api/admin/news'),
        fetch('/api/admin/orders'),
      ]);

      const meData = await meRes.json();
      if (!meData.authenticated) {
        router.push('/login');
        return;
      }
      setCurrentUser(meData.user);

      if (usersRes.ok) {
        const u = await usersRes.json();
        setUserList(u.data || []);
      }
      if (rolesRes.ok) {
        const r = await rolesRes.json();
        setRoleList(r.data || []);
      }
      if (newsRes.ok) {
        const n = await newsRes.json();
        setNewsList(n.data || []);
      }
      if (ordersRes.ok) {
        const o = await ordersRes.json();
        setOrdersList(o.data || []);
      }
    } catch (err: any) {
      showToast('Gagal memuat data dashboard: ' + err.message, true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  // --- ORDER HANDLERS (STEP 3) ---
  const handleConfirmOrder = async (orderId: string) => {
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: orderId, status: 'dikonfirmasi' }),
      });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal mengonfirmasi pembayaran');

      showToast('Pembayaran pesanan berhasil dikonfirmasi!');
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  const handleOpenRejectModal = (orderId: string) => {
    setTargetOrderId(orderId);
    setRejectionReason('Bukti transfer QRIS tidak sesuai atau tidak terbaca.');
    setRejectModalOpen(true);
  };

  const handleConfirmRejectOrder = async () => {
    if (!targetOrderId) return;
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: targetOrderId,
          status: 'dibatalkan',
          rejection_reason: rejectionReason,
        }),
      });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal membatalkan pesanan');

      showToast('Pesanan telah ditolak/dibatalkan');
      setRejectModalOpen(false);
      setTargetOrderId(null);
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // --- NEWS HANDLERS ---
  const handleOpenNewsModal = (article?: any) => {
    if (article) {
      setEditingNews(article);
      setNewsForm({
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        status: article.status || 'published',
      });
      setNewsThumbnailPreview(article.thumbnail_path || '');
    } else {
      setEditingNews(null);
      setNewsForm({
        title: '',
        excerpt: '',
        content: '',
        status: 'published',
      });
      setNewsThumbnailPreview('');
    }
    setNewsThumbnailFile(null);
    setNewsModalOpen(true);
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      if (editingNews) {
        fd.append('id', editingNews.id);
      }
      fd.append('title', newsForm.title);
      fd.append('excerpt', newsForm.excerpt);
      fd.append('content', newsForm.content);
      fd.append('status', newsForm.status);
      if (newsThumbnailFile) {
        fd.append('thumbnail', newsThumbnailFile);
      }

      const res = await fetch('/api/admin/news', {
        method: editingNews ? 'PUT' : 'POST',
        body: fd,
      });

      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal menyimpan berita');

      showToast(editingNews ? 'Berita berhasil diperbarui' : 'Berita baru berhasil diterbitkan');
      setNewsModalOpen(false);
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus artikel berita ini?')) return;
    try {
      const res = await fetch(`/api/admin/news?id=${id}`, { method: 'DELETE' });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal menghapus berita');
      showToast('Berita berhasil dihapus');
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // --- USER HANDLERS ---
  const handleUpdateUserRole = async (userId: string, newRole: string) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: userId, role_id: newRole }),
      });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal mengubah role');
      showToast('Role user berhasil diubah');
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  const handleToggleUserStatus = async (user: any) => {
    const nextStatus = user.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: user.id, status: nextStatus }),
      });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal mengubah status');
      showToast(`Status user diubah menjadi ${nextStatus}`);
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  const handleDeleteUser = async (user: any) => {
    if (!confirm(`Hapus pengguna ${user.name} (${user.email})?`)) return;
    try {
      const res = await fetch(`/api/admin/users?id=${user.id}`, { method: 'DELETE' });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal menghapus pengguna');
      showToast('Pengguna berhasil dihapus');
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // --- ROLE HANDLERS ---
  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const permissionsArray = roleForm.permissions
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);

      const res = await fetch('/api/admin/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: roleForm.name,
          description: roleForm.description,
          permissions: permissionsArray,
        }),
      });

      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal membuat role');
      showToast('Role baru berhasil ditambahkan');
      setRoleModalOpen(false);
      setRoleForm({ name: '', description: '', permissions: 'read, order' });
      loadDashboardData();
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // --- PASSWORD HANDLER ---
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordNotice(null);

    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      setPasswordNotice({ text: 'Konfirmasi kata sandi baru tidak cocok.', error: true });
      return;
    }

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          oldPassword: passwordForm.oldPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      const resJson = await res.json();
      if (!res.ok) throw new Error(resJson.error || 'Gagal mengganti kata sandi');

      setPasswordNotice({ text: 'Kata sandi berhasil diperbarui dengan aman!', error: false });
      setPasswordForm({ oldPassword: '', newPassword: '', confirmNewPassword: '' });
      showToast('Kata sandi berhasil diubah');
    } catch (err: any) {
      setPasswordNotice({ text: err.message, error: true });
    }
  };

  const filteredOrders = ordersList.filter((o) => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  const filteredUsers = userList.filter(
    (u) =>
      u.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email?.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredNews = newsList.filter(
    (n) =>
      n.title?.toLowerCase().includes(newsSearch.toLowerCase()) ||
      n.excerpt?.toLowerCase().includes(newsSearch.toLowerCase())
  );

  const pendingOrdersCount = ordersList.filter((o) => o.status === 'menunggu_konfirmasi').length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-surface">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in slide-in-from-bottom-5 duration-200 ${
            toast.error
              ? 'bg-error-container text-on-error-container border border-error/30'
              : 'bg-primary text-on-primary shadow-primary/20'
          }`}
        >
          {toast.error ? (
            <AlertTriangle className="w-4 h-4 shrink-0 text-error" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-secondary-fixed" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-surface-container-lowest border-r border-surface-container-high flex flex-col shrink-0">
        <div className="p-6 border-b border-surface-container-high flex items-center justify-between">
          <Link href="/" className="relative h-8 w-36 sm:w-40 block">
            <Image
              src={siteConfig.logo.main}
              alt={siteConfig.name}
              fill
              className="object-contain object-left"
            />
          </Link>
          <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-extrabold uppercase">
            Admin
          </span>
        </div>

        {/* User Card in Sidebar */}
        <div className="p-4 mx-4 my-4 rounded-2xl bg-surface-container-low border border-surface-container-high flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-bold text-sm shrink-0">
            {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="min-w-0 flex-grow">
            <p className="text-xs font-bold text-on-surface truncate">
              {currentUser?.name || 'Administrator'}
            </p>
            <p className="text-[11px] text-on-surface-variant truncate">
              {currentUser?.email || 'admin@gmail.com'}
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-grow px-3 flex flex-col gap-1.5" aria-label="Menu Admin">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Ringkasan</span>
          </button>

          {/* Tab Pesanan Baru (STEP 3) */}
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-4 h-4" />
              <span>Pesanan Masuk</span>
            </div>
            {pendingOrdersCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary text-[10px] font-extrabold">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('news')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'news'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Manajemen Berita</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'users'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Manajemen User</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('roles')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'roles'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Manajemen Role</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'security'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Ganti Kata Sandi</span>
          </button>
        </nav>

        {/* Sidebar Footer Actions */}
        <div className="p-4 border-t border-surface-container-high flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container text-primary hover:bg-surface-variant text-xs font-bold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Lihat Website</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-error hover:bg-error-container text-xs font-bold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto max-w-7xl">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                  Ringkasan Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Pantau statistik pemesanan sepatu, verifikasi QRIS, artikel berita, dan pengguna
                </p>
              </div>
              <button
                type="button"
                onClick={loadDashboardData}
                disabled={isLoading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-lowest border border-surface-container-high text-xs font-bold text-on-surface hover:bg-surface-container transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Segarkan Data</span>
              </button>
            </div>

            {/* Security Alert: Change Initial Admin Password */}
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-amber-900">
                    Peringatan Keamanan Akun Admin Awal
                  </h4>
                  <p className="text-xs text-amber-800 leading-relaxed mt-0.5">
                    Akun admin bawaan menggunakan email <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">admin@gmail.com</code> dan kata sandi lemah <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">123456</code>. Harap segera ganti kata sandi sebelum website dipublikasikan ke publik.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('security')}
                className="shrink-0 px-4 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 transition-colors shadow-sm"
              >
                Ganti Kata Sandi
              </button>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
                <span className="text-xs font-bold uppercase text-on-surface-variant">
                  Total Pesanan Masuk
                </span>
                <p className="text-3xl font-extrabold text-primary mt-2">
                  {ordersList.length}
                </p>
                <span className="text-[11px] text-on-surface-variant mt-1 block">
                  {pendingOrdersCount} menunggu verifikasi QRIS
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
                <span className="text-xs font-bold uppercase text-on-surface-variant">
                  Total Pengguna
                </span>
                <p className="text-3xl font-extrabold text-on-surface mt-2">
                  {userList.length}
                </p>
                <span className="text-[11px] text-on-surface-variant mt-1 block">
                  Admin dan member terdaftar
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
                <span className="text-xs font-bold uppercase text-on-surface-variant">
                  Artikel Berita
                </span>
                <p className="text-3xl font-extrabold text-secondary-container mt-2">
                  {newsList.length}
                </p>
                <span className="text-[11px] text-on-surface-variant mt-1 block">
                  {newsList.filter((n) => n.status === 'published').length} tayang di landing page
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
                <span className="text-xs font-bold uppercase text-on-surface-variant">
                  Koneksi Database
                </span>
                <p className="text-lg font-bold text-emerald-600 mt-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Siap & Aktif</span>
                </p>
                <span className="text-[11px] text-on-surface-variant mt-1 block">
                  Google Apps Script Engine
                </span>
              </div>
            </div>

            {/* Quick Actions & Recent Orders Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-on-surface">
                    Tiket Pesanan Terbaru
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Kelola Semua ({ordersList.length})
                  </button>
                </div>
                <div className="space-y-3">
                  {ordersList.slice(0, 3).map((order) => (
                    <div
                      key={order.id}
                      className="p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3 border border-surface-container-high/60"
                    >
                      <div className="min-w-0 flex-grow">
                        <p className="text-xs font-bold text-on-surface truncate">
                          {order.order_number} • {order.user_name}
                        </p>
                        <p className="text-[11px] text-on-surface-variant truncate">
                          Total: Rp {order.total_amount?.toLocaleString('id-ID')}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          order.status === 'dikonfirmasi'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.status === 'menunggu_konfirmasi'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {order.status === 'menunggu_konfirmasi'
                          ? 'Perlu Dicek'
                          : order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-on-surface mb-2">
                    Aksi Cepat Dashboard
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
                    Verifikasi pembayaran QRIS pembeli, tulis artikel editorial baru dengan foto lokal, atau tinjau pengaturan akun.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="p-3.5 rounded-2xl bg-secondary-container hover:bg-secondary text-on-secondary text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Cek Tiket Pesanan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('news');
                      handleOpenNewsModal();
                    }}
                    className="p-3.5 rounded-2xl bg-surface-container hover:bg-surface-variant text-on-surface text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tulis Berita Baru</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB (STEP 3) */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                  Manajemen Pesanan Pembeli
                </h1>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Verifikasi pembayaran QRIS, konfirmasi pesanan, dan hubungi pelanggan via WhatsApp
                </p>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex items-center gap-1.5 bg-surface-container-lowest p-1.5 rounded-2xl border border-surface-container-high">
                <button
                  type="button"
                  onClick={() => setOrderFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    orderFilter === 'all'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Semua ({ordersList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setOrderFilter('menunggu_konfirmasi')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    orderFilter === 'menunggu_konfirmasi'
                      ? 'bg-amber-600 text-white'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Menunggu ({pendingOrdersCount})
                </button>
                <button
                  type="button"
                  onClick={() => setOrderFilter('dikonfirmasi')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    orderFilter === 'dikonfirmasi'
                      ? 'bg-emerald-600 text-white'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Dikonfirmasi
                </button>
                <button
                  type="button"
                  onClick={() => setOrderFilter('dibatalkan')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    orderFilter === 'dibatalkan'
                      ? 'bg-red-600 text-white'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Dibatalkan
                </button>
              </div>
            </div>

            {/* Orders List Cards */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="p-16 rounded-3xl bg-surface-container-lowest border border-surface-container-high text-center">
                  <p className="text-xs sm:text-sm text-on-surface-variant">
                    Tidak ada pesanan dengan status filter ini.
                  </p>
                </div>
              ) : (
                filteredOrders.map((order) => {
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

                  const whatsappRaw =
                    typeof order.user_whatsapp === 'string'
                      ? order.user_whatsapp
                      : order.user_whatsapp != null
                      ? String(order.user_whatsapp)
                      : '';
                  const cleanPhone = whatsappRaw
                    ? whatsappRaw.replace(/[^0-9]/g, '').replace(/^0/, '62')
                    : '628980309200';

                  const waText = `Halo Kak ${order.user_name}, kami dari Tim Official Shoees terkait pesanan Anda ${order.order_number}.`;
                  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`;

                  return (
                    <div
                      key={order.id}
                      className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm flex flex-col gap-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-container-high">
                        <div className="flex items-center gap-3">
                          <span className="text-base font-extrabold text-primary font-mono">
                            {order.order_number}
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            • {order.created_at ? new Date(order.created_at).toLocaleString('id-ID') : '-'}
                          </span>
                        </div>

                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase w-fit ${
                            order.status === 'dikonfirmasi'
                              ? 'bg-emerald-100 text-emerald-800'
                              : order.status === 'menunggu_konfirmasi'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {order.status === 'menunggu_konfirmasi'
                            ? 'Menunggu Konfirmasi'
                            : order.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        {/* Detail Pembeli & Pengiriman */}
                        <div className="md:col-span-5 space-y-2 text-xs">
                          <p className="font-bold text-on-surface text-sm">{order.user_name}</p>
                          <p className="text-on-surface-variant flex items-center gap-1.5">
                            <span className="font-semibold text-on-surface">WhatsApp:</span>{' '}
                            <span>{order.user_whatsapp}</span>
                          </p>
                          <p className="text-on-surface-variant leading-relaxed">
                            <span className="font-semibold text-on-surface">Alamat:</span>{' '}
                            {order.shipping_address}
                          </p>
                          <p className="text-on-surface-variant">
                            <span className="font-semibold text-on-surface">Kurir:</span>{' '}
                            {order.shipping_courier}
                          </p>
                          {order.notes && (
                            <p className="p-2 rounded-lg bg-surface-container-low text-on-surface italic">
                              "{order.notes}"
                            </p>
                          )}
                          {order.rejection_reason && (
                            <p className="p-2 rounded-lg bg-red-50 text-red-700 font-semibold">
                              Alasan Tolak: {order.rejection_reason}
                            </p>
                          )}
                        </div>

                        {/* Items */}
                        <div className="md:col-span-4 space-y-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant block mb-2">
                            Item Dipesan:
                          </span>
                          {items.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xl bg-surface-container-low flex items-center justify-between text-xs"
                            >
                              <div>
                                <p className="font-bold text-on-surface">{item.name}</p>
                                <p className="text-[11px] text-on-surface-variant">
                                  Size {item.size || '42 EUR'} • {item.quantity}x
                                </p>
                              </div>
                              <span className="font-semibold text-on-surface">
                                Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Total & Admin Actions */}
                        <div className="md:col-span-3 flex flex-col justify-between items-end gap-3 h-full">
                          <div className="text-right">
                            <span className="text-[10px] text-on-surface-variant block uppercase font-bold">
                              Total Tagihan
                            </span>
                            <span className="text-xl font-extrabold text-primary">
                              Rp {order.total_amount?.toLocaleString('id-ID')}
                            </span>
                          </div>

                          <div className="flex flex-col gap-2 w-full pt-3">
                            {order.status === 'menunggu_konfirmasi' && (
                              <button
                                type="button"
                                onClick={() => handleConfirmOrder(order.id)}
                                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                              >
                                <Check className="w-4 h-4" />
                                <span>Konfirmasi Pembayaran</span>
                              </button>
                            )}

                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-surface-container-high hover:bg-surface-variant text-on-surface font-semibold text-xs transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Hubungi via WhatsApp</span>
                            </a>

                            {order.status !== 'dibatalkan' && (
                              <button
                                type="button"
                                onClick={() => handleOpenRejectModal(order.id)}
                                className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl text-error hover:bg-error-container text-[11px] font-semibold transition-colors"
                              >
                                <span>Batalkan / Tolak</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* NEWS TAB (CRUD) */}
        {activeTab === 'news' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                  Manajemen Berita & Artikel
                </h1>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Tambah, ubah, upload gambar lokal, dan kelola artikel yang tampil di website utama
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenNewsModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary text-xs sm:text-sm font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Tulis Berita Baru</span>
              </button>
            </div>

            <div className="relative max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
              <input
                type="text"
                placeholder="Cari judul atau isi berita..."
                value={newsSearch}
                onChange={(e) => setNewsSearch(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-outline text-xs sm:text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="rounded-3xl bg-surface-container-lowest border border-surface-container-high overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-surface-container-low text-on-surface-variant font-bold border-b border-surface-container-high">
                    <tr>
                      <th className="px-6 py-4">Thumbnail</th>
                      <th className="px-6 py-4">Judul & Ringkasan</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Tanggal</th>
                      <th className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high">
                    {filteredNews.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant">
                          Belum ada artikel berita yang cocok.
                        </td>
                      </tr>
                    ) : (
                      filteredNews.map((article) => (
                        <tr key={article.id} className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="px-6 py-4 w-24">
                            <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-surface-container">
                              <Image
                                src={article.thumbnail_path || '/images/hero-sneaker.png'}
                                alt={article.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          </td>
                          <td className="px-6 py-4 max-w-md">
                            <p className="font-bold text-on-surface line-clamp-1">{article.title}</p>
                            <p className="text-xs text-on-surface-variant line-clamp-1 mt-0.5">
                              {article.excerpt}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                                article.status === 'published'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {article.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs text-on-surface-variant">
                            {article.created_at ? new Date(article.created_at).toLocaleDateString('id-ID') : '-'}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenNewsModal(article)}
                                className="p-2 rounded-lg bg-surface-container hover:bg-surface-variant text-on-surface transition-colors"
                                title="Ubah Berita"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteNews(article.id)}
                                className="p-2 rounded-lg bg-error-container hover:bg-error/20 text-error transition-colors"
                                title="Hapus Berita"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                Manajemen Pengguna
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Kelola hak akses role, status aktif/nonaktif, dan akun terdaftar pada sistem Shoees
              </p>
            </div>

            <div className="relative max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
              <input
                type="text"
                placeholder="Cari nama atau email pengguna..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-outline text-xs sm:text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="rounded-3xl bg-surface-container-lowest border border-surface-container-high overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-surface-container-low text-on-surface-variant font-bold border-b border-surface-container-high">
                    <tr>
                      <th className="px-6 py-4">Nama & Email</th>
                      <th className="px-6 py-4">Role Akses</th>
                      <th className="px-6 py-4">Status Akun</th>
                      <th className="px-6 py-4">Terdaftar</th>
                      <th className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high">
                    {filteredUsers.map((u) => {
                      const isMe = u.id === currentUser?.id;
                      return (
                        <tr key={u.id} className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary-fixed text-primary font-bold flex items-center justify-center text-xs">
                                {u.name ? u.name.charAt(0).toUpperCase() : 'U'}
                              </div>
                              <div>
                                <p className="font-bold text-on-surface flex items-center gap-2">
                                  <span>{u.name}</span>
                                  {isMe && (
                                    <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary text-[10px] font-bold">
                                      Anda
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-on-surface-variant">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={u.role_id}
                              disabled={isMe}
                              onChange={(e) => handleUpdateUserRole(u.id, e.target.value)}
                              className="px-3 py-1.5 rounded-lg bg-surface-container-low text-xs font-bold text-on-surface border border-surface-container-high focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-75"
                            >
                              {roleList.map((r) => (
                                <option key={r.id} value={r.name}>
                                  {r.name.toUpperCase()}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              type="button"
                              disabled={isMe}
                              onClick={() => handleToggleUserStatus(u)}
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${
                                u.status === 'active'
                                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                  : 'bg-zinc-200 text-zinc-700 hover:bg-zinc-300'
                              } disabled:cursor-not-allowed`}
                            >
                              {u.status === 'active' ? 'Aktif' : 'Nonaktif'}
                            </button>
                          </td>
                          <td className="px-6 py-4 text-xs text-on-surface-variant">
                            {u.created_at ? new Date(u.created_at).toLocaleDateString('id-ID') : '-'}
                          </td>
                          <td className="px-6 py-4 text-right">
                            {!isMe && (
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u)}
                                className="p-2 rounded-lg bg-error-container hover:bg-error/20 text-error transition-colors"
                                title="Hapus Pengguna"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ROLES TAB */}
        {activeTab === 'roles' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                  Manajemen Role & Izin
                </h1>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Daftar tingkatan hak akses pengguna dan role sistem Shoees
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs sm:text-sm font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Role Baru</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roleList.map((role) => {
                const perms = Array.isArray(role.permissions)
                  ? role.permissions
                  : typeof role.permissions === 'string'
                  ? JSON.parse(role.permissions || '[]')
                  : [];

                return (
                  <div
                    key={role.id}
                    className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-on-surface uppercase tracking-wider">
                            {role.name}
                          </h3>
                          {role.is_system && (
                            <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-primary text-[10px] font-extrabold uppercase">
                              Sistem
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                        {role.description}
                      </p>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider block mb-2">
                        Izin Akses (Permissions):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {perms.map((p: string, idx: number) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-surface-container-low text-primary text-xs font-mono font-medium border border-surface-container-high"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SECURITY TAB */}
        {activeTab === 'security' && (
          <div className="space-y-6 max-w-xl animate-in fade-in duration-200">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                Keamanan & Ganti Kata Sandi
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Perbarui kata sandi akun admin Anda secara berkala untuk menjaga keamanan data toko
              </p>
            </div>

            {passwordNotice && (
              <div
                className={`p-4 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 border ${
                  passwordNotice.error
                    ? 'bg-error-container text-on-error-container border-error/20'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                {passwordNotice.error ? (
                  <AlertTriangle className="w-4 h-4 shrink-0 text-error" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                )}
                <span>{passwordNotice.text}</span>
              </div>
            )}

            <div className="p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high shadow-sm">
              <form onSubmit={handleChangePassword} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">
                    Kata Sandi Saat Ini
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
                    <input
                      type="password"
                      required
                      placeholder="Masukkan kata sandi lama (contoh: 123456)"
                      value={passwordForm.oldPassword}
                      onChange={(e) =>
                        setPasswordForm({ ...passwordForm, oldPassword: e.target.value })
                      }
                      className="w-full h-12 pl-10 pr-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">
                    Kata Sandi Baru (Min. 6 Karakter)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
                    <input
                      type="password"
                      required
                      placeholder="Buat kata sandi baru yang kuat"
                      value={passwordForm.newPassword}
                      onChange={(e) =>
                        setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                      }
                      className="w-full h-12 pl-10 pr-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">
                    Konfirmasi Kata Sandi Baru
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
                    <input
                      type="password"
                      required
                      placeholder="Ulangi kata sandi baru"
                      value={passwordForm.confirmNewPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          confirmNewPassword: e.target.value,
                        })
                      }
                      className="w-full h-12 pl-10 pr-4 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-sm shadow-md transition-all mt-2"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Simpan Kata Sandi Baru</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* MODAL BERITA */}
      {newsModalOpen && (
        <div className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-2xl border border-surface-container-high max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container-high mb-6">
              <h2 className="text-xl font-bold text-on-surface">
                {editingNews ? 'Ubah Artikel Berita' : 'Tulis Berita Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setNewsModalOpen(false)}
                className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNews} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">Judul Berita</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rilis Sepatu Kolaborasi Terbaru Shoees"
                  value={newsForm.title}
                  onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">Ringkasan Singkat (Excerpt)</label>
                <textarea
                  rows={2}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu depan..."
                  value={newsForm.excerpt}
                  onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })}
                  className="w-full p-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">Isi Artikel Lengkap</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Tuliskan isi artikel lengkap di sini..."
                  value={newsForm.content}
                  onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                  className="w-full p-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">
                  Foto Thumbnail (Disimpan ke public/uploads/ lokal)
                </label>
                <div className="flex items-center gap-4">
                  {newsThumbnailPreview && (
                    <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-surface-container shrink-0 border border-surface-container-high">
                      <Image
                        src={newsThumbnailPreview}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <label className="flex-1 flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-surface-container-high hover:border-primary bg-surface-container-low cursor-pointer transition-colors">
                    <Upload className="w-5 h-5 text-on-surface-variant mb-1" />
                    <span className="text-xs font-bold text-on-surface">
                      {newsThumbnailFile ? newsThumbnailFile.name : 'Pilih Foto (JPG, PNG, WebP)'}
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-0.5">
                      Maksimal ukuran 5MB
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setNewsThumbnailFile(file);
                          setNewsThumbnailPreview(URL.createObjectURL(file));
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">Status Tayang</label>
                <select
                  value={newsForm.status}
                  onChange={(e) => setNewsForm({ ...newsForm, status: e.target.value as any })}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary cursor-pointer"
                >
                  <option value="published">Published (Langsung Tayang di Landing Page)</option>
                  <option value="draft">Draft (Disimpan Sementara)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-surface-container-high mt-4">
                <button
                  type="button"
                  onClick={() => setNewsModalOpen(false)}
                  className="px-5 py-3 rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary text-xs font-bold shadow-md transition-all"
                >
                  {editingNews ? 'Simpan Perubahan' : 'Terbitkan Artikel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL ROLE */}
      {roleModalOpen && (
        <div className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-2xl border border-surface-container-high">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container-high mb-6">
              <h2 className="text-xl font-bold text-on-surface">Tambah Role Baru</h2>
              <button
                type="button"
                onClick={() => setRoleModalOpen(false)}
                className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRole} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">Nama Role</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: editor, manager"
                  value={roleForm.name}
                  onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value })}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">Deskripsi</label>
                <textarea
                  rows={3}
                  placeholder="Tanggung jawab dan cakupan peran..."
                  value={roleForm.description}
                  onChange={(e) => setRoleForm({ ...roleForm, description: e.target.value })}
                  className="w-full p-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface">
                  Izin Akses (Pisahkan dengan tanda koma)
                </label>
                <input
                  type="text"
                  placeholder="read, news_create, order_manage"
                  value={roleForm.permissions}
                  onChange={(e) => setRoleForm({ ...roleForm, permissions: e.target.value })}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-on-surface text-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary border border-transparent focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-surface-container-high mt-4">
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(false)}
                  className="px-5 py-3 rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold shadow-md transition-all"
                >
                  Buat Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TOLAK PESANAN (STEP 3) */}
      {rejectModalOpen && (
        <div className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-2xl border border-surface-container-high">
            <div className="flex items-center justify-between pb-4 border-b border-surface-container-high mb-4">
              <h3 className="text-lg font-bold text-on-surface">
                Tolak / Batalkan Pesanan
              </h3>
              <button
                type="button"
                onClick={() => setRejectModalOpen(false)}
                className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Tuliskan alasan penolakan pesanan ini agar pembeli mendapatkan kejelasan informasi pada halaman Pesanan mereka:
              </p>

              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Contoh: Bukti transfer QRIS tidak sesuai atau stok ukuran sedang habis..."
                className="w-full p-3.5 rounded-xl bg-surface-container-low text-on-surface text-xs focus:outline-none focus:ring-2 focus:ring-error border border-transparent"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-on-surface-variant hover:bg-surface-container"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRejectOrder}
                  className="px-5 py-2.5 rounded-xl bg-error hover:bg-error/90 text-white text-xs font-bold shadow-sm"
                >
                  Tolak Pesanan Ini
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

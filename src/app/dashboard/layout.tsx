import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard Administrator - Shoees',
  description: 'Sistem manajemen akun, role, dan artikel berita Shoees',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-surface-container-low">{children}</div>;
}


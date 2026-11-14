import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ error: 'Harap masuk terlebih dahulu' }, { status: 401 });
  }

  try {
    const order = await db.getOrderById(params.id);
    if (!order) {
      return NextResponse.json({ error: 'Pesanan tidak ditemukan' }, { status: 404 });
    }

    // Pastikan pengguna hanya bisa melihat pesanannya sendiri (kecuali admin)
    if (order.user_id !== session.userId && session.roleId !== 'admin') {
      return NextResponse.json({ error: 'Akses ditolak: Pesanan bukan milik Anda' }, { status: 403 });
    }

    return NextResponse.json({ success: true, data: order });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


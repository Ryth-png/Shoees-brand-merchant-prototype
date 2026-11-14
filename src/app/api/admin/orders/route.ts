import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';
import { db } from '@/lib/db';

async function checkAdmin() {
  const session = await getAuthSession();
  if (!session || session.roleId !== 'admin') {
    return null;
  }
  return session;
}

export async function GET() {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const allOrders = await db.listOrders();
    return NextResponse.json({ success: true, data: allOrders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const { id, status, rejection_reason } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { error: 'ID pesanan dan status baru wajib diberikan' },
        { status: 400 }
      );
    }

    const updated = await db.updateOrderStatus(id, status, rejection_reason);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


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

  const users = await db.listUsers();
  // Sanitasi password_hash sebelum dikirim ke UI
  const safeUsers = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role_id: u.role_id,
    status: u.status,
    created_at: u.created_at,
    updated_at: u.updated_at,
  }));

  return NextResponse.json({ success: true, data: safeUsers });
}

export async function PUT(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const { id, role_id, status } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'ID user wajib diberikan' }, { status: 400 });
    }

    // Lindungi admin saat ini agar tidak bisa menonaktifkan atau mendowngrade dirinya sendiri
    if (id === admin.userId) {
      if (status === 'inactive') {
        return NextResponse.json(
          { error: 'Anda tidak dapat menonaktifkan akun admin Anda sendiri.' },
          { status: 400 }
        );
      }
      if (role_id && role_id !== 'admin') {
        return NextResponse.json(
          { error: 'Anda tidak dapat mengubah role admin Anda sendiri.' },
          { status: 400 }
        );
      }
    }

    const updates: any = {};
    if (role_id) updates.role_id = role_id;
    if (status) updates.status = status;

    const updated = await db.updateUser(id, updates);
    return NextResponse.json({
      success: true,
      data: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        role_id: updated.role_id,
        status: updated.status,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID user wajib diberikan' }, { status: 400 });
    }

    if (id === admin.userId) {
      return NextResponse.json(
        { error: 'Anda tidak dapat menghapus akun admin yang sedang aktif ini.' },
        { status: 400 }
      );
    }

    // Pastikan bukan admin terakhir
    const allUsers = await db.listUsers();
    const adminCount = allUsers.filter((u) => u.role_id === 'admin').length;
    const targetUser = allUsers.find((u) => u.id === id);

    if (targetUser?.role_id === 'admin' && adminCount <= 1) {
      return NextResponse.json(
        { error: 'Tidak dapat menghapus admin terakhir pada sistem.' },
        { status: 400 }
      );
    }

    await db.deleteUser(id);
    return NextResponse.json({ success: true, message: 'User berhasil dihapus' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


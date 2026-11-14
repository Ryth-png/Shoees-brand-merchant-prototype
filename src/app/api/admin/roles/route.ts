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

  const roles = await db.listRoles();
  return NextResponse.json({ success: true, data: roles });
}

export async function POST(request: Request) {
  const admin = await checkAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Akses ditolak: Hanya admin' }, { status: 403 });
  }

  try {
    const { name, description, permissions } = await request.json();

    if (!name) {
      return NextResponse.json({ error: 'Nama role wajib diisi' }, { status: 400 });
    }

    const cleanName = name.toLowerCase().trim().replace(/\s+/g, '-');
    const existing = await db.listRoles();
    if (existing.some((r) => r.name.toLowerCase() === cleanName)) {
      return NextResponse.json(
        { error: `Role dengan nama '${cleanName}' sudah ada.` },
        { status: 409 }
      );
    }

    const created = await db.createRole({
      name: cleanName,
      description: description || '',
      permissions: permissions || ['read'],
    });

    return NextResponse.json({ success: true, data: created });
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
    const { id, description, permissions } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'ID role wajib diberikan' }, { status: 400 });
    }

    const existing = await db.listRoles();
    const target = existing.find((r) => r.id === id);
    if (!target) {
      return NextResponse.json({ error: 'Role tidak ditemukan' }, { status: 404 });
    }

    const updates: any = {};
    if (description !== undefined) updates.description = description;
    if (permissions !== undefined) updates.permissions = permissions;

    const updated = await db.updateRole(id, updates);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


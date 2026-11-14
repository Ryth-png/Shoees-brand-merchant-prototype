import { NextResponse } from 'next/server';
import { getAuthSession, verifyPassword, hashPassword } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: 'Harap masuk terlebih dahulu' }, { status: 401 });
    }

    const { oldPassword, newPassword } = await request.json();

    if (!oldPassword || !newPassword) {
      return NextResponse.json(
        { error: 'Kata sandi lama dan baru wajib diisi' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: 'Kata sandi baru minimal harus 6 karakter' },
        { status: 400 }
      );
    }

    const user = await db.getUserById(session.userId);
    if (!user) {
      return NextResponse.json({ error: 'Pengguna tidak ditemukan' }, { status: 404 });
    }

    const isMatch = await verifyPassword(oldPassword, user.password_hash);
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Kata sandi saat ini tidak sesuai' },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);
    await db.updateUser(user.id, { password_hash: newHash });

    return NextResponse.json({
      success: true,
      message: 'Kata sandi berhasil diperbarui dengan aman.',
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Gagal memperbarui kata sandi: ' + err.message },
      { status: 500 }
    );
  }
}


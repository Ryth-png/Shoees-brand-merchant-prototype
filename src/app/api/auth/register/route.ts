import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword, createSessionToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Nama, email, dan kata sandi wajib diisi' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Kata sandi minimal harus 6 karakter' },
        { status: 400 }
      );
    }

    const existing = await db.getUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: 'Email ini sudah terdaftar. Silakan login atau gunakan email lain.' },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);
    const newUser = await db.createUser({
      name,
      email,
      password_hash: hashedPassword,
      role_id: 'user', // Selalu user biasa saat register mandiri
      status: 'active',
    });

    const token = await createSessionToken({
      userId: newUser.id,
      name: newUser.name,
      email: newUser.email,
      roleId: newUser.role_id,
    });

    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        roleId: newUser.role_id,
      },
    });
  } catch (err: any) {
    console.error('Register error:', err);
    return NextResponse.json(
      { error: 'Gagal melakukan pendaftaran: ' + err.message },
      { status: 500 }
    );
  }
}


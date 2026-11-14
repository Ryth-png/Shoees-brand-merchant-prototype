import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET_STRING =
  process.env.JWT_SECRET || 'shoees_jwt_local_session_secret_key_123456789';
const JWT_SECRET = new TextEncoder().encode(JWT_SECRET_STRING);
const COOKIE_NAME = 'shoees_auth_session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isDashboardRoute = pathname.startsWith('/dashboard');
  const isAdminApiRoute = pathname.startsWith('/api/admin');
  const isUserOrdersRoute = pathname.startsWith('/orders') || pathname.startsWith('/order/pay');

  if (!isDashboardRoute && !isAdminApiRoute && !isUserOrdersRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    if (isAdminApiRoute) {
      return NextResponse.json(
        { error: 'Harap masuk terlebih dahulu' },
        { status: 401 }
      );
    }
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const roleId = (payload as any).roleId;

    // Rute dashboard dan admin API hanya untuk admin
    if ((isDashboardRoute || isAdminApiRoute) && roleId !== 'admin') {
      if (isAdminApiRoute) {
        return NextResponse.json(
          { error: 'Akses ditolak: Hanya administrator yang diizinkan' },
          { status: 403 }
        );
      }
      const unauthorizedUrl = new URL('/unauthorized', request.url);
      return NextResponse.redirect(unauthorizedUrl);
    }

    return NextResponse.next();
  } catch (err) {
    if (isAdminApiRoute) {
      return NextResponse.json(
        { error: 'Sesi login telah kedaluwarsa atau tidak valid' },
        { status: 401 }
      );
    }
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/admin/:path*', '/orders/:path*', '/order/pay/:path*'],
};

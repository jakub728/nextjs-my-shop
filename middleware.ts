import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('admin_token')?.value;

  if (request.nextUrl.pathname.startsWith('/admin_dashboard')) {
    if (request.nextUrl.pathname === '/admin_dashboard/login') {
      return NextResponse.next();
    }

    if (!token) {
      return NextResponse.redirect(new URL('/admin_dashboard/login', request.url));
    }

    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);
      return NextResponse.next();
    } catch (err) {
      return NextResponse.redirect(new URL('/admin_dashboard/login', request.url));
    }
  }
}
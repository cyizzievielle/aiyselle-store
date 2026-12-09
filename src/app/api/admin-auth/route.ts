import { NextRequest, NextResponse } from 'next/server';
import {
  checkRateLimit,
  clearRateLimit,
  createSignedToken,
  getAdminPassword,
  getClientIp,
  setAdminPasswordServer,
  verifySignedToken,
} from '@/lib/server-auth';

export const ADMIN_COOKIE_NAME = 'aiyselle_admin_session';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const decoded = verifySignedToken<{ role: string }>(token);

  if (!decoded || decoded.role !== 'admin') {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }

  return NextResponse.json({ authenticated: true }, { status: 200 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = String(body.action || 'login');
    const ip = getClientIp(req);

    if (action === 'change_password') {
      const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
      const decoded = verifySignedToken<{ role: string }>(token);
      if (!decoded || decoded.role !== 'admin') {
        return NextResponse.json(
          { success: false, message: 'Sesi admin tidak valid. Silakan login ulang.' },
          { status: 401 }
        );
      }

      const newPassword = String(body.newPassword || '').trim();
      if (newPassword.length < 4) {
        return NextResponse.json(
          { success: false, message: 'Password admin minimal 4 karakter.' },
          { status: 400 }
        );
      }

      setAdminPasswordServer(newPassword);
      return NextResponse.json({ success: true, message: 'Password admin berhasil diperbarui!' });
    }

    // Login rate limit: 6 attempts per 5 minutes per IP
    const rl = checkRateLimit(`admin-login:${ip}`, 6, 5 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Terlalu banyak percobaan login. Coba lagi dalam ${rl.retryAfterSeconds} detik.`,
        },
        { status: 429 }
      );
    }

    const password = String(body.password || '').trim();
    const expected = getAdminPassword();

    if (password !== expected) {
      return NextResponse.json(
        { success: false, message: 'Password salah! Silakan periksa kembali.' },
        { status: 401 }
      );
    }

    clearRateLimit(`admin-login:${ip}`);
    const sessionToken = createSignedToken({ role: 'admin' }, 60 * 60 * 12);
    const res = NextResponse.json({ success: true, message: 'Login admin berhasil!' });
    res.cookies.set(ADMIN_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: `Server error: ${err?.message || 'Unknown error'}` },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}

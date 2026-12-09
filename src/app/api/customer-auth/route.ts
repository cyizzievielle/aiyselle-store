import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  isSupabaseConfigured,
  supabase,
  findSupabaseCustomerAccount,
  insertSupabaseCustomerAccount,
} from '@/lib/supabase';
import {
  checkRateLimit,
  clearRateLimit,
  createSignedToken,
  getClientIp,
  verifySignedToken,
} from '@/lib/server-auth';

export const CUSTOMER_COOKIE_NAME = 'aiyselle_customer_session';

interface StoredAccount {
  id: string;
  username: string;
  displayName: string;
  phone: string;
  passwordHash: string;
  avatar: string;
  banner: string;
  waVerified: boolean;
  createdAt: string;
}

const globalForAccounts = globalThis as unknown as {
  __aiyselleCustomerAccounts?: Map<string, StoredAccount>;
};

const accountStore =
  globalForAccounts.__aiyselleCustomerAccounts ||
  (globalForAccounts.__aiyselleCustomerAccounts = new Map<string, StoredAccount>());

function normalizePhone(raw: string): string {
  let clean = raw.replace(/\D/g, '');
  if (clean.startsWith('62')) clean = '0' + clean.substring(2);
  if (clean.length > 0 && !clean.startsWith('0')) clean = '0' + clean;
  return clean;
}

function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/^@/, '');
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { action } = body;

    // ==========================================
    // REGISTER NEW CUSTOMER ACCOUNT
    // ==========================================
    if (action === 'register') {
      const username = normalizeUsername(String(body.username || ''));
      const displayName = String(body.displayName || '').trim();
      const phone = normalizePhone(String(body.phone || ''));
      const password = String(body.password || '');
      const avatar = String(body.avatar || '🌸');
      const banner = String(body.banner || 'strawberry-matcha');
      const waVerified = Boolean(body.waVerified);

      if (!/^[a-z0-9_.]{3,24}$/.test(username)) {
        return NextResponse.json(
          {
            success: false,
            message: 'Username harus 3–24 karakter (huruf kecil, angka, titik, atau garis bawah tanpa spasi).',
          },
          { status: 400 }
        );
      }

      if (!displayName || displayName.length < 2) {
        return NextResponse.json(
          { success: false, message: 'Display name minimal 2 karakter.' },
          { status: 400 }
        );
      }

      if (phone.length < 9) {
        return NextResponse.json(
          { success: false, message: 'Nomor WhatsApp tidak valid.' },
          { status: 400 }
        );
      }

      if (password.length < 4) {
        return NextResponse.json(
          { success: false, message: 'Password minimal 4 karakter.' },
          { status: 400 }
        );
      }

      if (!waVerified) {
        return NextResponse.json(
          { success: false, message: 'Nomor WhatsApp wajib diverifikasi OTP terlebih dahulu.' },
          { status: 400 }
        );
      }

      // Check duplicates in memory store
      for (const acc of accountStore.values()) {
        if (acc.username === username) {
          return NextResponse.json(
            { success: false, message: `Username "@${username}" sudah dipakai. Pilih username lain ya!` },
            { status: 409 }
          );
        }
        if (acc.phone === phone) {
          return NextResponse.json(
            { success: false, message: 'Nomor WhatsApp ini sudah terdaftar. Silakan langsung masuk di tab Login.' },
            { status: 409 }
          );
        }
      }

      // Check duplicates in Supabase if configured
      if (isSupabaseConfigured()) {
        const byUser = await findSupabaseCustomerAccount(username);
        if (byUser) {
          return NextResponse.json(
            { success: false, message: `Username "@${username}" sudah terdaftar.` },
            { status: 409 }
          );
        }
        const byPhone = await findSupabaseCustomerAccount(phone);
        if (byPhone) {
          return NextResponse.json(
            { success: false, message: 'Nomor WhatsApp ini sudah terdaftar. Silakan langsung masuk di tab Login.' },
            { status: 409 }
          );
        }
      }

      const id = `ACC-${Date.now().toString(36).toUpperCase()}`;
      const passwordHash = hashPassword(password);
      const newAcc: StoredAccount = {
        id,
        username,
        displayName,
        phone,
        passwordHash,
        avatar,
        banner,
        waVerified: true,
        createdAt: new Date().toISOString(),
      };

      accountStore.set(username, newAcc);

      if (isSupabaseConfigured()) {
        await insertSupabaseCustomerAccount({
          id: newAcc.id,
          username: newAcc.username,
          display_name: newAcc.displayName,
          phone: newAcc.phone,
          password_hash: newAcc.passwordHash,
          avatar: newAcc.avatar,
          banner: newAcc.banner,
          wa_verified: true,
        });
        if (supabase) {
          await supabase.from('customers').upsert(
            [
              {
                id: newAcc.id,
                name: newAcc.displayName,
                wa: newAcc.phone,
                email: `@${newAcc.username}`,
              },
            ],
            { onConflict: 'wa' }
          );
        }
      }

      const res = NextResponse.json({
        success: true,
        message: `Akun @${username} berhasil dibuat & terverifikasi!`,
        account: {
          id: newAcc.id,
          username: newAcc.username,
          displayName: newAcc.displayName,
          phone: newAcc.phone,
          avatar: newAcc.avatar,
          banner: newAcc.banner,
          waVerified: newAcc.waVerified,
        },
      });
      res.cookies.set(
        CUSTOMER_COOKIE_NAME,
        createSignedToken({ role: 'customer', username: newAcc.username, phone: newAcc.phone }),
        {
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          maxAge: 60 * 60 * 24 * 14,
        }
      );
      return res;
    }

    // ==========================================
    // LOGIN WITH USERNAME OR PHONE + PASSWORD
    // ==========================================
    if (action === 'login') {
      const ip = getClientIp(req);
      const rawIdentifier = String(body.identifier || '').trim();
      const password = String(body.password || '');

      const loginLimit = checkRateLimit(
        `cust-login:${ip}:${rawIdentifier.toLowerCase()}`,
        8,
        5 * 60 * 1000
      );
      if (!loginLimit.allowed) {
        return NextResponse.json(
          {
            success: false,
            message: `Terlalu banyak percobaan login. Tunggu ${loginLimit.retryAfterSeconds} detik lagi.`,
          },
          { status: 429 }
        );
      }

      if (!rawIdentifier || !password) {
        return NextResponse.json(
          { success: false, message: 'Masukkan username/nomor WA dan password.' },
          { status: 400 }
        );
      }

      const asUsername = normalizeUsername(rawIdentifier);
      const asPhone = normalizePhone(rawIdentifier);

      let matched: StoredAccount | null = accountStore.get(asUsername) || null;
      if (!matched) {
        for (const acc of accountStore.values()) {
          if (acc.phone === asPhone) {
            matched = acc;
            break;
          }
        }
      }

      // Check Supabase if not found in memory
      if (!matched && isSupabaseConfigured()) {
        const sbRow =
          (await findSupabaseCustomerAccount(asUsername)) ||
          (await findSupabaseCustomerAccount(asPhone));
        if (sbRow) {
          matched = {
            id: sbRow.id,
            username: sbRow.username,
            displayName: sbRow.display_name,
            phone: sbRow.phone,
            passwordHash: sbRow.password_hash,
            avatar: sbRow.avatar || '🌸',
            banner: sbRow.banner || 'strawberry-matcha',
            waVerified: sbRow.wa_verified,
            createdAt: sbRow.created_at,
          };
          accountStore.set(matched.username, matched);
        }
      }

      if (!matched) {
        return NextResponse.json(
          { success: false, message: 'Akun tidak ditemukan. Periksa username/nomor WA atau daftar akun baru.' },
          { status: 404 }
        );
      }

      if (!verifyPassword(password, matched.passwordHash)) {
        return NextResponse.json(
          { success: false, message: 'Password salah! Silakan coba lagi.' },
          { status: 401 }
        );
      }

      clearRateLimit(`cust-login:${ip}:${rawIdentifier.toLowerCase()}`);
      const res = NextResponse.json({
        success: true,
        message: `Selamat datang kembali, ${matched.displayName}!`,
        account: {
          id: matched.id,
          username: matched.username,
          displayName: matched.displayName,
          phone: matched.phone,
          avatar: matched.avatar,
          banner: matched.banner || 'strawberry-matcha',
          waVerified: matched.waVerified,
        },
      });
      res.cookies.set(
        CUSTOMER_COOKIE_NAME,
        createSignedToken({ role: 'customer', username: matched.username, phone: matched.phone }),
        {
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          maxAge: 60 * 60 * 24 * 14,
        }
      );
      return res;
    }

    // ==========================================
    // RESET PASSWORD VIA VERIFIED WA OTP TOKEN
    // ==========================================
    if (action === 'reset_password') {
      const phone = normalizePhone(String(body.phone || ''));
      const newPassword = String(body.newPassword || '');
      const otpProofToken = String(body.otpProofToken || '');

      if (phone.length < 9) {
        return NextResponse.json({ success: false, message: 'Nomor WhatsApp tidak valid.' }, { status: 400 });
      }
      if (newPassword.length < 4) {
        return NextResponse.json({ success: false, message: 'Password baru minimal 4 karakter.' }, { status: 400 });
      }

      const proof = verifySignedToken<{ purpose: string; phone: string }>(otpProofToken);
      const expectedWa62 = phone.startsWith('0') ? '62' + phone.substring(1) : phone;
      if (!proof || proof.purpose !== 'otp_verified' || proof.phone !== expectedWa62) {
        return NextResponse.json(
          { success: false, message: 'Sesi verifikasi OTP tidak valid atau sudah kedaluwarsa.' },
          { status: 401 }
        );
      }

      let target: StoredAccount | null = null;
      for (const acc of accountStore.values()) {
        if (acc.phone === phone) {
          target = acc;
          break;
        }
      }

      if (!target && isSupabaseConfigured()) {
        const sbRow = await findSupabaseCustomerAccount(phone);
        if (sbRow) {
          target = {
            id: sbRow.id,
            username: sbRow.username,
            displayName: sbRow.display_name,
            phone: sbRow.phone,
            passwordHash: sbRow.password_hash,
            avatar: sbRow.avatar || '🌸',
            banner: sbRow.banner || 'strawberry-matcha',
            waVerified: sbRow.wa_verified,
            createdAt: sbRow.created_at,
          };
          accountStore.set(target.username, target);
        }
      }

      if (!target) {
        return NextResponse.json(
          { success: false, message: 'Nomor WhatsApp ini belum terdaftar. Silakan daftar akun baru.' },
          { status: 404 }
        );
      }

      const newHash = hashPassword(newPassword);
      target.passwordHash = newHash;
      target.waVerified = true;
      accountStore.set(target.username, target);

      if (isSupabaseConfigured() && supabase) {
        await supabase
          .from('customer_accounts')
          .update({ password_hash: newHash, wa_verified: true })
          .eq('phone', phone);
      }

      return NextResponse.json({
        success: true,
        message: `Password untuk @${target.username} berhasil direset! Silakan login dengan password baru.`,
      });
    }

    // ==========================================
    // SET / UPDATE USERNAME & PASSWORD FROM PROFILE
    // ==========================================
    if (action === 'set-credentials') {
      const phone = normalizePhone(String(body.phone || ''));
      const rawUsername = normalizeUsername(String(body.username || ''));
      const displayName = String(body.displayName || '').trim() || 'Sobat Aiyselle';
      const newPassword = String(body.newPassword || '');
      const avatar = String(body.avatar || '🌸');
      const banner = String(body.banner || 'strawberry-matcha');
      const waVerified = Boolean(body.waVerified);

      if (phone.length < 9) {
        return NextResponse.json({ success: false, message: 'Nomor WhatsApp tidak valid.' }, { status: 400 });
      }
      if (!/^[a-z0-9_.]{3,24}$/.test(rawUsername)) {
        return NextResponse.json(
          { success: false, message: 'Username harus 3–24 karakter (huruf kecil, angka, titik, atau _).' },
          { status: 400 }
        );
      }
      if (newPassword && newPassword.length < 4) {
        return NextResponse.json({ success: false, message: 'Password minimal 4 karakter.' }, { status: 400 });
      }

      // Find existing by phone
      let existing: StoredAccount | null = null;
      for (const acc of accountStore.values()) {
        if (acc.phone === phone) {
          existing = acc;
          break;
        }
      }

      // Ensure username isn't taken by another phone
      const ownerOfUsername = accountStore.get(rawUsername);
      if (ownerOfUsername && ownerOfUsername.phone !== phone) {
        return NextResponse.json(
          { success: false, message: `Username "@${rawUsername}" sudah dipakai akun lain.` },
          { status: 409 }
        );
      }

      if (existing) {
        if (existing.username !== rawUsername) {
          accountStore.delete(existing.username);
        }
        existing.username = rawUsername;
        existing.displayName = displayName;
        existing.avatar = avatar;
        existing.banner = banner;
        existing.waVerified = waVerified || existing.waVerified;
        if (newPassword) {
          existing.passwordHash = hashPassword(newPassword);
        }
        accountStore.set(rawUsername, existing);

        if (isSupabaseConfigured() && supabase) {
          await supabase
            .from('customer_accounts')
            .update({
              username: existing.username,
              display_name: existing.displayName,
              avatar: existing.avatar,
              banner: existing.banner,
              wa_verified: existing.waVerified,
              ...(newPassword ? { password_hash: existing.passwordHash } : {}),
            })
            .eq('phone', phone);
        }

        return NextResponse.json({
          success: true,
          message: 'Username & password berhasil diperbarui!',
          account: {
            id: existing.id,
            username: existing.username,
            displayName: existing.displayName,
            phone: existing.phone,
            avatar: existing.avatar,
            banner: existing.banner,
            waVerified: existing.waVerified,
          },
        });
      }

      if (!newPassword) {
        return NextResponse.json(
          { success: false, message: 'Silakan masukkan password baru (minimal 4 karakter).' },
          { status: 400 }
        );
      }

      const id = `ACC-${Date.now().toString(36).toUpperCase()}`;
      const passwordHash = hashPassword(newPassword);
      const created: StoredAccount = {
        id,
        username: rawUsername,
        displayName,
        phone,
        passwordHash,
        avatar,
        banner,
        waVerified,
        createdAt: new Date().toISOString(),
      };
      accountStore.set(rawUsername, created);

      if (isSupabaseConfigured()) {
        await insertSupabaseCustomerAccount({
          id: created.id,
          username: created.username,
          display_name: created.displayName,
          phone: created.phone,
          password_hash: created.passwordHash,
          avatar: created.avatar,
          banner: created.banner,
          wa_verified: created.waVerified,
        });
      }

      return NextResponse.json({
        success: true,
        message: 'Username & password akun berhasil disimpan!',
        account: {
          id: created.id,
          username: created.username,
          displayName: created.displayName,
          phone: created.phone,
          avatar: created.avatar,
          banner: created.banner,
          waVerified: created.waVerified,
        },
      });
    }

    // ==========================================
    // SYNC / LOOKUP ACCOUNT BY PHONE
    // ==========================================
    if (action === 'lookup') {
      const phone = normalizePhone(String(body.phone || ''));
      if (!phone) {
        return NextResponse.json({ success: false, account: null });
      }
      let found: StoredAccount | null = null;
      for (const acc of accountStore.values()) {
        if (acc.phone === phone) {
          found = acc;
          break;
        }
      }
      if (!found && isSupabaseConfigured()) {
        const sbRow = await findSupabaseCustomerAccount(phone);
        if (sbRow) {
          found = {
            id: sbRow.id,
            username: sbRow.username,
            displayName: sbRow.display_name,
            phone: sbRow.phone,
            passwordHash: sbRow.password_hash,
            avatar: sbRow.avatar || '🌸',
            banner: sbRow.banner || 'strawberry-matcha',
            waVerified: sbRow.wa_verified,
            createdAt: sbRow.created_at,
          };
          accountStore.set(found.username, found);
        }
      }
      if (!found) {
        return NextResponse.json({ success: true, account: null });
      }
      return NextResponse.json({
        success: true,
        account: {
          id: found.id,
          username: found.username,
          displayName: found.displayName,
          phone: found.phone,
          avatar: found.avatar,
          banner: found.banner || 'strawberry-matcha',
          waVerified: found.waVerified,
        },
      });
    }

    return NextResponse.json({ success: false, message: 'Aksi tidak valid.' }, { status: 400 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Terjadi kesalahan server';
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function GET() {
  const list = Array.from(accountStore.values()).map((acc) => ({
    id: acc.id,
    username: acc.username,
    displayName: acc.displayName,
    phone: acc.phone,
    avatar: acc.avatar,
    waVerified: acc.waVerified,
    createdAt: acc.createdAt,
  }));

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data } = await supabase
        .from('customer_accounts')
        .select('id, username, display_name, phone, avatar, wa_verified, created_at')
        .order('created_at', { ascending: false });
      if (data && data.length > 0) {
        return NextResponse.json({
          success: true,
          accounts: data.map((r) => ({
            id: r.id,
            username: r.username,
            displayName: r.display_name,
            phone: r.phone,
            avatar: r.avatar || '🌸',
            waVerified: r.wa_verified,
            createdAt: r.created_at,
          })),
        });
      }
    } catch {
      // fallback to memory store
    }
  }

  return NextResponse.json({ success: true, accounts: list });
}

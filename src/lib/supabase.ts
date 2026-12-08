import { createClient } from '@supabase/supabase-js';
import type { Order } from './types';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

/**
 * Memeriksa apakah Supabase URL & Anon Key sudah dikonfigurasi di .env.local
 */
export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes('your-project-id') &&
      !supabaseAnonKey.includes('your-anon-key')
  );
};

/**
 * Supabase client instance
 */
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Upload foto struk / bukti transfer manual (QRIS / DANA) ke Supabase Storage bucket 'payment-proofs'
 */
export async function uploadPaymentProofToSupabase(
  orderId: string,
  file: File | Blob
): Promise<{ url?: string; error?: string }> {
  if (!supabase) {
    return { error: 'Supabase belum dikonfigurasi di .env.local' };
  }

  try {
    const fileExt = file instanceof File ? file.name.split('.').pop() || 'png' : 'png';
    const filePath = `receipts/${orderId}_${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('payment-proofs')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (uploadError) {
      console.error('Gagal upload bukti transfer ke Supabase:', uploadError);
      return { error: uploadError.message };
    }

    const { data: publicData } = supabase.storage
      .from('payment-proofs')
      .getPublicUrl(filePath);

    return { url: publicData.publicUrl };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Terjadi kendala saat upload file';
    return { error: message };
  }
}

/**
 * Mengambil daftar seluruh pesanan dari tabel Supabase
 */
export async function fetchSupabaseOrders(): Promise<Order[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) {
    console.warn('Gagal fetch pesanan dari Supabase:', error);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    customerId: row.customer_id || 'CUST-001',
    customerName: row.customer_name,
    customerWa: row.customer_wa,
    customerEmail: row.customer_email || undefined,
    device: row.device || undefined,
    location: row.location || undefined,
    product: row.product,
    duration: row.duration,
    amount: Number(row.amount),
    status: row.status,
    createdAt: row.created_at,
    accountUsername: row.account_username || undefined,
    accountPassword: row.account_password || undefined,
    paymentMethod: row.payment_method || 'QRIS',
    voucherCode: row.voucher_code || undefined,
    paymentProofUrl: row.payment_proof_url || undefined,
    proofUploadedAt: row.proof_uploaded_at || undefined,
    accountProfilePin: row.account_profile_pin || undefined,
    accountRules: row.account_rules || undefined,
    deliveryMethod: row.delivery_method || 'both',
  }));
}

/**
 * Menyimpan pesanan baru ke Supabase
 */
export async function insertSupabaseOrder(order: Order): Promise<boolean> {
  if (!supabase) return false;

  const { error } = await supabase.from('orders').insert([
    {
      id: order.id,
      customer_id: order.customerId,
      customer_name: order.customerName,
      customer_wa: order.customerWa,
      customer_email: order.customerEmail || null,
      device: order.device || null,
      location: order.location || null,
      product: order.product,
      duration: order.duration,
      amount: order.amount,
      status: order.status,
      payment_method: order.paymentMethod,
      voucher_code: order.voucherCode || null,
      payment_proof_url: order.paymentProofUrl || null,
      proof_uploaded_at: order.proofUploadedAt || null,
      account_username: order.accountUsername || null,
      account_password: order.accountPassword || null,
      account_profile_pin: order.accountProfilePin || null,
      account_rules: order.accountRules || null,
      delivery_method: order.deliveryMethod || 'both',
    },
  ]);

  if (error) {
    console.error('Gagal simpan order ke Supabase:', error);
    return false;
  }
  return true;
}

/**
 * Memperbarui data akun digital & status di Supabase
 */
export async function updateSupabaseOrder(
  id: string,
  updates: Partial<{
    customer_name: string;
    customer_wa: string;
    customer_email: string;
    product: string;
    duration: string;
    amount: number;
    payment_method: string;
    device: string;
    location: string;
    status: 'new' | 'processing' | 'done' | 'refunded';
    account_username: string;
    account_password: string;
    account_profile_pin: string;
    payment_proof_url: string;
    proof_uploaded_at: string;
    account_rules: string[];
  }>
): Promise<boolean> {
  if (!supabase) return false;

  const { error } = await supabase.from('orders').update(updates).eq('id', id);

  if (error) {
    console.error('Gagal update order di Supabase:', error);
    return false;
  }
  return true;
}

/**
 * Realtime Subscription: Mendengarkan perubahan tabel pesanan secara live tanpa reload!
 */
export function subscribeToOrders(onUpdate: (payload: unknown) => void) {
  if (!supabase) return () => {};

  const channel = supabase
    .channel('orders-realtime')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'orders' },
      (payload) => {
        onUpdate(payload);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export interface SupabaseCustomerAccountRow {
  id: string;
  username: string;
  display_name: string;
  phone: string;
  password_hash: string;
  avatar?: string;
  banner?: string;
  wa_verified: boolean;
  created_at: string;
}

export async function findSupabaseCustomerAccount(
  identifier: string
): Promise<SupabaseCustomerAccountRow | null> {
  if (!supabase) return null;
  const clean = identifier.trim().toLowerCase();
  const { data, error } = await supabase
    .from('customer_accounts')
    .select('*')
    .or(`username.eq.${clean},phone.eq.${clean}`)
    .limit(1)
    .maybeSingle();
  if (error || !data) return null;
  return data as SupabaseCustomerAccountRow;
}

export async function insertSupabaseCustomerAccount(account: {
  id: string;
  username: string;
  display_name: string;
  phone: string;
  password_hash: string;
  avatar?: string;
  banner?: string;
  wa_verified: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase.from('customer_accounts').insert([account]);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

import { createClient } from '@supabase/supabase-js';
import type { Order } from './types';
import type { WebsiteOrder } from './website-orders-data';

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

/**
 * Upload asset order website (Logo Profile, Banner, PDF/Word Pricelist, Bukti Transfer) ke Supabase Storage
 * dengan fallback ke DataURL (jika file <= 2MB dan storage belum siap)
 */
export async function uploadWebsiteAssetToSupabase(
  orderId: string,
  folder: 'logo' | 'banner' | 'pricelist' | 'proof',
  file: File
): Promise<{ url?: string; error?: string }> {
  const readAsDataUrl = (): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Gagal membaca file'));
      reader.readAsDataURL(file);
    });

  if (supabase) {
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const filePath = `website-orders/${orderId}/${folder}_${Date.now()}_${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from('payment-proofs')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (!uploadError) {
        const { data: publicData } = supabase.storage
          .from('payment-proofs')
          .getPublicUrl(filePath);
        if (publicData?.publicUrl) {
          return { url: publicData.publicUrl };
        }
      }
    } catch {
      // fall through to DataURL fallback
    }
  }

  if (file.size <= 2 * 1024 * 1024) {
    try {
      const dataUrl = await readAsDataUrl();
      return { url: dataUrl };
    } catch (err: unknown) {
      return { error: err instanceof Error ? err.message : 'Gagal membaca file' };
    }
  }

  return { error: 'Ukuran file maksimal 2MB jika Supabase Storage belum aktif.' };
}

/**
 * Simpan / perbarui WebsiteOrder ke Supabase (tabel website_orders, atau fallback ke tabel orders)
 */
export async function upsertSupabaseWebsiteOrder(order: WebsiteOrder): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error: webErr } = await supabase.from('website_orders').upsert(
      {
        id: order.id,
        store_name: order.storeName,
        web_type: order.webType,
        status: order.status,
        price: order.price || 90000,
        payload: order,
        created_at: order.createdAt,
      },
      { onConflict: 'id' }
    );
    if (!webErr) return true;
  } catch {
    // fallback to orders table
  }

  try {
    const { error: orderErr } = await supabase.from('orders').upsert(
      {
        id: order.id,
        customer_id: 'WEB-ORDER',
        customer_name: order.storeName,
        customer_wa: order.whatsapp || '-',
        product: 'WEBSITE_ORDER',
        duration: order.webType,
        amount: order.price || 90000,
        status: order.status === 'live' ? 'done' : order.status === 'building' ? 'processing' : 'new',
        payment_method: 'QRIS',
        payment_proof_url: order.paymentProofUrl || null,
        account_rules: JSON.stringify(order),
        created_at: order.createdAt,
      },
      { onConflict: 'id' }
    );
    return !orderErr;
  } catch {
    return false;
  }
}

/**
 * Ambil 1 WebsiteOrder dari Supabase berdasarkan ID Invoice (cth: WEB-011)
 */
export async function fetchSupabaseWebsiteOrderById(id: string): Promise<WebsiteOrder | null> {
  if (!supabase) return null;
  const cleanId = id.trim().toUpperCase();

  try {
    const { data, error } = await supabase
      .from('website_orders')
      .select('payload')
      .eq('id', cleanId)
      .maybeSingle();
    if (!error && data?.payload) {
      return data.payload as WebsiteOrder;
    }
  } catch {
    // fallback
  }

  try {
    const { data, error } = await supabase
      .from('orders')
      .select('account_rules, payment_proof_url')
      .eq('id', cleanId)
      .eq('product', 'WEBSITE_ORDER')
      .maybeSingle();
    if (!error && data?.account_rules) {
      const parsed = JSON.parse(data.account_rules) as WebsiteOrder;
      if (data.payment_proof_url && !parsed.paymentProofUrl) {
        parsed.paymentProofUrl = data.payment_proof_url;
      }
      return parsed;
    }
  } catch {
    // ignore
  }

  return null;
}

/**
 * Ambil seluruh WebsiteOrder dari Supabase
 */
export async function fetchSupabaseWebsiteOrders(): Promise<WebsiteOrder[]> {
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from('website_orders')
      .select('payload')
      .order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      return data.map((r) => r.payload as WebsiteOrder).filter(Boolean);
    }
  } catch {
    // fallback
  }

  try {
    const { data, error } = await supabase
      .from('orders')
      .select('account_rules, payment_proof_url')
      .eq('product', 'WEBSITE_ORDER')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data
        .map((r) => {
          try {
            const parsed = JSON.parse(r.account_rules) as WebsiteOrder;
            if (r.payment_proof_url && !parsed.paymentProofUrl) {
              parsed.paymentProofUrl = r.payment_proof_url;
            }
            return parsed;
          } catch {
            return null;
          }
        })
        .filter((x): x is WebsiteOrder => Boolean(x));
    }
  } catch {
    // ignore
  }

  return [];
}

/**
 * Hapus WebsiteOrder dari Supabase
 */
export async function deleteSupabaseWebsiteOrder(id: string): Promise<boolean> {
  if (!supabase) return false;
  const cleanId = id.trim().toUpperCase();
  try {
    await supabase.from('website_orders').delete().eq('id', cleanId);
  } catch {
    // ignore
  }
  try {
    await supabase.from('orders').delete().eq('id', cleanId).eq('product', 'WEBSITE_ORDER');
  } catch {
    // ignore
  }
  return true;
}

/**
 * Realtime Subscription untuk website_orders
 */
export function subscribeToWebsiteOrders(onUpdate: () => void) {
  if (!supabase) return () => {};
  const channel = supabase
    .channel('website-orders-realtime')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'website_orders' },
      () => onUpdate()
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

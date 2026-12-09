import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS, MOCK_VOUCHERS } from '@/lib/mock-data';
import { isSupabaseConfigured, insertSupabaseOrder } from '@/lib/supabase';
import { checkRateLimit, getClientIp } from '@/lib/server-auth';
import { Order } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`create-order:${ip}`, 20, 10 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Terlalu banyak permintaan order. Coba lagi dalam ${rl.retryAfterSeconds} detik.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const productId = String(body.productId || '').trim();
    const variantName = String(body.variant || '').trim();
    const duration = String(body.duration || '').trim();
    const voucherCode = String(body.voucherCode || '').trim().toUpperCase();
    const customerName = String(body.customerName || '').trim();
    const customerWa = String(body.customerWa || '').replace(/\D/g, '');

    if (!customerName || customerName.length < 2) {
      return NextResponse.json(
        { success: false, message: 'Nama penerima minimal 2 karakter.' },
        { status: 400 }
      );
    }

    if (customerWa.length < 9) {
      return NextResponse.json(
        { success: false, message: 'Nomor WhatsApp tidak valid.' },
        { status: 400 }
      );
    }

    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Produk tidak ditemukan.' },
        { status: 404 }
      );
    }

    // Server-side price lookup
    let basePrice = product.startingPrice;
    if (product.variants && product.variants.length > 0) {
      const varObj =
        product.variants.find((v) => v.name === variantName) || product.variants[0];
      const optObj =
        varObj.options.find((o) => o.duration === duration) || varObj.options[0];
      if (optObj) basePrice = optObj.price;
    } else if (product.prices && product.prices.length > 0) {
      const priceObj =
        product.prices.find((p) => p.duration === duration) || product.prices[0];
      if (priceObj) basePrice = priceObj.price;
    }

    // Server-side voucher verification
    let discountPercent = 0;
    let appliedCode: string | undefined;
    if (voucherCode) {
      const voucher = MOCK_VOUCHERS.find(
        (v) => v.code.toUpperCase() === voucherCode && v.isActive
      );
      if (voucher && voucher.used < voucher.quota) {
        discountPercent = voucher.discount;
        appliedCode = voucher.code;
      }
    }

    const discountAmount = Math.round((basePrice * discountPercent) / 100);
    const verifiedAmount = Math.max(0, basePrice - discountAmount);

    const orderId = String(body.id || '').trim() || `ORD-${Date.now().toString(36).toUpperCase()}`;
    const order: Order = {
      id: orderId,
      customerId: String(body.customerId || `CUST-${customerWa.slice(-4)}`),
      customerName,
      customerWa: customerWa.startsWith('62') ? '0' + customerWa.slice(2) : customerWa,
      customerEmail: String(body.customerEmail || '').trim() || undefined,
      device: String(body.device || '').trim() || 'Semua Device',
      location: String(body.location || '').trim() || 'Indonesia',
      product: variantName ? `${product.name} (${variantName})` : product.name,
      duration: duration || '1 Bulan',
      amount: verifiedAmount,
      status: 'new',
      paymentMethod: String(body.paymentMethod || 'QRIS'),
      voucherCode: appliedCode,
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseConfigured()) {
      await insertSupabaseOrder(order).catch((err) => {
        console.error('Supabase order insert error:', err);
      });
    }

    return NextResponse.json({
      success: true,
      order,
      verifiedAmount,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: `Gagal memproses order: ${err?.message || 'Server error'}` },
      { status: 500 }
    );
  }
}

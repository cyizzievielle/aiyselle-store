'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Order } from '@/lib/types';
import {
  Search,
  Copy,
  Check,
  ShieldCheck,
  Send,
  ExternalLink,
  QrCode,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Clock,
  RotateCcw,
  UserCheck,
  Image as ImageIcon,
  FileText,
  MessageCircle,
  Star,
} from 'lucide-react';
import { getAppRules } from '@/lib/app-rules';

export default function CustomerOrderHistoryView() {
  const {
    orders,
    isLoggedIn,
    customerPhone,
    customerName,
    customerAvatar,
    customerWaVerified,
    openProfileModal,
    openOtpModal,
    openInvoiceForOrder,
    setWarrantyPreselectedOrderId,
    setViewMode,
    testimonials,
    addTestimonial,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState(customerPhone || '');
  const [filterCategory, setFilterCategory] = useState<'all' | 'app' | 'website'>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [reviewingOrderId, setReviewingOrderId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');

  const isWebsiteOrder = (productName: string) => {
    const p = productName.toLowerCase();
    return (
      p.includes('web') ||
      p.includes('landing') ||
      p.includes('undangan') ||
      p.includes('portfolio')
    );
  };

  // Sync with logged in customer phone
  React.useEffect(() => {
    if (customerPhone && !searchQuery) {
      setSearchQuery(customerPhone);
    }
  }, [customerPhone, searchQuery]);

  // Filter orders by phone or order ID
  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerWa.includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.product.toLowerCase().includes(q);

    const isWeb = isWebsiteOrder(o.product);
    const matchCategory =
      filterCategory === 'all' ||
      (filterCategory === 'website' && isWeb) ||
      (filterCategory === 'app' && !isWeb);

    const matchStatus =
      filterStatus === 'all' ||
      (filterStatus === 'done' && o.status === 'done') ||
      (filterStatus === 'pending' && (o.status === 'new' || o.status === 'processing')) ||
      (filterStatus === 'refunded' && o.status === 'refunded');

    return matchSearch && matchCategory && matchStatus;
  });

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleClaimWarranty = (order: Order) => {
    setWarrantyPreselectedOrderId(order.id);
    setViewMode('warranty');
  };

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      {/* 1. HERO BANNER: RIWAYAT PESANAN */}
      <section className="relative overflow-hidden rounded-[32px] border-[2.5px] border-[#1E293B] shadow-[6px_6px_0px_#1E293B] bg-gradient-to-br from-pink-100/90 via-[#FCFAF7] to-emerald-100/90 px-6 py-8 sm:px-10 sm:py-10">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#74B483] text-xs font-black text-[#0F172A]">
            <span>📜 Riwayat Pembelian &amp; Kredensial Akun</span>
          </div>

          <h1 className="font-fun font-bold text-3xl sm:text-4xl text-[#0F172A] leading-tight">
            Semua Akun Kamu,{' '}
            <span className="text-[#FF6B95] underline decoration-wavy decoration-pink-300 decoration-2">
              Tersimpan Rapi di Sini
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
            Lupa email atau password akun yang sudah dibeli? Cukup cari nomor WhatsApp kamu di bawah. Kamu bisa langsung menyalin kredensial login atau mengajukan <strong>Klaim Garansi Ganti Baru</strong> jika ada kendala.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setViewMode('warranty')}
              className="neo-btn bg-white hover:bg-slate-50 py-2.5 px-4 text-xs font-bold text-[#0F172A] shadow-[2px_2px_0px_#1E293B]"
            >
              🛡️ Form Klaim Garansi &amp; Refund
            </button>
            <button
              type="button"
              onClick={() => setViewMode('storefront')}
              className="neo-btn-primary py-2.5 px-5 text-xs font-fun font-bold shadow-[3px_3px_0px_#74B483]"
            >
              🛍️ Beli Akun Baru di Katalog
            </button>
          </div>
        </div>
      </section>

      {/* 1.5. ACTIVE CUSTOMER PROFILE STATUS CARD */}
      {isLoggedIn ? (
        <section className="p-4 sm:p-5 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 w-full sm:w-auto">
            <div className="relative shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#74B483] border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center overflow-hidden">
                {customerAvatar && (customerAvatar.startsWith('data:image') || customerAvatar.startsWith('http')) ? (
                  <img src={customerAvatar} alt="Foto Profil" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl">{customerAvatar || '🌸'}</span>
                )}
              </div>
              {customerWaVerified && (
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white text-white flex items-center justify-center text-[10px] font-black shadow-xs"
                  title="WhatsApp Terverifikasi"
                >
                  ✓
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-fun font-bold text-base text-[#0F172A] truncate">
                  {customerName}
                </h3>
                {customerWaVerified ? (
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1 shadow-xs">
                    <span>Verified WA</span>
                    <span>✓</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                    Belum Verifikasi
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-mono font-bold mt-0.5">
                Nomor WA: {customerPhone || '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={openProfileModal}
              className="neo-btn bg-[#FF6B95] text-white hover:bg-[#ff5583] text-xs py-2 px-4 font-bold flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B]"
            >
              <span>✏️ Edit Profil &amp; Foto</span>
            </button>
          </div>
        </section>
      ) : (
        <section className="p-4 rounded-3xl bg-pink-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="space-y-0.5">
            <p className="font-fun font-bold text-sm text-[#0F172A]">
              👋 Belum Masuk ke Profil Kamu?
            </p>
            <p className="text-xs text-slate-600 font-medium">
              Masuk dengan nomor WhatsApp untuk melihat riwayat pesanan &amp; mengatur foto profil kamu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openOtpModal()}
            className="neo-btn-primary py-2 px-4 text-xs font-fun font-bold cursor-pointer shrink-0 shadow-[2px_2px_0px_#74B483]"
          >
            <span>Masuk Akun Pelanggan</span>
          </button>
        </section>
      )}

      {/* 2. SEARCH & FILTER BAR */}
      <section className="p-5 sm:p-6 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#1E293B] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1">
            <label className="block text-xs font-black text-[#0F172A] mb-1">
              Cari Riwayat Pesanan:
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Ketik Nomor WhatsApp (misal: 081234567890) atau ID Pesanan (ORD-001)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
              />
            </div>
          </div>

          {/* Quick filter actions */}
          <div className="sm:self-end flex flex-wrap items-center gap-1.5 pt-1 sm:pt-0">
            {customerPhone && (
              <button
                type="button"
                onClick={() => setSearchQuery(customerPhone)}
                className="px-2.5 py-1 rounded-lg bg-pink-50 hover:bg-pink-100 border border-pink-200 text-[10px] font-mono font-bold text-[#FF6B95] cursor-pointer"
              >
                📱 Pesanan Saya ({customerPhone})
              </button>
            )}
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[10px] text-rose-600 font-black hover:underline cursor-pointer ml-1"
              >
                Reset Pencarian
              </button>
            )}
          </div>
        </div>

        {/* Filter kategori order (Semua / Akun Digital / Website) */}
        <div className="flex items-center gap-2 border-t border-slate-100 pt-3 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'Semua Kategori' },
            { id: 'app', label: '📱 Akun Digital' },
            { id: 'website', label: '🌐 Histori Order Website' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id as 'all' | 'app' | 'website')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer shrink-0 ${
                filterCategory === cat.id
                  ? 'bg-[#FF6B95] text-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                  : 'bg-pink-50/70 text-[#0F172A] border border-pink-200 hover:bg-pink-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Filter status tabs */}
        <div className="flex items-center gap-2 border-t border-slate-100 pt-3 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'Semua Pesanan' },
            { id: 'done', label: '✓ Selesai & Aktif' },
            { id: 'pending', label: '⏳ Diproses / Menunggu' },
            { id: 'refunded', label: '💸 Refund' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer shrink-0 ${
                filterStatus === tab.id
                  ? 'bg-[#1E293B] text-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#FF6B95]'
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. ORDER CARDS LIST */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs font-black text-[#0F172A] px-1">
          <span>Daftar Pesanan ({filteredOrders.length} Ditemukan)</span>
          <span className="text-slate-400 font-medium">Garansi Full Replace Aktif</span>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white border-2 border-dashed border-slate-300 text-center space-y-3">
            <div className="text-3xl">{filterCategory === 'website' ? '🌐' : '🔍'}</div>
            <h3 className="font-fun font-bold text-base text-[#0F172A]">
              {filterCategory === 'website'
                ? 'Belum Ada Histori Order Website'
                : 'Tidak Ada Pesanan yang Cocok'}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {filterCategory === 'website'
                ? 'Kamu belum pernah memesan layanan pembuatan website. Cek katalog website kami untuk mulai order!'
                : 'Pastikan nomor WhatsApp atau ID Pesanan yang kamu ketik sudah benar seperti saat melakukan pembelian.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {filterCategory === 'website' && (
                <a
                  href="/website"
                  className="neo-btn-primary py-2 px-4 text-xs font-fun font-bold shadow-[2px_2px_0px_#74B483] inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Lihat Katalog Website</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFilterCategory('all');
                  setFilterStatus('all');
                }}
                className="neo-btn bg-white hover:bg-slate-50 py-2 px-4 text-xs font-bold text-[#0F172A] shadow-[2px_2px_0px_#1E293B] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tampilkan Semua Pesanan</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const username = order.accountUsername || `custie.${order.id.toLowerCase()}@aiyselle.id`;
              const password = order.accountPassword || `Aiyselle#${order.id.replace(/\D/g, '') || '8821'}`;
              const isNetflix = order.product.toLowerCase().includes('netflix');

              // WhatsApp CS template message for this order
              const waIssueMessage = encodeURIComponent(
                `Halo Admin Aiyselle Store!\nSaya mau tanya perihal pesanan:\n\n*ID Pesanan:* ${order.id}\n*Produk:* ${order.product} (${order.duration})\n*Nama:* ${order.customerName}\n*Nomor WA:* ${order.customerWa}\n\nAda kendala akun, mohon dibantu ya min.`
              );
              const waIssueUrl = `https://wa.me/6285175312601?text=${waIssueMessage}`;

              return (
                <div
                  key={order.id}
                  className="p-5 sm:p-6 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[5px_5px_0px_#1E293B] space-y-4 transition-all hover:border-[#FF6B95]"
                >
                  {/* Top Row: Order ID, Product, Status */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b-2 border-slate-100 gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#74B483] border-2 border-[#1E293B] text-white flex items-center justify-center font-fun font-bold text-lg shadow-[2px_2px_0px_#1E293B] shrink-0">
                        {order.product.charAt(0)}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                            {order.product}
                          </h3>
                          <span className="text-[11px] font-mono font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-300">
                            #{order.id}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                          Paket: {order.duration} • Pemesan: {order.customerName} ({order.customerWa})
                          {order.device && <span className="ml-1 text-slate-600 font-bold">• 📱 {order.device}</span>}
                          {order.location && <span className="ml-1 text-slate-600 font-bold">• 📍 {order.location}</span>}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span
                        className={`text-[11px] font-black px-3 py-1 rounded-full border ${
                          order.status === 'done'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : order.status === 'refunded'
                            ? 'bg-slate-200 text-slate-700 border-slate-400'
                            : 'bg-amber-100 text-amber-800 border-amber-300'
                        }`}
                      >
                        {order.status === 'done'
                          ? '✓ AKTIF & LUNAS'
                          : order.status === 'refunded'
                          ? '💸 DIREFUND'
                          : '● SEDANG DIPROSES'}
                      </span>
                    </div>
                  </div>

                  {/* Middle Info: Amount & Active Warranty */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">
                          Nominal Bayar:
                        </span>
                        <span className="font-fun font-bold text-sm text-[#FF6B95]">
                          Rp {order.amount.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          via {order.paymentMethod}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {order.createdAt.slice(0, 10)}
                      </span>
                    </div>

                    <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-300 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-emerald-800 font-bold block uppercase tracking-wider">
                          Perlindungan Garansi:
                        </span>
                        <span className="font-bold text-xs text-emerald-950 block">
                          Full Replace 100% (Aktif)
                        </span>
                        <span className="text-[10px] text-emerald-700 font-medium">
                          Mencakup screen limit &amp; ganti baru
                        </span>
                      </div>
                      <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    </div>
                  </div>

                  {/* PROOF OF PAYMENT STATUS (IF UPLOADED) */}
                  {order.paymentProofUrl && (
                    <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-300 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-emerald-200 border border-emerald-400 flex items-center justify-center shrink-0 text-emerald-800">
                          <ImageIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-emerald-900 block truncate">
                            ✓ Bukti Pembayaran Manual Telah Diunggah
                          </span>
                          <span className="text-[10px] text-emerald-700">
                            Struk transfer tersimpan di sistem web
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openInvoiceForOrder(order)}
                        className="text-[10px] font-black px-2.5 py-1 rounded-lg bg-white border border-emerald-400 text-emerald-800 hover:bg-emerald-100 cursor-pointer shrink-0"
                      >
                        Lihat di Invoice
                      </button>
                    </div>
                  )}

                  {/* DIGITAL ACCOUNT CREDENTIALS & APP RULES (IF STATUS DONE) */}
                  {order.status === 'done' && (() => {
                    const appRules = getAppRules(order.product, order.duration);
                    const username = order.accountUsername || `custie.${order.id.toLowerCase()}@aiyselle.id`;
                    const password = order.accountPassword || `AiyPass#${order.id.replace(/\D/g, '') || '2026'}`;

                    const isNetflix = order.product.toLowerCase().includes('netflix');
                    const isSemiOrPrivate =
                      order.duration.toLowerCase().includes('private') ||
                      order.duration.toLowerCase().includes('semi') ||
                      order.product.toLowerCase().includes('private') ||
                      order.product.toLowerCase().includes('semi');

                    const defaultPin = isNetflix
                      ? isSemiOrPrivate
                        ? 'PIN Bebas (Bebas Pasang Sendiri ✨)'
                        : 'Profil 2 • PIN: 4821 (Locked - Dilarang Ubah)'
                      : undefined;

                    const profilePin = order.accountProfilePin || defaultPin;

                    return (
                      <div className="space-y-3">
                        {/* Box Kredensial */}
                        <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-50/40 via-white to-emerald-50/40 border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#74B483] space-y-2.5">
                          <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                            <span className="text-xs font-black text-[#0F172A] flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-[#FF6B95]" />
                              <span>Kredensial Akun Digital Kamu:</span>
                            </span>
                            <span className="text-[10px] font-mono text-emerald-700 font-black">Aktif &amp; Siap Pakai</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {/* Email */}
                            <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                              <div className="min-w-0 flex-1 pr-2">
                                <span className="text-[9.5px] font-bold text-slate-400 block uppercase">
                                  Email / User:
                                </span>
                                <span className="font-mono text-xs font-extrabold text-[#0F172A] truncate block select-all">
                                  {username}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy(`${order.id}-user`, username)}
                                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-pink-100 text-slate-700 hover:text-[#FF6B95] text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedKey === `${order.id}-user` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedKey === `${order.id}-user` ? 'Disalin' : 'Salin'}</span>
                              </button>
                            </div>

                            {/* Password */}
                            <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                              <div className="min-w-0 flex-1 pr-2">
                                <span className="text-[9.5px] font-bold text-slate-400 block uppercase">
                                  Password:
                                </span>
                                <span className="font-mono text-xs font-extrabold text-[#FF6B95] truncate block select-all">
                                  {password}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy(`${order.id}-pass`, password)}
                                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-pink-100 text-slate-700 hover:text-[#FF6B95] text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedKey === `${order.id}-pass` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedKey === `${order.id}-pass` ? 'Disalin' : 'Salin'}</span>
                              </button>
                            </div>
                          </div>

                          {profilePin && (
                            <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                              <div className="min-w-0 flex-1 pr-2">
                                <span className="text-[9.5px] font-bold text-slate-400 block uppercase">
                                  Profil &amp; PIN Khusus:
                                </span>
                                <span className="font-mono text-xs font-extrabold text-[#0F172A] truncate block select-all">
                                  {profilePin}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy(`${order.id}-pin`, profilePin)}
                                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedKey === `${order.id}-pin` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedKey === `${order.id}-pin` ? 'Disalin' : 'Salin'}</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {/* SNK & ATURAN PAKAI KHUSUS APLIKASI (FORMAT TERPADU) */}
                        <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/80 border border-amber-300 text-xs space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-amber-200">
                            <div className="flex items-center gap-1.5 font-bold text-amber-900">
                              <FileText className="w-3.5 h-3.5 text-amber-700" />
                              <span>S&amp;K Khusus: {appRules.appName}</span>
                            </div>
                            <span className="text-[9px] font-black px-2 py-0.2 rounded-full bg-amber-200 text-amber-900">
                              {appRules.badge}
                            </span>
                          </div>

                          {appRules.durationStandard && (
                            <p className="text-[10.5px] font-bold text-amber-950 bg-white/80 p-1.5 rounded-lg border border-amber-200">
                              ⏳ <strong>Standar Durasi:</strong> {appRules.durationStandard}
                            </p>
                          )}

                          <div className="space-y-1">
                            <strong className="text-[10px] font-black text-amber-900 uppercase tracking-wider block">
                              Aturan Penggunaan:
                            </strong>
                            {appRules.rules.map((rule, idx) => (
                              <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-800 leading-snug">
                                <span className="text-amber-600 font-bold">•</span>
                                <span>{rule}</span>
                              </div>
                            ))}
                          </div>

                          {appRules.restrictions.length > 0 && (
                            <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 space-y-0.5 text-[10.5px] text-rose-900">
                              <strong className="text-rose-800 block">⛔ Larangan Keras:</strong>
                              {appRules.restrictions.map((res, idx) => (
                                <p key={idx}>• {res}</p>
                              ))}
                            </div>
                          )}

                          {appRules.solutions && (
                            <div className="p-2 rounded-xl bg-sky-50 border border-sky-200 space-y-1 text-[10.5px] text-sky-950">
                              <strong className="text-sky-900 block">💡 {appRules.solutions.issue}</strong>
                              {appRules.solutions.steps.map((st, i) => (
                                <p key={i}>• {st}</p>
                              ))}
                              {appRules.solutions.link && (
                                <a
                                  href={appRules.solutions.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sky-700 underline font-bold block pt-0.5"
                                >
                                  🔗 Buka Tautan Resmi
                                </a>
                              )}
                            </div>
                          )}

                          <div className="pt-1 border-t border-amber-200 text-[10.5px] text-amber-900/90 space-y-0.5">
                            <p>🛡️ <strong>Garansi:</strong> {appRules.warranty.coverage}</p>
                            {appRules.penalty && (
                              <p className="text-rose-700 font-bold">⚠️ <strong>Sanksi:</strong> {appRules.penalty}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {order.status !== 'done' && order.status !== 'refunded' && (
                    <div className="p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-300 text-xs text-amber-950 space-y-2 shadow-xs">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                        </span>
                        <h4 className="font-fun font-bold text-xs text-amber-900">
                          🧸 kindly wait 5–10 mins! Akun &amp; S&amp;K Diberikan Lewat Web / WhatsApp
                        </h4>
                      </div>
                      <p className="text-[11px] text-amber-800 font-medium leading-relaxed">
                        Pembayaran kamu menggunakan <strong>Transfer Manual QRIS / DANA</strong>. Jika sudah transfer, silakan klik tombol <strong>Buka Invoice</strong> untuk upload bukti atau kirim langsung ke WhatsApp admin. Akun akan diberikan langsung di web ini atau via WhatsApp kamu.
                      </p>
                    </div>
                  )}

                  {order.status === 'done' && (() => {
                    const existingReview = testimonials.find((t) => t.orderId === order.id);
                    const isReviewing = reviewingOrderId === order.id;

                    if (existingReview) {
                      return (
                        <div className="p-3 rounded-2xl bg-pink-50/70 border border-pink-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-black text-[#FF6B95]">
                                {'★'.repeat(existingReview.rating)}{'☆'.repeat(5 - existingReview.rating)}
                              </span>
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                                Testimoni Tampil di Beranda ✓
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-700 font-medium italic truncate">
                              &ldquo;{existingReview.comment}&rdquo;
                            </p>
                          </div>
                        </div>
                      );
                    }

                    if (isReviewing) {
                      return (
                        <div className="p-3.5 rounded-2xl bg-pink-50/80 border-2 border-[#FF6B95] space-y-2.5 animate-in fade-in">
                          <div className="flex items-center justify-between">
                            <span className="font-fun font-bold text-xs text-[#0F172A]">
                              ⭐ Tulis Testimoni untuk {order.product}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setReviewingOrderId(null);
                                setReviewComment('');
                              }}
                              className="text-[11px] font-bold text-slate-500 hover:text-[#0F172A] cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>

                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="p-1 cursor-pointer transition-transform hover:scale-110"
                                aria-label={`Beri ${star} bintang`}
                              >
                                <Star
                                  className={`w-5 h-5 ${
                                    star <= reviewRating
                                      ? 'text-amber-400 fill-amber-400'
                                      : 'text-slate-300'
                                  }`}
                                />
                              </button>
                            ))}
                            <span className="text-[11px] font-bold text-slate-600 ml-1.5">
                              ({reviewRating}/5)
                            </span>
                          </div>

                          <textarea
                            rows={2}
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder="Ceritakan pengalaman belanjamu (misal: proses cepat 5 menit, admin ramah, akun lancar jaya)..."
                            className="w-full px-3 py-2 rounded-xl border border-pink-300 bg-white text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                          />

                          <button
                            type="button"
                            onClick={() => {
                              if (!reviewComment.trim()) {
                                alert('Mohon isi ulasan singkat terlebih dahulu ya kak!');
                                return;
                              }
                              addTestimonial({
                                orderId: order.id,
                                customerName: customerName || order.customerName,
                                product: order.product,
                                rating: reviewRating,
                                comment: reviewComment,
                              });
                              setReviewingOrderId(null);
                              setReviewComment('');
                              setReviewRating(5);
                            }}
                            className="neo-btn-primary py-2 px-4 text-xs font-fun font-bold cursor-pointer shadow-[2px_2px_0px_#74B483]"
                          >
                            ✨ Kirim Testimoni ke Beranda
                          </button>
                        </div>
                      );
                    }

                    return (
                      <div className="flex items-center justify-between p-2.5 rounded-2xl bg-pink-50/50 border border-pink-200">
                        <span className="text-[11px] font-bold text-slate-700">
                          💖 Puas dengan pesananmu? Yuk kasih rating &amp; testimoni!
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setReviewingOrderId(order.id);
                            setReviewRating(5);
                            setReviewComment('');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#FF6B95] hover:bg-rose-500 text-white text-[11px] font-black cursor-pointer shrink-0 transition-colors"
                        >
                          ⭐ Beri Ulasan
                        </button>
                      </div>
                    );
                  })()}

                  {/* BOTTOM ACTION BUTTONS */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleClaimWarranty(order)}
                      className="neo-btn text-xs py-2 px-3.5 bg-rose-50 hover:bg-rose-100 border-[#1E293B] text-[#BE123C] font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#74B483]"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Ajukan Klaim / Ganti Akun Baru</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openInvoiceForOrder(order)}
                        className="neo-btn text-xs py-2 px-3 bg-white hover:bg-slate-50 border-[#1E293B] text-[#0F172A] flex items-center gap-1 cursor-pointer shadow-[2px_2px_0px_#1E293B]"
                      >
                        <QrCode className="w-3.5 h-3.5 text-[#FF6B95]" />
                        <span>Buka Invoice</span>
                      </button>

                      <a
                        href={waIssueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neo-btn text-xs py-2 px-3 bg-[#74B483] hover:bg-[#3D6E4A] text-white border-[#1E293B] flex items-center gap-1 cursor-pointer shadow-[2px_2px_0px_#1E293B]"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Chat CS</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

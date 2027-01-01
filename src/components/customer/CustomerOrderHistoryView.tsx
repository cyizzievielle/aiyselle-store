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
  QrCode,
  Sparkles,
  ShoppingBag,
  RotateCcw,
  FileText,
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

  React.useEffect(() => {
    if (customerPhone && !searchQuery) {
      setSearchQuery(customerPhone);
    }
  }, [customerPhone, searchQuery]);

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
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleClaimWarranty = (order: Order) => {
    setWarrantyPreselectedOrderId(order.id);
    setViewMode('warranty');
  };

  return (
    <div className="space-y-4 pb-24 max-w-4xl mx-auto">
      {/* 1. COMPACT HEADER & PROFILE STRIP */}
      <section className="p-4 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_20px_rgba(255,107,149,0.08)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white leading-tight">
              📜 Riwayat &amp; Akun Kamu
            </h1>
            <p className="text-[11px] text-slate-500 font-medium">
              Salin akun, buka invoice, atau klaim garansi
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('warranty')}
              className="px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-[#2D6A4F] border border-emerald-200 text-[11px] font-bold cursor-pointer"
            >
              🛡️ Garansi
            </button>
            <button
              type="button"
              onClick={() => setViewMode('storefront')}
              className="px-3 py-1.5 rounded-full bg-[#FF6B95] hover:bg-[#E11D48] text-white text-[11px] font-bold cursor-pointer"
            >
              🛍️ Katalog
            </button>
          </div>
        </div>

        {/* Compact Profile / Login Strip */}
        {isLoggedIn ? (
          <div className="p-2.5 px-3 rounded-2xl bg-pink-50/60 dark:bg-slate-800/70 border border-pink-100 dark:border-slate-700 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF6B95] to-[#8FD9B6] flex items-center justify-center overflow-hidden shrink-0">
                {customerAvatar && (customerAvatar.startsWith('data:image') || customerAvatar.startsWith('http')) ? (
                  <img src={customerAvatar} alt="Profil" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-lg">{customerAvatar || '🌸'}</span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-fun font-bold text-xs sm:text-sm text-[#0F172A] dark:text-white truncate">
                    {customerName}
                  </span>
                  {customerWaVerified && (
                    <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-700">
                      ✓
                    </span>
                  )}
                </div>
                <span className="text-[10.5px] text-slate-500 font-mono block truncate">
                  {customerPhone || '-'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={openProfileModal}
              className="px-3 py-1.5 rounded-full bg-white hover:bg-pink-50 border border-pink-200 text-[#FF6B95] text-[11px] font-bold cursor-pointer shrink-0"
            >
              ✏️ Profil
            </button>
          </div>
        ) : (
          <div className="p-2.5 px-3.5 rounded-2xl bg-pink-50/60 dark:bg-slate-800/70 border border-pink-100 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
              👋 Masuk pakai nomor WA biar riwayat otomatis muncul
            </span>
            <button
              type="button"
              onClick={() => openOtpModal()}
              className="px-3 py-1.5 rounded-full bg-[#FF6B95] text-white text-[11px] font-bold cursor-pointer shrink-0"
            >
              Masuk
            </button>
          </div>
        )}
      </section>

      {/* 2. SEARCH & FILTER PILLS */}
      <section className="p-3.5 sm:p-4 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/80 dark:border-slate-700 shadow-[0_4px_16px_rgba(255,107,149,0.06)] space-y-2.5">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#FF6B95] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari No. WA, ID (ORD-001), atau nama app..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2 rounded-2xl border border-pink-200 text-xs font-semibold bg-pink-50/30 dark:bg-slate-800 focus:outline-none focus:border-[#FF6B95]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 hover:text-[#FF6B95] cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {customerPhone && searchQuery !== customerPhone && (
            <button
              type="button"
              onClick={() => setSearchQuery(customerPhone)}
              className="px-3 py-2 rounded-2xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-[11px] font-bold text-[#FF6B95] cursor-pointer shrink-0"
            >
              📱 Pesanan Saya
            </button>
          )}
        </div>

        {/* Combined Slim Filter Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'app', label: '📱 Akun' },
            { id: 'website', label: '🌐 Website' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id as 'all' | 'app' | 'website')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer shrink-0 ${
                filterCategory === cat.id
                  ? 'bg-[#FF6B95] text-white'
                  : 'bg-pink-50/70 text-[#0F172A] hover:bg-pink-100'
              }`}
            >
              {cat.label}
            </button>
          ))}

          <span className="text-slate-300 mx-0.5">|</span>

          {[
            { id: 'all', label: 'All Status' },
            { id: 'done', label: '✓ Aktif' },
            { id: 'pending', label: '⏳ Proses' },
            { id: 'refunded', label: '💸 Refund' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer shrink-0 ${
                filterStatus === tab.id
                  ? 'bg-[#8FD9B6] text-[#0F172A]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. ORDER CARDS LIST */}
      <section className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
          <span>{filteredOrders.length} Pesanan</span>
          <span className="text-[#5CA984]">🛡️ Garansi Aktif</span>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white/95 border border-dashed border-pink-200 text-center space-y-3">
            <div className="text-3xl">{filterCategory === 'website' ? '🌐' : '🔍'}</div>
            <h3 className="font-fun font-bold text-sm text-[#0F172A]">
              {filterCategory === 'website' ? 'Belum ada order website' : 'Pesanan tidak ditemukan'}
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {filterCategory === 'website' && (
                <a
                  href="/order-website"
                  className="px-4 py-2 rounded-full bg-[#FF6B95] text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order Website</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFilterCategory('all');
                  setFilterStatus('all');
                }}
                className="px-4 py-2 rounded-full bg-pink-50 text-[#FF6B95] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filter</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredOrders.map((order) => {
              const isNetflix = order.product.toLowerCase().includes('netflix');
              const waIssueMessage = encodeURIComponent(
                `Halo Admin Aiyselle Store!\nSaya mau tanya pesanan:\n*ID:* ${order.id}\n*Produk:* ${order.product} (${order.duration})\n*Nama:* ${order.customerName}`
              );
              const waIssueUrl = `https://wa.me/6285175312601?text=${waIssueMessage}`;

              return (
                <div
                  key={order.id}
                  className="p-4 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.07)] space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-pink-100/80">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#8FD9B6] text-white flex items-center justify-center font-fun font-bold text-base shrink-0">
                          {order.product.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="font-fun font-bold text-sm text-[#0F172A] dark:text-white truncate">
                              {order.product}
                            </h3>
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600">
                              #{order.id}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 font-medium truncate">
                            {order.duration} • Rp {order.amount.toLocaleString('id-ID')} • {order.createdAt.slice(0, 10)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          order.status === 'done'
                            ? 'bg-emerald-100 text-emerald-700'
                            : order.status === 'refunded'
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.status === 'done'
                          ? '✓ Aktif'
                          : order.status === 'refunded'
                          ? '💸 Refund'
                          : '⏳ Proses'}
                      </span>
                    </div>

                    {/* Credentials if Done */}
                    {order.status === 'done' && (() => {
                      const appRules = getAppRules(order.product, order.duration);
                      const username = order.accountUsername || `custie.${order.id.toLowerCase()}@aiyselle.id`;
                      const password = order.accountPassword || `AiyPass#${order.id.replace(/\D/g, '') || '2026'}`;
                      const isSemiOrPrivate =
                        order.duration.toLowerCase().includes('private') ||
                        order.duration.toLowerCase().includes('semi') ||
                        order.product.toLowerCase().includes('private') ||
                        order.product.toLowerCase().includes('semi');

                      const defaultPin = isNetflix
                        ? isSemiOrPrivate
                          ? 'PIN Bebas ✨'
                          : 'Profil 2 • PIN: 4821 (Locked)'
                        : undefined;
                      const profilePin = order.accountProfilePin || defaultPin;

                      return (
                        <div className="space-y-2">
                          <div className="p-2.5 rounded-2xl bg-pink-50/50 border border-pink-100 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-bold text-[#0F172A] truncate">
                                👤 {username}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(`${order.id}-user`, username)}
                                className="px-2 py-0.5 rounded-full bg-white border border-pink-200 text-[#FF6B95] text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                {copiedKey === `${order.id}-user` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedKey === `${order.id}-user` ? 'Ok' : 'Salin'}</span>
                              </button>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-bold text-[#FF6B95] truncate">
                                🔑 {password}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(`${order.id}-pass`, password)}
                                className="px-2 py-0.5 rounded-full bg-white border border-pink-200 text-[#FF6B95] text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                {copiedKey === `${order.id}-pass` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedKey === `${order.id}-pass` ? 'Ok' : 'Salin'}</span>
                              </button>
                            </div>

                            {profilePin && (
                              <div className="text-[10.5px] font-bold text-slate-600 pt-0.5">
                                🔒 {profilePin}
                              </div>
                            )}
                          </div>

                          {/* Collapsible S&K Khusus (Closed by default) */}
                          <details className="rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] overflow-hidden">
                            <summary className="px-3 py-1.5 flex items-center justify-between cursor-pointer font-bold text-amber-900 select-none">
                              <span className="flex items-center gap-1.5">
                                <FileText className="w-3.5 h-3.5 text-amber-700" />
                                <span>S&amp;K {appRules.appName}</span>
                              </span>
                              <span className="text-[10px]">Baca ▾</span>
                            </summary>
                            <div className="px-3 pb-2.5 pt-1 space-y-1 border-t border-amber-200/60 text-slate-700">
                              {appRules.rules.slice(0, 3).map((r, i) => (
                                <p key={i}>• {r}</p>
                              ))}
                              {appRules.restrictions.slice(0, 2).map((res, i) => (
                                <p key={`res-${i}`} className="text-rose-700 font-semibold">⛔ {res}</p>
                              ))}
                            </div>
                          </details>
                        </div>
                      );
                    })()}

                    {/* Pending Notice */}
                    {order.status !== 'done' && order.status !== 'refunded' && (
                      <div className="p-2.5 px-3 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center justify-between gap-2 text-[11px] text-amber-900">
                        <span className="font-semibold">⏳ Proses 5–10 mnt • Akun dikirim via Web/WA</span>
                        {!order.paymentProofUrl && (
                          <button
                            type="button"
                            onClick={() => openInvoiceForOrder(order)}
                            className="px-2.5 py-1 rounded-full bg-white border border-amber-300 text-amber-800 font-bold text-[10px] cursor-pointer shrink-0"
                          >
                            Upload Bukti
                          </button>
                        )}
                      </div>
                    )}

                    {/* Review Section if Done */}
                    {order.status === 'done' && (() => {
                      const existingReview = testimonials.find((t) => t.orderId === order.id);
                      const isReviewing = reviewingOrderId === order.id;

                      if (existingReview) {
                        return (
                          <div className="px-3 py-2 rounded-xl bg-pink-50/50 text-[11px] flex items-center justify-between gap-2">
                            <span className="text-slate-600 italic truncate">&ldquo;{existingReview.comment}&rdquo;</span>
                            <span className="text-amber-500 font-bold shrink-0">{'★'.repeat(existingReview.rating)}</span>
                          </div>
                        );
                      }

                      if (isReviewing) {
                        return (
                          <div className="p-3 rounded-2xl bg-pink-50/70 border border-pink-200 space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    type="button"
                                    onClick={() => setReviewRating(star)}
                                    className="cursor-pointer"
                                  >
                                    <Star
                                      className={`w-4 h-4 ${
                                        star <= reviewRating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                                      }`}
                                    />
                                  </button>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => setReviewingOrderId(null)}
                                className="text-[10.5px] font-bold text-slate-500 cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                            <input
                              type="text"
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              placeholder="Tulis ulasan singkat..."
                              className="w-full px-3 py-1.5 rounded-xl border border-pink-200 bg-white text-xs outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!reviewComment.trim()) return;
                                addTestimonial({
                                  orderId: order.id,
                                  customerName: customerName || order.customerName,
                                  product: order.product,
                                  rating: reviewRating,
                                  comment: reviewComment,
                                });
                                setReviewingOrderId(null);
                                setReviewComment('');
                              }}
                              className="px-3 py-1.5 rounded-full bg-[#FF6B95] text-white text-[11px] font-bold cursor-pointer"
                            >
                              Kirim Ulasan ✨
                            </button>
                          </div>
                        );
                      }

                      return null;
                    })()}
                  </div>

                  {/* Compact Bottom Action Pills */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-pink-100/80">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleClaimWarranty(order)}
                        className="px-2.5 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-[#E11D48] text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <ShieldCheck className="w-3 h-3" />
                        <span>Garansi</span>
                      </button>

                      {order.status === 'done' &&
                        !testimonials.some((t) => t.orderId === order.id) &&
                        reviewingOrderId !== order.id && (
                          <button
                            type="button"
                            onClick={() => {
                              setReviewingOrderId(order.id);
                              setReviewRating(5);
                              setReviewComment('');
                            }}
                            className="px-2.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-700 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Star className="w-3 h-3" />
                            <span>Ulasan</span>
                          </button>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openInvoiceForOrder(order)}
                        className="px-2.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <QrCode className="w-3 h-3 text-[#FF6B95]" />
                        <span>Invoice</span>
                      </button>

                      <a
                        href={waIssueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-full bg-[#74B483] hover:bg-[#5CA984] text-white text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3 h-3" />
                        <span>CS</span>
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

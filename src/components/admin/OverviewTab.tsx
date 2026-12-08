'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import {
  TrendingUp,
  ShoppingCart,
  ShieldAlert,
  Radio,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function OverviewTab() {
  const {
    orders,
    warranties,
    tweets,
    transactions,
    setAdminTab,
    openQuickReply,
  } = useAppStore();

  const totalRevenue = transactions
    .filter((t) => t.type === 'income' && t.status === 'success')
    .reduce((sum, t) => sum + t.amount, 0);

  const activeOrdersCount = orders.filter(
    (o) => o.status === 'new' || o.status === 'processing'
  ).length;

  const openWarrantiesCount = warranties.filter(
    (w) => w.status === 'open' || w.status === 'processing'
  ).length;

  const todayTweets = tweets.filter((t) => t.status === 'new').length;

  const recentOrders = orders.slice(0, 4);
  const recentLeads = tweets.slice(0, 3);

  return (
    <div className="space-y-6 text-[#1B365D]">
      {/* Bento Grid Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Revenue */}
        <div className="neo-card-flat p-5 bg-yellow-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-slate-500 lowercase-aesthetic">
              total omzet toko
            </span>
            <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#1B365D] text-[#E11D48] flex items-center justify-center font-bold">
              💰
            </div>
          </div>
          <div className="text-2xl font-black text-[#1B365D] tracking-tight">
            Rp {totalRevenue.toLocaleString('id-ID')}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] font-black text-emerald-700">
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
            <span>+18.4% bulan ini</span>
          </div>
        </div>

        {/* Metric 2: Pesanan Aktif */}
        <div className="neo-card-flat p-5 bg-rose-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-slate-500 lowercase-aesthetic">
              pesanan aktif
            </span>
            <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#1B365D] text-[#1B365D] flex items-center justify-center font-bold">
              📦
            </div>
          </div>
          <div className="text-2xl font-black text-[#E11D48] tracking-tight">
            {activeOrdersCount} Pesanan
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] font-black text-[#1B365D]">
            <span>Perlu dikirim akun</span>
          </div>
        </div>

        {/* Metric 3: Tiket Garansi */}
        <div className="neo-card-flat p-5 bg-amber-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-slate-500 lowercase-aesthetic">
              tiket garansi
            </span>
            <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#1B365D] text-amber-600 flex items-center justify-center font-bold">
              🛡️
            </div>
          </div>
          <div className="text-2xl font-black text-[#1B365D] tracking-tight">
            {openWarrantiesCount} Klaim
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] font-black text-amber-700">
            <span>{openWarrantiesCount > 0 ? 'Menunggu tindakan' : 'Semua beres ✓'}</span>
          </div>
        </div>

        {/* Metric 4: Lead X Hari Ini */}
        <div className="neo-card-flat p-5 bg-sky-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-slate-500 lowercase-aesthetic">
              lead x hari ini
            </span>
            <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#1B365D] text-[#0284C7] flex items-center justify-center font-bold">
              📡
            </div>
          </div>
          <div className="text-2xl font-black text-[#0284C7] tracking-tight">
            {todayTweets} Tweet Baru
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] font-black text-[#0284C7]">
            <span>Siap di-reply pricelist</span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Orders & X Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Orders Card */}
        <div className="neo-card-flat p-5 space-y-4 bg-white">
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#1B365D]">
            <div className="flex items-center gap-2">
              <span className="text-xl">🛍️</span>
              <h3 className="font-fun font-bold text-base text-[#1B365D]">
                Pesanan Masuk Terbaru
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setAdminTab('orders')}
              className="text-xs font-black text-[#E11D48] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Kelola Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {recentOrders.length === 0 ? (
              <div className="p-6 text-center rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-xs text-slate-400 font-bold">
                Belum ada pesanan aktif. Pesanan baru akan tampil di sini secara otomatis 🌸
              </div>
            ) : (
              recentOrders.map((o) => (
                <div
                  key={o.id}
                  className="p-3 rounded-2xl bg-slate-50 border-2 border-[#1B365D] flex items-center justify-between text-xs hover:bg-yellow-50 transition-all shadow-[2px_2px_0px_#1B365D]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-[#1B365D]">{o.product}</span>
                      <span className="text-[10px] text-slate-500 font-bold">({o.duration})</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-bold mt-0.5">
                      {o.customerName} • {o.customerWa}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono font-black text-[#E11D48]">
                      Rp {o.amount.toLocaleString('id-ID')}
                    </div>
                    <span
                      className={`inline-block mt-0.5 text-[10px] font-black px-2 py-0.5 rounded-full border border-[#1B365D] ${
                        o.status === 'new'
                          ? 'bg-rose-100 text-[#E11D48]'
                          : o.status === 'processing'
                          ? 'bg-amber-100 text-amber-800'
                          : o.status === 'done'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {o.status === 'new'
                        ? 'Baru'
                        : o.status === 'processing'
                        ? 'Proses'
                        : o.status === 'done'
                        ? 'Selesai'
                        : 'Refund'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Real-Time X Lead Radar Feed */}
        <div className="neo-card-flat p-5 space-y-4 bg-white">
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#1B365D]">
            <div className="flex items-center gap-2">
              <span className="text-xl">𝕏</span>
              <h3 className="font-fun font-bold text-base text-[#1B365D]">
                Peluang X (Tweet Masuk)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setAdminTab('x-leads')}
              className="text-xs font-black text-[#0284C7] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Buka Radar X</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentLeads.map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-2xl bg-slate-50 border-2 border-[#1B365D] space-y-2 hover:bg-yellow-50 transition-all shadow-[2px_2px_0px_#1B365D] text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-white border border-[#1B365D] flex items-center justify-center text-sm shadow-xs">
                      {t.avatar}
                    </span>
                    <div>
                      <span className="font-black text-[#1B365D]">{t.displayName}</span>
                      <span className="text-[10px] text-slate-400 ml-1">@{t.username}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-[#1B365D] bg-yellow-100 px-2 py-0.5 rounded-full border border-[#1B365D]">
                    {t.product}
                  </span>
                </div>

                <p className="text-slate-800 line-clamp-2 italic font-medium">
                  "{t.text}"
                </p>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex gap-1 flex-wrap">
                    {t.matchedKeywords.map((kw) => (
                      <span key={kw} className="keyword-highlight text-[10px]">
                        {kw}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuickReply(t)}
                    className="neo-btn-primary py-1 px-3 text-[11px] cursor-pointer"
                  >
                    Balas di 𝕏
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

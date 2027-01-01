'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import {
  BagCuteIcon,
  BoxCuteIcon,
  CoinCuteIcon,
  GlobeCuteIcon,
  MusicCuteIcon,
  ShieldCuteIcon,
  SparkleIcon,
  TicketCuteIcon,
} from '@/components/ui/CustomIcons';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function OverviewTab() {
  const {
    orders,
    warranties,
    transactions,
    setAdminTab,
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

  const recentOrders = orders.slice(0, 6);

  return (
    <div className="space-y-4 text-[#0F172A] dark:text-slate-100">
      {/* Designer Bento Grid Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
        {/* Metric 1: Total Revenue */}
        <button
          type="button"
          onClick={() => setAdminTab('finance')}
          className="col-span-2 sm:col-span-1 text-left p-4 rounded-3xl bg-gradient-to-br from-[#FEF9C3]/80 via-white to-[#FFF1F5]/70 dark:from-slate-900 dark:to-slate-800 border border-amber-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(251,191,36,0.1)] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500">Omzet Toko</span>
            <span className="w-8 h-8 rounded-2xl bg-amber-100/80 border border-amber-200 flex items-center justify-center">
              <CoinCuteIcon className="w-4 h-4" />
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-fun font-bold text-[#0F172A] dark:text-white tracking-tight">
            Rp {totalRevenue.toLocaleString('id-ID')}
          </div>
          <div className="flex items-center gap-1 mt-1 text-[10.5px] font-bold text-[#5CA984]">
            <ArrowUpRight className="w-3 h-3" />
            <span>Lihat laporan</span>
          </div>
        </button>

        {/* Metric 2: Pesanan Aktif */}
        <button
          type="button"
          onClick={() => setAdminTab('orders')}
          className="text-left p-4 rounded-3xl bg-gradient-to-br from-[#FFF1F5] via-white to-[#FCE7F3]/60 dark:from-slate-900 dark:to-slate-800 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.1)] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500">Order Aktif</span>
            <span className="w-8 h-8 rounded-2xl bg-pink-100/80 border border-pink-200 flex items-center justify-center">
              <BoxCuteIcon className="w-4 h-4" />
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-fun font-bold text-[#FF6B95] tracking-tight">
            {activeOrdersCount}
          </div>
          <div className="mt-1 text-[10.5px] font-bold text-slate-500">
            {activeOrdersCount > 0 ? 'Perlu diproses' : 'Terkirim ✓'}
          </div>
        </button>

        {/* Metric 3: Tiket Garansi */}
        <button
          type="button"
          onClick={() => setAdminTab('warranty')}
          className="text-left p-4 rounded-3xl bg-gradient-to-br from-[#ECFDF5] via-white to-[#DCFCE7]/60 dark:from-slate-900 dark:to-slate-800 border border-emerald-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(116,180,131,0.1)] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500">Garansi</span>
            <span className="w-8 h-8 rounded-2xl bg-emerald-100/80 border border-emerald-200 flex items-center justify-center">
              <ShieldCuteIcon className="w-4 h-4" />
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-fun font-bold text-[#2D6A4F] dark:text-white tracking-tight">
            {openWarrantiesCount}
          </div>
          <div className="mt-1 text-[10.5px] font-bold text-[#5CA984]">
            {openWarrantiesCount > 0 ? 'Cek klaim' : 'Semua aman ✓'}
          </div>
        </button>
      </div>

      {/* Quick Actions Bar with Custom Pastel Icons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={() => setAdminTab('orders')}
          className="p-3 rounded-2xl bg-white/95 dark:bg-slate-900 border border-pink-200/80 dark:border-slate-700 hover:border-[#FF6B95] hover:-translate-y-0.5 text-xs font-fun font-bold flex items-center gap-2.5 cursor-pointer transition-all shadow-[0_4px_12px_rgba(255,107,149,0.06)]"
        >
          <span className="w-7 h-7 rounded-xl bg-pink-50 flex items-center justify-center shrink-0">
            <BagCuteIcon className="w-4 h-4" />
          </span>
          <span className="truncate">Kelola Pesanan</span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('website-orders')}
          className="p-3 rounded-2xl bg-white/95 dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700 hover:border-[#5CA984] hover:-translate-y-0.5 text-xs font-fun font-bold flex items-center gap-2.5 cursor-pointer transition-all shadow-[0_4px_12px_rgba(116,180,131,0.06)]"
        >
          <span className="w-7 h-7 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
            <GlobeCuteIcon className="w-4 h-4" />
          </span>
          <span className="truncate">Order Website</span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('vouchers')}
          className="p-3 rounded-2xl bg-white/95 dark:bg-slate-900 border border-amber-200/80 dark:border-slate-700 hover:border-amber-400 hover:-translate-y-0.5 text-xs font-fun font-bold flex items-center gap-2.5 cursor-pointer transition-all shadow-[0_4px_12px_rgba(251,191,36,0.06)]"
        >
          <span className="w-7 h-7 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <TicketCuteIcon className="w-4 h-4" />
          </span>
          <span className="truncate">Voucher Promo</span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('music')}
          className="p-3 rounded-2xl bg-white/95 dark:bg-slate-900 border border-pink-200/80 dark:border-slate-700 hover:border-[#FF6B95] hover:-translate-y-0.5 text-xs font-fun font-bold flex items-center gap-2.5 cursor-pointer transition-all shadow-[0_4px_12px_rgba(255,107,149,0.06)]"
        >
          <span className="w-7 h-7 rounded-xl bg-pink-50 flex items-center justify-center shrink-0">
            <MusicCuteIcon className="w-4 h-4" />
          </span>
          <span className="truncate">Musik Toko</span>
        </button>
      </div>

      {/* Recent Orders */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_20px_rgba(255,107,149,0.08)] space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-pink-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BagCuteIcon className="w-4 h-4" />
            <h3 className="font-fun font-bold text-sm sm:text-base">
              Pesanan Terbaru
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setAdminTab('orders')}
            className="text-xs font-bold text-[#FF6B95] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {recentOrders.length === 0 ? (
            <div className="p-6 text-center rounded-2xl bg-pink-50/40 border border-dashed border-pink-200 text-xs text-slate-400 font-bold flex items-center justify-center gap-1.5">
              <SparkleIcon className="w-3.5 h-3.5" />
              <span>Belum ada pesanan masuk</span>
            </div>
          ) : (
            recentOrders.map((o) => (
              <div
                key={o.id}
                className="p-3 rounded-2xl bg-pink-50/30 dark:bg-slate-800/60 border border-pink-100 dark:border-slate-700 flex items-center justify-between text-xs hover:bg-pink-50/80 transition-all"
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-[#0F172A] dark:text-white truncate">{o.product}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">({o.duration})</span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium mt-0.5 truncate">
                    {o.customerName} • {o.customerWa}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-mono font-bold text-[#FF6B95]">
                    Rp {o.amount.toLocaleString('id-ID')}
                  </div>
                  <span
                    className={`inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      o.status === 'new'
                        ? 'bg-rose-100 text-[#E11D48]'
                        : o.status === 'processing'
                        ? 'bg-amber-100 text-amber-800'
                        : o.status === 'done'
                        ? 'bg-emerald-100 text-emerald-700'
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
    </div>
  );
}

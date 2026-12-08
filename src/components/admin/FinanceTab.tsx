'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { MONTHLY_REVENUE, PRODUCT_SALES } from '@/lib/mock-data';
import {
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  DollarSign,
  Download,
  Filter,
  PieChart as PieIcon,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts';

export default function FinanceTab() {
  const { transactions } = useAppStore();
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalIncome - totalExpense;

  const filteredTransactions = transactions.filter((t) => {
    if (typeFilter === 'all') return true;
    return t.type === typeFilter;
  });

  return (
    <div className="space-y-6">
      {/* Financial Summary Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 bg-gradient-to-br from-white via-emerald-50/40 to-white">
          <div className="flex items-center justify-between text-gray-500 mb-2">
            <span className="text-xs font-bold lowercase-aesthetic">total pemasukan</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-700">
            Rp {totalIncome.toLocaleString('id-ID')}
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 inline-block">
            Dari pesanan aktif &amp; perpanjangan
          </span>
        </div>

        <div className="glass-card p-5 bg-gradient-to-br from-white via-rose-50/40 to-white">
          <div className="flex items-center justify-between text-gray-500 mb-2">
            <span className="text-xs font-bold lowercase-aesthetic">total pengeluaran</span>
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-700">
            Rp {totalExpense.toLocaleString('id-ID')}
          </div>
          <span className="text-[11px] text-rose-600 font-semibold mt-1 inline-block">
            Restock akun bulk &amp; refund customer
          </span>
        </div>

        <div className="glass-card p-5 bg-gradient-to-br from-white via-purple-50/40 to-white">
          <div className="flex items-center justify-between text-gray-500 mb-2">
            <span className="text-xs font-bold lowercase-aesthetic">keuntungan bersih (net)</span>
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-700">
            Rp {netProfit.toLocaleString('id-ID')}
          </div>
          <span className="text-[11px] text-purple-600 font-semibold mt-1 inline-block">
            Margin keuntungan bersih 88.5%
          </span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Revenue Trend Area Chart */}
        <div className="glass-panel p-5 lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-gray-900">
                Tren Pendapatan Bulanan (2026)
              </h3>
              <p className="text-[11px] text-gray-400 lowercase-aesthetic">
                pertumbuhan omzet 6 bulan terakhir
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Naik 35% YoY
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_REVENUE}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EC4899" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#EC4899" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6B7280' }} />
                <YAxis
                  tick={{ fontSize: 10, fill: '#6B7280' }}
                  tickFormatter={(val) => `${(val / 1000000).toFixed(1)}jt`}
                />
                <Tooltip
                  formatter={(value: any) => [`Rp ${Number(value).toLocaleString('id-ID')}`, 'Omzet']}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #F3E8FF',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    fontSize: 11,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#EC4899"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#revenueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Sales Share */}
        <div className="glass-panel p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-gray-900">
              Distribusi Penjualan
            </h3>
            <span className="text-[10px] text-gray-400 lowercase-aesthetic">unit terjual</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PRODUCT_SALES} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#6B7280' }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#374151' }} width={75} />
                <Tooltip
                  formatter={(val: any) => [`${val} Akun`, 'Terjual']}
                  contentStyle={{
                    borderRadius: 12,
                    fontSize: 11,
                  }}
                />
                <Bar dataKey="sales" radius={[0, 8, 8, 0]}>
                  {PRODUCT_SALES.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Mutation Ledger Table */}
      <div className="glass-panel overflow-hidden space-y-3 p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <h3 className="font-extrabold text-sm text-gray-900">
              Laporan Mutasi &amp; Riwayat Transaksi
            </h3>
            <p className="text-[11px] text-gray-400 lowercase-aesthetic">
              pembukuan kas masuk dan kas keluar
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                typeFilter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/80 text-gray-600 border border-gray-200'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setTypeFilter('income')}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                typeFilter === 'income'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white/80 text-gray-600 border border-gray-200'
              }`}
            >
              Masuk
            </button>
            <button
              onClick={() => setTypeFilter('expense')}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                typeFilter === 'expense'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white/80 text-gray-600 border border-gray-200'
              }`}
            >
              Keluar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/60 text-gray-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="px-4 py-2.5">ID &amp; Tanggal</th>
                <th className="px-4 py-2.5">Keterangan Transaksi</th>
                <th className="px-4 py-2.5">Tipe</th>
                <th className="px-4 py-2.5 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-400 font-bold">
                    Belum ada riwayat transaksi keuangan tercatat.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((trx) => (
                  <tr key={trx.id} className="hover:bg-white/60 transition-colors">
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span className="font-mono font-bold text-gray-900">{trx.id}</span>
                      <span className="text-[10px] text-gray-400 block">{trx.date}</span>
                    </td>
                    <td className="px-4 py-2.5 font-medium">{trx.description}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          trx.type === 'income'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {trx.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right font-mono font-extrabold whitespace-nowrap ${
                        trx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {trx.type === 'income' ? '+' : '-'}Rp{' '}
                      {trx.amount.toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

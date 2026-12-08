'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { TicketPercent, Plus, Check, Power, AlertCircle } from 'lucide-react';

export default function VouchersTab() {
  const { vouchers, addVoucher, toggleVoucher } = useAppStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(15);
  const [quota, setQuota] = useState(50);
  const [expiredAt, setExpiredAt] = useState('2026-12-31');

  const handleCreateVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    addVoucher({
      code: code.trim().toUpperCase(),
      discount: Number(discount),
      quota: Number(quota),
      expiredAt,
      isActive: true,
    });

    setCode('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-5">
      {/* Header and Toggle Form Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-extrabold text-sm text-gray-900">
            Manajemen Kode Voucher Promo
          </h3>
          <p className="text-[11px] text-gray-500 lowercase-aesthetic">
            buat diskon untuk kampanye sosmed &amp; loyalitas customer
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-candy py-1.5 px-3.5 text-xs flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{showAddForm ? 'Tutup Form' : 'Tambah Voucher'}</span>
        </button>
      </div>

      {/* Creation Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateVoucher}
          className="glass-panel p-5 space-y-4 border-pink-200 bg-white/90 animate-slideUp"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
            <TicketPercent className="w-4 h-4 text-pink-600" />
            <h4 className="font-extrabold text-xs sm:text-sm text-gray-900">
              Buat Kode Promo Baru
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1 lowercase-aesthetic">
                kode promo
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="CONTOH: GAJIAN25"
                className="input-candy text-xs py-2 px-3 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1 lowercase-aesthetic">
                % diskon
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="input-candy text-xs py-2 px-3 font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1 lowercase-aesthetic">
                kuota penggunaan
              </label>
              <input
                type="number"
                min={1}
                value={quota}
                onChange={(e) => setQuota(Number(e.target.value))}
                className="input-candy text-xs py-2 px-3 font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1 lowercase-aesthetic">
                tgl kadaluarsa
              </label>
              <input
                type="date"
                value={expiredAt}
                onChange={(e) => setExpiredAt(e.target.value)}
                className="input-candy text-xs py-2 px-3 font-mono"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="btn-candy-secondary py-1.5 px-3.5 text-xs"
            >
              Batal
            </button>
            <button type="submit" className="btn-candy py-1.5 px-4 text-xs">
              Simpan Voucher
            </button>
          </div>
        </form>
      )}

      {/* Vouchers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {vouchers.map((v) => {
          const isExpired = new Date(v.expiredAt) < new Date();
          const isSoldOut = v.used >= v.quota;
          return (
            <div
              key={v.id}
              className={`glass-panel p-4 flex flex-col justify-between space-y-3 relative overflow-hidden transition-all ${
                !v.isActive || isExpired || isSoldOut
                  ? 'opacity-70 bg-white/50'
                  : 'bg-white/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm font-black text-pink-600 bg-pink-50 px-2.5 py-1 rounded-xl border border-pink-200">
                    {v.code}
                  </span>
                  <button
                    onClick={() => toggleVoucher(v.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      v.isActive
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                    }`}
                    title={v.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                  >
                    <Power className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-xl font-extrabold text-gray-900 mt-1">
                  Diskon {v.discount}%
                </div>

                <div className="text-xs text-gray-500 mt-2 space-y-1">
                  <div className="flex justify-between">
                    <span>Terpakai:</span>
                    <strong className="text-gray-800">
                      {v.used} / {v.quota} klaim
                    </strong>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-pink-500 h-1.5 rounded-full"
                      style={{ width: `${Math.min(100, (v.used / v.quota) * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] pt-1">
                    <span>Expired:</span>
                    <span className="font-mono">{v.expiredAt}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                <span
                  className={`font-bold ${
                    v.isActive && !isExpired && !isSoldOut
                      ? 'text-emerald-600'
                      : 'text-gray-400'
                  }`}
                >
                  {v.isActive && !isExpired && !isSoldOut
                    ? '● Aktif'
                    : isSoldOut
                    ? '● Kuota Habis'
                    : '● Nonaktif'}
                </span>
                <span className="text-gray-400 lowercase-aesthetic">aiyselle promo</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import { useAppStore } from '@/lib/store';
import AppLogo from '@/components/ui/AppLogo';
import {
  X,
  Sparkles,
  ArrowRight,
  Search,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';

interface PricelistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRICELIST_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'app-premium', label: 'App Premium' },
  { id: 'discord', label: 'Discord Need' },
  { id: 'Streaming', label: 'Streaming' },
  { id: 'Musik', label: 'Musik' },
  { id: 'AI & Belajar', label: 'AI & Belajar' },
  { id: 'Editing', label: 'Editing' },
];

export default function PricelistModal({ isOpen, onClose }: PricelistModalProps) {
  const { products, openAppDetail, openCheckout } = useAppStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (filter === 'app-premium' && p.id === 'discord') return false;
      if (filter === 'discord' && p.id !== 'discord') return false;
      if (
        filter !== 'all' &&
        filter !== 'app-premium' &&
        filter !== 'discord' &&
        p.category !== filter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.prices.some((pr) => pr.duration.toLowerCase().includes(q))
      );
    });
  }, [products, search, filter]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay p-3 sm:p-5" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl max-w-5xl w-full text-[#0F172A] dark:text-slate-100 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-pink-50/90 via-white to-emerald-50/90 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] flex items-center justify-center text-white shadow-sm shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white truncate">
                  Menu Pricelist Aiyselle Store
                </h3>
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950/60 text-[#FF6B95] border border-pink-200 dark:border-pink-800 shrink-0">
                  {products.length} Produk
                </span>
              </div>
              <p className="text-[11.5px] text-[#4E7C59] dark:text-emerald-400 font-semibold truncate">
                Klik langsung paket harga untuk order atau lihat detail lengkapnya
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer shrink-0 transition-colors"
            aria-label="Tutup pricelist"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="px-5 sm:px-6 py-3 bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 space-y-2.5 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama aplikasi atau paket (misal: Netflix, Discord, Nitro, Canva)..."
              className="w-full pl-10 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-semibold text-[#0F172A] dark:text-white outline-none focus:border-[#FF6B95]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {PRICELIST_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  filter === f.id
                    ? 'bg-[#FF6B95] text-white border-[#FF6B95] shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:border-pink-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Pricelist Cards Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-fun font-bold text-base text-slate-700 dark:text-slate-200">
                Produk &quot;{search}&quot; tidak ditemukan
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilter('all');
                }}
                className="text-xs font-bold text-[#FF6B95] hover:underline cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 items-start">
              {filteredProducts.map((product) => {
                const variants = product.variants || [];
                const isDiscord = product.id === 'discord';
                return (
                  <div
                    key={product.id}
                    className={`rounded-2xl border bg-white dark:bg-slate-800/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col ${
                      isDiscord
                        ? 'sm:col-span-2 lg:col-span-3 border-pink-300 dark:border-pink-700'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {/* Clean Theme-Consistent Card Header */}
                    <div className="px-3.5 py-2.5 bg-gradient-to-r from-pink-50/80 via-white to-emerald-50/70 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <AppLogo
                          product={product}
                          className="w-7 h-7 rounded-xl border border-slate-200 dark:border-slate-600 shadow-none"
                          textClassName="text-xs"
                        />
                        <div className="min-w-0">
                          <h4 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A] dark:text-white truncate">
                            {product.name}
                          </h4>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            {isDiscord ? 'Discord Need Center' : product.category}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#4E7C59] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
                        Mulai Rp {product.startingPrice.toLocaleString('id-ID')}
                      </span>
                    </div>

                    {/* Body with Variants & Clickable Pricing */}
                    <div
                      className={`p-3 text-[11px] font-semibold flex-1 ${
                        isDiscord ? 'grid grid-cols-1 md:grid-cols-3 gap-3' : 'space-y-2.5'
                      }`}
                    >
                      {variants.length > 0 ? (
                        variants.map((v) => (
                          <div
                            key={v.name}
                            className={
                              isDiscord
                                ? 'p-2.5 rounded-xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700 space-y-1.5'
                                : 'border-b border-slate-100 dark:border-slate-700/60 pb-2 last:border-b-0 last:pb-0 space-y-1'
                            }
                          >
                            <span className="text-[#FF6B95] uppercase font-black block text-[10px] tracking-wide">
                              {v.name}
                            </span>
                            <div className="space-y-1">
                              {v.options.map((opt) => (
                                <button
                                  key={opt.duration}
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    openCheckout(product, v.name, opt.duration);
                                  }}
                                  className="w-full flex items-center justify-between gap-2 px-2 py-1 rounded-lg hover:bg-pink-50 dark:hover:bg-slate-700/70 text-left transition-colors cursor-pointer group"
                                  title={`Order ${product.name} (${v.name} - ${opt.duration})`}
                                >
                                  <span className="text-slate-700 dark:text-slate-200 group-hover:text-[#FF6B95] truncate">
                                    {opt.duration}
                                  </span>
                                  <span className="font-extrabold text-[#0F172A] dark:text-white shrink-0">
                                    Rp {opt.price.toLocaleString('id-ID')}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="space-y-1">
                          {product.prices.map((p) => (
                            <button
                              key={p.duration}
                              type="button"
                              onClick={() => {
                                onClose();
                                openCheckout(product, p.variant || '', p.duration);
                              }}
                              className="w-full flex items-center justify-between gap-2 px-2 py-1 rounded-lg hover:bg-pink-50 dark:hover:bg-slate-700/70 text-left transition-colors cursor-pointer group"
                            >
                              <span className="text-slate-700 dark:text-slate-200 group-hover:text-[#FF6B95] truncate">
                                {p.duration}
                              </span>
                              <span className="font-extrabold text-[#0F172A] dark:text-white shrink-0">
                                Rp {p.price.toLocaleString('id-ID')}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action Footer */}
                    <div className="px-3 py-2 bg-slate-50/70 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-700">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          openAppDetail(product);
                        }}
                        className="w-full py-1.5 rounded-xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                      >
                        <span>Lihat Detail &amp; S&amp;K {product.name}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-50 dark:bg-pink-950/50 border border-pink-200 dark:border-pink-800 text-[11px] font-bold text-[#BE123C] dark:text-pink-300">
            <CreditCard className="w-3.5 h-3.5 shrink-0" />
            <span>QRIS Aiyselle Store &amp; DANA 081368819354 (a.n. Cisa Lxx Vxx)</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-bold text-[#4E7C59] dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Garansi Replace 100%</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#4E7C59] hover:bg-[#3d6946] text-white text-xs font-bold cursor-pointer transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

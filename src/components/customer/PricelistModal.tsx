'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Product } from '@/lib/types';
import AppLogo from '@/components/ui/AppLogo';
import { X, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface PricelistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PricelistModal({ isOpen, onClose }: PricelistModalProps) {
  const { products, openAppDetail } = useAppStore();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-sheet max-w-5xl w-full text-[#0F172A] p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-[#1E293B]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B95] via-pink-200 to-[#4E7C59] border-2 border-[#1E293B] flex items-center justify-center text-xl text-white shadow-[2px_2px_0px_#4E7C59] animate-float">
              ✨
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-fun font-bold text-xl sm:text-2xl text-[#0F172A]">
                  Aiyselle&apos;s Store ˚୨୧⋆ Pricelist Lengkap &amp; Terpercaya
                </h3>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300">
                  {products.length} Aplikasi Digital
                </span>
              </div>
              <p className="text-xs text-[#4E7C59] font-bold">
                Daftar lengkap jenis paket, durasi langganan &amp; harga resmi per akun digital
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-sm cursor-pointer transition-transform hover:scale-105"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Pricelist Cards Grid mirroring the poster */}
        <div className="mt-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {products.map((product) => {
              const variants = product.variants || [];
              return (
                <div
                  key={product.id}
                  className="rounded-2xl border-2 border-[#1E293B] bg-white shadow-[3px_3px_0px_#1E293B] overflow-hidden flex flex-col justify-between"
                >
                  {/* Colored Header Pill like the Poster */}
                  <div
                    className="py-1.5 px-3 flex items-center justify-center gap-1.5 text-white font-fun font-bold text-xs uppercase tracking-wider border-b-2 border-[#1E293B]"
                    style={{ backgroundColor: product.color || '#FF6B95' }}
                  >
                    <AppLogo
                      product={product}
                      className="w-5 h-5 rounded-md border border-white/60 shadow-none"
                      textClassName="text-[10px]"
                    />
                    <span>{product.name}</span>
                  </div>

                  {/* Body with Variants & Pricing */}
                  <div className="p-3 text-[11px] font-bold space-y-2 flex-1">
                    {variants.length > 0 ? (
                      variants.map((v) => (
                        <div key={v.name} className="border-b border-slate-100 pb-1.5 last:border-b-0">
                          <span className="text-[#FF6B95] uppercase font-black block text-[10px] tracking-wide">
                            {v.name}
                          </span>
                          <div className="space-y-0.5 mt-0.5">
                            {v.options.map((opt) => (
                              <div key={opt.duration} className="flex justify-between text-slate-700">
                                <span>{opt.duration}</span>
                                <span className="font-extrabold text-[#0F172A]">
                                  {(opt.price / 1000).toFixed(0)}k
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="space-y-0.5">
                        {product.prices.map((p) => (
                          <div key={p.duration} className="flex justify-between text-slate-700">
                            <span>{p.duration}</span>
                            <span className="font-extrabold text-[#0F172A]">
                              {(p.price / 1000).toFixed(0)}k
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Order Button */}
                  <div className="p-2 bg-slate-50 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        openAppDetail(product);
                      }}
                      className="w-full py-1.5 rounded-xl bg-[#FF6B95] hover:bg-[#E11D48] text-white border-1.5 border-[#1E293B] text-[10px] font-black shadow-[1.5px_1.5px_0px_#4E7C59] flex items-center justify-center gap-1 cursor-pointer transition-all"
                    >
                      <span>Detail &amp; Paket {product.name}</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info pill matching the poster */}
        <div className="mt-4 pt-3 border-t-2 border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-300 text-xs font-black text-[#BE123C] shadow-xs">
            <span>💳 Pembayaran: QRIS Aiyselle Store &amp; DANA : 081368819354 (an. Cisa Lxx Vxx)</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="neo-btn-primary text-xs py-2 px-6 shadow-[2.5px_2.5px_0px_#4E7C59]"
          >
            Tutup Tabel
          </button>
        </div>
      </div>
    </div>
  );
}

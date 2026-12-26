'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { ArrowRight, Sparkles, Check, Flame, ShoppingCart, Film, Music, Bot, Wand2, Smartphone } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { Tilt3D } from '@/components/ui/MotionEffects';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { openAppDetail, addToCart } = useAppStore();
  const [justAdded, setJustAdded] = useState(false);

  // Selected variant state on the card
  const availableVariants = product.variants || [];
  const [activeVariantName, setActiveVariantName] = useState(
    availableVariants[0]?.name || ''
  );

  // Active options based on selected variant
  const activeVariantObj = availableVariants.find(
    (v) => v.name === activeVariantName
  );
  const currentOptions = activeVariantObj
    ? activeVariantObj.options
    : product.prices.map((p) => ({ duration: p.duration, price: p.price }));

  // Selected duration for live price preview
  const [selectedDuration, setSelectedDuration] = useState(
    currentOptions[0]?.duration || '1 Bulan'
  );

  const selectedPriceObj =
    currentOptions.find((o) => o.duration === selectedDuration) ||
    currentOptions[0] || { duration: '1 Bulan', price: product.startingPrice };

  const lowestPrice = product.startingPrice || 1000;

  // Category color mapper for pastel badges (Pink & Green Theme)
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'Streaming':
        return { bg: 'bg-rose-50 text-[#E11D48] border-rose-200', tag: 'Streaming', icon: <Film className="w-3 h-3" /> };
      case 'Musik':
        return { bg: 'bg-emerald-50 text-[#3D6E4A] border-emerald-200', tag: 'Musik', icon: <Music className="w-3 h-3" /> };
      case 'AI & Belajar':
        return { bg: 'bg-emerald-50 text-[#2D6A4F] border-emerald-200', tag: 'AI & Edu', icon: <Bot className="w-3 h-3" /> };
      case 'Editing':
        return { bg: 'bg-pink-50 text-[#FF6B95] border-pink-200', tag: 'Editing', icon: <Wand2 className="w-3 h-3" /> };
      default:
        return { bg: 'bg-teal-50 text-[#134E4A] border-teal-200', tag: 'Tools', icon: <Smartphone className="w-3 h-3" /> };
    }
  };

  const theme = getCategoryTheme(product.category);
  const cleanBadge = product.badge?.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, '').trim();

  return (
    <Tilt3D maxTilt={4} className="h-full rounded-[26px]">
    <div
      onClick={() => openAppDetail(product)}
      className="neo-card p-3 sm:p-5 flex flex-col relative bg-white group cursor-pointer hover:border-[#FF6B95] hover:shadow-[5px_5px_0px_#4E7C59] transition-all h-full"
    >
      {/* Top Floating Badge */}
      <div className="flex items-center justify-between gap-1 mb-2 sm:mb-3 shrink-0">
        <span
          className={`text-[9.5px] sm:text-[11px] font-black px-2 sm:px-2.5 py-0.5 rounded-full border truncate inline-flex items-center gap-1 ${theme.bg}`}
        >
          {theme.icon}
          <span>{theme.tag}</span>
        </span>

        {cleanBadge && (
          <span className="hidden sm:flex text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FF6B95] text-white border border-[#1E293B] shadow-[1.5px_1.5px_0px_#4E7C59] items-center gap-1 animate-pulse">
            <Flame className="w-2.5 h-2.5" />
            <span>{cleanBadge}</span>
          </span>
        )}
      </div>

      {/* Main Card Info - Aligned to top for all cards */}
      <div className="flex-1 flex flex-col justify-start">
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-2.5 shrink-0">
          {/* App official logo squircle */}
          <AppLogo
            product={product}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl shadow-[2px_2px_0px_#1E293B] sm:shadow-[2.5px_2.5px_0px_#1E293B] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300"
            textClassName="text-lg sm:text-xl"
          />

          <div className="min-w-0 flex-1">
            <h3 className="font-fun font-bold text-sm sm:text-lg text-[#0F172A] truncate leading-tight group-hover:text-[#FF6B95] transition-colors">
              {product.name}
            </h3>
            <span className="text-[10.5px] sm:text-[11px] font-extrabold text-[#FF6B95] block">
              Mulai Rp {(lowestPrice / 1000).toFixed(0)}rb
            </span>
          </div>
        </div>

        <p className="hidden sm:line-clamp-2 text-xs text-slate-600 min-h-[34px] mb-3 font-medium leading-relaxed">
          {product.description}
        </p>

        {/* Interactive Variant Tabs (Desktop/Tablet) */}
        {availableVariants.length > 1 && (
          <div className="hidden sm:block mb-2.5">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">
              Pilih Paket:
            </div>
            <div className="flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
              {availableVariants.map((v) => {
                const isSelected = v.name === activeVariantName;
                return (
                  <button
                    key={v.name}
                    type="button"
                    onClick={() => {
                      setActiveVariantName(v.name);
                      setSelectedDuration(v.options[0]?.duration || '1 Bulan');
                    }}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E293B] text-white border-[#1E293B] shadow-[1.5px_1.5px_0px_#FF6B95]'
                        : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {v.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Interactive Duration Pills (Desktop/Tablet) */}
        <div className="hidden sm:block mb-3.5" onClick={(e) => e.stopPropagation()}>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">
            Pilihan Durasi:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {currentOptions.slice(0, 4).map((opt) => {
              const isSelected = opt.duration === selectedDuration;
              return (
                <button
                  key={opt.duration}
                  type="button"
                  onClick={() => setSelectedDuration(opt.duration)}
                  className={`text-[10px] font-extrabold px-2 py-1 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-rose-50 border-[#FF6B95] text-[#0F172A] shadow-[1.5px_1.5px_0px_#4E7C59]'
                      : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'
                  }`}
                >
                  <span>{opt.duration}</span>
                  <span className="text-[#FF6B95] ml-1">
                    Rp {(opt.price / 1000).toFixed(0)}k
                  </span>
                </button>
              );
            })}
            {currentOptions.length > 4 && (
              <span className="text-[10px] text-slate-400 font-bold self-center">
                +{currentOptions.length - 4} lainnya
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Price & Interactive Action */}
      <div className="pt-2 sm:pt-3 mt-auto border-t sm:border-t-2 border-slate-100 flex items-center justify-between gap-1 shrink-0">
        <div className="min-w-0">
          <span className="hidden sm:block text-[10px] text-slate-400 line-through font-mono">
            Rp {product.originalPrice.toLocaleString('id-ID')}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="hidden sm:inline text-xs text-slate-500 font-bold">Total:</span>
            <span className="text-xs sm:text-sm font-black text-[#FF6B95]">
              Rp {selectedPriceObj.price.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, activeVariantName, selectedDuration);
              setJustAdded(true);
              setTimeout(() => setJustAdded(false), 1200);
            }}
            title="Tambah ke Keranjang"
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl border-1.5 border-[#1E293B] flex items-center justify-center transition-all cursor-pointer shrink-0 ${
              justAdded
                ? 'bg-[#4E7C59] text-white'
                : 'bg-pink-50 hover:bg-pink-100 text-[#FF6B95]'
            }`}
          >
            {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openAppDetail(product);
            }}
            className="inline-flex items-center gap-1 bg-[#FF6B95] hover:bg-[#E11D48] text-white font-black text-[10px] sm:text-[10.5px] py-1 px-2 sm:px-2.5 rounded-xl border-1.5 border-[#1E293B] shadow-[1.5px_1.5px_0px_#4E7C59] sm:shadow-[2px_2px_0px_#4E7C59] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer shrink-0"
          >
            <span className="sm:hidden">Pilih</span>
            <span className="hidden sm:inline">Detail &amp; Paket</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
    </Tilt3D>
  );
}

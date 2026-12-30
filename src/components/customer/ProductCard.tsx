'use client';

import React from 'react';
import { Product } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { ArrowRight, Flame, Film, Music, Bot, Wand2, Smartphone, Globe } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { Tilt3D } from '@/components/ui/MotionEffects';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { openAppDetail } = useAppStore();
  const lowestPrice = product.startingPrice || 1000;

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'Streaming':
        return { bg: 'bg-rose-50 text-[#E11D48] border-rose-200', tag: 'Streaming', icon: <Film className="w-2.5 h-2.5" /> };
      case 'Musik':
        return { bg: 'bg-emerald-50 text-[#3D6E4A] border-emerald-200', tag: 'Musik', icon: <Music className="w-2.5 h-2.5" /> };
      case 'AI & Belajar':
        return { bg: 'bg-emerald-50 text-[#2D6A4F] border-emerald-200', tag: 'AI & Edu', icon: <Bot className="w-2.5 h-2.5" /> };
      case 'Editing':
        return { bg: 'bg-pink-50 text-[#FF6B95] border-pink-200', tag: 'Editing', icon: <Wand2 className="w-2.5 h-2.5" /> };
      case 'Website':
        return { bg: 'bg-sky-50 text-sky-700 border-sky-200', tag: 'Website', icon: <Globe className="w-2.5 h-2.5" /> };
      default:
        return { bg: 'bg-teal-50 text-[#134E4A] border-teal-200', tag: 'Tools', icon: <Smartphone className="w-2.5 h-2.5" /> };
    }
  };

  const theme = getCategoryTheme(product.category);
  const cleanBadge = product.badge?.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, '').trim();

  return (
    <Tilt3D maxTilt={4} className="h-full rounded-2xl">
      <div
        onClick={() => openAppDetail(product)}
        className="p-3 rounded-2xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] flex flex-col justify-between bg-white group cursor-pointer hover:border-[#FF6B95] hover:shadow-[4px_4px_0px_#FF6B95] hover:-translate-y-0.5 transition-all h-full gap-2.5"
      >
        {/* Top Tag & Badge */}
        <div className="flex items-center justify-between gap-1">
          <span
            className={`text-[9.5px] font-black px-2 py-0.5 rounded-full border truncate inline-flex items-center gap-1 ${theme.bg}`}
          >
            {theme.icon}
            <span>{theme.tag}</span>
          </span>

          {cleanBadge && (
            <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-[#FEF08A] text-[#0F172A] border border-[#1E293B] inline-flex items-center gap-0.5 shrink-0">
              <Flame className="w-2.5 h-2.5 text-[#FF6B95]" />
              <span className="hidden sm:inline">{cleanBadge}</span>
            </span>
          )}
        </div>

        {/* App Icon & Name */}
        <div className="flex items-center gap-2.5">
          <AppLogo
            product={product}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-[2px_2px_0px_#1E293B] group-hover:rotate-6 group-hover:scale-105 transition-all shrink-0"
            textClassName="text-base sm:text-lg"
          />

          <div className="min-w-0 flex-1">
            <h3 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A] truncate leading-tight group-hover:text-[#FF6B95] transition-colors">
              {product.name}
            </h3>
            <span className="text-[11px] font-black text-[#FF6B95] block mt-0.5">
              Mulai Rp {lowestPrice.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Direct Detail CTA */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-bold text-slate-400 truncate">
            {product.variants?.length ? `${product.variants.length} varian` : `${product.prices.length} paket`}
          </span>

          <span className="inline-flex items-center gap-1 bg-[#FF6B95] group-hover:bg-[#E11D48] text-white font-black text-[10px] py-1 px-2.5 rounded-xl border border-[#1E293B] shadow-[1.5px_1.5px_0px_#4E7C59] transition-all shrink-0">
            <span>Detail</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Tilt3D>
  );
}

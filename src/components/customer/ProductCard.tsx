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
        className="p-3 rounded-2xl border border-pink-200/80 dark:border-slate-700 shadow-[0_4px_16px_rgba(255,107,149,0.08)] flex flex-col justify-between bg-white/95 dark:bg-slate-900 group cursor-pointer hover:border-[#FF6B95] hover:shadow-[0_10px_24px_rgba(255,107,149,0.18)] hover:-translate-y-0.5 transition-all h-full gap-2.5"
      >
        {/* Top Tag & Badge */}
        <div className="flex items-center justify-between gap-1">
          <span
            className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full border truncate inline-flex items-center gap-1 ${theme.bg}`}
          >
            {theme.icon}
            <span>{theme.tag}</span>
          </span>

          {cleanBadge && (
            <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-[#FEF08A] text-[#0F172A] inline-flex items-center gap-0.5 shrink-0">
              <Flame className="w-2.5 h-2.5 text-[#FF6B95]" />
              <span className="hidden sm:inline">{cleanBadge}</span>
            </span>
          )}
        </div>

        {/* App Icon & Name */}
        <div className="flex items-center gap-2.5">
          <AppLogo
            product={product}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-xs group-hover:rotate-6 group-hover:scale-105 transition-all shrink-0"
            textClassName="text-base sm:text-lg"
          />

          <div className="min-w-0 flex-1">
            <h3 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A] dark:text-white truncate leading-tight group-hover:text-[#FF6B95] transition-colors">
              {product.name}
            </h3>
            <span className="text-[11px] font-black text-[#FF6B95] block mt-0.5">
              Rp {lowestPrice.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Direct Detail CTA */}
        <div className="pt-2 border-t border-pink-100/70 dark:border-slate-800 flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-bold text-slate-400 truncate">
            {product.variants?.length ? `${product.variants.length} varian` : `${product.prices.length} paket`}
          </span>

          <span className="inline-flex items-center gap-1 bg-pink-50 group-hover:bg-[#FF6B95] text-[#FF6B95] group-hover:text-white font-bold text-[10px] py-1 px-2.5 rounded-full transition-all shrink-0">
            <span>Detail</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Tilt3D>
  );
}

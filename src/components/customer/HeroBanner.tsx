'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck, Zap, ChevronLeft, ChevronRight, Gift } from 'lucide-react';

const SLIDES = [
  {
    tag: 'promo gajian',
    title: 'Nonton & Desain Puas, Dompet Tetap Senyum! 🍓',
    subtitle: 'Akun premium sharing (Blackmarket / BM), harga hemat mulai ribuan rupiah. Garansi penuh selama masa aktif!',
    accentBg: 'linear-gradient(135deg, #FFE4E6 0%, #FEF3C7 50%, #EDE9FE 100%)',
    badge: 'Diskon Up to 70%',
    badgeColor: 'bg-rose-500 text-white',
    icon: Sparkles,
  },
  {
    tag: 'garansi aman 100%',
    title: 'Akun Bermasalah? Langsung Ganti Baru Dalam 5 Menit ⚡',
    subtitle: 'Layanan pelanggan siaga setiap hari. Cukup klaim garansi di portal, akun pengganti langsung dikirim!',
    accentBg: 'linear-gradient(135deg, #E0F2FE 0%, #EDE9FE 50%, #FCE7F3 100%)',
    badge: 'Garansi Anti-Pusing',
    badgeColor: 'bg-indigo-600 text-white',
    icon: ShieldCheck,
  },
  {
    tag: 'spesial gen-z',
    title: 'Metode Bayar Lengkap: QRIS, GoPay, OVO & Transfer 🍬',
    subtitle: 'Scan QRIS langsung aktif otomatis. Bebas ribet tanpa perlu verifikasi KTP berbelit-belit.',
    accentBg: 'linear-gradient(135deg, #ECFDF5 0%, #FEF3C7 50%, #FFE4E6 100%)',
    badge: 'Instant Delivery',
    badgeColor: 'bg-emerald-600 text-white',
    icon: Zap,
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide];
  const IconComponent = slide.icon;

  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-xl transition-all duration-500 border border-white/60">
      <div
        className="p-6 sm:p-10 transition-all duration-500 flex flex-col justify-between min-h-[260px] sm:min-h-[300px]"
        style={{ background: slide.accentBg }}
      >
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="glass-pill text-xs lowercase-aesthetic text-pink-700 bg-white/70">
              <Gift className="w-3.5 h-3.5 text-pink-500" />
              {slide.tag}
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full shadow-sm ${slide.badgeColor}`}
            >
              {slide.badge}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide ? 'w-6 bg-pink-600' : 'w-2 bg-pink-300/60'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="my-4 max-w-2xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {slide.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
            {slide.subtitle}
          </p>
        </div>

        {/* Bottom controls */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-gray-700">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-3.5" />
              <span>Ready Stock Semua Akun</span>
            </div>
            <span className="text-gray-300">•</span>
            <span>Kirim via WhatsApp</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              className="w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-gray-700 shadow-sm transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
              className="w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-gray-700 shadow-sm transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

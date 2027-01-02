'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart, ShieldCheck, Sparkles, Star, Zap } from 'lucide-react';

export default function WelcomeSplashGate() {
  const [phase, setPhase] = useState<'hidden' | 'loading' | 'snk'>('hidden');
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('aiyselle_welcomed') === '1') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    setPhase('loading');
    const t1 = setTimeout(() => setProgress(65), 250);
    const t2 = setTimeout(() => setProgress(100), 850);
    const t3 = setTimeout(() => setPhase('snk'), 1350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleEnterStore = () => {
    try {
      sessionStorage.setItem('aiyselle_welcomed', '1');
    } catch {
      // ignore
    }
    setPhase('hidden');
    window.dispatchEvent(new CustomEvent('aiyselle-start-music'));
  };

  if (phase === 'hidden') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-colors duration-300 ${
        phase === 'loading'
          ? 'bg-gradient-to-br from-[#FFF1F5]/98 via-[#FFFDF9]/98 to-[#ECFDF5]/98 dark:from-slate-950/98 dark:via-slate-900/98 dark:to-slate-950/98 backdrop-blur-md'
          : 'bg-black/45 backdrop-blur-xs'
      }`}
    >
      {phase === 'loading' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative w-full max-w-xs p-6 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_16px_40px_rgba(255,107,149,0.16)] text-center space-y-4 overflow-hidden"
        >
          {/* Soft ambient pastel blobs */}
          <div className="absolute -top-10 -left-10 w-28 h-28 rounded-full bg-pink-200/40 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-emerald-200/40 blur-2xl pointer-events-none" />

          {/* Orbiting & Floating Profile Avatar */}
          <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
            {/* Rotating dashed pastel ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-pink-300/80"
            />
            {/* Counter-rotating orbit with cute floating icons */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-1 rounded-full"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center shadow-2xs">
                <Heart className="w-2.5 h-2.5 text-[#FF6B95] fill-[#FF6B95]" />
              </span>
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center shadow-2xs">
                <Sparkles className="w-2.5 h-2.5 text-[#5CA984]" />
              </span>
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shadow-2xs">
                <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-400" />
              </span>
            </motion.div>

            {/* Floating Profile Avatar */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-2.5, 2.5, -2.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-20 h-20 rounded-full bg-gradient-to-br from-pink-100 via-white to-emerald-100 p-1 border-2 border-pink-200 shadow-[0_8px_20px_rgba(255,107,149,0.22)]"
            >
              <img
                src="/images/aiyselle-profile.png"
                alt="Aiyselle Store"
                className="w-full h-full rounded-full object-contain"
              />
            </motion.div>
          </div>

          {/* Brand & Animated Status */}
          <div className="relative z-10 space-y-1">
            <h2 className="font-fun font-bold text-lg text-[#0F172A] dark:text-white">
              Aiyselle <span className="text-[#FF6B95]">Store</span>
            </h2>
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-300 flex items-center justify-center gap-1">
              <span>
                {progress < 50
                  ? 'Membuka etalase Aiyselle'
                  : progress < 100
                    ? 'Menyiapkan produk & promo'
                    : 'Siap masuk ke toko!'}
              </span>
              <span className="inline-flex gap-0.5">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.18 }}
                    className="w-1 h-1 rounded-full bg-[#FF6B95] inline-block"
                  />
                ))}
              </span>
            </p>
          </div>

          {/* Pastel Progress Bar */}
          <div className="relative z-10 space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-pink-100/80 dark:bg-slate-800 border border-pink-200/80 dark:border-slate-700 overflow-hidden p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FF6B95] via-[#FB7185] to-[#74B483]"
                initial={{ width: '15%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
            </div>
            <span className="block text-[10px] font-extrabold text-[#FF6B95]">
              {progress}%
            </span>
          </div>
        </motion.div>
      ) : (
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_18px_45px_rgba(255,107,149,0.20)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header Pastel */}
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF1F5] via-[#FFFDF9] to-[#ECFDF5] dark:from-slate-800 dark:to-slate-800 border-b border-pink-100 dark:border-slate-700 flex items-center gap-3">
            <img
              src="/images/aiyselle-profile.png"
              alt="Aiyselle Store"
              className="w-11 h-11 rounded-full object-contain bg-white border border-pink-200 shrink-0 shadow-xs"
            />
            <div>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-pink-200 text-[#FF6B95]">
                Selamat Datang di Aiyselle Store
              </span>
              <h2 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white mt-0.5">
                Baca S&amp;K &amp; Cara Order Singkat
              </h2>
            </div>
          </div>

          {/* 3 Poin Singkat */}
          <div className="p-4 sm:p-5 space-y-2.5 text-xs">
            <div className="p-3 rounded-2xl bg-pink-50/70 dark:bg-slate-800 border border-pink-200 dark:border-slate-700 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#FF6B95] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#0F172A] dark:text-white block">1. Pilih Produk &amp; Paket</strong>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  Cek varian &amp; durasi sebelum checkout. Untuk order website, checkout bayar dulu baru isi format.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 flex items-start gap-2.5">
              <Zap className="w-4 h-4 text-[#5CA984] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#0F172A] dark:text-white block">2. Bayar QRIS / DANA &amp; Upload Bukti</strong>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  Pembayaran manual ke QRIS Aiyselle atau DANA 081368819354 (Cxxx), proses 5–10 menit.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#0F172A] dark:text-white block">3. Wajib SS Login 1×24 Jam</strong>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  Kirim bukti screenshot login setelah terima akun agar Garansi Replace 100% tetap aktif.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleEnterStore}
              className="w-full mt-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white font-fun font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Oke, Sudah Paham &amp; Masuk ke Toko</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

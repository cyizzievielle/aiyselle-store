'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShieldCheck, Sparkles, Zap } from 'lucide-react';

export default function WelcomeSplashGate() {
  const [phase, setPhase] = useState<'hidden' | 'loading' | 'snk'>('hidden');
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('aiyselle_welcomed') === '1') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    setPhase('loading');
    const t1 = setTimeout(() => setProgress(68), 250);
    const t2 = setTimeout(() => setProgress(100), 700);
    const t3 = setTimeout(() => setPhase('snk'), 1150);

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
          ? 'bg-[#FFFDF9]/98 dark:bg-slate-950/98 backdrop-blur-md'
          : 'bg-black/45 backdrop-blur-xs'
      }`}
    >
      {phase === 'loading' ? (
        <div className="w-full max-w-xs p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[5px_5px_0px_#9BE0BE] text-center space-y-3.5 animate-in fade-in zoom-in-95 duration-200">
          <div className="relative w-16 h-16 mx-auto">
            <img
              src="/images/aiyselle-logo.svg"
              alt="Aiyselle Store"
              className="w-full h-full object-contain animate-bounce"
            />
          </div>
          <div>
            <h2 className="font-fun font-bold text-lg text-[#0F172A] dark:text-white">
              Aiyselle&apos;s <span className="text-[#FF6B95]">Store</span>
            </h2>
            <p className="text-[11px] font-bold text-slate-500 mt-0.5">
              Menyiapkan etalase gemes buat kamu... ✨
            </p>
          </div>
          <div className="h-2.5 w-full rounded-full bg-pink-100 border border-[#1E293B] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FF6B95] to-[#9BE0BE] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[6px_6px_0px_#FF6B95] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header Pastel */}
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFE4EE] via-[#FFFDF9] to-[#DCFCE7] dark:from-slate-800 dark:to-slate-800 border-b-2 border-[#1E293B] flex items-center gap-3">
            <img
              src="/images/aiyselle-logo.svg"
              alt="Aiyselle Store"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white border border-[#1E293B] text-[#FF6B95]">
                🌸 Selamat Datang di Aiyselle&apos;s Store
              </span>
              <h2 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white mt-0.5">
                Baca S&amp;K &amp; Cara Order Singkat Yuk!
              </h2>
            </div>
          </div>

          {/* 4 Poin Singkat */}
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
              className="w-full mt-2 py-3 px-4 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1E293B] shadow-[3px_3px_0px_#9BE0BE] flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Oke, Sudah Paham &amp; Masuk ke Web 🍓</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

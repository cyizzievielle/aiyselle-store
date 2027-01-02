'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import {
  Sparkles,
  ShoppingBag,
  ShieldCheck,
  UserCheck,
  LogIn,
  LogOut,
  FileText,
  MessageCircle,
  Moon,
  Sun,
  ShoppingCart,
  Megaphone,
  Zap,
} from 'lucide-react';
import { StrawberryIcon, SparkleIcon, RibbonHeartIcon } from '@/components/ui/CustomIcons';

interface NavbarProps {
  onOpenNotice?: () => void;
}

export default function Navbar({ onOpenNotice }: NavbarProps) {
  const {
    viewMode,
    setViewMode,
    closeAppDetail,
    isLoggedIn,
    customerName,
    customerAvatar,
    customerWaVerified,
    openProfileModal,
    openOtpModal,
    logout,
    isAdminAuthenticated,
    cart,
    openCartModal,
  } = useAppStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const router = useRouter();

  const handleGoHome = () => {
    closeAppDetail();
    setViewMode('storefront');
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== '/') {
        router.push('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aiyselle_theme');
      const dark = saved === 'dark';
      setIsDark(dark);
      document.documentElement.classList.toggle('dark', dark);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('aiyselle_theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="w-full sticky top-0 z-40">
      <div className="w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-pink-200/80 dark:border-slate-800 shadow-[0_4px_18px_rgba(255,107,149,0.08)]">
        {/* Slim Announcement Bar */}
        <div className="bg-gradient-to-r from-[#FF7AA2] via-[#FF9EBB] to-[#9BE0BE] text-white text-[10.5px] sm:text-[11px] font-bold py-1 px-3 sm:px-4 overflow-hidden flex items-center justify-between">
        <div className="marquee-container flex-1 overflow-hidden">
          <div className="marquee-content flex items-center gap-6">
            <span className="inline-flex items-center gap-1"><SparkleIcon className="w-3 h-3 shrink-0" /> Aiyselle Store</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck className="w-3 h-3 shrink-0" /> Garansi 100%</span>
            <span className="inline-flex items-center gap-1"><Zap className="w-3 h-3 shrink-0" /> Proses 5–10 Mnt</span>
            <span className="inline-flex items-center gap-1"><MessageCircle className="w-3 h-3 shrink-0" /> WA: 0851-7531-2601</span>
            <span className="inline-flex items-center gap-1"><Megaphone className="w-3 h-3 shrink-0" /> t.me/aiyselleproofs</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0 ml-3">
          <a
            href="https://t.me/aiyselleproofs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[10.5px] font-black bg-white/25 hover:bg-white/35 px-2.5 py-0.5 rounded-full cursor-pointer transition-all"
          >
            <span>Proofs</span>
          </a>

          <a
            href="https://x.com/aiyselle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[10.5px] font-black bg-white/25 hover:bg-white/35 px-2.5 py-0.5 rounded-full cursor-pointer transition-all"
          >
            <span>𝕏 @aiyselle</span>
          </a>

          <button
            type="button"
            onClick={onOpenNotice}
            className="inline-flex items-center gap-1 text-[10.5px] font-black bg-white/25 hover:bg-white/35 px-2.5 py-0.5 rounded-full cursor-pointer transition-all"
          >
            <span>S&amp;K</span>
          </button>
        </div>
      </div>

      {/* Main Header Bar */}
      <header className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={handleGoHome}
          title="Beranda"
          className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group select-none min-w-0 text-left"
        >
          <div className="relative shrink-0">
            <img
              src="/images/aiyselle-profile.png"
              alt="Aiyselle Store"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-contain bg-pink-50 border-2 border-pink-200 shadow-xs group-hover:scale-105 transition-transform"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[7px] font-black text-white">
              ✓
            </span>
          </div>

          <div className="min-w-0 flex items-center gap-2">
            <span className="font-fun font-bold text-base sm:text-xl text-[#0F172A] dark:text-white tracking-tight truncate">
              Aiyselle <span className="text-[#FF6B95]">Store</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-50 border border-pink-200 text-[#FF6B95] font-black hidden lg:inline-flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>100% Garansi</span>
            </span>
          </div>
        </button>

        {/* Right Navigation Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Desktop Mode Switcher */}
          <div className="hidden sm:flex items-center bg-pink-50/70 dark:bg-slate-800 p-1 rounded-full border border-pink-200/80 dark:border-slate-700">
            <button
              type="button"
              onClick={handleGoHome}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'storefront'
                  ? 'bg-[#FF6B95] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#FF6B95]'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Toko</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('warranty')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'warranty'
                  ? 'bg-[#FF6B95] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#FF6B95]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Garansi</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('history')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'history'
                  ? 'bg-[#FF6B95] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#FF6B95]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Riwayat</span>
            </button>

            {isAdminAuthenticated && (
              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'admin' ? 'storefront' : 'admin')}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'admin'
                    ? 'bg-[#74B483] text-white shadow-xs'
                    : 'bg-emerald-100 text-[#2D6A4F] hover:bg-emerald-200'
                }`}
              >
                <Zap className="w-3 h-3" />
                <span>Admin</span>
              </button>
            )}
          </div>

          {/* Cart Button */}
          {viewMode !== 'admin' && (
            <button
              type="button"
              onClick={openCartModal}
              title="Keranjang"
              className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 flex items-center justify-center text-[#FF6B95] cursor-pointer transition-transform hover:scale-105 shrink-0"
              aria-label="Keranjang"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#74B483] text-white text-[9px] font-black flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Tema Terang' : 'Tema Gelap'}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0F172A] cursor-pointer transition-transform hover:scale-105 shrink-0"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* S&K Button (Mobile) */}
          <button
            type="button"
            onClick={onOpenNotice}
            className="sm:hidden w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#5CA984] shrink-0"
            title="S&K"
          >
            <FileText className="w-4 h-4" />
          </button>

          {/* Customer Auth Button */}
          {viewMode !== 'admin' && (
            <div>
              {isLoggedIn ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={openProfileModal}
                    title="Profil"
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold max-w-[140px] sm:max-w-[180px] cursor-pointer transition-all"
                  >
                    <div className="w-5 h-5 rounded-full bg-white border border-emerald-200 flex items-center justify-center overflow-hidden shrink-0">
                      {customerAvatar && (customerAvatar.startsWith('data:image') || customerAvatar.startsWith('http')) ? (
                        <img
                          src={customerAvatar}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xs">{customerAvatar || '🌸'}</span>
                      )}
                    </div>
                    <span className="truncate text-[#0F172A]">{customerName || 'Pelanggan'}</span>
                    {customerWaVerified ? (
                      <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-black shrink-0">
                        ✓
                      </span>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 animate-pulse" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={logout}
                    title="Keluar"
                    className="w-8 h-8 rounded-full bg-white hover:bg-rose-50 border border-pink-200 flex items-center justify-center text-[#FF6B95] cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => openOtpModal()}
                  className="px-3 py-1.5 rounded-full bg-[#FF6B95] hover:bg-[#E11D48] text-white text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-xs transition-all"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Masuk</span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>
      </div>
      <div className="pastel-awning-canopy" aria-hidden="true" />
    </div>
  );
}

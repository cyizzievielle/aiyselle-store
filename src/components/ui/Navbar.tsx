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
    <div className="w-full sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-[2.5px] border-[#1E293B] shadow-[0_4px_0px_#1E293B]">
      {/* Top Announcement Marquee Ticker in Pink & Green Gradient */}
      <div className="bg-gradient-to-r from-[#FF5E8E] via-[#FB7185] to-[#74B483] text-white text-[11px] sm:text-xs font-bold py-1.5 px-4 overflow-hidden border-b-2 border-[#1E293B] flex items-center justify-between">
        <div className="marquee-container flex-1 overflow-hidden">
          <div className="marquee-content flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5"><SparkleIcon className="w-3.5 h-3.5 shrink-0" /> Aiyselle (@aiyselle) • Toko Akun Digital Premium &amp; Terpercaya</span>
            <span className="inline-flex items-center gap-1.5"><MessageCircle className="w-3.5 h-3.5 shrink-0" /> WhatsApp Admin: 085175312601</span>
            <span className="inline-flex items-center gap-1.5"><Megaphone className="w-3.5 h-3.5 shrink-0" /> Channel Testi &amp; Proof: t.me/aiyselleproofs</span>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 shrink-0" /> Pembayaran: QRIS Aiyselle Store &amp; DANA (081368819354 an. Cisa Lxx Vxx)</span>
            <span className="inline-flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 shrink-0" /> Garansi Full Replace 100% Anti-Macet</span>
            <span className="inline-flex items-center gap-1.5"><RibbonHeartIcon className="w-3.5 h-3.5 shrink-0" /> Proses 5–10 Menit, Akun Dikirim Melalui WhatsApp</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0 ml-3">
          <a
            href="https://t.me/aiyselleproofs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-black bg-white/20 hover:bg-white/30 px-2.5 py-0.5 rounded-full border border-white/40 cursor-pointer transition-all"
            title="Channel Proof / Testimoni Aiyselle"
          >
            <Megaphone className="w-3 h-3" />
            <span>Proofs</span>
          </a>

          <a
            href="https://x.com/aiyselle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-black bg-white/20 hover:bg-white/30 px-2.5 py-0.5 rounded-full border border-white/40 cursor-pointer transition-all"
            title="Akun X @aiyselle"
          >
            <span>𝕏 @aiyselle</span>
          </a>

          <button
            type="button"
            onClick={onOpenNotice}
            className="inline-flex items-center gap-1.5 text-[11px] font-black bg-white/25 hover:bg-white/35 px-3 py-0.5 rounded-full border border-white/40 cursor-pointer transition-all"
          >
            <FileText className="w-3 h-3" />
            <span>S&amp;K</span>
          </button>
        </div>
      </div>

      {/* Main Header Bar */}
      <header className="max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Logo & Mascots */}
        <button
          type="button"
          onClick={handleGoHome}
          title="Kembali ke Beranda"
          className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none min-w-0 text-left"
        >
          <div className="relative shrink-0">
            <img
              src="/images/aiyselle-logo.svg"
              alt="Aiyselle Store Logo"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain group-hover:scale-105 group-hover:rotate-3 transition-transform"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-500 border border-[#1E293B] flex items-center justify-center text-[7px] sm:text-[8px] font-black text-white">
              ✓
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-fun font-bold text-base sm:text-2xl text-[#0F172A] tracking-tight truncate">
                Aiyselle&apos;s <span className="text-[#FF6B95]">Store</span>
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-pink-100 border border-pink-300 text-[#FF6B95] font-black shadow-[1.5px_1.5px_0px_#74B483] hidden lg:inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B95]" />
                <span>Full Garansi Replace 100% Anti-Macet</span>
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 hidden sm:block -mt-0.5">
              Premium Digital Accounts &amp; Social Listening Lead Tracker
            </p>
          </div>
        </button>

        {/* Right Navigation Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Desktop Mode Switcher (Hidden on Mobile, moved to clean mobile bar below) */}
          <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-full border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
            <button
              type="button"
              onClick={handleGoHome}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                viewMode === 'storefront'
                  ? 'bg-[#FF6B95] text-white shadow-xs'
                  : 'text-[#0F172A] hover:bg-slate-200'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Toko</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('warranty')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                viewMode === 'warranty'
                  ? 'bg-[#FF6B95] text-white shadow-xs'
                  : 'text-[#0F172A] hover:bg-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Garansi &amp; Refund</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('history')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                viewMode === 'history'
                  ? 'bg-[#FF6B95] text-white shadow-xs'
                  : 'text-[#0F172A] hover:bg-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Riwayat Order</span>
            </button>

            {/* Admin tab is only visible when admin is authenticated */}
            {isAdminAuthenticated && (
              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'admin' ? 'storefront' : 'admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                  viewMode === 'admin'
                    ? 'bg-[#74B483] text-white shadow-xs'
                    : 'bg-emerald-100 text-[#2D6A4F] hover:bg-emerald-200'
                }`}
              >
                <span className="inline-flex items-center gap-1"><Zap className="w-3 h-3" /> Admin</span>
              </button>
            )}
          </div>

          {/* Cart Button */}
          {viewMode !== 'admin' && (
            <button
              type="button"
              onClick={openCartModal}
              title="Keranjang Belanja"
              className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-pink-50 hover:bg-pink-100 border-2 border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] sm:shadow-[2px_2px_0px_#1E293B] flex items-center justify-center text-[#FF6B95] cursor-pointer transition-transform hover:scale-105 shrink-0"
              aria-label="Buka Keranjang Belanja"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#74B483] text-white border border-[#1E293B] text-[9px] font-black flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Theme Toggle (Light / Dark) */}
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Ganti ke Tema Terang' : 'Ganti ke Tema Gelap (Dark Mode)'}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 hover:bg-slate-200 border-2 border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] sm:shadow-[2px_2px_0px_#1E293B] flex items-center justify-center text-[#0F172A] cursor-pointer transition-transform hover:scale-105 shrink-0"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* S&K Button (Mobile) */}
          <button
            type="button"
            onClick={onOpenNotice}
            className="sm:hidden w-8 h-8 rounded-full bg-emerald-100 border-2 border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] flex items-center justify-center text-[#74B483] shrink-0"
            title="S&K & Panduan"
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
                    title="Klik untuk Edit Profil & Foto"
                    className="flex items-center gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border-2 border-[#1E293B] text-xs font-bold shadow-[2px_2px_0px_#1E293B] max-w-[150px] sm:max-w-[200px] cursor-pointer transition-all hover:scale-102"
                  >
                    <div className="w-5 h-5 rounded-full bg-white border border-[#1E293B] flex items-center justify-center overflow-hidden shrink-0">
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
                      <span
                        className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black shrink-0 shadow-xs"
                        title="WhatsApp Terverifikasi"
                      >
                        ✓
                      </span>
                    ) : (
                      <span
                        className="w-2 h-2 rounded-full bg-amber-400 shrink-0 animate-pulse"
                        title="Belum Verifikasi WhatsApp"
                      />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={logout}
                    title="Keluar dari Akun"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-rose-50 border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center text-[#FF6B95] cursor-pointer transition-transform hover:scale-105 shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => openOtpModal()}
                  className="neo-btn bg-white hover:bg-pink-50 text-xs py-1.5 px-3 sm:px-3.5 cursor-pointer flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#FF6B95]" />
                  <span>Masuk</span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Mobile Clean 2nd-Row Navigation Bar */}
      <div className="sm:hidden px-3 pb-2 pt-0.5">
        <div
          className={`grid ${isAdminAuthenticated ? 'grid-cols-4' : 'grid-cols-3'} gap-1 bg-slate-100 p-1 rounded-2xl border-2 border-[#1E293B]`}
        >
          <button
            type="button"
            onClick={handleGoHome}
            className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'storefront'
                ? 'bg-[#FF6B95] text-white shadow-xs'
                : 'text-[#0F172A]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>Toko</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('warranty')}
            className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'warranty'
                ? 'bg-[#FF6B95] text-white shadow-xs'
                : 'text-[#0F172A]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Garansi</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('history')}
            className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'history'
                ? 'bg-[#FF6B95] text-white shadow-xs'
                : 'text-[#0F172A]'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Riwayat</span>
          </button>

          {isAdminAuthenticated && (
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'admin' ? 'storefront' : 'admin')}
              className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'admin'
                  ? 'bg-[#74B483] text-white shadow-xs'
                  : 'bg-emerald-100 text-[#2D6A4F]'
              }`}
            >
              <span>⚡</span>
              <span>Admin</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

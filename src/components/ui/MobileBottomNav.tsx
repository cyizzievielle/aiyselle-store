'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { Home, LayoutGrid, ShoppingCart, ShieldCheck, FileText, Zap } from 'lucide-react';

export default function MobileBottomNav() {
  const {
    viewMode,
    setViewMode,
    closeAppDetail,
    cart,
    openCartModal,
    isAdminAuthenticated,
  } = useAppStore();

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const goHome = () => {
    closeAppDetail();
    setViewMode('storefront');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goCatalog = () => {
    closeAppDetail();
    setViewMode('storefront');
    setTimeout(() => {
      document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <nav
      aria-label="Navigasi Mobile"
      className="sm:hidden fixed bottom-2.5 left-3 right-3 z-40 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-pink-200 dark:border-slate-700 shadow-[0_8px_24px_rgba(255,107,149,0.16)] px-1.5 py-1.5 grid grid-cols-5 items-center gap-1"
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={goHome}
        className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
          viewMode === 'storefront' ? 'text-[#FF6B95]' : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        {viewMode === 'storefront' && (
          <motion.span
            layoutId="mobileBottomActive"
            className="absolute inset-0 rounded-xl bg-pink-50 dark:bg-pink-950/50 -z-10"
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          />
        )}
        <Home className="w-4 h-4 mb-0.5" />
        <span>Toko</span>
      </motion.button>

      {!isAdminAuthenticated ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={goCatalog}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4 mb-0.5 text-[#74B483]" />
          <span>Katalog</span>
        </motion.button>
      ) : (
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setViewMode(viewMode === 'admin' ? 'storefront' : 'admin')}
          className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
            viewMode === 'admin' ? 'text-[#74B483]' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {viewMode === 'admin' && (
            <motion.span
              layoutId="mobileBottomActive"
              className="absolute inset-0 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 -z-10"
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            />
          )}
          <Zap className="w-4 h-4 mb-0.5" />
          <span>Admin</span>
        </motion.button>
      )}

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => setViewMode('warranty')}
        className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
          viewMode === 'warranty' ? 'text-[#74B483]' : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        {viewMode === 'warranty' && (
          <motion.span
            layoutId="mobileBottomActive"
            className="absolute inset-0 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 -z-10"
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          />
        )}
        <ShieldCheck className="w-4 h-4 mb-0.5" />
        <span>Garansi</span>
      </motion.button>

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => setViewMode('history')}
        className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
          viewMode === 'history' ? 'text-[#FF6B95]' : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        {viewMode === 'history' && (
          <motion.span
            layoutId="mobileBottomActive"
            className="absolute inset-0 rounded-xl bg-pink-50 dark:bg-pink-950/50 -z-10"
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          />
        )}
        <FileText className="w-4 h-4 mb-0.5" />
        <span>Riwayat</span>
      </motion.button>

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={openCartModal}
        className="relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
      >
        <div className="relative">
          <ShoppingCart className="w-4 h-4 mb-0.5 text-[#FF6B95]" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#74B483] text-white text-[8.5px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span>Keranjang</span>
      </motion.button>
    </nav>
  );
}

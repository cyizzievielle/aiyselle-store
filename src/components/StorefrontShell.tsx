'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/lib/store';
import Navbar from '@/components/ui/Navbar';
import StorefrontView from '@/components/customer/StorefrontView';
import WarrantyClaimView from '@/components/customer/WarrantyClaimView';
import CustomerOrderHistoryView from '@/components/customer/CustomerOrderHistoryView';
import AuthModal from '@/components/customer/AuthModal';
import CheckoutModal from '@/components/customer/CheckoutModal';
import CartModal from '@/components/customer/CartModal';
import InvoiceModal from '@/components/customer/InvoiceModal';
import InfoNoticeModal from '@/components/customer/InfoNoticeModal';
import ProfileModal from '@/components/customer/ProfileModal';
import AdminView from '@/components/admin/AdminView';
import AdminPasswordModal from '@/components/admin/AdminPasswordModal';
import { CursorEffects } from '@/components/ui/MotionEffects';
import MobileBottomNav from '@/components/ui/MobileBottomNav';
import MusicPlayerWidget from '@/components/ui/MusicPlayerWidget';
import WelcomeSplashGate from '@/components/ui/WelcomeSplashGate';
import { ArrowUp } from 'lucide-react';

interface StorefrontShellProps {
  initialProductSlug?: string;
  initialCategory?: string;
}

export default function StorefrontShell({ initialProductSlug, initialCategory }: StorefrontShellProps) {
  const {
    viewMode,
    setViewMode,
    isAdminAuthenticated,
    openAdminAuthModal,
    products,
    detailProduct,
    openAppDetail,
    closeAppDetail,
  } = useAppStore();
  const [globalNoticeOpen, setGlobalNoticeOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const hasMountedScrollRef = useRef(false);

  // Scroll to top whenever switching views (Toko / Garansi / Riwayat / Admin) or opening/closing product detail
  useEffect(() => {
    if (!hasMountedScrollRef.current) {
      hasMountedScrollRef.current = true;
      return;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [viewMode, detailProduct?.id]);

  // Sync initial /slug product route on mount
  useEffect(() => {
    if (initialProductSlug) {
      const matched = products.find(
        (p) => p.id.toLowerCase() === initialProductSlug.toLowerCase()
      );
      if (matched) {
        setViewMode('storefront');
        openAppDetail(matched);
      }
    } else {
      closeAppDetail();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialProductSlug]);

  // Browser back/forward popstate support
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const parts = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase().split('/').filter(Boolean);
      if (parts.length === 0) {
        closeAppDetail();
        return;
      }
      const lastSeg = parts[parts.length - 1];
      const matched = products.find((p) => p.id.toLowerCase() === lastSeg);
      if (matched) {
        openAppDetail(matched);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [products, openAppDetail, closeAppDetail]);

  // Show Back-to-Top button after scrolling
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Secret shortcut: ?cyiz=1, #cyiz, or Ctrl+Shift+A
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkAndTriggerAdmin = () => {
        const params = new URLSearchParams(window.location.search);
        if (
          params.get('cyiz') === '1' ||
          params.get('cyiz') === 'true' ||
          window.location.hash === '#cyiz'
        ) {
          if (isAdminAuthenticated) {
            setViewMode('admin');
          } else {
            openAdminAuthModal();
          }
        }
      };

      checkAndTriggerAdmin();

      const handleHashChange = () => {
        checkAndTriggerAdmin();
      };
      window.addEventListener('hashchange', handleHashChange);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
          e.preventDefault();
          if (isAdminAuthenticated) {
            setViewMode('admin');
          } else {
            openAdminAuthModal();
          }
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('hashchange', handleHashChange);
      };
    }
  }, [openAdminAuthModal, isAdminAuthenticated, setViewMode]);

  const renderCurrentView = () => {
    switch (viewMode) {
      case 'warranty':
        return <WarrantyClaimView />;
      case 'history':
        return <CustomerOrderHistoryView />;
      case 'admin':
        return isAdminAuthenticated ? <AdminView /> : <StorefrontView />;
      case 'storefront':
      default:
        return <StorefrontView initialCategory={initialCategory} />;
    }
  };

  if (viewMode === 'admin' && isAdminAuthenticated) {
    return (
      <div className="min-h-screen text-[#0F172A] dark:text-slate-100">
        <AdminView />
        <AdminPasswordModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-rose-300 selection:text-rose-900">
      <CursorEffects />
      {/* Top Navbar */}
      <Navbar onOpenNotice={() => setGlobalNoticeOpen(true)} />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-3 sm:px-6 pt-4 sm:pt-8 flex-1">
        {renderCurrentView()}
      </div>

      {/* Scroll-to-Top Floating Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="fixed bottom-[136px] sm:bottom-24 right-4 sm:right-6 z-40 w-10 h-10 rounded-full bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] flex items-center justify-center text-[#0F172A] hover:bg-pink-50 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer animate-in fade-in"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.5]" />
        </button>
      )}

      {/* Modals */}
      <AuthModal />
      <ProfileModal />
      <CheckoutModal />
      <CartModal />
      <InvoiceModal />
      <MusicPlayerWidget />
      <WelcomeSplashGate />
      <MobileBottomNav />
      <InfoNoticeModal
        isOpen={globalNoticeOpen}
        onClose={() => setGlobalNoticeOpen(false)}
      />
      <AdminPasswordModal />

      {/* Footer & Official Profile */}
      <footer className="mt-10 sm:mt-16 border-t-2 border-[#1E293B] bg-white pt-6 pb-24 sm:py-8 px-4 text-xs text-[#0F172A] space-y-6">
        <div className="max-w-7xl mx-auto space-y-5">
          {/* Official Profile Badge Card */}
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-pink-50 via-white to-emerald-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex items-center gap-3">
              <img
                src="/images/aiyselle-logo.svg"
                alt="Aiyselle Store Logo"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Aiyselle (@aiyselle)
                  </h4>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300">
                    Verified Seller
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  Toko Akun Digital Premium &amp; Solusi Hiburan Murah Bergaransi 100% Anti-Macet.
                </p>
              </div>
            </div>

            {/* Official Social & Proof Links */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="https://wa.me/6285175312601"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-black border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
              >
                <span>💬 WA: 0851-7531-2601</span>
              </a>

              <a
                href="https://x.com/aiyselle"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-2xl bg-[#0F172A] hover:bg-black text-white text-xs font-black border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
              >
                <span>𝕏 @aiyselle</span>
              </a>

              <a
                href="https://t.me/aiyselleproofs"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-2xl bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-black border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
              >
                <span>📢 Proof: t.me/aiyselleproofs</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">✨</span>
              <span className="font-fun font-bold text-base text-[#0F172A]">
                aiyselle store
              </span>
              <span className="text-[11px] text-slate-500 font-semibold">
                • jajan akun premium digital &amp; full garansi replace
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode('storefront')}
                className={`hover:text-[#FF6B95] transition-colors cursor-pointer ${
                  viewMode === 'storefront' ? 'text-[#FF6B95] underline font-black' : 'text-slate-600'
                }`}
              >
                Katalog Toko
              </button>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() => setViewMode('warranty')}
                className={`hover:text-[#FF6B95] transition-colors cursor-pointer ${
                  viewMode === 'warranty' ? 'text-[#FF6B95] underline font-black' : 'text-slate-600'
                }`}
              >
                Garansi &amp; Refund
              </button>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() => setViewMode('history')}
                className={`hover:text-[#FF6B95] transition-colors cursor-pointer ${
                  viewMode === 'history' ? 'text-[#FF6B95] underline font-black' : 'text-slate-600'
                }`}
              >
                Riwayat Pesanan
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <p className="text-[11px] text-slate-500 font-semibold">
                dibuat dengan <span className="text-[#FF6B95]">❤</span> untuk custie setia aiyselle
              </p>
              <button
                type="button"
                id="footer-admin-lock-btn"
                onClick={openAdminAuthModal}
                className="text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 transition-colors p-1 rounded-md text-[11px] cursor-pointer"
                title="Akses Admin (Password Protected)"
              >
                🔒
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

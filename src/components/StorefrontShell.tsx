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
import WelcomeSplashGate from '@/components/ui/WelcomeSplashGate';
import { LockCuteIcon } from '@/components/ui/CustomIcons';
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
      <WelcomeSplashGate />
      <MobileBottomNav />
      <InfoNoticeModal
        isOpen={globalNoticeOpen}
        onClose={() => setGlobalNoticeOpen(false)}
      />
      <AdminPasswordModal />

      {/* Minimalist Pastel Footer */}
      <footer className="mt-10 border-t border-pink-200/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm py-5 pb-24 sm:pb-6 px-4 text-xs text-[#0F172A] dark:text-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img
              src="/images/aiyselle-profile.png"
              alt="Aiyselle"
              className="w-8 h-8 rounded-full object-contain bg-pink-50 border border-pink-200 shrink-0"
            />
            <span className="font-fun font-bold text-sm">
              Aiyselle <span className="text-[#FF6B95]">Store</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-50 text-[#FF6B95] font-bold">
              Verified ✓
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-slate-500">
            <button type="button" onClick={() => setViewMode('storefront')} className="hover:text-[#FF6B95] cursor-pointer">
              Katalog
            </button>
            <button type="button" onClick={() => setViewMode('warranty')} className="hover:text-[#FF6B95] cursor-pointer">
              Garansi
            </button>
            <button type="button" onClick={() => setViewMode('history')} className="hover:text-[#FF6B95] cursor-pointer">
              Riwayat
            </button>
            <a href="https://wa.me/6285175312601" target="_blank" rel="noopener noreferrer" className="hover:text-[#5CA984]">
              WhatsApp
            </a>
            <a href="https://t.me/aiyselleproofs" target="_blank" rel="noopener noreferrer" className="hover:text-[#0088cc]">
              Proofs
            </a>
            <a href="https://x.com/aiyselle" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B95]">
              𝕏
            </a>
            <button
              type="button"
              id="footer-admin-lock-btn"
              onClick={openAdminAuthModal}
              className="text-slate-400 hover:text-[#FF6B95] p-1 rounded-md cursor-pointer inline-flex items-center"
              title="Admin"
            >
              <LockCuteIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

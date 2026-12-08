'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import Navbar from '@/components/ui/Navbar';
import StorefrontView from '@/components/customer/StorefrontView';
import WarrantyClaimView from '@/components/customer/WarrantyClaimView';
import CustomerOrderHistoryView from '@/components/customer/CustomerOrderHistoryView';
import AuthModal from '@/components/customer/AuthModal';
import CheckoutModal from '@/components/customer/CheckoutModal';
import InvoiceModal from '@/components/customer/InvoiceModal';
import InfoNoticeModal from '@/components/customer/InfoNoticeModal';
import ProfileModal from '@/components/customer/ProfileModal';
import AdminView from '@/components/admin/AdminView';
import AdminPasswordModal from '@/components/admin/AdminPasswordModal';
import { CursorEffects } from '@/components/ui/MotionEffects';
import { Sparkles, Heart, ShieldCheck, Lock } from 'lucide-react';

export default function Home() {
  const {
    viewMode,
    setViewMode,
    isAdminAuthenticated,
    openAdminAuthModal,
  } = useAppStore();
  const [globalNoticeOpen, setGlobalNoticeOpen] = useState(false);

  // Secret shortcut: ?cyiz=1, #cyiz, or Ctrl+Shift+A
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkAndTriggerAdmin = () => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('cyiz') === '1' || params.get('cyiz') === 'true' || window.location.hash === '#cyiz') {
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
        if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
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
        return <StorefrontView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-rose-300 selection:text-rose-900">
      <CursorEffects />
      {/* Top Navbar */}
      <Navbar onOpenNotice={() => setGlobalNoticeOpen(true)} />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-6 sm:pt-8 flex-1">
        {renderCurrentView()}
      </div>

      {/* Modals */}
      <AuthModal />
      <ProfileModal />
      <CheckoutModal />
      <InvoiceModal />
      <InfoNoticeModal
        isOpen={globalNoticeOpen}
        onClose={() => setGlobalNoticeOpen(false)}
      />
      <AdminPasswordModal />

      {/* Footer & Official Profile */}
      <footer className="mt-16 border-t-2 border-[#1E293B] bg-white py-8 px-4 text-xs text-[#0F172A] space-y-6">
        <div className="max-w-7xl mx-auto space-y-5">
          {/* Official Profile Badge Card */}
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-pink-50 via-white to-emerald-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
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

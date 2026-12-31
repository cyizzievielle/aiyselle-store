import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { isSupabaseConfigured, fetchSupabaseOrders, subscribeToOrders } from '@/lib/supabase';
import AdminSidebar from './AdminSidebar';
import OverviewTab from './OverviewTab';
import OrdersTab from './OrdersTab';
import FinanceTab from './FinanceTab';
import WarrantyTab from './WarrantyTab';
import RenewTab from './RenewTab';
import VouchersTab from './VouchersTab';
import CustomersTab from './CustomersTab';
import XLeadsTab from './XLeadsTab';
import WebsiteOrdersTab from './WebsiteOrdersTab';
import MusicTab from './MusicTab';
import QuickReplyModal from './QuickReplyModal';
import WaBotModal from './WaBotModal';
import { ShoppingBag, Database, CheckCircle2, Sparkles, X, Lock } from 'lucide-react';

export default function AdminView() {
  const { adminTab, setViewMode, setOrders, customers, addCustomer, logoutAdmin } = useAppStore();
  const [showDbModal, setShowDbModal] = useState(false);
  const [showWaBotModal, setShowWaBotModal] = useState(false);
  const isDbLive = isSupabaseConfigured();

  // Sync registered customer accounts into Admin Customers list
  useEffect(() => {
    fetch('/api/customer-auth')
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.accounts)) {
          data.accounts.forEach((acc: {
            id: string;
            username: string;
            displayName: string;
            phone: string;
            avatar?: string;
            waVerified?: boolean;
            createdAt?: string;
          }) => {
            const exists = useAppStore
              .getState()
              .customers.some(
                (c) =>
                  c.wa.replace(/\D/g, '') === acc.phone.replace(/\D/g, '') ||
                  c.id === acc.id
              );
            if (!exists) {
              addCustomer({
                id: acc.id,
                name: acc.displayName,
                wa: acc.phone,
                email: '',
                joinDate: (acc.createdAt || new Date().toISOString()).split('T')[0],
                totalOrders: 0,
                totalSpend: 0,
                activeSubscriptions: [],
                avatar: acc.avatar || '🌸',
                waVerified: Boolean(acc.waVerified),
                notes: `@${acc.username}`,
              });
            }
          });
        }
      })
      .catch(() => {});
  }, [addCustomer]);

  // Sync Supabase Orders & Realtime updates
  useEffect(() => {
    if (!isDbLive) return;

    // Initial fetch
    fetchSupabaseOrders().then((data) => {
      if (data && data.length > 0) {
        setOrders(data);
      }
    });

    // Realtime subscription
    const unsubscribe = subscribeToOrders(() => {
      fetchSupabaseOrders().then((data) => {
        if (data && data.length > 0) {
          setOrders(data);
        }
      });
    });

    return () => {
      unsubscribe();
    };
  }, [isDbLive, setOrders]);

  const renderActiveTab = () => {
    switch (adminTab) {
      case 'overview':
        return <OverviewTab />;
      case 'orders':
        return <OrdersTab />;
      case 'finance':
        return <FinanceTab />;
      case 'warranty':
        return <WarrantyTab />;
      case 'renew':
        return <RenewTab />;
      case 'vouchers':
        return <VouchersTab />;
      case 'customers':
        return <CustomersTab />;
      case 'x-leads':
        return <XLeadsTab />;
      case 'website-orders':
        return <WebsiteOrdersTab />;
      case 'music':
        return <MusicTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="pb-24 md:pb-12">
      <div className="flex flex-col md:flex-row items-start gap-3 md:gap-5">
        {/* Left Sticky Vertical Sidebar */}
        <aside className="w-full md:w-56 lg:w-64 shrink-0 md:sticky md:top-24 z-20">
          <AdminSidebar />
        </aside>

        {/* Right Main Content Area */}
        <div className="flex-1 w-full min-w-0 space-y-3 sm:space-y-4">
          {/* Admin Title Bar */}
          <div className="flex flex-row items-center justify-between gap-2 bg-white p-3 sm:p-5 rounded-2xl sm:rounded-3xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h1 className="text-base sm:text-2xl font-fun font-bold text-[#0F172A] tracking-tight truncate">
                  Pusat Kendali Admin
                </h1>
                
                {isDbLive ? (
                  <span className="text-[9.5px] sm:text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] border border-emerald-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="hidden sm:inline">Supabase Live (Postgres &amp; Storage)</span>
                    <span className="sm:hidden">DB Live</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowDbModal(true)}
                    className="text-[9.5px] sm:text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 hover:bg-pink-200 text-[#FF6B95] border border-pink-300 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Database className="w-2.5 h-2.5" />
                    <span>Local DB</span>
                  </button>
                )}
              </div>
              <p className="hidden sm:block text-xs text-slate-500 font-medium mt-0.5">
                Kelola pesanan, verifikasi garansi, keuangan otomatis, dan order website.
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowWaBotModal(true)}
                className="neo-btn text-xs py-1.5 px-2.5 sm:py-2 sm:px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-850 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer font-bold"
                title="Bot WhatsApp Resmi (085175312601) & Gateway Setting"
              >
                <span>🤖</span>
                <span className="hidden sm:inline">Bot WA (085175312601)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowDbModal(true)}
                className="neo-btn text-xs py-1.5 px-2.5 sm:py-2 sm:px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer"
                title="Status & Panduan Database"
              >
                <Database className="w-3.5 h-3.5 text-slate-600" />
                <span className="hidden sm:inline">Database</span>
              </button>

              <button
                onClick={() => setViewMode('storefront')}
                className="neo-btn text-[11px] sm:text-xs py-1.5 px-2.5 sm:py-2 sm:px-3.5 bg-white hover:bg-pink-50 text-[#0F172A] border-[#1E293B] shadow-[2px_2px_0px_#FF6B95] flex items-center gap-1 cursor-pointer transition-transform hover:scale-102"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#FF6B95]" />
                <span className="hidden sm:inline">Lihat Web Customer</span>
                <span className="sm:hidden">Toko</span>
              </button>

              <button
                type="button"
                onClick={logoutAdmin}
                className="neo-btn text-xs py-1.5 px-2.5 sm:py-2 sm:px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-rose-300 shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer"
                title="Kunci & Keluar dari Panel Admin"
              >
                <Lock className="w-3.5 h-3.5 text-rose-600" />
                <span className="hidden sm:inline">Kunci Admin</span>
              </button>
            </div>
          </div>

          {/* Full Width Main Tab Content */}
          <main className="w-full min-w-0">
            {renderActiveTab()}
          </main>
        </div>
      </div>

      {/* Quick Reply Modal (Available everywhere in Admin) */}
      <QuickReplyModal />

      {/* Database Connection & Setup Modal */}
      {showDbModal && (
        <div className="modal-overlay p-4 sm:p-5" onClick={() => setShowDbModal(false)}>
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-lg w-full text-[#0F172A] p-5 sm:p-6 my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 border-2 border-[#1E293B] text-white flex items-center justify-center font-bold text-lg shadow-[2px_2px_0px_#1E293B]">
                  <Database className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-fun font-bold text-base text-[#0F172A]">
                    Status Database Supabase
                  </h3>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    PostgreSQL + Supabase Storage + Realtime Webhook
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDbModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              {/* Status Box */}
              <div
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-between ${
                  isDbLive
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{isDbLive ? '🟢' : '📦'}</span>
                  <div>
                    <strong className="block font-bold">
                      {isDbLive ? 'Supabase Terhubung & Live!' : 'Mode Local Demo (Aktif)'}
                    </strong>
                    <span className="text-[10.5px] opacity-80 block">
                      {isDbLive
                        ? 'Pesanan & struk tersimpan permanen di cloud database.'
                        : 'Data disimpan di localStorage browser. Siap disambungkan ke Supabase.'}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-black px-2 py-1 rounded-md bg-white/80 border border-slate-300">
                  {isDbLive ? 'Connected' : 'Local Fallback'}
                </span>
              </div>

              {/* 3 Step Setup Guide */}
              <div className="space-y-2.5">
                <h4 className="font-fun font-bold text-xs uppercase tracking-wider text-[#0F172A] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF6B95]" />
                  <span>3 Langkah Cepat Sambungkan Supabase (Gratis):</span>
                </h4>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center text-[10px] font-black shrink-0">
                      1
                    </span>
                    <div>
                      <strong>Buat Project di Supabase:</strong>
                      <p className="text-slate-500 text-[11px]">
                        Buka{' '}
                        <a
                          href="https://supabase.com"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#FF6B95] font-bold underline"
                        >
                          supabase.com
                        </a>
                        , login lalu klik <em>New Project</em> (Pilih region Singapore agar super cepat).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center text-[10px] font-black shrink-0">
                      2
                    </span>
                    <div>
                      <strong>Jalankan Skrip SQL Schema:</strong>
                      <p className="text-slate-500 text-[11px]">
                        Buka menu <strong>SQL Editor</strong> di dashboard Supabase, lalu jalankan query dari file{' '}
                        <code className="bg-slate-200 px-1 py-0.5 rounded font-mono font-bold">
                          supabase-schema.sql
                        </code>{' '}
                        yang sudah tersedia di root proyek ini.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center text-[10px] font-black shrink-0">
                      3
                    </span>
                    <div>
                      <strong>Masukkan API Keys ke .env.local:</strong>
                      <p className="text-slate-500 text-[11px]">
                        Buka Settings &gt; API di Supabase, lalu salin URL &amp; Anon Key ke file{' '}
                        <code className="bg-slate-200 px-1 py-0.5 rounded font-mono font-bold">.env.local</code>:
                      </p>
                      <pre className="mt-1 p-2 bg-[#0F172A] text-emerald-400 rounded-xl font-mono text-[10px] overflow-x-auto">
                        NEXT_PUBLIC_SUPABASE_URL=https://xyz.supabase.co{'\n'}
                        NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh...
                      </pre>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits Box */}
              <div className="p-3 rounded-2xl bg-pink-50/60 border border-pink-200 text-[11px] text-pink-950 space-y-1">
                <strong>🎀 Keunggulan Supabase untuk Aiyselle Store:</strong>
                <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                  <li>Penyimpanan struk transfer QRIS/DANA tidak akan membebani kuota browser.</li>
                  <li>Realtime: Admin otomatis dapat notifikasi saat customer upload bukti bayar.</li>
                  <li>Free tier 100% gratis (500MB database + 1GB file storage).</li>
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setShowDbModal(false)}
                className="neo-btn text-xs py-2 px-4 bg-[#1E293B] text-white border-[#1E293B] shadow-[2px_2px_0px_#74B483] cursor-pointer"
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Bot Gateway Management Modal */}
      <WaBotModal isOpen={showWaBotModal} onClose={() => setShowWaBotModal(false)} />
    </div>
  );
}

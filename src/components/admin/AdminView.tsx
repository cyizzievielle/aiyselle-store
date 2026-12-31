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
import {
  ShoppingBag,
  Database,
  CheckCircle2,
  Sparkles,
  X,
  Lock,
  LayoutDashboard,
  ShoppingCart,
  Globe,
  Menu,
  TrendingUp,
  ShieldAlert,
  CalendarClock,
  TicketPercent,
  Users,
  Music,
} from 'lucide-react';

export default function AdminView() {
  const { adminTab, setAdminTab, setViewMode, setOrders, orders, warranties, customers, addCustomer, logoutAdmin } = useAppStore();
  const [showDbModal, setShowDbModal] = useState(false);
  const [showWaBotModal, setShowWaBotModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDbLive = isSupabaseConfigured();
  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const openWarrantyCount = warranties.filter((w) => w.status === 'open').length;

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
    <div className="min-h-screen flex flex-col">
      {/* STANDALONE ADMIN TOP BAR (Tema Pastel Pink & Mint senada, terpisah dari Navbar Buyer) */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#FFF1F5] via-white to-[#F2FDF7] dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 text-[#0F172A] dark:text-white border-b-2 border-[#1E293B] shadow-[0_3px_0px_#9BE0BE]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF6B95] to-[#9BE0BE] text-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center text-sm font-black shrink-0">
              ⚡
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-fun font-bold text-sm sm:text-base tracking-tight truncate">
                  Aiyselle <span className="text-[#FF6B95]">Admin</span>
                </span>
                {isDbLive ? (
                  <span className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] border border-emerald-300 flex items-center gap-1 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>DB Live</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowDbModal(true)}
                    className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300 cursor-pointer shrink-0"
                  >
                    Local DB
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowWaBotModal(true)}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#2D6A4F] text-xs font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer"
              title="Bot WA (085175312601)"
            >
              <span>🤖</span>
              <span className="hidden sm:inline">Bot WA</span>
            </button>

            <button
              type="button"
              onClick={() => setShowDbModal(true)}
              className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F172A] text-xs font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer"
              title="Database"
            >
              <Database className="w-3.5 h-3.5 text-[#5CA984]" />
              <span className="hidden sm:inline">Database</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('storefront')}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#FF6B95] hover:bg-[#ff5583] text-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] text-[11px] sm:text-xs font-black flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ke Toko Buyer</span>
              <span className="sm:hidden">Toko</span>
            </button>

            <button
              type="button"
              onClick={logoutAdmin}
              className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="Kunci & Keluar Admin"
            >
              <Lock className="w-3.5 h-3.5 text-rose-600" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN ADMIN WORKSPACE */}
      <div className="max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 sm:py-6 pb-24 md:pb-12 flex-1">
        <div className="flex flex-col md:flex-row items-start gap-5">
          {/* Desktop Left Sidebar Only */}
          <aside className="hidden md:block w-56 lg:w-64 shrink-0 sticky top-20 z-20">
            <AdminSidebar />
          </aside>

          {/* Main Tab Content */}
          <main className="flex-1 w-full min-w-0">
            {renderActiveTab()}
          </main>
        </div>
      </div>

      {/* MOBILE ADMIN BOTTOM BAR (Tema Pastel Pink & Mint, User Friendly) */}
      <nav
        aria-label="Navigasi Admin Mobile"
        className="md:hidden fixed bottom-2.5 left-3 right-3 z-40 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-[#1E293B] shadow-[0_6px_20px_rgba(15,23,42,0.15)] px-1.5 py-1.5 grid grid-cols-4 gap-1"
      >
        <button
          type="button"
          onClick={() => { setAdminTab('overview'); setMobileMenuOpen(false); }}
          className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
            adminTab === 'overview' && !mobileMenuOpen ? 'bg-pink-50 text-[#FF6B95]' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 mb-0.5" />
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => { setAdminTab('orders'); setMobileMenuOpen(false); }}
          className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
            adminTab === 'orders' && !mobileMenuOpen ? 'bg-pink-50 text-[#FF6B95]' : 'text-slate-500'
          }`}
        >
          <div className="relative">
            <ShoppingCart className="w-4 h-4 mb-0.5" />
            {newOrdersCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#FF6B95] text-white text-[8.5px] font-black flex items-center justify-center">
                {newOrdersCount}
              </span>
            )}
          </div>
          <span>Pesanan</span>
        </button>

        <button
          type="button"
          onClick={() => { setAdminTab('website-orders'); setMobileMenuOpen(false); }}
          className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
            adminTab === 'website-orders' && !mobileMenuOpen ? 'bg-emerald-50 text-[#5CA984]' : 'text-slate-500'
          }`}
        >
          <Globe className="w-4 h-4 mb-0.5" />
          <span>Order Web</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className={`relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer ${
            mobileMenuOpen ? 'bg-[#FF6B95] text-white' : 'text-slate-500'
          }`}
        >
          <div className="relative">
            <Menu className="w-4 h-4 mb-0.5" />
            {openWarrantyCount > 0 && (
              <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-amber-400" />
            )}
          </div>
          <span>Menu Lain</span>
        </button>
      </nav>

      {/* MOBILE ADMIN DRAWER SHEET */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-xs flex items-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full bg-white dark:bg-slate-900 rounded-t-3xl border-t-2 border-[#1E293B] p-4 pb-24 space-y-3 animate-in slide-in-from-bottom-4 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-pink-100">
              <span className="font-fun font-bold text-sm text-[#0F172A]">Menu Admin Lainnya</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-7 h-7 rounded-full bg-pink-50 border border-pink-200 flex items-center justify-center text-xs font-bold text-[#FF6B95]"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
              {[
                { id: 'finance' as const, label: 'Keuangan', icon: TrendingUp },
                { id: 'warranty' as const, label: 'Garansi', icon: ShieldAlert },
                { id: 'renew' as const, label: 'Perpanjangan', icon: CalendarClock },
                { id: 'vouchers' as const, label: 'Voucher', icon: TicketPercent },
                { id: 'customers' as const, label: 'Pelanggan', icon: Users },
                { id: 'music' as const, label: 'Musik Toko', icon: Music },
              ].map((item) => {
                const Icon = item.icon;
                const active = adminTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setAdminTab(item.id); setMobileMenuOpen(false); }}
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2px_2px_0px_#9BE0BE]'
                        : 'bg-pink-50/40 text-[#0F172A] border-slate-200 hover:border-[#FF6B95]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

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

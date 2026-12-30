'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { AdminTab } from '@/lib/types';
import {
  LayoutDashboard,
  ShoppingCart,
  TrendingUp,
  ShieldAlert,
  CalendarClock,
  TicketPercent,
  Users,
  Radio,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  Lock,
  KeyRound,
  Check,
  X,
  Globe,
} from 'lucide-react';

interface TabItem {
  id: AdminTab;
  label: string;
  badge?: number | string;
  badgeColor?: 'pink' | 'emerald' | 'amber';
  icon: React.ComponentType<{ className?: string }>;
}

export default function AdminSidebar() {
  const {
    adminTab,
    setAdminTab,
    setViewMode,
    orders,
    warranties,
    renewals,
    tweets,
    logoutAdmin,
    changeAdminPassword,
  } = useAppStore();

  const [isChangePasswordOpen, setIsChangePasswordOpen] = React.useState(false);
  const [newPasswordVal, setNewPasswordVal] = React.useState('');
  const [passwordNotice, setPasswordNotice] = React.useState('');

  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const openWarrantyCount = warranties.filter((w) => w.status === 'open').length;
  const urgentRenewCount = renewals.filter((r) => r.daysLeft <= 3 && !r.notified).length;
  const newTweetsCount = tweets.filter((t) => t.status === 'new').length;

  const NAV_ITEMS: TabItem[] = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Pesanan', icon: ShoppingCart, badge: newOrdersCount || undefined, badgeColor: 'pink' },
    { id: 'finance', label: 'Keuangan', icon: TrendingUp },
    { id: 'warranty', label: 'Garansi', icon: ShieldAlert, badge: openWarrantyCount || undefined, badgeColor: 'amber' },
    { id: 'renew', label: 'Perpanjangan', icon: CalendarClock, badge: urgentRenewCount || undefined, badgeColor: 'emerald' },
    { id: 'vouchers', label: 'Voucher Promo', icon: TicketPercent },
    { id: 'website-orders', label: 'Order Website', icon: Globe },
    { id: 'customers', label: 'Data Pelanggan', icon: Users },
    { id: 'x-leads', label: 'Radar X (Leads)', icon: Radio, badge: newTweetsCount ? `${newTweetsCount} Baru` : 'Live', badgeColor: 'pink' },
  ];

  return (
    <div className="bg-white p-3.5 sm:p-4 rounded-3xl border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#74B483] space-y-4">
      {/* Sidebar Header Brand (Desktop) */}
      <div className="hidden md:flex items-center gap-3 pb-3 border-b-2 border-slate-100">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#74B483] border-2 border-[#1E293B] text-white flex items-center justify-center text-lg shadow-[2px_2px_0px_#1E293B] shrink-0">
          ⚡
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-fun font-bold text-sm text-[#0F172A] truncate">
              Aiyselle Admin
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <p className="text-[10px] text-slate-500 font-semibold truncate">
            Pusat Kontrol Toko
          </p>
        </div>
      </div>

      {/* Navigation Menu List: Vertical on Desktop, Horizontal Scroll on Mobile */}
      <nav className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-1 md:pb-0 no-scrollbar">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = adminTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setAdminTab(item.id)}
              className={`flex items-center justify-between gap-2.5 py-2.5 px-3.5 rounded-2xl text-xs font-fun font-bold transition-all cursor-pointer shrink-0 md:shrink md:w-full text-left ${
                isActive
                  ? 'bg-[#FF6B95] text-white border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#74B483] md:translate-x-1'
                  : 'bg-slate-50/80 md:bg-white hover:bg-pink-50/60 text-[#0F172A] border-2 border-transparent hover:border-[#1E293B] shadow-2xs'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : item.id === 'x-leads' ? 'text-[#FF6B95]' : 'text-[#74B483]'
                  }`}
                />
                <span className="truncate whitespace-nowrap">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-[9.5px] px-2 py-0.5 rounded-full font-black border leading-none shrink-0 ${
                    isActive
                      ? 'bg-white text-[#FF6B95] border-[#1E293B]'
                      : item.badgeColor === 'pink'
                      ? 'bg-pink-100 text-[#FF6B95] border-pink-300'
                      : item.badgeColor === 'amber'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-emerald-100 text-[#2D6A4F] border-emerald-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Sidebar Shortcuts */}
      <div className="pt-3 border-t-2 border-slate-100 space-y-2">
        <button
          type="button"
          onClick={() => setViewMode('storefront')}
          className="w-full py-2 px-3 rounded-2xl bg-pink-50 hover:bg-pink-100 text-[#BE123C] text-xs font-black border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer transition-transform hover:-translate-y-0.5"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Lihat Tampilan Toko</span>
        </button>

        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => {
              setNewPasswordVal('');
              setPasswordNotice('');
              setIsChangePasswordOpen(true);
            }}
            className="py-1.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-[10.5px] font-bold border border-[#1E293B] flex items-center justify-center gap-1 cursor-pointer"
            title="Ubah Password Admin"
          >
            <KeyRound className="w-3 h-3 text-[#FF6B95]" />
            <span>Ganti PIN</span>
          </button>

          <button
            type="button"
            onClick={logoutAdmin}
            className="py-1.5 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10.5px] font-bold border border-rose-300 flex items-center justify-center gap-1 cursor-pointer"
            title="Kunci & Keluar dari Panel Admin"
          >
            <Lock className="w-3 h-3 text-rose-600" />
            <span>Kunci Admin</span>
          </button>
        </div>

        <div className="hidden md:block p-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-[10px] text-slate-600 font-semibold space-y-1">
          <div className="flex items-center justify-between">
            <span>Admin WA:</span>
            <a
              href="https://wa.me/6285175312601"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-emerald-700 font-bold hover:underline"
            >
              085175312601
            </a>
          </div>
          <div className="flex items-center justify-between">
            <span>Proof Telegram:</span>
            <a
              href="https://t.me/aiyselleproofs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#0088cc] font-bold hover:underline"
            >
              aiyselleproofs
            </a>
          </div>
        </div>
      </div>

      {/* Modal Ubah Password Admin */}
      {isChangePasswordOpen && (
        <div
          className="modal-overlay p-4"
          onClick={() => setIsChangePasswordOpen(false)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-sm w-full p-5 text-[#0F172A] my-auto space-y-3.5 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">🔑</span>
                <h4 className="font-fun font-bold text-sm text-[#0F172A]">
                  Ganti Password Admin
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsChangePasswordOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Password Baru:
                </label>
                <input
                  type="text"
                  value={newPasswordVal}
                  onChange={(e) => setNewPasswordVal(e.target.value)}
                  placeholder="Masukkan password baru..."
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              {passwordNotice && (
                <p className="text-[11px] font-bold text-emerald-700">
                  {passwordNotice}
                </p>
              )}

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    if (!newPasswordVal.trim()) return;
                    const res = await changeAdminPassword(newPasswordVal.trim());
                    setPasswordNotice(res.success ? '✓ Password berhasil diubah!' : `⚠️ ${res.message || 'Gagal mengubah password'}`);
                    if (res.success) {
                      setTimeout(() => {
                        setIsChangePasswordOpen(false);
                      }, 800);
                    }
                  }}
                  className="neo-btn flex-1 py-2 px-3 bg-[#74B483] hover:bg-[#3D6E4A] text-white border-[#1E293B] text-xs font-bold cursor-pointer"
                >
                  Simpan Password
                </button>
                <button
                  type="button"
                  onClick={() => setIsChangePasswordOpen(false)}
                  className="neo-btn py-2 px-3 bg-slate-100 hover:bg-slate-200 border-[#1E293B] text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

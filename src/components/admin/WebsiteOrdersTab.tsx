'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  getInitialWebsiteOrders,
  saveWebsiteOrders,
  WebsiteOrder,
  WebsiteOrderStatus,
  DEFAULT_WEBSITE_ORDERS,
} from '@/lib/website-orders-data';
import {
  Check,
  ClipboardList,
  Copy,
  ExternalLink,
  Globe,
  Search,
} from 'lucide-react';

const STATUS_META: Record<
  WebsiteOrderStatus,
  { label: string; step: number; badgeClass: string; emoji: string }
> = {
  queued: {
    label: 'Antrean',
    step: 1,
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    emoji: '⏳',
  },
  building: {
    label: 'Dikerjakan',
    step: 2,
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    emoji: '🛠️',
  },
  preview: {
    label: 'Preview',
    step: 3,
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
    emoji: '👀',
  },
  live: {
    label: 'Live! 🚀',
    step: 4,
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    emoji: '✨',
  },
};

export default function WebsiteOrdersTab() {
  const [subTab, setSubTab] = useState<'track' | 'recap'>('recap');
  const [websiteOrders, setWebsiteOrders] = useState<WebsiteOrder[]>(DEFAULT_WEBSITE_ORDERS);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | WebsiteOrderStatus>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setWebsiteOrders(getInitialWebsiteOrders());
  }, []);

  const handleUpdateOrderStatus = (id: string, nextStatus: WebsiteOrderStatus) => {
    const noteMap: Record<WebsiteOrderStatus, string> = {
      queued: 'Dalam antrean pengerjaan ⏳',
      building: 'Sedang proses desain & setup website 🛠️',
      preview: 'Preview siap dicek! 👀',
      live: 'Website sudah live! 🚀✨',
    };
    const updated = websiteOrders.map((o) =>
      o.id === id ? { ...o, status: nextStatus, progressNote: noteMap[nextStatus] } : o
    );
    setWebsiteOrders(updated);
    saveWebsiteOrders(updated);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return websiteOrders.filter((o) => {
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.storeName.toLowerCase().includes(q) ||
        o.whatsapp.toLowerCase().includes(q) ||
        o.targetUrl.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [websiteOrders, query, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Header + Sub-tabs (Track & Rekap) */}
      <div className="p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#FF6B95]" />
            <h2 className="font-fun font-bold text-lg text-[#0F172A]">
              Order Custom Website ({websiteOrders.length})
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Kelola progres pengerjaan (Track) dan lihat Rekapan Format lengkap di sini.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-300 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSubTab('recap')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              subTab === 'recap'
                ? 'bg-[#FF6B95] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Rekapan Format</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('track')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              subTab === 'track'
                ? 'bg-[#4E7C59] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Track Order</span>
          </button>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama toko, ID (WEB-001), WA, atau link..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border-2 border-[#1E293B] bg-white text-xs font-semibold outline-none focus:border-[#FF6B95]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'queued', 'building', 'preview', 'live'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                statusFilter === f
                  ? 'bg-[#1E293B] text-white border-[#1E293B]'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {f === 'all' ? 'Semua' : STATUS_META[f].label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {subTab === 'track' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((order) => {
            const meta = STATUS_META[order.status];
            return (
              <div
                key={order.id}
                className="p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono font-black text-slate-400">{order.id}</span>
                    <h3 className="font-fun font-bold text-base text-[#0F172A]">{order.storeName}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">{order.tagline}</p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as WebsiteOrderStatus)}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-xl border border-slate-300 bg-white cursor-pointer"
                  >
                    <option value="queued">⏳ Antrean</option>
                    <option value="building">🛠️ Dikerjakan</option>
                    <option value="preview">👀 Preview</option>
                    <option value="live">✨ Live! 🚀</option>
                  </select>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {(['queued', 'building', 'preview', 'live'] as WebsiteOrderStatus[]).map((st, i) => {
                    const active = meta.step >= i + 1;
                    return (
                      <div key={st} className="space-y-1">
                        <div
                          className={`h-2 rounded-full ${
                            active ? 'bg-gradient-to-r from-[#FF6B95] to-[#4E7C59]' : 'bg-slate-200'
                          }`}
                        />
                        <span
                          className={`block text-[9.5px] font-bold text-center ${
                            active ? 'text-[#0F172A]' : 'text-slate-400'
                          }`}
                        >
                          {STATUS_META[st].label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 rounded-2xl bg-pink-50/60 border border-pink-200 text-xs flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-700 truncate">📌 {order.progressNote}</span>
                  {order.targetUrl.startsWith('http') && (
                    <a
                      href={order.targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#4E7C59] text-white font-bold text-[10px] shrink-0"
                    >
                      <span>Buka</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((order) => {
            const meta = STATUS_META[order.status];
            return (
              <div
                key={order.id}
                className="p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-black text-[#FF6B95]">
                        {order.id} • {order.targetUrl.replace('https://', '')}
                      </span>
                      <h3 className="font-fun font-bold text-base text-[#0F172A]">{order.storeName}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(order.rawForm);
                        setCopiedId(order.id);
                        setTimeout(() => setCopiedId(null), 1800);
                      }}
                      className="px-2.5 py-1 rounded-xl bg-pink-50 border border-pink-200 text-[10.5px] font-bold text-[#FF6B95] flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedId === order.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === order.id ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="text-[11px] space-y-1 text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <p><strong>Warna &amp; Gaya:</strong> {order.colors} ({order.style})</p>
                    <p><strong>Kontak:</strong> WA {order.whatsapp} • Tele {order.telegram} • X {order.twitter}</p>
                    <p><strong>Promo &amp; Bayar:</strong> {order.promoCode} • {order.paymentMethods}</p>
                    <p><strong>Request:</strong> {order.specialRequest}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className={`text-[10.5px] font-black px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}>
                    {meta.emoji} {meta.label}
                  </span>

                  <select
                    value={order.status}
                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as WebsiteOrderStatus)}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-xl border border-slate-300 bg-white cursor-pointer"
                  >
                    <option value="queued">Antrean</option>
                    <option value="building">Dikerjakan</option>
                    <option value="preview">Preview</option>
                    <option value="live">Live! 🚀</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

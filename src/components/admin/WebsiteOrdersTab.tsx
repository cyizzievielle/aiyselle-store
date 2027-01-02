'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  getDeletedWebsiteOrderIds,
  getInitialWebsiteOrders,
  saveWebsiteOrders,
  markWebsiteOrderDeleted,
  sortWebsiteOrders,
  WebsiteOrder,
  WebsiteOrderStatus,
  DEFAULT_WEBSITE_ORDERS,
} from '@/lib/website-orders-data';
import {
  deleteSupabaseWebsiteOrder,
  fetchSupabaseWebsiteOrders,
  subscribeToWebsiteOrders,
  upsertSupabaseWebsiteOrder,
} from '@/lib/supabase';
import {
  Check,
  ClipboardList,
  Copy,
  ExternalLink,
  Globe,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import WebsitePreviewThumb from '@/components/ui/WebsitePreviewThumb';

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
  const [detailOrder, setDetailOrder] = useState<WebsiteOrder | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Add/Edit form fields
  const [fStoreName, setFStoreName] = useState('');
  const [fWebType, setFWebType] = useState<WebsiteOrder['webType']>('store');
  const [fTagline, setFTagline] = useState('');
  const [fTargetUrl, setFTargetUrl] = useState('');
  const [fDomainAddon, setFDomainAddon] = useState('');
  const [fColors, setFColors] = useState('');
  const [fStyle, setFStyle] = useState('Pastel Lucu');
  const [fWhatsapp, setFWhatsapp] = useState('');
  const [fTelegram, setFTelegram] = useState('');
  const [fTwitter, setFTwitter] = useState('');
  const [fPromoCode, setFPromoCode] = useState('');
  const [fPaymentMethods, setFPaymentMethods] = useState('QRIS');
  const [fSpecialRequest, setFSpecialRequest] = useState('');
  const [fStatus, setFStatus] = useState<WebsiteOrderStatus>('queued');
  const [fProgressNote, setFProgressNote] = useState('');
  const [fRawForm, setFRawForm] = useState('');

  useEffect(() => {
    setWebsiteOrders(getInitialWebsiteOrders());
    let active = true;
    const syncRemote = () => {
      fetchSupabaseWebsiteOrders().then((remote) => {
        if (!active || remote.length === 0) return;
        const deletedIds = getDeletedWebsiteOrderIds();
        setWebsiteOrders((prev) => {
          const byId = new Map<string, WebsiteOrder>();
          prev.forEach((o) => byId.set(o.id, o));
          remote.forEach((o) => {
            if (!deletedIds.has(o.id)) byId.set(o.id, o);
          });
          const merged = sortWebsiteOrders(Array.from(byId.values()));
          saveWebsiteOrders(merged);
          return merged;
        });
      });
    };
    syncRemote();
    const unsub = subscribeToWebsiteOrders(syncRemote);
    return () => {
      active = false;
      unsub();
    };
  }, []);

  const handleUpdateOrderStatus = (id: string, nextStatus: WebsiteOrderStatus) => {
    const noteMap: Record<WebsiteOrderStatus, string> = {
      queued: 'Dalam antrean pengerjaan ⏳',
      building: 'Sedang proses desain & setup website 🛠️',
      preview: 'Preview siap dicek! 👀',
      live: 'Website sudah live! 🚀✨',
    };
    const updated = websiteOrders.map((o) => {
      if (o.id !== id) return o;
      const nextOrder = { ...o, status: nextStatus, progressNote: noteMap[nextStatus] };
      upsertSupabaseWebsiteOrder(nextOrder);
      return nextOrder;
    });
    setWebsiteOrders(updated);
    saveWebsiteOrders(updated);
  };

  const openAddModal = () => {
    setEditingId(null);
    setFStoreName('');
    setFWebType('store');
    setFTagline('');
    setFTargetUrl('');
    setFDomainAddon('');
    setFColors('Pastel Pink & Matcha');
    setFStyle('Pastel Lucu');
    setFWhatsapp('');
    setFTelegram('');
    setFTwitter('');
    setFPromoCode('');
    setFPaymentMethods('QRIS');
    setFSpecialRequest('');
    setFStatus('building');
    setFProgressNote('Sedang proses pengerjaan 🛠️');
    setFRawForm('');
    setFormOpen(true);
  };

  const openEditModal = (order: WebsiteOrder) => {
    setEditingId(order.id);
    setFStoreName(order.storeName);
    setFWebType(order.webType);
    setFTagline(order.tagline);
    setFTargetUrl(order.targetUrl === '-' ? '' : order.targetUrl);
    setFDomainAddon(order.domainAddon === '-' ? '' : order.domainAddon);
    setFColors(order.colors);
    setFStyle(order.style);
    setFWhatsapp(order.whatsapp === '-' ? '' : order.whatsapp);
    setFTelegram(order.telegram === '-' ? '' : order.telegram);
    setFTwitter(order.twitter === '-' ? '' : order.twitter);
    setFPromoCode(order.promoCode === '-' ? '' : order.promoCode);
    setFPaymentMethods(order.paymentMethods);
    setFSpecialRequest(order.specialRequest === '-' ? '' : order.specialRequest);
    setFStatus(order.status);
    setFProgressNote(order.progressNote);
    setFRawForm(order.rawForm);
    setFormOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fStoreName.trim()) return;

    const normalizedUrl = fTargetUrl.trim()
      ? fTargetUrl.trim().startsWith('http')
        ? fTargetUrl.trim()
        : `https://${fTargetUrl.trim()}`
      : '-';

    const generatedRaw =
      fRawForm.trim() ||
      `• nama toko   : ${fStoreName.trim()}\n• tagline     : ${fTagline.trim() || '-'}\n• warna/gaya  : ${fColors.trim() || '-'} (${fStyle.trim() || '-'})\n• kontak      : WA ${fWhatsapp.trim() || '-'} | Tele ${fTelegram.trim() || '-'} | X ${fTwitter.trim() || '-'}\n• promo/bayar : ${fPromoCode.trim() || '-'} | ${fPaymentMethods.trim() || '-'}\n• link        : ${normalizedUrl}`;

    let updated: WebsiteOrder[];
    let targetOrderToSync: WebsiteOrder | undefined;
    if (editingId) {
      updated = websiteOrders.map((o) => {
        if (o.id !== editingId) return o;
        targetOrderToSync = {
          ...o,
          storeName: fStoreName.trim(),
          webType: fWebType,
          tagline: fTagline.trim() || '-',
          targetUrl: normalizedUrl,
          domainAddon: fDomainAddon.trim() || '-',
          colors: fColors.trim() || '-',
          style: fStyle.trim() || '-',
          whatsapp: fWhatsapp.trim() || '-',
          telegram: fTelegram.trim() || '-',
          twitter: fTwitter.trim() || '-',
          promoCode: fPromoCode.trim() || '-',
          paymentMethods: fPaymentMethods.trim() || '-',
          specialRequest: fSpecialRequest.trim() || '-',
          status: fStatus,
          progressNote: fProgressNote.trim() || STATUS_META[fStatus].label,
          rawForm: generatedRaw,
        };
        return targetOrderToSync;
      });
    } else {
      const nextNum =
        websiteOrders.reduce((max, o) => {
          const n = parseInt(o.id.replace(/\D/g, ''), 10);
          return Number.isNaN(n) ? max : Math.max(max, n);
        }, 0) + 1;
      const newOrder: WebsiteOrder = {
        id: `WEB-${String(nextNum).padStart(3, '0')}`,
        webType: fWebType,
        storeName: fStoreName.trim(),
        tagline: fTagline.trim() || 'Custom Website Store',
        onlineHours: '-',
        logoNote: '-',
        bannerNote: '-',
        colors: fColors.trim() || '-',
        style: fStyle.trim() || 'Custom',
        specialRequest: fSpecialRequest.trim() || '-',
        whatsapp: fWhatsapp.trim() || '-',
        telegram: fTelegram.trim() || '-',
        twitter: fTwitter.trim() || '-',
        instagram: '-',
        categories: '-',
        productList: '-',
        promoCode: fPromoCode.trim() || '-',
        warrantyTerms: '-',
        paymentMethods: fPaymentMethods.trim() || 'QRIS',
        adminPassword: '••••••••',
        targetUrl: normalizedUrl,
        domainAddon: fDomainAddon.trim() || '-',
        testiLink: '-',
        status: fStatus,
        progressNote: fProgressNote.trim() || 'Dalam pengerjaan 🛠️',
        createdAt: new Date().toISOString(),
        rawForm: generatedRaw,
      };
      targetOrderToSync = newOrder;
      updated = [newOrder, ...websiteOrders];
    }

    if (targetOrderToSync) {
      upsertSupabaseWebsiteOrder(targetOrderToSync);
    }
    setWebsiteOrders(updated);
    saveWebsiteOrders(updated);
    setFormOpen(false);
  };

  const handleDeleteOrder = (order: WebsiteOrder) => {
    if (typeof window !== 'undefined' && !window.confirm(`Hapus web order "${order.storeName}" (${order.id})?`)) {
      return;
    }
    const updated = websiteOrders.filter((o) => o.id !== order.id);
    setWebsiteOrders(updated);
    saveWebsiteOrders(updated);
    markWebsiteOrderDeleted(order.id);
    deleteSupabaseWebsiteOrder(order.id);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = websiteOrders.filter((o) => {
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.storeName.toLowerCase().includes(q) ||
        o.whatsapp.toLowerCase().includes(q) ||
        o.targetUrl.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
    return sortWebsiteOrders(list);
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

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={openAddModal}
            className="px-3.5 py-2 rounded-xl bg-[#FF6B95] hover:bg-[#E11D48] text-white text-xs font-fun font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Web Order</span>
          </button>

          <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-300">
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
                  ? 'bg-[#74B483] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </button>
          </div>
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
                className="p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#74B483] space-y-3"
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

                <WebsitePreviewThumb order={order} />

                <div className="grid grid-cols-4 gap-1.5">
                  {(['queued', 'building', 'preview', 'live'] as WebsiteOrderStatus[]).map((st, i) => {
                    const active = meta.step >= i + 1;
                    return (
                      <div key={st} className="space-y-1">
                        <div
                          className={`h-2 rounded-full ${
                            active ? 'bg-gradient-to-r from-[#FF6B95] to-[#74B483]' : 'bg-slate-200'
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
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(order)}
                      title="Edit Web Order"
                      className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-[#0F172A] cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteOrder(order)}
                      title="Hapus Web Order"
                      className="p-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    {order.targetUrl.startsWith('http') && (
                      <a
                        href={order.targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#74B483] text-white font-bold text-[10px]"
                      >
                        <span>Buka</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-pink-50 border-b-2 border-[#1E293B] text-[11px] font-black uppercase tracking-wider text-[#0F172A]">
                  <th className="py-3 px-3.5 whitespace-nowrap">ID &amp; Toko</th>
                  <th className="py-3 px-3.5 whitespace-nowrap">Tema &amp; Request</th>
                  <th className="py-3 px-3.5 whitespace-nowrap">Kontak</th>
                  <th className="py-3 px-3.5 whitespace-nowrap">Promo &amp; Bayar</th>
                  <th className="py-3 px-3.5 whitespace-nowrap">Link</th>
                  <th className="py-3 px-3.5 whitespace-nowrap">Status</th>
                  <th className="py-3 px-3.5 text-right whitespace-nowrap">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((order) => {
                  const meta = STATUS_META[order.status];
                  return (
                    <tr key={order.id} className="hover:bg-pink-50/30 transition-colors align-top">
                      <td className="py-3 px-3.5 min-w-[160px]">
                        <span className="text-[10px] font-mono font-black text-[#FF6B95] block">
                          {order.id}
                        </span>
                        <span className="font-fun font-bold text-sm text-[#0F172A] block">
                          {order.storeName}
                        </span>
                        <span className="text-[10.5px] text-slate-500 line-clamp-1">
                          {order.onlineHours}
                        </span>
                      </td>

                      <td className="py-3 px-3.5 min-w-[200px] max-w-[240px]">
                        <p className="font-semibold text-[#0F172A] line-clamp-1">{order.colors}</p>
                        <p className="text-[10.5px] text-slate-500 line-clamp-1">{order.style}</p>
                        {order.specialRequest && order.specialRequest !== '-' && (
                          <p className="text-[10.5px] text-[#74B483] font-medium line-clamp-1 mt-0.5">
                            Req: {order.specialRequest}
                          </p>
                        )}
                      </td>

                      <td className="py-3 px-3.5 min-w-[155px] text-[11px] text-slate-600 space-y-0.5">
                        <p className="font-mono font-bold text-[#0F172A] truncate max-w-[160px]">
                          WA: {order.whatsapp}
                        </p>
                        <p className="truncate max-w-[160px]">Tele: {order.telegram}</p>
                        <p className="truncate max-w-[160px]">X: {order.twitter}</p>
                      </td>

                      <td className="py-3 px-3.5 min-w-[155px] text-[11px] text-slate-600 space-y-0.5">
                        <p>
                          Promo:{' '}
                          <span className="font-mono font-bold text-[#FF6B95]">
                            {order.promoCode}
                          </span>
                        </p>
                        <p className="line-clamp-1">{order.paymentMethods}</p>
                      </td>

                      <td className="py-3 px-3.5 min-w-[140px]">
                        {order.targetUrl.startsWith('http') ? (
                          <a
                            href={order.targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono font-bold text-[11px] text-[#74B483] hover:underline"
                          >
                            <span>{order.targetUrl.replace('https://', '')}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-[11px] text-slate-400">-</span>
                        )}
                        {order.domainAddon && order.domainAddon !== '-' && (
                          <span className="block text-[10px] text-slate-500 mt-0.5">
                            Add-on: {order.domainAddon}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order.id, e.target.value as WebsiteOrderStatus)
                          }
                          className={`text-[11px] font-black px-2.5 py-1 rounded-full border cursor-pointer outline-none ${meta.badgeClass}`}
                        >
                          <option value="queued">⏳ Antrean</option>
                          <option value="building">🛠️ Dikerjakan</option>
                          <option value="preview">👀 Preview</option>
                          <option value="live">✨ Live! 🚀</option>
                        </select>
                      </td>

                      <td className="py-3 px-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setDetailOrder(order)}
                            className="px-2 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[10.5px] font-bold text-[#0F172A] cursor-pointer"
                          >
                            Detail
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(order)}
                            title="Edit"
                            className="p-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteOrder(order)}
                            title="Hapus"
                            className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(order.rawForm);
                              setCopiedId(order.id);
                              setTimeout(() => setCopiedId(null), 1800);
                            }}
                            className="px-2 py-1 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-[10.5px] font-bold text-[#FF6B95] inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === order.id ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedId === order.id ? 'Tersalin' : 'Salin'}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {formOpen && (
        <div
          className="modal-overlay p-4 z-50 flex items-center justify-center"
          onClick={() => setFormOpen(false)}
        >
          <form
            onSubmit={handleSaveForm}
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[6px_6px_0px_#1E293B] max-w-xl w-full p-5 space-y-3.5 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h3 className="font-fun font-bold text-base text-[#0F172A]">
                {editingId ? `✏️ Edit Web Order (${editingId})` : '➕ Tambah Web Order Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Nama Toko / Web *</label>
                <input
                  type="text"
                  required
                  value={fStoreName}
                  onChange={(e) => setFStoreName(e.target.value)}
                  placeholder="cth: Webstore Emily"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Jenis Website</label>
                <select
                  value={fWebType}
                  onChange={(e) => setFWebType(e.target.value as WebsiteOrder['webType'])}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                >
                  <option value="store">Website Store</option>
                  <option value="game">Web Store Game Needs</option>
                  <option value="birthday">Web Birthday</option>
                  <option value="undangan">Web Undangan</option>
                  <option value="custom">Web Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Tagline</label>
                <input
                  type="text"
                  value={fTagline}
                  onChange={(e) => setFTagline(e.target.value)}
                  placeholder="Tagline singkat..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Status Pengerjaan</label>
                <select
                  value={fStatus}
                  onChange={(e) => setFStatus(e.target.value as WebsiteOrderStatus)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-bold outline-none focus:border-[#FF6B95]"
                >
                  <option value="queued">⏳ Antrean</option>
                  <option value="building">🛠️ Dikerjakan</option>
                  <option value="preview">👀 Preview</option>
                  <option value="live">✨ Live! 🚀</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Link Website</label>
                <input
                  type="text"
                  value={fTargetUrl}
                  onChange={(e) => setFTargetUrl(e.target.value)}
                  placeholder="cth: https://tokokamu.pages.dev"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Domain Add-On</label>
                <input
                  type="text"
                  value={fDomainAddon}
                  onChange={(e) => setFDomainAddon(e.target.value)}
                  placeholder="cth: tokokamu.my.id"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Warna</label>
                <input
                  type="text"
                  value={fColors}
                  onChange={(e) => setFColors(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Gaya Tampilan</label>
                <input
                  type="text"
                  value={fStyle}
                  onChange={(e) => setFStyle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">WhatsApp</label>
                <input
                  type="text"
                  value={fWhatsapp}
                  onChange={(e) => setFWhatsapp(e.target.value)}
                  placeholder="628..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Telegram / X</label>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    value={fTelegram}
                    onChange={(e) => setFTelegram(e.target.value)}
                    placeholder="@tele"
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                  />
                  <input
                    type="text"
                    value={fTwitter}
                    onChange={(e) => setFTwitter(e.target.value)}
                    placeholder="@x"
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Kode Promo</label>
                <input
                  type="text"
                  value={fPromoCode}
                  onChange={(e) => setFPromoCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Metode Bayar</label>
                <input
                  type="text"
                  value={fPaymentMethods}
                  onChange={(e) => setFPaymentMethods(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
            </div>

            <div className="text-xs space-y-2.5">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Catatan Progres (Track Order)</label>
                <input
                  type="text"
                  value={fProgressNote}
                  onChange={(e) => setFProgressNote(e.target.value)}
                  placeholder="cth: Sedang proses pengerjaan 🛠️"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Request Khusus</label>
                <input
                  type="text"
                  value={fSpecialRequest}
                  onChange={(e) => setFSpecialRequest(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Format Teks Lengkap (opsional)</label>
                <textarea
                  rows={3}
                  value={fRawForm}
                  onChange={(e) => setFRawForm(e.target.value)}
                  placeholder="Kosongkan untuk generate otomatis dari kolom di atas..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-mono font-medium outline-none focus:border-[#FF6B95]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold border border-slate-300 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#FF6B95] hover:bg-[#E11D48] text-white text-xs font-fun font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] cursor-pointer"
              >
                {editingId ? 'Simpan Perubahan' : 'Tambah Order'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Detail Modal for Full Format */}
      {detailOrder && (
        <div
          className="modal-overlay p-4 z-50 flex items-center justify-center"
          onClick={() => setDetailOrder(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[6px_6px_0px_#1E293B] max-w-lg w-full p-5 space-y-3 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-mono font-black text-[#FF6B95]">
                  {detailOrder.id}
                </span>
                <h3 className="font-fun font-bold text-base text-[#0F172A]">
                  {detailOrder.storeName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="text-xs space-y-1 text-slate-700 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <p><strong>Tagline:</strong> {detailOrder.tagline}</p>
              <p><strong>Kategori:</strong> {detailOrder.categories}</p>
              <p><strong>List Produk:</strong> {detailOrder.productList}</p>
              <p><strong>Garansi:</strong> {detailOrder.warrantyTerms}</p>
              <p><strong>Logo/Banner:</strong> {detailOrder.logoNote} | {detailOrder.bannerNote}</p>
            </div>

            <pre className="p-3 rounded-2xl bg-[#FFFDF9] border border-pink-200 text-[11px] font-sans whitespace-pre-wrap leading-relaxed text-slate-700 max-h-60 overflow-y-auto">
              {detailOrder.rawForm}
            </pre>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(detailOrder.rawForm);
                  setCopiedId(detailOrder.id);
                  setTimeout(() => setCopiedId(null), 1800);
                }}
                className="px-4 py-2 rounded-xl bg-[#FF6B95] text-white text-xs font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] cursor-pointer inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Format Lengkap</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

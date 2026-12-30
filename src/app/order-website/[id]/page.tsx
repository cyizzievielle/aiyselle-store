'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import Navbar from '@/components/ui/Navbar';
import InfoNoticeModal from '@/components/customer/InfoNoticeModal';
import AdminPasswordModal from '@/components/admin/AdminPasswordModal';
import { useAppStore } from '@/lib/store';
import {
  DEFAULT_WEBSITE_ORDERS,
  getInitialWebsiteOrders,
  saveWebsiteOrders,
  WebsiteOrder,
} from '@/lib/website-orders-data';
import {
  fetchSupabaseWebsiteOrderById,
  uploadWebsiteAssetToSupabase,
  upsertSupabaseWebsiteOrder,
} from '@/lib/supabase';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Palette,
  QrCode,
  Send,
  Sparkles,
  Upload,
  Lock,
} from 'lucide-react';

const STATUS_STYLE: Record<
  WebsiteOrder['status'],
  { label: string; badge: string }
> = {
  queued: { label: '⏳ Dalam Antrean', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
  building: { label: '🛠️ Dikerjakan', badge: 'bg-pink-100 text-[#E11D48] border-pink-300' },
  preview: { label: '👀 Preview Siap', badge: 'bg-sky-100 text-sky-900 border-sky-300' },
  live: { label: '🚀 Sudah Live!', badge: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
};

export default function WebsiteOrderInvoicePage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const rawId = decodeURIComponent(params?.id || '').toUpperCase();
  const keyParam = searchParams.get('key') || '';
  const { isAdminAuthenticated, openAdminAuthModal } = useAppStore();

  const [order, setOrder] = useState<WebsiteOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedForm, setCopiedForm] = useState(false);
  const [uploadingProof, setUploadingProof] = useState(false);
  const [proofMessage, setProofMessage] = useState('');
  const [waVerifyInput, setWaVerifyInput] = useState('');
  const [waVerified, setWaVerified] = useState(false);
  const [waVerifyError, setWaVerifyError] = useState('');
  const [isLocalOwner, setIsLocalOwner] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aiyselle_my_website_invoices');
      if (saved) {
        const ids: string[] = JSON.parse(saved);
        setIsLocalOwner(ids.includes(rawId));
      }
    } catch {
      // ignore
    }
  }, [rawId]);

  const hasAccess =
    Boolean(isAdminAuthenticated) ||
    isLocalOwner ||
    waVerified ||
    Boolean(order?.accessKey && keyParam && keyParam === order.accessKey);

  const handleVerifyBuyerWa = (e: React.FormEvent) => {
    e.preventDefault();
    setWaVerifyError('');
    if (!order) return;
    const cleanInput = waVerifyInput.replace(/\D/g, '');
    const cleanOrderWa = (order.whatsapp || '').replace(/\D/g, '');
    if (
      cleanInput.length >= 6 &&
      cleanOrderWa &&
      (cleanOrderWa.endsWith(cleanInput.slice(-6)) || cleanInput.endsWith(cleanOrderWa.slice(-6)))
    ) {
      setWaVerified(true);
    } else {
      setWaVerifyError('Nomor WhatsApp tidak cocok dengan data order ini.');
    }
  };

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const localList = getInitialWebsiteOrders();
      const localMatch =
        localList.find((o) => o.id.toUpperCase() === rawId) ||
        DEFAULT_WEBSITE_ORDERS.find((o) => o.id.toUpperCase() === rawId) ||
        null;

      if (localMatch && active) {
        setOrder(localMatch);
      }

      const remoteMatch = await fetchSupabaseWebsiteOrderById(rawId);
      if (remoteMatch && active) {
        setOrder(remoteMatch);
      }
      if (active) setLoading(false);
    }
    if (rawId) load();
    return () => {
      active = false;
    };
  }, [rawId]);

  const invoiceUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/order-website/${rawId}`
      : `https://aiyselle.my.id/order-website/${rawId}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(invoiceUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyForm = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.rawForm || '');
    setCopiedForm(true);
    setTimeout(() => setCopiedForm(false), 2000);
  };

  const handleProofUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !order) return;
    setUploadingProof(true);
    setProofMessage('');
    const res = await uploadWebsiteAssetToSupabase(order.id, 'proof', file);
    if (res.url) {
      const updated: WebsiteOrder = { ...order, paymentProofUrl: res.url };
      setOrder(updated);
      const list = getInitialWebsiteOrders();
      const merged = list.some((o) => o.id === updated.id)
        ? list.map((o) => (o.id === updated.id ? updated : o))
        : [updated, ...list];
      saveWebsiteOrders(merged);
      await upsertSupabaseWebsiteOrder(updated);
      setProofMessage('✅ Bukti transfer tersimpan & siap dicek admin!');
    } else {
      setProofMessage(res.error || 'Gagal mengunggah bukti transfer.');
    }
    setUploadingProof(false);
  };

  const parsePricelistRows = (o: WebsiteOrder) => {
    if (o.pricelistItems && o.pricelistItems.length > 0) return o.pricelistItems;
    if (!o.productList || o.productList === '-') return [];
    return o.productList
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && line !== '-')
      .map((line) => {
        const clean = line.replace(/^[•\-\*]\s*/, '');
        const parts = clean.split('|').map((s) => s.trim());
        return {
          app: parts[0] || clean,
          variant: parts[1] || '-',
          price: parts[2] || '-',
          modal: parts[3] || '',
        };
      });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FFFDF9] dark:bg-slate-950 text-[#0F172A] dark:text-slate-100"
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 107, 149, 0.14) 1.25px, transparent 1.25px)',
        backgroundSize: '22px 22px',
      }}
    >
      <Navbar onOpenNotice={() => setNoticeOpen(true)} />

      <main className="max-w-4xl mx-auto w-full px-3 sm:px-6 py-5 sm:py-8 space-y-5 flex-1 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/order-website"
            className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-900 hover:bg-[#FEF08A] border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] text-xs font-bold flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF6B95]" />
            <span>Kembali ke Order Website</span>
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            className="px-3.5 py-2 rounded-2xl bg-pink-50 dark:bg-slate-900 hover:bg-pink-100 border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#74B483] text-xs font-black text-[#FF6B95] flex items-center gap-1.5 cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Invoice Tersalin ✓' : 'Salin Link Invoice'}</span>
          </button>
        </div>

        {loading && !order ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] text-center text-xs font-bold text-slate-500">
            Memuat detail invoice #{rawId}...
          </div>
        ) : !order ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] text-center space-y-3">
            <h1 className="font-fun font-bold text-lg">Invoice #{rawId} Tidak Ditemukan</h1>
            <p className="text-xs text-slate-500">
              Pastikan ID invoice benar atau order sudah disimpan ke database.
            </p>
            <Link
              href="/order-website"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#FF6B95] text-white text-xs font-bold border-2 border-[#1E293B]"
            >
              Buat Order Website Baru
            </Link>
          </div>
        ) : !hasAccess ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] max-w-md mx-auto space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-pink-100 border-2 border-[#1E293B] flex items-center justify-center mx-auto text-[#FF6B95]">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h1 className="font-fun font-bold text-lg">Invoice Privat #{order.id}</h1>
              <p className="text-xs text-slate-500">
                Halaman invoice ini hanya dapat diakses oleh <strong>Buyer</strong> dan <strong>Admin</strong>.
              </p>
            </div>

            <form onSubmit={handleVerifyBuyerWa} className="space-y-2.5 text-left">
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                Masuk sebagai Buyer (No. WhatsApp saat order)
              </label>
              <input
                type="tel"
                value={waVerifyInput}
                onChange={(e) => setWaVerifyInput(e.target.value)}
                placeholder="cth: 081234567890"
                className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold outline-none focus:border-[#FF6B95]"
              />
              {waVerifyError && (
                <p className="text-[11px] font-bold text-rose-600">{waVerifyError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#FF6B95] text-white text-xs font-fun font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] cursor-pointer"
              >
                Buka Invoice Buyer
              </button>
            </form>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => openAdminAuthModal()}
                className="text-xs font-black text-[#74B483] hover:underline cursor-pointer"
              >
                ⚡ Login Admin untuk Buka Semua Invoice
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* INVOICE HEADER */}
            <section className="p-5 rounded-3xl bg-gradient-to-br from-[#FFF1F5] via-white to-[#ECFDF5] dark:from-slate-900 dark:to-slate-800 border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B] space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {order.logoUrl ? (
                    <img
                      src={order.logoUrl}
                      alt={order.storeName}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-[#1E293B] shadow-[2px_2px_0px_#FF6B95] bg-white shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-pink-100 border-2 border-[#1E293B] flex items-center justify-center text-2xl shrink-0">
                      🎀
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-full bg-[#FEF08A] text-[#0F172A] border border-[#1E293B]">
                        INVOICE #{order.id}
                      </span>
                      <span
                        className={`text-[10.5px] font-black px-2.5 py-0.5 rounded-full border ${STATUS_STYLE[order.status].badge}`}
                      >
                        {STATUS_STYLE[order.status].label}
                      </span>
                    </div>
                    <h1 className="font-fun font-bold text-xl sm:text-2xl text-[#0F172A] dark:text-white mt-1">
                      {order.storeName}
                    </h1>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
                      {order.tagline}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right bg-white/90 dark:bg-slate-900 px-3.5 py-2 rounded-2xl border-2 border-[#1E293B] shadow-[2px_2px_0px_#74B483]">
                  <span className="text-[10px] font-black text-slate-500 uppercase block">
                    Total Tagihan Web
                  </span>
                  <span className="font-mono font-black text-lg text-[#E11D48]">
                    Rp {(order.price || 90000).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {order.targetUrl && order.targetUrl !== '-' && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-pink-200/70 text-xs">
                  <span className="font-mono font-bold text-[#2D6A4F] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#74B483]" />
                    <span>{order.targetUrl}</span>
                  </span>
                  {order.status === 'live' && order.targetUrl.startsWith('http') && (
                    <a
                      href={order.targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#74B483] text-white font-black text-[11px] border border-[#1E293B]"
                    >
                      <span>Buka Web</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </section>

            {/* MEDIA: GAMBAR PROFILE & BANNER */}
            {(order.logoUrl || order.bannerUrl) && (
              <section className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] space-y-3">
                <h2 className="font-fun font-bold text-sm flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#FF6B95]" />
                  <span>Aset Gambar Profile &amp; Banner</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {order.logoUrl && (
                    <div className="p-3 rounded-2xl bg-pink-50/50 dark:bg-slate-800 border border-pink-200 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>🖼️ Logo / Foto Profile</span>
                        <a
                          href={order.logoUrl}
                          download={`logo-${order.id}.png`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#FF6B95] hover:underline inline-flex items-center gap-1 text-[11px]"
                        >
                          <Download className="w-3 h-3" /> Unduh
                        </a>
                      </div>
                      <img
                        src={order.logoUrl}
                        alt="Logo Profile"
                        className="w-28 h-28 object-cover rounded-2xl border-2 border-[#1E293B] bg-white mx-auto"
                      />
                    </div>
                  )}
                  {order.bannerUrl && (
                    <div className="p-3 rounded-2xl bg-emerald-50/50 dark:bg-slate-800 border border-emerald-200 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>🎀 Banner Toko</span>
                        <a
                          href={order.bannerUrl}
                          download={`banner-${order.id}.png`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2D6A4F] hover:underline inline-flex items-center gap-1 text-[11px]"
                        >
                          <Download className="w-3 h-3" /> Unduh
                        </a>
                      </div>
                      <img
                        src={order.bannerUrl}
                        alt="Banner Toko"
                        className="w-full max-h-36 object-cover rounded-2xl border-2 border-[#1E293B] bg-white"
                      />
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* DETAIL DATA & DESAIN */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] space-y-2.5 text-xs">
                <h2 className="font-fun font-bold text-sm flex items-center gap-2 text-[#FF6B95]">
                  <Palette className="w-4 h-4" />
                  <span>Identitas, Tema &amp; Request</span>
                </h2>
                <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  <div><strong>Jam Online:</strong> {order.onlineHours}</div>
                  <div><strong>Gaya Tampilan:</strong> {order.style}</div>
                  <div><strong>Palet Warna:</strong> {order.colors}</div>
                  <div><strong>Catatan Logo:</strong> {order.logoNote}</div>
                  <div><strong>Catatan Banner:</strong> {order.bannerNote}</div>
                  <div><strong>Request Khusus:</strong> {order.specialRequest}</div>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] space-y-2.5 text-xs">
                <h2 className="font-fun font-bold text-sm flex items-center gap-2 text-[#74B483]">
                  <Sparkles className="w-4 h-4" />
                  <span>Kontak, Pembayaran &amp; Domain</span>
                </h2>
                <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  <div><strong>WhatsApp:</strong> {order.whatsapp}</div>
                  <div><strong>Telegram:</strong> {order.telegram}</div>
                  <div><strong>X / Twitter:</strong> {order.twitter}</div>
                  <div><strong>Instagram:</strong> {order.instagram}</div>
                  <div><strong>Kategori:</strong> {order.categories}</div>
                  <div><strong>Kode Promo:</strong> {order.promoCode}</div>
                  <div><strong>Garansi Toko:</strong> {order.warrantyTerms}</div>
                  <div><strong>Metode Bayar Toko:</strong> {order.paymentMethods}</div>
                  <div><strong>Domain Add-on:</strong> {order.domainAddon}</div>
                </div>
              </div>
            </section>

            {/* TABEL PRICELIST RAPI */}
            {(() => {
              const rows = parsePricelistRows(order);
              if (rows.length === 0) return null;
              return (
                <section className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-fun font-bold text-sm flex items-center gap-2">
                      <span>🛍️ Daftar Pricelist Produk ({rows.length} Item)</span>
                    </h2>
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-pink-50 dark:bg-slate-800 text-[#0F172A] dark:text-white font-black">
                        <tr>
                          <th className="py-2 px-3">#</th>
                          <th className="py-2 px-3">Nama Produk / App</th>
                          <th className="py-2 px-3">Jenis &amp; Durasi</th>
                          <th className="py-2 px-3">Harga Jual</th>
                          <th className="py-2 px-3">Modal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {rows.map((r, idx) => (
                          <tr key={`${r.app}-${idx}`} className="hover:bg-pink-50/30">
                            <td className="py-2 px-3 font-mono text-slate-400">{idx + 1}</td>
                            <td className="py-2 px-3 font-bold">{r.app}</td>
                            <td className="py-2 px-3">{r.variant}</td>
                            <td className="py-2 px-3 font-mono font-bold text-[#E11D48]">{r.price}</td>
                            <td className="py-2 px-3 font-mono text-slate-500">{r.modal || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            })()}

            {/* FILE PRICELIST / DOKUMEN (PDF / WORD / EXCEL) */}
            {order.pricelistFiles && order.pricelistFiles.length > 0 && (
              <section className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] space-y-3">
                <h2 className="font-fun font-bold text-sm flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#FF6B95]" />
                  <span>Lampiran File Pricelist &amp; Dokumen ({order.pricelistFiles.length})</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {order.pricelistFiles.map((f, idx) => (
                    <a
                      key={`${f.name}-${idx}`}
                      href={f.url}
                      download={f.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-pink-50 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-xl bg-pink-100 text-[#E11D48] flex items-center justify-center shrink-0 font-black text-[10px]">
                          {f.name.split('.').pop()?.toUpperCase() || 'FILE'}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold truncate">{f.name}</div>
                          {f.size ? (
                            <div className="text-[10px] text-slate-400">
                              {(f.size / 1024).toFixed(1)} KB
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-[#74B483] shrink-0" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* PEMBAYARAN QRIS & BUKTI TRANSFER */}
            <section className="p-5 rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-pink-50 dark:from-slate-900 dark:to-slate-800 border-2 border-[#1E293B] shadow-[4px_4px_0px_#74B483] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-fun font-bold text-base flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-[#FF6B95]" />
                  <span>Pembayaran QRIS / DANA &amp; Bukti Transfer</span>
                </h2>
                <span className="font-mono font-black text-base text-[#E11D48]">
                  Rp {(order.price || 90000).toLocaleString('id-ID')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-2 text-center">
                  <img
                    src="/images/qris-aiyselle.png"
                    alt="QRIS Aiyselle Store"
                    className="w-44 h-auto rounded-xl border border-slate-200"
                  />
                  <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    Scan QRIS Aiyselle Store · DANA:{' '}
                    <span className="font-mono text-[#0284C7]">081368819354</span> (Cisa Lxx Vxx)
                  </div>
                </div>

                <div className="space-y-3">
                  {order.paymentProofUrl ? (
                    <div className="p-3 rounded-2xl bg-white dark:bg-slate-950 border-2 border-emerald-400 space-y-2">
                      <span className="text-[11px] font-black text-emerald-700 block">
                        ✅ Bukti Transfer Terlampir:
                      </span>
                      <img
                        src={order.paymentProofUrl}
                        alt="Bukti Transfer"
                        className="w-full max-h-48 object-contain rounded-xl border border-slate-200"
                      />
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-slate-900 border-2 border-dashed border-amber-300 text-xs font-semibold text-amber-900 dark:text-amber-200">
                      Belum ada bukti transfer di invoice ini. Setelah bayar QRIS / DANA, upload struk di bawah ya!
                    </div>
                  )}

                  <label className="w-full py-2.5 px-4 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white font-fun font-bold text-xs border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingProof ? 'Mengunggah...' : order.paymentProofUrl ? 'Ganti Bukti Transfer' : 'Upload Bukti Transfer'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProofUpload}
                      className="hidden"
                    />
                  </label>

                  {proofMessage && (
                    <p className="text-[11px] font-bold text-emerald-700">{proofMessage}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={handleCopyForm}
                  className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedForm ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedForm ? 'Format Tersalin ✓' : 'Salin Format Lengkap'}</span>
                </button>

                <a
                  href={`https://wa.me/6285175312601?text=${encodeURIComponent(
                    `Halo Admin Aiyselle Store 🌸\nSaya sudah isi form & transfer untuk Order Website:\n\n*Invoice:* #${order.id}\n*Nama Web:* ${order.storeName}\n*Nominal:* Rp ${(order.price || 90000).toLocaleString('id-ID')}\n*Link Invoice:* ${invoiceUrl}\n\nMohon dicek ya min, terima kasih! ✨`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-2xl bg-[#25D366] text-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] text-xs font-fun font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Link Invoice ke WA Admin 💌</span>
                </a>
              </div>
            </section>
          </>
        )}
      </main>

      <InfoNoticeModal isOpen={noticeOpen} onClose={() => setNoticeOpen(false)} />
      <AdminPasswordModal />
    </div>
  );
}

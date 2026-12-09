'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Warranty } from '@/lib/types';
import {
  ShieldCheck,
  Zap,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Send,
  HelpCircle,
  Search,
  Upload,
  ArrowRight,
  Clock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export default function WarrantyClaimView() {
  const {
    warranties,
    orders,
    addWarrantyClaim,
    warrantyPreselectedOrderId,
    setWarrantyPreselectedOrderId,
    setViewMode,
    isLoggedIn,
    customerPhone,
    customerName: storeCustomerName,
  } = useAppStore();

  // Form states
  const [orderId, setOrderId] = useState(warrantyPreselectedOrderId || '');
  const [customerName, setCustomerName] = useState(storeCustomerName || '');
  const [customerWa, setCustomerWa] = useState(customerPhone || '');

  // Auto-sync with logged in user
  useEffect(() => {
    if (isLoggedIn && customerPhone) {
      if (!customerWa) setCustomerWa(customerPhone);
      if (storeCustomerName && !customerName) setCustomerName(storeCustomerName);
    }
  }, [isLoggedIn, customerPhone, storeCustomerName]);
  const [selectedProduct, setSelectedProduct] = useState('Netflix');
  const [issueType, setIssueType] = useState('Password Salah / Berubah');
  const [preferredAction, setPreferredAction] = useState<'replace' | 'refund'>('replace');
  const [replaceAttempted, setReplaceAttempted] = useState<'yes' | 'no' | ''>('');
  const [sellerFaultOption, setSellerFaultOption] = useState<'yes' | 'no' | ''>('');
  const [refundMethod, setRefundMethod] = useState('DANA');
  const [refundAccount, setRefundAccount] = useState('');
  const [refundAccountName, setRefundAccountName] = useState('');
  const [proofPreviewUrl, setProofPreviewUrl] = useState('');
  const [detailIssue, setDetailIssue] = useState('');
  const [screenshotSimulated, setScreenshotSimulated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedClaim, setSubmittedClaim] = useState<Warranty | null>(null);

  // Claim tracking states
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackedWarranty, setTrackedWarranty] = useState<Warranty | null>(null);
  const [trackingSearched, setTrackingSearched] = useState(false);

  // Auto-fill from orders if orderId matches
  useEffect(() => {
    if (orderId.trim()) {
      const clean = orderId.trim().toUpperCase();
      const matched = orders.find((o) => o.id.toUpperCase() === clean);
      if (matched) {
        setCustomerName(matched.customerName);
        setCustomerWa(matched.customerWa);
        setSelectedProduct(matched.product);
      }
    }
  }, [orderId, orders]);

  // If preselected order ID passed from order history
  useEffect(() => {
    if (warrantyPreselectedOrderId) {
      setOrderId(warrantyPreselectedOrderId);
      const matched = orders.find((o) => o.id === warrantyPreselectedOrderId);
      if (matched) {
        setCustomerName(matched.customerName);
        setCustomerWa(matched.customerWa);
        setSelectedProduct(matched.product);
      }
    }
  }, [warrantyPreselectedOrderId, orders]);

  const isScreenLimitIssue = issueType === 'Screen Limit / Over Screen Berulang';
  const isBannedIssue = issueType === 'Akun Disuspend / Dinonaktifkan';
  const isNonWarrantyIssue = isScreenLimitIssue || isBannedIssue;
  const hasExistingReplaceTicket = Boolean(
    orderId.trim() &&
      warranties.some(
        (w) =>
          w.orderId.trim().toUpperCase() === orderId.trim().toUpperCase() &&
          w.preferredAction === 'replace'
      )
  );
  const isRefundBlocked =
    preferredAction === 'refund' &&
    (replaceAttempted !== 'yes' || sellerFaultOption !== 'yes' || !proofPreviewUrl);

  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (isNonWarrantyIssue) {
      alert(
        isBannedIssue
          ? 'Mohon maaf, akun yang terkena banned / suspend dari pihak platform tidak masuk dalam cakupan garansi.'
          : 'Mohon maaf, kendala Screen Limit / Over Screen Berulang tidak masuk dalam cakupan garansi.'
      );
      return;
    }
    if (!orderId.trim() || !customerName.trim() || !customerWa.trim()) {
      alert('Mohon lengkapi ID Pesanan, Nama, dan Nomor WhatsApp.');
      return;
    }

    if (preferredAction === 'refund') {
      if (replaceAttempted !== 'yes') {
        alert(
          'Mohon maaf kak, sesuai aturan toko, setiap kendala WAJIB didahulukan dengan Garansi Replace (Ganti Akun Baru) terlebih dahulu.\n\nRefund hanya dapat diajukan jika replace sudah dicoba dan tetap gagal, atau admin mengonfirmasi stok pengganti habis.'
        );
        return;
      }

      if (sellerFaultOption !== 'yes') {
        alert(
          'Mohon maaf kak, sesuai kebijakan toko pengajuan refund dana HANYA DAPAT DITERIMA jika terdapat kesalahan dari pihak SELLER (seperti stok habis total atau seller gagal memperbaiki akun dalam 1–3 hari).\n\nJika kendala pemakaian biasa atau bukan kesalahan seller, silakan pilih opsi "Ganti Akun Baru (Replace)".'
        );
        return;
      }

      if (!proofPreviewUrl) {
        alert('Untuk pengajuan Refund, wajib melampirkan screenshot bukti kendala / konfirmasi dari Admin bahwa akun tidak bisa di-replace.');
        return;
      }

      if (!refundAccount.trim() || !refundAccountName.trim()) {
        alert('Mohon lengkapi nomor rekening / e-wallet dan nama pemilik untuk tujuan refund dana.');
        return;
      }
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const fullIssue = `[${issueType}] ${detailIssue.trim() || 'Akun bermasalah mohon bantuan replace/refund.'}`;
      const newClaim = addWarrantyClaim({
        orderId: orderId.trim().toUpperCase(),
        customerName: customerName.trim(),
        customerWa: customerWa.trim(),
        product: selectedProduct,
        issue: fullIssue,
        preferredAction,
        refundMethod: preferredAction === 'refund' ? refundMethod : undefined,
        refundAccount: preferredAction === 'refund' ? refundAccount.trim() : undefined,
        refundAccountName: preferredAction === 'refund' ? refundAccountName.trim() : undefined,
        proofUrl: proofPreviewUrl || undefined,
        isSellerFault: preferredAction === 'refund' ? sellerFaultOption === 'yes' : undefined,
      });

      setSubmittedClaim(newClaim);
      setIsSubmitting(false);
      setWarrantyPreselectedOrderId(null);
    }, 600);
  };

  const handleTrackClaim = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackingSearched(true);
    const q = trackingQuery.trim().toUpperCase();
    if (!q) {
      setTrackedWarranty(null);
      return;
    }

    const found = warranties.find(
      (w) =>
        w.id.toUpperCase() === q ||
        w.orderId.toUpperCase() === q ||
        w.customerWa.includes(q)
    );
    setTrackedWarranty(found || null);
  };

  // WhatsApp share URL for submitted claim
  const refundDetailText = submittedClaim?.preferredAction === 'refund' && submittedClaim.refundAccount
    ? `\n*Tujuan Refund:* ${submittedClaim.refundMethod} - ${submittedClaim.refundAccount} (a.n. ${submittedClaim.refundAccountName})\n*Status Syarat:* Murni Kesalahan Seller (Garansi & Refund Maks. 3 Hari)`
    : '';

  const waClaimMessage = submittedClaim
    ? encodeURIComponent(
        `Halo Admin Aiyselle Store (@aiyselle) 🌸\nSaya mau konfirmasi pengajuan klaim garansi akun:\n\n*ID Tiket Klaim:* ${submittedClaim.id}\n*ID Pesanan:* #${submittedClaim.orderId}\n*Produk:* ${submittedClaim.product}\n*Nama Customer:* ${submittedClaim.customerName}\n*Nomor WA:* ${submittedClaim.customerWa}\n*Solusi yang Diminta:* ${submittedClaim.preferredAction === 'refund' ? '💸 Refund Dana (Maks. 3 Hari - Kesalahan Seller)' : '🔄 Ganti Akun Baru (Replace)'}${refundDetailText}\n*Kendala:* ${submittedClaim.issue}\n\nMohon bantuannya ya min, terima kasih banyak! ʚɞ ⁺ ˖ 🎀`
      )
    : '';
  const waClaimUrl = `https://wa.me/6285175312601?text=${waClaimMessage}`;

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      {/* 1. HERO BANNER: PUSAT GARANSI & REFUND */}
      <section className="relative overflow-hidden rounded-[32px] border-[2.5px] border-[#1E293B] shadow-[6px_6px_0px_#1E293B] bg-gradient-to-br from-pink-100/90 via-[#FCFAF7] to-emerald-100/90 px-6 py-8 sm:px-10 sm:py-10">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#4E7C59] text-xs font-black text-[#0F172A]">
            <ShieldCheck className="w-4 h-4 text-[#4E7C59]" />
            <span>Pusat Klaim &amp; Perlindungan Akun (Maksimal 3 Hari)</span>
          </div>

          <h1 className="font-fun font-bold text-3xl sm:text-4xl text-[#0F172A] leading-tight">
            Garansi Replace 100% &amp;{' '}
            <span className="text-[#FF6B95] underline decoration-wavy decoration-pink-300 decoration-2">
              Refund Maksimal 3 Hari
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
            Akun mengalami <strong>screen limit</strong>, <strong>password berubah</strong>, atau <strong>terkena logout</strong>? Tenang! Setiap pembelian di Aiyselle Store diproteksi <strong>Garansi Maksimal 3 Hari</strong>. Tim kami siap mengganti akun baru (SLA fixing 1–3 hari) atau refund saldo penuh jika kendala murni merupakan <strong>kesalahan dari pihak seller</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#form-klaim"
              className="neo-btn-primary py-2.5 px-5 text-xs font-fun font-bold shadow-[3px_3px_0px_#4E7C59]"
            >
              ⚡ Ajukan Klaim Sekarang
            </a>
            <button
              type="button"
              onClick={() => setViewMode('history')}
              className="neo-btn bg-white hover:bg-slate-50 py-2.5 px-5 text-xs text-[#0F172A] shadow-[2px_2px_0px_#1E293B]"
            >
              📜 Cek Riwayat Pesanan Saya
            </button>
          </div>
        </div>
      </section>

      {/* 2. THREE KEY PILLARS */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="neo-card p-5 bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-pink-100 border-2 border-[#1E293B] flex items-center justify-center text-xl shadow-[2px_2px_0px_#1E293B]">
            ⚡
          </div>
          <h3 className="font-fun font-bold text-base text-[#0F172A]">
            Ganti Baru Kilat (Replace)
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Begitu klaim terverifikasi, akun baru langsung dikirimkan ke WhatsApp kamu (estimasi penanganan fixing 1–3 hari).
          </p>
        </div>

        <div className="neo-card p-5 bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 border-2 border-[#1E293B] flex items-center justify-center text-xl shadow-[2px_2px_0px_#1E293B]">
            ⏱️
          </div>
          <h3 className="font-fun font-bold text-base text-[#0F172A]">
            Maksimal Klaim 3 Hari
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Batas pengajuan klaim garansi &amp; refund adalah maksimal 3 hari sejak pesanan / kendala terjadi.
          </p>
        </div>

        <div className="neo-card p-5 bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 border-2 border-[#1E293B] flex items-center justify-center text-xl shadow-[2px_2px_0px_#1E293B]">
            💸
          </div>
          <h3 className="font-fun font-bold text-base text-[#0F172A]">
            Refund (Khusus Kesalahan Seller)
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Pengembalian dana hanya berlaku jika kesalahan dari seller (stok habis / gagal fixing). Jika bukan kesalahan seller, berlaku Replace Akun.
          </p>
        </div>
      </section>

      {/* ⚠️ SYARAT WAJIB KERAS GARANSI: SS LOGIN 1x24 JAM */}
      <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border-2 border-rose-400 shadow-[4px_4px_0px_#E11D48] flex items-start gap-3.5">
        <span className="text-2xl sm:text-3xl shrink-0">📸</span>
        <div className="space-y-1">
          <h4 className="font-fun font-bold text-sm sm:text-base text-[#BE123C]">
            SYARAT WAJIB KERAS GARANSI: SEND SS LOGIN 1×24 JAM!
          </h4>
          <p className="text-xs sm:text-sm text-[#881337] font-medium leading-relaxed">
            Setelah data akun dishare oleh admin, pembeli <strong>WAJIB mengirimkan screenshot (SS) bukti berhasil login dalam waktu maksimal 1×24 jam</strong> (tanpa crop). Klaim garansi tanpa riwayat SS login 1×24 jam dinyatakan <strong>HANGUS / TIDAK BERLAKU</strong>.
          </p>
        </div>
      </div>

      {/* 🥺 STEP 5 ADVICE CALLOUT */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B] flex items-start gap-3.5">
        <span className="text-2xl sm:text-3xl shrink-0">🥺</span>
        <div className="space-y-1">
          <h4 className="font-fun font-bold text-sm sm:text-base text-[#E11D48]">
            ada kendala login? jangan langsung panik atau claim penipu yaa 😭
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
            beberapa kendala memang bisa terjadi (seperti screen limit atau update server pusat). chat <strong>Aiyselle Store</strong> baik-baik &amp; ikuti SNK supaya bisa dibantu / claim garansi ♡ Tim CS siap melayani sampai tuntas!
          </p>
        </div>
      </div>

      {/* 3. INTERACTIVE CLAIM FORM */}
      <section
        id="form-klaim"
        className="p-6 sm:p-8 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[6px_6px_0px_#1E293B] space-y-6"
      >
        <div className="border-b-2 border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">📝</span>
              <h2 className="font-fun font-bold text-xl sm:text-2xl text-[#0F172A]">
                Formulir Pengajuan Klaim Garansi &amp; Refund
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Isi data di bawah ini dengan benar agar sistem dan tim CS kami dapat segera memproses penggantian akun.
            </p>
          </div>

          <div className="text-[11px] font-mono font-bold bg-pink-50 text-[#FF6B95] px-3 py-1 rounded-full border border-pink-200 self-start sm:self-auto">
            Respons: ~5–15 Menit
          </div>
        </div>

        {submittedClaim ? (
          /* SUCCESS STATE */
          <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-50 via-[#FCFAF7] to-pink-50 border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#4E7C59] border-2 border-[#1E293B] text-white flex items-center justify-center text-2xl shadow-[2px_2px_0px_#1E293B] shrink-0">
                ✓
              </div>
              <div>
                <h3 className="font-fun font-bold text-lg text-emerald-950">
                  Tiket Klaim Berhasil Dibuat!
                </h3>
                <p className="text-xs text-emerald-800 font-semibold mt-0.5">
                  ID Tiket: <strong className="font-mono text-sm">{submittedClaim.id}</strong> (Untuk Pesanan #{submittedClaim.orderId})
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-xs text-slate-700 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Nama Pelanggan:</span>
                <span className="font-bold">{submittedClaim.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">WhatsApp:</span>
                <span className="font-bold font-mono">{submittedClaim.customerWa}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Produk Akun:</span>
                <span className="font-bold">{submittedClaim.product}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Permintaan:</span>
                <span className="font-bold text-[#FF6B95]">
                  {submittedClaim.preferredAction === 'refund' ? '💸 Refund Dana' : '🔄 Ganti Akun Baru (Replace)'}
                </span>
              </div>
              {submittedClaim.preferredAction === 'refund' && submittedClaim.refundAccount && (
                <div className="flex justify-between pt-1 border-t border-slate-100">
                  <span className="text-slate-500">Tujuan Refund:</span>
                  <span className="font-bold font-mono text-emerald-800">
                    {submittedClaim.refundMethod} - {submittedClaim.refundAccount} ({submittedClaim.refundAccountName})
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={waClaimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn text-xs py-3 px-5 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_#1E293B] transition-transform hover:scale-102 flex-1"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Tiket ke CS WhatsApp (Proses Cepat)</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmittedClaim(null)}
                className="neo-btn text-xs py-3 px-4 bg-white hover:bg-slate-50 border-[#1E293B] text-[#0F172A] cursor-pointer shadow-[2px_2px_0px_#1E293B]"
              >
                Buat Klaim Lain
              </button>
            </div>
          </div>
        ) : (
          /* FORM INPUTS */
          <form onSubmit={handleSubmitClaim} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Order ID */}
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  ID Pesanan (Order ID) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: ORD-001"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
                />
                <span className="text-[10px] text-slate-400 font-semibold block mt-1">
                  Cek di email, invoice QRIS, atau menu Riwayat Order.
                </span>
              </div>

              {/* Customer Name */}
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nama Lengkap <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nama saat checkout"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
                />
              </div>

              {/* Customer WhatsApp */}
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nomor WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="081234567890"
                  value={customerWa}
                  onChange={(e) => setCustomerWa(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Product */}
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Produk Akun Digital <span className="text-rose-500">*</span>
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
                >
                  <option value="Netflix">Netflix</option>
                  <option value="Canva">Canva Pro</option>
                  <option value="Spotify">Spotify</option>
                  <option value="YouTube">YouTube Premium</option>
                  <option value="ChatGPT Plus">ChatGPT Plus</option>
                  <option value="WeTV">WeTV VIP</option>
                  <option value="Vidio">Vidio Platinum</option>
                  <option value="Disney+">Disney+ Hotstar</option>
                  <option value="Prime Video">Amazon Prime Video</option>
                  <option value="CapCut">CapCut Pro</option>
                  <option value="PicsArt">PicsArt Gold</option>
                  <option value="QuillBot">QuillBot Premium</option>
                  <option value="DramaBox">DramaBox</option>
                  <option value="Meitu">Meitu VIP</option>
                  <option value="Apple Music">Apple Music</option>
                </select>
              </div>

              {/* Issue Type */}
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Jenis Kendala yang Dialami <span className="text-rose-500">*</span>
                </label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
                >
                  <option value="Password Salah / Berubah">🔑 Password Salah / Akun Berubah</option>
                  <option value="Akun Berubah Free / Sub Mati">⏳ Akun Berubah Free / Sub Mati</option>
                  <option value="Akun Disuspend / Dinonaktifkan">🚫 Akun Terkena Banned / Suspend Platform (Tidak Masuk Garansi)</option>
                  <option value="Profil Terhapus / PIN Berubah">👥 Profil Terhapus / PIN Berubah</option>
                  <option value="Screen Limit / Over Screen Berulang">📺 Screen Limit / Over Screen Berulang (Tidak Masuk Garansi)</option>
                  <option value="Lainnya">💬 Kendala Lainnya</option>
                </select>
              </div>
            </div>

            {isScreenLimitIssue && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-400 text-xs text-rose-900 space-y-1.5 animate-in fade-in">
                <p className="font-black flex items-center gap-1.5 text-rose-700">
                  <span>⚠️ Kendala Screen Limit / Over Screen Berulang Tidak Masuk Garansi</span>
                </p>
                <p className="text-[11px] font-medium leading-relaxed">
                  Pada akun sharing, screen limit / over screen berulang merupakan hal wajar karena penggunaan bersama dan <strong>tidak termasuk cakupan garansi replace/refund</strong>. Solusi: jeda 5–10 menit, bergantian dengan pengguna lain, atau download konten untuk ditonton offline.
                </p>
              </div>
            )}

            {isBannedIssue && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-400 text-xs text-rose-900 space-y-1.5 animate-in fade-in">
                <p className="font-black flex items-center gap-1.5 text-rose-700">
                  <span>⚠️ Akun Terkena Banned / Suspend Platform Tidak Masuk Garansi</span>
                </p>
                <p className="text-[11px] font-medium leading-relaxed">
                  Kebijakan banned atau suspend langsung dari pihak platform berada di luar kendali seller dan <strong>tidak termasuk cakupan garansi replace maupun refund</strong>.
                </p>
              </div>
            )}

            {/* Preferred Action: Replace vs Refund */}
            <div className="pt-1">
              <label className="block text-xs font-black text-[#0F172A] mb-1.5">
                Solusi yang Kamu Inginkan:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPreferredAction('replace')}
                  className={`p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all flex items-start gap-3 ${
                    preferredAction === 'replace'
                      ? 'bg-rose-50 border-[#FF6B95] shadow-[2.5px_2.5px_0px_#4E7C59]'
                      : 'bg-white border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                      preferredAction === 'replace'
                        ? 'border-[#FF6B95] bg-[#FF6B95] text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {preferredAction === 'replace' && <span className="text-[10px] font-black">✓</span>}
                  </div>
                  <div>
                    <span className="font-fun font-bold text-xs text-[#0F172A] block">
                      🔄 Ganti Akun Baru (Replace Cepat)
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                      Direkomendasikan! Akun baru langsung diterbitkan dalam 5–15 menit.
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPreferredAction('refund')}
                  className={`p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all flex items-start gap-3 ${
                    preferredAction === 'refund'
                      ? 'bg-emerald-50 border-[#4E7C59] shadow-[2.5px_2.5px_0px_#1E293B]'
                      : 'bg-white border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                      preferredAction === 'refund'
                        ? 'border-[#4E7C59] bg-[#4E7C59] text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {preferredAction === 'refund' && <span className="text-[10px] font-black">✓</span>}
                  </div>
                  <div>
                    <span className="font-fun font-bold text-xs text-[#0F172A] block">
                      💸 Pengembalian Dana (Syarat Ketat)
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                      Hanya jika Garansi Replace gagal / stok pengganti habis total.
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Refund Dedicated Form Inputs (Only when preferredAction === 'refund') */}
            {preferredAction === 'refund' && (
              <div className="p-4 sm:p-5 rounded-3xl bg-amber-50/80 border-2 border-amber-400 shadow-[3px_3px_0px_#1E293B] space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center gap-2 pb-2 border-b border-amber-200">
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold">
                    🔒
                  </div>
                  <div>
                    <h4 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A]">
                      Verifikasi Ketat Sebelum Refund (Wajib Replace Dulu)
                    </h4>
                    <p className="text-[10.5px] text-amber-900 font-semibold">
                      Utamakan Garansi Ganti Akun Baru — Refund hanya opsi terakhir (Maks. 3 Hari)
                    </p>
                  </div>
                </div>

                {/* Important Notice Box */}
                <div className="p-3 rounded-2xl bg-white border border-amber-300 text-xs text-[#0F172A] space-y-1.5 shadow-xs">
                  <p className="text-[11.5px] text-slate-800 leading-relaxed">
                    <strong>Aturan Prioritas Garansi:</strong> Setiap kendala akun <strong>WAJIB</strong> diproses melalui <strong>Garansi Replace (Ganti Akun Baru)</strong> terlebih dahulu. Refund dana <strong>HANYA</strong> dibuka jika akun pengganti tetap bermasalah / stok pengganti habis / seller gagal memperbaiki dalam 1–3 hari kerja.
                  </p>
                  {hasExistingReplaceTicket && (
                    <p className="text-[11px] text-emerald-700 font-bold">
                      ✓ Terdeteksi tiket Replace sebelumnya untuk ID Pesanan #{orderId.trim().toUpperCase()}.
                    </p>
                  )}
                </div>

                {/* Step 1: Replace First Gate */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-[#0F172A]">
                    1. Apakah sudah coba Garansi Replace (Ganti Akun Baru) dulu? <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setReplaceAttempted('no');
                        setSellerFaultOption('');
                        setPreferredAction('replace');
                      }}
                      className="p-3 rounded-2xl border-2 text-left cursor-pointer transition-all flex items-start gap-2.5 bg-rose-50 border-[#FF6B95] text-rose-950 hover:bg-rose-100"
                    >
                      <span className="text-base">🔄</span>
                      <div>
                        <span className="font-bold text-xs block">Belum, Ganti Akun Dulu</span>
                        <span className="text-[10px] text-slate-600 block mt-0.5">
                          Beralih ke Garansi Replace Cepat (5–15 menit)
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setReplaceAttempted('yes')}
                      className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all flex items-start gap-2.5 ${
                        replaceAttempted === 'yes'
                          ? 'bg-emerald-100 border-[#4E7C59] text-emerald-950 shadow-[2px_2px_0px_#4E7C59]'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base">✅</span>
                      <div>
                        <span className="font-bold text-xs block">Sudah Replace / Stok Habis</span>
                        <span className="text-[10px] text-slate-600 block mt-0.5">
                          Replace tetap gagal atau admin konfirmasi tidak bisa ganti akun
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Step 2: Seller Fault Confirmation Radio (Only after Replace Gate passed) */}
                {replaceAttempted === 'yes' && (
                <div className="space-y-1.5 pt-2 border-t border-amber-200 animate-in fade-in">
                  <label className="block text-xs font-black text-[#0F172A]">
                    2. Konfirmasi Penyebab Kendala: <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSellerFaultOption('yes')}
                      className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all flex items-start gap-2.5 ${
                        sellerFaultOption === 'yes'
                          ? 'bg-emerald-100 border-[#4E7C59] text-emerald-950 shadow-[2px_2px_0px_#4E7C59]'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base">✅</span>
                      <div>
                        <span className="font-bold text-xs block">Murni Kesalahan Seller</span>
                        <span className="text-[10px] text-slate-600 block mt-0.5">
                          Stok habis / akun mati dari pusat / salah kirim kredensial
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSellerFaultOption('no');
                        setPreferredAction('replace');
                      }}
                      className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all flex items-start gap-2.5 ${
                        sellerFaultOption === 'no'
                          ? 'bg-rose-100 border-[#FF6B95] text-rose-950 shadow-[2px_2px_0px_#FF6B95]'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base">❌</span>
                      <div>
                        <span className="font-bold text-xs block">Bukan Kesalahan Seller</span>
                        <span className="text-[10px] text-slate-600 block mt-0.5">
                          Otomatis beralih ke Garansi Replace Akun Baru
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
                )}

                {/* If Not Confirmed Seller Fault */}
                {replaceAttempted === 'yes' && sellerFaultOption !== 'yes' && (
                  <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
                    <p className="font-bold">
                      💡 Belum bisa mengajukan refund jika bukan kesalahan seller.
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Silakan klik tombol <strong>&quot;Bukan Kesalahan Seller&quot;</strong> di atas untuk beralih ke <strong>Garansi Replace</strong> agar tim kami segera menerbitkan akun pengganti baru untuk kamu 🌸
                    </p>
                  </div>
                )}

                {/* Destination Bank / E-Wallet (Only shown when replaceAttempted === 'yes' && sellerFaultOption === 'yes') */}
                {replaceAttempted === 'yes' && sellerFaultOption === 'yes' && (
                  <div className="pt-2 border-t border-amber-200 space-y-3 animate-in fade-in">
                    <div>
                      <h5 className="font-fun font-bold text-xs text-emerald-950">
                        Tujuan Pengembalian Dana (Refund)
                      </h5>
                      <p className="text-[10.5px] text-emerald-800 font-medium">
                        Dana akan ditransfer ke rekening / e-wallet di bawah ini setelah diverifikasi admin (maksimal 3 hari kerja).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-black text-[#0F172A] mb-1">
                          Bank / E-Wallet <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={refundMethod}
                          onChange={(e) => setRefundMethod(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#4E7C59]"
                        >
                      <option value="DANA">DANA</option>
                      <option value="GoPay">GoPay</option>
                      <option value="OVO">OVO</option>
                      <option value="ShopeePay">ShopeePay</option>
                      <option value="BCA">BCA</option>
                      <option value="Mandiri">Bank Mandiri</option>
                      <option value="BRI">BRI</option>
                      <option value="BNI">BNI</option>
                      <option value="Seabank">SeaBank</option>
                      <option value="Bank Jago">Bank Jago</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-[#0F172A] mb-1">
                      No. Rekening / No. HP E-Wallet <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 081234567890 / 87201928"
                      value={refundAccount}
                      onChange={(e) => setRefundAccount(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#4E7C59]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-[#0F172A] mb-1">
                      Atas Nama (Nama Pemilik) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Sesuai buku tabungan / e-wallet"
                      value={refundAccountName}
                      onChange={(e) => setRefundAccountName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#4E7C59]"
                    />
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-white/80 border border-emerald-300 text-[11px] text-emerald-900 font-medium">
                  💡 <strong>Catatan Garansi Refund Aiyselle:</strong> Pengembalian dana dihitung proporsional dari sisa masa aktif langganan akun kamu. Seller akan mengirimkan bukti transfer asli melalui WhatsApp (maksimal 3 hari kerja).
                </div>
              </div>
            )}
          </div>
        )}

            {/* Detail explanation */}
            <div className="pt-1">
              <label className="block text-xs font-black text-[#0F172A] mb-1">
                Jelaskan Detail Kendala (Opsional)
              </label>
              <textarea
                rows={3}
                placeholder="Misal: Pas mau nonton ada tulisan screen limit di profil 3, mohon di-replace akun barunya ya min."
                value={detailIssue}
                onChange={(e) => setDetailIssue(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
              />
            </div>

            {/* Screenshot Upload with Real File Picker */}
            <div className="pt-1">
              <label className="block text-xs font-black text-[#0F172A] mb-1">
                Lampirkan Foto/Screenshot Kendala {preferredAction === 'refund' && <span className="text-rose-500">* (Wajib untuk Refund)</span>}
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="claim-proof-file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const url = URL.createObjectURL(file);
                      setProofPreviewUrl(url);
                      setScreenshotSimulated(true);
                    }
                  }}
                  className="hidden"
                />
                <label
                  htmlFor="claim-proof-file"
                  className={`p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all text-center flex flex-col items-center justify-center gap-1.5 ${
                    proofPreviewUrl || screenshotSimulated
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                      : 'bg-slate-50 border-slate-300 hover:bg-slate-100 text-slate-500'
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <span className="text-xs font-bold">
                    {proofPreviewUrl || screenshotSimulated
                      ? '✓ Foto Kendala Berhasil Dipilih (Klik untuk ganti)'
                      : 'Pilih File Screenshot Kendala (Dari Galeri / Kamera)'}
                  </span>
                  <span className="text-[10px] text-slate-400">Format JPG, PNG (Maks 10MB)</span>
                </label>
              </div>

              {proofPreviewUrl && (
                <div className="mt-2 flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-200">
                  <img
                    src={proofPreviewUrl}
                    alt="Preview Bukti"
                    className="w-12 h-12 object-cover rounded-lg border border-slate-300"
                  />
                  <div className="text-[11px] text-slate-700">
                    <span className="font-bold block">Tangkapan layar terlampir</span>
                    <button
                      type="button"
                      onClick={() => {
                        setProofPreviewUrl('');
                        setScreenshotSimulated(false);
                      }}
                      className="text-rose-600 font-bold hover:underline"
                    >
                      Hapus Foto
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            {isRefundBlocked && (
              <p className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                🔒 Lengkapi konfirmasi <strong>Sudah Replace / Stok Habis</strong>, <strong>Murni Kesalahan Seller</strong>, dan <strong>lampirkan screenshot bukti</strong> untuk mengaktifkan tombol pengajuan Refund.
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting || isNonWarrantyIssue || isRefundBlocked}
              className="neo-btn-primary w-full py-3 text-xs sm:text-sm cursor-pointer shadow-[3px_3px_0px_#4E7C59] hover:shadow-[4px_4px_0px_#4E7C59] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-fun font-bold mt-2"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Memverifikasi &amp; Mendaftarkan Tiket Klaim...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Send className="w-4 h-4 fill-white" />
                  <span>Kirim Pengajuan Klaim Garansi</span>
                </div>
              )}
            </button>
          </form>
        )}
      </section>

      {/* 4. REAL-TIME CLAIM STATUS TRACKER */}
      <section className="p-6 sm:p-7 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#1E293B] space-y-4">
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5 text-[#FF6B95]" />
          <h2 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A]">
            Lacak Status Klaim Kamu
          </h2>
        </div>

        <form onSubmit={handleTrackClaim} className="flex gap-2">
          <input
            type="text"
            placeholder="Masukkan ID Tiket (WRT-001) atau ID Pesanan (ORD-001)..."
            value={trackingQuery}
            onChange={(e) => setTrackingQuery(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
          />
          <button
            type="submit"
            className="neo-btn bg-[#FF6B95] text-white border-2 border-[#1E293B] px-5 py-2.5 text-xs font-bold cursor-pointer shadow-[2px_2px_0px_#4E7C59]"
          >
            Lacak
          </button>
        </form>

        {trackingSearched && (
          <div className="pt-2 animate-in fade-in duration-200">
            {trackedWarranty ? (
              <div className="p-4 rounded-2xl bg-slate-50 border-2 border-[#1E293B] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-xs text-[#0F172A]">
                      #{trackedWarranty.id}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-xs font-bold text-slate-600">
                      Pesanan #{trackedWarranty.orderId} ({trackedWarranty.product})
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
                      trackedWarranty.status === 'resolved'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : trackedWarranty.status === 'processing'
                        ? 'bg-blue-100 text-blue-800 border-blue-300'
                        : 'bg-amber-100 text-amber-800 border-amber-300'
                    }`}
                  >
                    {trackedWarranty.status === 'resolved'
                      ? '✓ SELESAI (SUDAH DIGANTI/REFUND)'
                      : trackedWarranty.status === 'processing'
                      ? '⏳ SEDANG DIPROSES CS'
                      : '● MENUNGGU ANTRIAN'}
                  </span>
                </div>

                <p className="text-xs text-slate-700 font-medium">
                  <strong>Kendala:</strong> {trackedWarranty.issue}
                </p>

                {trackedWarranty.solution && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
                    💡 <strong>Solusi Admin:</strong> {trackedWarranty.solution}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-bold text-center">
                Tiket tidak ditemukan. Pastikan ID Tiket (WRT-XXX) atau ID Pesanan (ORD-XXX) sudah sesuai.
              </div>
            )}
          </div>
        )}
      </section>

      {/* 5. ATURAN GARANSI & FAQ (KHUSUS AKUN SHARING & BM) */}
      <section className="p-6 sm:p-7 rounded-3xl bg-pink-50/70 border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#FF6B95]" />
          <h2 className="font-fun font-bold text-lg text-[#0F172A]">
            Ketentuan &amp; Tata Tertib Garansi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
            <h4 className="font-fun font-bold text-emerald-800 flex items-center gap-1.5">
              <span>✓</span>
              <span>Hak Garansi Tercover Penuh:</span>
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600 font-medium">
              <li>Password akun berubah dari pusat dan tidak bisa login.</li>
              <li>Status langganan akun tiba-tiba kembali ke free plan.</li>
              <li>Kesalahan pengiriman kredensial dari pihak admin/seller.</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
            <h4 className="font-fun font-bold text-rose-700 flex items-center gap-1.5">
              <span>✕</span>
              <span>Tidak Masuk / Menggugurkan Garansi:</span>
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600 font-medium">
              <li className="text-rose-700 font-bold">Akun mengalami screen limit / over screen berulang (tidak masuk garansi).</li>
              <li className="text-rose-700 font-bold">Akun terkena banned / suspend dari pihak platform (tidak masuk garansi).</li>
              <li>Mengubah email, password, atau PIN profil milik orang lain.</li>
              <li>Login lebih dari 1 perangkat untuk varian Sharing (1P1U).</li>
              <li>Menambahkan pembayaran atau mengubah metode billing akun.</li>
              <li>Menggunakan VPN liar yang memicu lockout sistem keamanan.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

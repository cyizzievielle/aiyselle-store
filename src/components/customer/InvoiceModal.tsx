'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/lib/store';
import { getAppRules, generateWhatsAppAccountDelivery } from '@/lib/app-rules';
import { isSupabaseConfigured, uploadPaymentProofToSupabase, updateSupabaseOrder } from '@/lib/supabase';
import {
  CheckCircle2,
  QrCode,
  Check,
  Send,
  X,
  Sparkles,
  Clock,
  ShieldCheck,
  Copy,
  ExternalLink,
  MessageCircle,
  Smartphone,
  MapPin,
  Upload,
  Image as ImageIcon,
  AlertTriangle,
  Eye,
  EyeOff,
  FileCheck,
  HelpCircle,
} from 'lucide-react';

export default function InvoiceModal() {
  const {
    invoiceModalOpen,
    closeInvoice,
    currentInvoiceOrder,
    uploadPaymentProof,
    updateOrderStatus,
    setWarrantyPreselectedOrderId,
    setViewMode,
  } = useAppStore();

  const [copiedAmount, setCopiedAmount] = useState(false);
  const [copiedDana, setCopiedDana] = useState(false);
  const [copiedUser, setCopiedUser] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);
  const [copiedPin, setCopiedPin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [timeLeft, setTimeLeft] = useState(899); // 14:59

  // File upload state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState(false);
  const [showManualPaymentScreen, setShowManualPaymentScreen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (invoiceModalOpen && currentInvoiceOrder) {
      setTimeLeft(899);
      setSelectedFile(null);
      setPreviewUrl(currentInvoiceOrder.paymentProofUrl || null);
      setUploadSuccessMsg(Boolean(currentInvoiceOrder.paymentProofUrl));
      setShowManualPaymentScreen(false);
    }
  }, [invoiceModalOpen, currentInvoiceOrder]);

  // 15-minute expiration countdown
  useEffect(() => {
    if (!invoiceModalOpen) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [invoiceModalOpen]);

  if (!invoiceModalOpen || !currentInvoiceOrder) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const isDone = currentInvoiceOrder.status === 'done';
  const isProcessing = currentInvoiceOrder.status === 'processing';
  const hasProof = Boolean(currentInvoiceOrder.paymentProofUrl || previewUrl);
  const appRules = getAppRules(currentInvoiceOrder.product, currentInvoiceOrder.duration);

  const username = currentInvoiceOrder.accountUsername || `custie.${currentInvoiceOrder.id.toLowerCase()}@aiyselle.id`;
  const password = currentInvoiceOrder.accountPassword || `AiyPass#${currentInvoiceOrder.id.replace(/\D/g, '') || '2026'}`;
  
  const isNetflix = currentInvoiceOrder.product.toLowerCase().includes('netflix');
  const isSemiOrPrivate =
    currentInvoiceOrder.duration.toLowerCase().includes('private') ||
    currentInvoiceOrder.duration.toLowerCase().includes('semi') ||
    currentInvoiceOrder.product.toLowerCase().includes('private') ||
    currentInvoiceOrder.product.toLowerCase().includes('semi');

  const defaultPin = isNetflix
    ? isSemiOrPrivate
      ? 'PIN Bebas (Bebas Pasang Sendiri ✨)'
      : 'Profil 2 • PIN: 4821 (Locked - Dilarang Ubah)'
    : undefined;

  const profilePin = currentInvoiceOrder.accountProfilePin || defaultPin;

  const handleCopyAmount = () => {
    navigator.clipboard.writeText(String(currentInvoiceOrder.amount));
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  const handleCopyDana = () => {
    navigator.clipboard.writeText('081368819354');
    setCopiedDana(true);
    setTimeout(() => setCopiedDana(false), 2000);
  };

  const handleCopyField = (text: string, type: 'user' | 'pass' | 'pin') => {
    navigator.clipboard.writeText(text);
    if (type === 'user') {
      setCopiedUser(true);
      setTimeout(() => setCopiedUser(false), 2000);
    } else if (type === 'pass') {
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 2000);
    } else {
      setCopiedPin(true);
      setTimeout(() => setCopiedPin(false), 2000);
    }
  };

  // Handle local file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Handle upload submit
  const handleUploadProofSubmit = async () => {
    if (!previewUrl) return;
    setIsUploading(true);

    if (selectedFile && isSupabaseConfigured()) {
      try {
        const res = await uploadPaymentProofToSupabase(currentInvoiceOrder.id, selectedFile);
        if (res.url) {
          uploadPaymentProof(currentInvoiceOrder.id, res.url);
          await updateSupabaseOrder(currentInvoiceOrder.id, {
            payment_proof_url: res.url,
            proof_uploaded_at: new Date().toISOString(),
            status: 'processing',
          });
          setIsUploading(false);
          setUploadSuccessMsg(true);
          setShowManualPaymentScreen(false);
          return;
        }
      } catch (err) {
        console.error('Supabase upload fallback:', err);
      }
    }

    // Local / fallback mode
    setTimeout(() => {
      uploadPaymentProof(currentInvoiceOrder.id, previewUrl);
      setIsUploading(false);
      setUploadSuccessMsg(true);
      setShowManualPaymentScreen(false);
    }, 600);
  };

  // WhatsApp transfer confirmation message
  const waConfirmMessage = encodeURIComponent(
    `Halo Admin Aiyselle Store! 🌸\n` +
    `Saya sudah melakukan transfer manual via QRIS / DANA untuk pesanan:\n\n` +
    `*ID Pesanan:* #${currentInvoiceOrder.id}\n` +
    `*Produk:* ${currentInvoiceOrder.product} (${currentInvoiceOrder.duration})\n` +
    `*Total Bayar:* Rp ${currentInvoiceOrder.amount.toLocaleString('id-ID')}\n` +
    `*Metode Pembayaran:* QRIS Aiyselle Store / DANA 081368819354 (an. Cisa Lxx Vxx)\n` +
    `*Nama Pemesan:* ${currentInvoiceOrder.customerName}\n` +
    `*Nomor WA:* ${currentInvoiceOrder.customerWa}\n` +
    `*Tipe Device:* ${currentInvoiceOrder.device || '-'}\n` +
    `*Lokasi / Kota:* ${currentInvoiceOrder.location || '-'}\n\n` +
    `Bukti pembayaran (tanpa crop/edit) sudah saya lampirkan di chat ini min. Mohon dicek dan dikirim data akun beserta SNK aplikasinya yaa, terima kasih! ♡`
  );
  const waUrl = `https://wa.me/6285175312601?text=${waConfirmMessage}`;

  // WhatsApp account save message for customer
  const waSaveAccountMessage = encodeURIComponent(
    generateWhatsAppAccountDelivery({
      orderId: currentInvoiceOrder.id,
      customerName: currentInvoiceOrder.customerName,
      customerWa: currentInvoiceOrder.customerWa,
      product: currentInvoiceOrder.product,
      duration: currentInvoiceOrder.duration,
      username,
      password,
      profilePin,
      device: currentInvoiceOrder.device,
      location: currentInvoiceOrder.location,
      variant: currentInvoiceOrder.duration,
    })
  );
  const waSaveAccountUrl = `https://wa.me/6285175312601?text=${waSaveAccountMessage}`;

  const handleClaimWarrantyRedirect = () => {
    setWarrantyPreselectedOrderId(currentInvoiceOrder.id);
    closeInvoice();
    setViewMode('warranty');
  };

  return (
    <div className="modal-overlay p-3 sm:p-5" onClick={closeInvoice}>
      <div
        className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-xl w-full text-[#0F172A] p-5 sm:p-6 my-auto max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b-2 border-[#1E293B]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] via-rose-200 to-[#74B483] border-2 border-[#1E293B] text-white flex items-center justify-center text-lg shadow-[2px_2px_0px_#74B483] shrink-0">
              {isDone ? '🎉' : '💸'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                  Invoice #{currentInvoiceOrder.id}
                </h3>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                    isDone
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : isProcessing
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-rose-100 text-[#E11D48] border-rose-300'
                  }`}
                >
                  {isDone
                    ? '● LUNAS & AKUN AKTIF'
                    : isProcessing
                    ? '● MEMVERIFIKASI BUKTI'
                    : '● MENUNGGU TRANSFER MANUAL'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                {currentInvoiceOrder.product} ({currentInvoiceOrder.duration}) • Transfer Manual
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeInvoice}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer shadow-xs transition-transform hover:scale-105 active:scale-95"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-4 space-y-4">
          {/* CRITICAL NOTICE: PEMBAYARAN MANUAL BUKAN OTOMATIS (hanya tampil sebelum kirim bukti) */}
          {!isDone && !(isProcessing || uploadSuccessMsg) && (
            <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 via-rose-50 to-pink-50 border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] space-y-1.5">
              <div className="flex items-center gap-2 text-rose-700 font-fun font-bold text-xs sm:text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0 text-[#E11D48]" />
                <span>PEMBAYARAN MANUAL TRANSFER (BUKAN OTOMATIS!)</span>
              </div>
              <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
                QRIS Aiyselle Store &amp; DANA diproses secara <strong>manual</strong> oleh admin. Setelah transfer, kamu <strong>wajib mengirimkan bukti pembayaran</strong> dengan cara <strong>upload langsung di web</strong> atau <strong>kirim ke WhatsApp</strong> admin.
              </p>
            </div>
          )}

          {/* ============================================================ */}
          {/* SECTION 1: JIKA STATUS DONE (AKUN SUDAH DIKASIH LEWAT WEB) */}
          {/* ============================================================ */}
          {isDone ? (
            <div className="space-y-4">
              {/* Box Kredensial Akun Digital */}
              <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50/70 border-2 border-[#1E293B] shadow-[4px_4px_0px_#74B483] space-y-3.5">
                <div className="flex items-center justify-between pb-2 border-b-2 border-emerald-200">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">✨</span>
                    <div>
                      <h4 className="font-fun font-bold text-sm sm:text-base text-emerald-950">
                        Kredensial Akun Digital Siap Pakai!
                      </h4>
                      <p className="text-[10.5px] text-emerald-800 font-semibold">
                        Akun aktif dan siap digunakan sesuai durasi {currentInvoiceOrder.duration}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 border border-emerald-400">
                    Resmi Aiyselle
                  </span>
                </div>

                {/* Email / Username Field */}
                <div className="p-3 rounded-2xl bg-white border-2 border-[#1E293B] flex items-center justify-between shadow-xs">
                  <div className="min-w-0 flex-1 pr-2">
                    <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">
                      Email / Username Akun:
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#0F172A] truncate block select-all">
                      {username}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyField(username, 'user')}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 text-[10.5px] font-bold border border-slate-300 flex items-center gap-1 cursor-pointer transition-all shrink-0"
                  >
                    {copiedUser ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedUser ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>

                {/* Password Field */}
                <div className="p-3 rounded-2xl bg-white border-2 border-[#1E293B] flex items-center justify-between shadow-xs">
                  <div className="min-w-0 flex-1 pr-2">
                    <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">
                      Password Akun:
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#FF6B95] truncate block select-all">
                      {showPassword ? password : '••••••••••••'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300 cursor-pointer"
                      title={showPassword ? 'Sembunyikan' : 'Tampilkan'}
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyField(password, 'pass')}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-pink-100 text-slate-700 hover:text-[#BE123C] text-[10.5px] font-bold border border-slate-300 flex items-center gap-1 cursor-pointer transition-all"
                    >
                      {copiedPass ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPass ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                </div>

                {/* Profile / PIN if available */}
                {profilePin && (
                  <div className="p-3 rounded-2xl bg-white border-2 border-[#1E293B] flex items-center justify-between shadow-xs">
                    <div className="min-w-0 flex-1 pr-2">
                      <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block">
                        Slot Profil &amp; PIN Khusus Kamu:
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-extrabold text-[#0F172A] truncate block select-all">
                        {profilePin}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyField(profilePin, 'pin')}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10.5px] font-bold border border-slate-300 flex items-center gap-1 cursor-pointer transition-all shrink-0"
                    >
                      {copiedPin ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPin ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* SNK & ATURAN PAKAI KHUSUS APLIKASI INI (FORMAT TERPADU) */}
              <div className="p-4 sm:p-5 rounded-3xl bg-amber-50/80 border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] space-y-3">
                {/* Header SNK */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-amber-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">📋</span>
                    <div>
                      <h4 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A]">
                        {appRules.appName}
                      </h4>
                      <p className="text-[10px] text-amber-800 font-semibold">
                        {appRules.category} • {appRules.deviceLimit}
                      </p>
                    </div>
                  </div>
                  <span className="text-[9.5px] font-black px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-400">
                    {appRules.badge}
                  </span>
                </div>

                {/* Standar Perhitungan Durasi (Jika ada) */}
                {appRules.durationStandard && (
                  <div className="p-2.5 rounded-xl bg-white/90 border border-amber-300 text-[11px] font-bold text-[#0F172A] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>⏳ <strong>Standar Durasi:</strong> {appRules.durationStandard}</span>
                  </div>
                )}

                {/* Poin-Poin Aturan Utama */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider block">
                    1. Ketentuan Penggunaan:
                  </span>
                  {appRules.rules.map((rule, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-800 leading-snug">
                      <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-900 border border-amber-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>

                {/* Larangan Keras */}
                {appRules.restrictions.length > 0 && (
                  <div className="p-3 rounded-2xl bg-rose-50 border border-rose-300 space-y-1 text-xs text-rose-950">
                    <span className="text-[10px] font-black text-rose-800 uppercase tracking-wider block">
                      ⛔ Larangan Keras:
                    </span>
                    {appRules.restrictions.map((res, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] font-semibold text-rose-900">
                        <span>•</span>
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Solusi Kendala / Limit Screen (Jika ada) */}
                {appRules.solutions && (
                  <div className="p-3 rounded-2xl bg-sky-50 border border-sky-300 space-y-1.5 text-xs text-sky-950">
                    <span className="text-[10.5px] font-black text-sky-900 block flex items-center gap-1">
                      <span>💡</span>
                      <span>{appRules.solutions.issue}</span>
                    </span>
                    <div className="space-y-1 text-[11px] text-slate-700">
                      {appRules.solutions.steps.map((step, idx) => (
                        <p key={idx} className="flex items-start gap-1.5">
                          <span className="text-sky-600 font-bold">•</span>
                          <span>{step}</span>
                        </p>
                      ))}
                      {appRules.solutions.link && (
                        <a
                          href={appRules.solutions.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[10.5px] font-bold text-sky-700 hover:underline pt-0.5"
                        >
                          <span>Buka Tautan Resmi</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Tutorial Khusus (Jika ada) */}
                {appRules.tutorial && (
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-300 space-y-1.5 text-xs text-slate-900">
                    <span className="text-[10.5px] font-black text-slate-800 block">
                      📖 {appRules.tutorial.title}
                    </span>
                    {appRules.tutorial.steps && (
                      <div className="space-y-1 text-[11px] text-slate-600">
                        {appRules.tutorial.steps.map((st, i) => (
                          <p key={i}>• {st}</p>
                        ))}
                      </div>
                    )}
                    {appRules.tutorial.android && (
                      <div className="space-y-0.5 text-[10.5px] text-slate-600 pt-1">
                        <strong className="text-slate-800 block">📱 Android:</strong>
                        {appRules.tutorial.android.map((a, i) => (
                          <p key={i}>{a}</p>
                        ))}
                      </div>
                    )}
                    {appRules.tutorial.ios && (
                      <div className="space-y-0.5 text-[10.5px] text-slate-600 pt-1">
                        <strong className="text-slate-800 block">🍏 iOS / iPhone:</strong>
                        {appRules.tutorial.ios.map((io, i) => (
                          <p key={i}>{io}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Kebijakan Garansi & Denda */}
                <div className="p-3 rounded-2xl bg-white border border-amber-300 text-[11px] text-amber-950 font-medium space-y-1">
                  <p><strong>🛡️ Garansi:</strong> {appRules.warranty.coverage}</p>
                  {appRules.warranty.claimRequirement && (
                    <p><strong>📸 Syarat Klaim:</strong> {appRules.warranty.claimRequirement}</p>
                  )}
                  {appRules.warranty.durationTerms && (
                    <p><strong>⏳ Durasi Garansi:</strong> {appRules.warranty.durationTerms}</p>
                  )}
                  {appRules.penalty && (
                    <p className="text-rose-700 font-bold pt-0.5">
                      ⚠️ <strong>Konsekuensi / Denda:</strong> {appRules.penalty}
                    </p>
                  )}
                </div>
              </div>

              {/* ACTION: SIMPAN KE WHATSAPP & KLAIM GARANSI */}
              <div className="space-y-2 pt-1">
                <a
                  href={waSaveAccountUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs sm:text-sm border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:-translate-y-0.5 flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>📲 Simpan Kredensial &amp; S&amp;K ke WhatsApp Admin</span>
                </a>

                <button
                  type="button"
                  onClick={handleClaimWarrantyRedirect}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#BE123C] font-bold text-xs border border-rose-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Ada Kendala Login? Ajukan Klaim Garansi Ganti Akun</span>
                </button>
              </div>
            </div>
          ) : (isProcessing || uploadSuccessMsg) && !showManualPaymentScreen ? (
            // ============================================================
            // SECTION 1.5: KONFIRMASI PEMBAYARAN SUDAH DILAKUKAN (MENUNGGU ADMIN)
            // ============================================================
            <div className="space-y-4">
              <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-pink-50 border-2 border-[#1E293B] shadow-[4px_4px_0px_#74B483] text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-[#74B483] border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center text-white mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                    ⏳ Sedang Diverifikasi Admin (5–10 Menit)
                  </span>
                  <h4 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A]">
                    Pembayaran Kamu Sudah Diterima!
                  </h4>
                  <p className="text-xs text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
                    Terima kasih custie ♡ Bukti pembayaran kamu sudah masuk ke antrean admin. Akun akan segera dikirim lewat web &amp; WhatsApp setelah mutasi dicek.
                  </p>
                </div>

                {/* Ringkasan Order */}
                <div className="p-3.5 rounded-2xl bg-white border-2 border-[#1E293B] text-left text-xs space-y-1.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">ID Pesanan</span>
                    <span className="font-mono font-black text-[#0F172A]">#{currentInvoiceOrder.id}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Produk</span>
                    <span className="font-bold text-[#0F172A]">{currentInvoiceOrder.product} ({currentInvoiceOrder.duration})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Total Dibayar</span>
                    <span className="font-fun font-bold text-[#FF6B95]">Rp {currentInvoiceOrder.amount.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-semibold">Penerima</span>
                    <span className="font-bold text-[#0F172A]">{currentInvoiceOrder.customerName} ({currentInvoiceOrder.customerWa})</span>
                  </div>
                </div>

                {previewUrl && (
                  <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-500 block">Bukti Transfer Terlampir:</span>
                    <img
                      src={previewUrl}
                      alt="Bukti Transfer Terlampir"
                      className="max-h-36 w-auto object-contain mx-auto rounded-xl border border-slate-200"
                    />
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      closeInvoice();
                      setViewMode('history');
                    }}
                    className="w-full py-3 px-4 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>Lihat Status di Riwayat Order</span>
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                    <span>Chat / Follow Up ke WhatsApp Admin</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowManualPaymentScreen(true)}
                    className="text-[11px] font-bold text-slate-500 hover:text-[#0F172A] underline cursor-pointer pt-1"
                  >
                    ← Lihat QRIS / Ganti Bukti Transfer
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // ============================================================
            // SECTION 2: PROSES TRANSFER & UPLOAD BUKTI (BELUM SELESAI)
            // ============================================================
            <div className="space-y-4">
              {/* Countdown Banner */}
              <div className="p-3 rounded-2xl bg-pink-50/80 border-2 border-[#1E293B] flex items-center justify-between shadow-[2px_2px_0px_#74B483]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF6B95]" />
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-slate-500 block leading-tight uppercase tracking-wider">
                      Batas Waktu Transfer Manual
                    </span>
                    <span className="font-mono font-black text-xs sm:text-sm text-[#0F172A]">
                      {timeFormatted} WIB
                    </span>
                  </div>
                </div>

                <div className="text-[10.5px] font-black bg-white px-2.5 py-1 rounded-full border border-pink-300 text-[#BE123C] shadow-xs">
                  Scan QRIS / Transfer DANA
                </div>
              </div>

              {/* QRIS & Transfer Card */}
              <div className="p-4 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[3px_3px_0px_#74B483] text-center space-y-3.5">
                <div className="flex items-center justify-between px-1 pb-1.5 border-b border-slate-200">
                  <div className="flex items-center gap-2 font-fun font-bold text-[11px] tracking-wider text-[#0F172A]">
                    <span className="px-2 py-0.5 rounded-md bg-[#FF6B95] text-white text-[9.5px] font-black">
                      QRIS MANUAL
                    </span>
                    <span>AIYSELLE STORE • SCAN QRISS</span>
                  </div>
                  <span className="text-[10px] font-black text-[#2D6A4F]">GPN &amp; ALL E-WALLET ✓</span>
                </div>

                {/* QRIS Image */}
                <div className="relative mx-auto rounded-2xl bg-gradient-to-b from-pink-50 to-white p-2 border-2 border-[#1E293B] shadow-[2px_2px_0px_#FF6B95] overflow-hidden">
                  <img
                    src="/images/qris-aiyselle.png"
                    alt="QRIS Aiyselle Store"
                    className="w-full max-h-64 object-contain mx-auto rounded-xl"
                  />
                </div>

                {/* Tagihan Nominal */}
                <div className="space-y-1 pt-0.5">
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider">
                    Total Tagihan Transfer Manual:
                  </span>
                  <div className="flex items-center justify-center gap-2">
                    <span className="font-fun font-bold text-2xl sm:text-3xl text-[#FF6B95]">
                      Rp {currentInvoiceOrder.amount.toLocaleString('id-ID')}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAmount}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[10px] font-black text-slate-700 cursor-pointer flex items-center gap-1 transition-all"
                    >
                      {copiedAmount ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedAmount ? 'Disalin' : 'Salin Nominal'}</span>
                    </button>
                  </div>
                </div>

                {/* Transfer via DANA */}
                <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-left text-xs bg-gradient-to-r from-blue-50 to-sky-50 p-3 rounded-2xl border-2 border-[#1E293B] shadow-[2px_2px_0px_#0284C7]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#118EEA] text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0 tracking-wider">
                      DANA
                    </div>
                    <div>
                      <span className="text-[10px] text-blue-900 font-bold block">E-Wallet DANA Manual:</span>
                      <span className="font-mono font-black text-xs sm:text-sm text-[#0F172A] tracking-wider">
                        081368819354
                      </span>
                      <span className="text-[10.5px] text-blue-800 font-semibold block">an. Cisa Lxx Vxx</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyDana}
                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#1E293B] text-[10.5px] font-black text-[#0F172A] shadow-xs cursor-pointer hover:bg-blue-100 transition-all shrink-0 flex items-center gap-1"
                  >
                    {copiedDana ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedDana ? 'Tersalin ✓' : 'Salin No. DANA'}</span>
                  </button>
                </div>
              </div>

              {/* ============================================================ */}
              {/* OPSI 1: UPLOAD BUKTI PEMBAYARAN KE WEB */}
              {/* ============================================================ */}
              <div className="p-4 rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[3px_3px_0px_#1E293B] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">📸</span>
                    <div>
                      <h4 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A]">
                        Opsi 1: Upload Bukti Transfer ke Web
                      </h4>
                      <p className="text-[10px] text-slate-500 font-medium">
                        Upload struk/screenshot transfer langsung agar dicek admin
                      </p>
                    </div>
                  </div>
                  {uploadSuccessMsg && (
                    <span className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      ✓ Terunggah
                    </span>
                  )}
                </div>

                {/* Upload Picker / Preview Area */}
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {previewUrl ? (
                  <div className="p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-[#1E293B] space-y-2.5">
                    <div className="relative rounded-xl overflow-hidden max-h-48 bg-slate-100 border border-slate-300 flex items-center justify-center">
                      <img
                        src={previewUrl}
                        alt="Preview Bukti Transfer"
                        className="max-h-48 w-auto object-contain rounded-lg"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-bold text-slate-700 hover:text-[#0F172A] underline cursor-pointer"
                      >
                        Ganti Foto
                      </button>

                      {!uploadSuccessMsg ? (
                        <button
                          type="button"
                          onClick={handleUploadProofSubmit}
                          disabled={isUploading}
                          className="neo-btn bg-[#FF6B95] text-white hover:bg-[#ff5583] py-2 px-4 text-xs font-black cursor-pointer shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>{isUploading ? 'Mengunggah...' : 'Kirim Bukti ke Web'}</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Bukti tersimpan di web ✓</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-6 px-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#FF6B95] bg-pink-50/40 hover:bg-pink-50 text-center cursor-pointer transition-colors space-y-1.5 group"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center mx-auto text-[#FF6B95] group-hover:scale-105 transition-transform">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="block text-xs font-bold text-[#0F172A]">
                      Klik untuk Pilih Foto / Screenshot Bukti Transfer
                    </span>
                    <span className="block text-[10px] text-slate-500 font-medium">
                      Format JPG, PNG, atau WebP (maksimal 5MB)
                    </span>
                  </button>
                )}

                {uploadSuccessMsg && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-[11px] text-emerald-900 font-medium leading-relaxed">
                    🎉 <strong>Bukti Transfer Berhasil Diupload ke Web!</strong> Admin Aiyselle sedang mengecek mutasi rekening kamu. Dalam <strong>5–10 menit</strong>, akun digital kamu akan langsung tampil di halaman ini dan/atau dikirimkan via WhatsApp.
                  </div>
                )}
              </div>

              {/* ============================================================ */}
              {/* OPSI 2: KIRIM BUKTI PEMBAYARAN KE WHATSAPP */}
              {/* ============================================================ */}
              <div className="p-4 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50 to-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-base">📲</span>
                  <div>
                    <h4 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A]">
                      Opsi 2: Kirim Bukti Transfer ke WhatsApp Admin
                    </h4>
                    <p className="text-[10px] text-slate-600 font-medium">
                      Langsung chat WhatsApp admin untuk verifikasi kilat &amp; terima akun di WA
                    </p>
                  </div>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => updateOrderStatus(currentInvoiceOrder.id, 'processing')}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs sm:text-sm border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:-translate-y-0.5 active:translate-y-0.5 flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                  <span>📲 Kirim Bukti Pembayaran ke WhatsApp (085175312601)</span>
                </a>

                <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold px-1">
                  <span>Penerima Akun: {currentInvoiceOrder.customerName} ({currentInvoiceOrder.customerWa})</span>
                  <span>5–10 Menit Proses</span>
                </div>
              </div>

              {/* KHUSUS ORDER WEBSITE: LANGKAH SELANJUTNYA ISI FORMAT */}
              {(currentInvoiceOrder.product.toLowerCase().includes('web') ||
                currentInvoiceOrder.product.toLowerCase().includes('landing page')) && (
                <div className="p-4 rounded-3xl bg-gradient-to-r from-pink-50 via-white to-amber-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#FF6B95] space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🎀</span>
                    <div>
                      <h4 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A]">
                        Langkah Selanjutnya: Isi Format Data Website
                      </h4>
                      <p className="text-[10.5px] text-slate-600 font-medium">
                        Setelah transfer / upload bukti bayar, isi detail nama toko, warna, logo &amp; pricelist kamu di form!
                      </p>
                    </div>
                  </div>
                  <a
                    href={`/order-website?orderId=${encodeURIComponent(currentInvoiceOrder.id)}`}
                    onClick={closeInvoice}
                    className="w-full py-2.5 px-4 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white font-fun font-bold text-xs border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-2 transition-all"
                  >
                    <span>✨ Isi Format Data Website Sekarang →</span>
                  </a>
                </div>
              )}

              {/* Aturan SNK Preview Singkat */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-[10.5px] text-slate-600 font-semibold space-y-1">
                <div className="flex items-center gap-1.5 text-slate-800 font-bold">
                  <span>🧸 Catatan Penting:</span>
                </div>
                <p>
                  Akun dan <strong>Syarat &amp; Ketentuan (SNK) {currentInvoiceOrder.product}</strong> akan diberikan lewat web atau dikirim ke WhatsApp kamu setelah transfer diverifikasi. Harap tidak panik atau claim penipu yaa ♡
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

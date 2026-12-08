'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Warranty } from '@/lib/types';
import {
  ShieldCheck,
  RefreshCw,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
  ExternalLink,
  Send,
  X,
  Check,
  Image as ImageIcon,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

export default function WarrantyTab() {
  const { warranties, orders, handleWarrantyAction } = useAppStore();

  // Active action modals
  const [activeReplaceTicket, setActiveReplaceTicket] = useState<Warranty | null>(null);
  const [activeRefundTicket, setActiveRefundTicket] = useState<Warranty | null>(null);
  const [previewProofTicket, setPreviewProofTicket] = useState<Warranty | null>(null);

  // Replace form state
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPin, setNewPin] = useState('');

  // Refund form state
  const [refundAmount, setRefundAmount] = useState<number>(0);
  const [refundNote, setRefundNote] = useState('');

  const handleOpenReplace = (w: Warranty) => {
    setActiveReplaceTicket(w);
    setNewUsername(`${w.product.toLowerCase().replace(/\s+/g, '')}.replace${Math.floor(Math.random() * 89 + 10)}@aiyselle.id`);
    setNewPassword('Aiyselle#2026');
    setNewPin(w.product.toLowerCase().includes('netflix') ? 'Profil 2 • PIN: 4821' : '');
  };

  const handleConfirmReplace = (sendWa: boolean) => {
    if (!activeReplaceTicket) return;

    handleWarrantyAction(activeReplaceTicket.id, 'replace', {
      solutionNote: `Akun baru (${newUsername}) telah diserahkan ke WhatsApp customer.`,
      newCredentials: {
        username: newUsername,
        password: newPassword,
        pin: newPin || undefined,
      },
    });

    if (sendWa) {
      const cleanWa = activeReplaceTicket.customerWa.replace(/\D/g, '');
      const waFormatted = cleanWa.startsWith('0')
        ? `62${cleanWa.slice(1)}`
        : cleanWa.startsWith('62')
        ? cleanWa
        : `62${cleanWa}`;

      const waText = encodeURIComponent(
        `Halo kak ${activeReplaceTicket.customerName} 🌸\nKami dari Aiyselle Store (@aiyselle) sudah menyiapkan akun pengganti baru untuk pesanan #${activeReplaceTicket.orderId} (${activeReplaceTicket.product}):\n\n🔑 *Email/Username:* ${newUsername}\n🔒 *Password:* ${newPassword}${newPin ? `\n📌 *Slot Profil & PIN:* ${newPin}` : ''}\n\nAkun sudah kami tes dan bergaransi aktif kembali ya kak 💕 Jika ada kendala lain jangan ragu untuk chat admin. Selamat menikmati! ʚɞ ⁺ ˖ 🎀`
      );

      window.open(`https://wa.me/${waFormatted}?text=${waText}`, '_blank');
    }

    setActiveReplaceTicket(null);
  };

  const handleOpenRefund = (w: Warranty) => {
    setActiveRefundTicket(w);
    const order = orders.find((o) => o.id === w.orderId);
    setRefundAmount(w.refundAmount || order?.amount || 25000);
    setRefundNote(`Refund dana pesanan #${w.orderId} telah ditransfer ke ${w.refundMethod || 'rekening'} customer.`);
  };

  const handleConfirmRefund = (sendWa: boolean) => {
    if (!activeRefundTicket) return;

    handleWarrantyAction(activeRefundTicket.id, 'refund', {
      refundAmount: Number(refundAmount),
      solutionNote: refundNote || `Dana refund Rp ${refundAmount.toLocaleString('id-ID')} telah dikembalikan.`,
    });

    if (sendWa) {
      const cleanWa = activeRefundTicket.customerWa.replace(/\D/g, '');
      const waFormatted = cleanWa.startsWith('0')
        ? `62${cleanWa.slice(1)}`
        : cleanWa.startsWith('62')
        ? cleanWa
        : `62${cleanWa}`;

      const destinationInfo = activeRefundTicket.refundAccount
        ? `\n*Bank/E-Wallet:* ${activeRefundTicket.refundMethod}\n*No. Rek/HP:* ${activeRefundTicket.refundAccount}\n*Atas Nama:* ${activeRefundTicket.refundAccountName}`
        : '';

      const waText = encodeURIComponent(
        `Halo kak ${activeRefundTicket.customerName} 🌸\nKami dari Aiyselle Store (@aiyselle) menginfokan bahwa pengembalian dana (refund) untuk pesanan #${activeRefundTicket.orderId} (${activeRefundTicket.product}) sebesar *Rp ${refundAmount.toLocaleString('id-ID')}* telah berhasil kami transfer ya kak 💕\n${destinationInfo}\n\nMohon maaf sekali atas kendala yang terjadi ya kak, dan terima kasih banyak atas kesabaran serta pengertiannya. Semoga harimu menyenangkan! ʚɞ ⁺ ˖ 🎀`
      );

      window.open(`https://wa.me/${waFormatted}?text=${waText}`, '_blank');
    }

    setActiveRefundTicket(null);
  };

  const openTickets = warranties.filter((w) => w.status === 'open');

  return (
    <div className="space-y-4 text-[#0F172A]">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-3xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-fun font-bold text-base text-[#0F172A]">
              Pusat Garansi &amp; Refund Customer ({warranties.length})
            </h3>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300">
              No Drama Support
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
            Selesaikan tiket kendala akun pelanggan dengan ramah: kirim akun baru atau proses refund saldo.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-black px-3 py-1 rounded-full border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] ${
              openTickets.length > 0
                ? 'bg-rose-100 text-[#E11D48]'
                : 'bg-emerald-100 text-[#2D6A4F]'
            }`}
          >
            {openTickets.length > 0
              ? `${openTickets.length} Tiket Menunggu`
              : 'Semua Beres ✓'}
          </span>
        </div>
      </div>

      {/* Empty State */}
      {warranties.length === 0 ? (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 border-2 border-[#1E293B] text-3xl flex items-center justify-center mx-auto shadow-[3px_3px_0px_#4E7C59]">
            🌸
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h4 className="font-fun font-bold text-lg text-[#0F172A]">
              Tidak Ada Tiket Garansi Aktif
            </h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Semua akun pelanggan berjalan lancar tanpa kendala. Saat pembeli mengajukan klaim ganti akun atau refund saldo lewat web, tiket akan otomatis muncul di sini secara realtime.
            </p>
          </div>
        </div>
      ) : (
        /* Tickets List */
        <div className="grid grid-cols-1 gap-3.5">
          {warranties.map((w) => {
            const isResolved = w.status === 'resolved';
            const isRefundRequest = w.preferredAction === 'refund' || w.issue.includes('[Minta Refund]');

            return (
              <div
                key={w.id}
                className={`bg-white p-4 sm:p-5 rounded-3xl border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] space-y-3 transition-all ${
                  isResolved ? 'opacity-75 bg-slate-50/80' : 'bg-white'
                }`}
              >
                {/* Header Ticket: ID, Type, Date */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b-2 border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-black text-xs text-[#0F172A]">
                      #{w.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">• Ref #{w.orderId}</span>
                    <span className="text-xs font-black text-[#0F172A] bg-pink-100 px-2 py-0.5 rounded-md border border-pink-300">
                      {w.product}
                    </span>

                    {/* Preferred Action Badge */}
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                        isRefundRequest
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-purple-100 text-purple-800 border-purple-300'
                      }`}
                    >
                      {isRefundRequest ? '💸 Minta Refund Saldo' : '🔄 Minta Ganti Akun'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] text-slate-400 font-bold">
                      {new Date(w.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <span
                      className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border border-[#1E293B] ${
                        w.status === 'open'
                          ? 'bg-rose-100 text-[#E11D48]'
                          : w.status === 'processing'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {w.status === 'open'
                        ? 'Baru Masuk'
                        : w.status === 'processing'
                        ? 'Sedang Dicek'
                        : 'Terselesaikan ✓'}
                    </span>
                  </div>
                </div>

                {/* Customer Info & Issue */}
                <div className="space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0F172A] text-sm">{w.customerName}</span>
                      <span className="text-slate-300">•</span>
                      <div className="flex items-center gap-1 font-mono text-slate-700 font-bold">
                        <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{w.customerWa}</span>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${w.customerWa.replace(/\D/g, '').startsWith('0') ? '62' + w.customerWa.replace(/\D/g, '').slice(1) : w.customerWa.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-black px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 inline-flex items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5"
                    >
                      <Smartphone className="w-3 h-3 text-emerald-600" />
                      <span>Chat WA Customer</span>
                    </a>
                  </div>

                  {/* Customer Bank Info if Refund */}
                  {isRefundRequest && (
                    <div className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="font-black text-[11px] flex items-center gap-1.5 uppercase text-amber-900">
                          <span>💳 Pengajuan Refund Dana (Maks. 3 Hari):</span>
                        </div>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                          w.isSellerFault
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-rose-100 text-rose-800 border-rose-300'
                        }`}>
                          {w.isSellerFault ? '✓ Klaim Kesalahan Seller' : '⚠️ Perlu Verifikasi Seller'}
                        </span>
                      </div>

                      {w.refundAccount ? (
                        <div className="font-mono font-bold text-xs">
                          {w.refundMethod} — {w.refundAccount} (a.n. {w.refundAccountName})
                        </div>
                      ) : (
                        <p className="text-[10.5px] text-amber-800">
                          Customer belum mencantumkan rekening (tanyakan via WhatsApp).
                        </p>
                      )}

                      <p className="text-[10px] text-slate-600 font-medium pt-0.5 border-t border-amber-200">
                        *Kebijakan: Refund hanya dicairkan jika terbukti kesalahan seller (stok habis / gagal fixing 1–3 hari). Jika kendala pemakaian biasa, wajib dialihkan ke <strong>Replace Akun</strong>.
                      </p>
                    </div>
                  )}

                  {/* Issue Box */}
                  <div className="p-3 rounded-2xl bg-slate-50 border-2 border-[#1E293B] text-slate-800 italic font-medium leading-relaxed">
                    "{w.issue}"
                  </div>

                  {/* Screenshot Proof Button if available */}
                  {w.proofUrl && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setPreviewProofTicket(w)}
                        className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[10.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5 text-[#FF6B95]" />
                        <span>Lihat Foto Screenshot Kendala Customer</span>
                      </button>
                    </div>
                  )}

                  {/* Resolution Box */}
                  {w.solution && (
                    <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-[#1E293B] text-[11px] text-emerald-900 font-bold space-y-0.5">
                      <div className="flex items-center gap-1.5 text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="uppercase">Solusi Diberikan:</span>
                      </div>
                      <p className="font-normal text-slate-700">{w.solution}</p>
                    </div>
                  )}
                </div>

                {/* Actions Bar for Open Tickets */}
                {!isResolved && (
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => handleOpenReplace(w)}
                      className="neo-btn py-2 px-3.5 text-xs bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer font-bold transition-transform hover:-translate-y-0.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Ganti Akun Baru</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenRefund(w)}
                      className="neo-btn py-2 px-3.5 text-xs bg-rose-50 hover:bg-rose-100 text-[#E11D48] border-2 border-rose-300 shadow-[2px_2px_0px_#E11D48] flex items-center gap-1.5 cursor-pointer font-bold transition-transform hover:-translate-y-0.5"
                    >
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>Proses Refund Dana</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL GANTI AKUN BARU (REPLACE) */}
      {/* ============================================================ */}
      {activeReplaceTicket && (
        <div
          className="modal-overlay p-4"
          onClick={() => setActiveReplaceTicket(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-md w-full p-5 sm:p-6 text-[#0F172A] my-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-purple-100 border-2 border-[#1E293B] text-lg flex items-center justify-center font-bold shadow-[2px_2px_0px_#1E293B]">
                  🔄
                </div>
                <div>
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Ganti Akun Baru (Replace)
                  </h4>
                  <p className="text-[10.5px] text-slate-500 font-bold">
                    Tiket #{activeReplaceTicket.id} • {activeReplaceTicket.customerName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveReplaceTicket(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Email / Username Akun Pengganti:
                </label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Password Akun:
                </label>
                <input
                  type="text"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Slot Profil &amp; PIN (Jika ada):
                </label>
                <input
                  type="text"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="Contoh: Profil 2 • PIN: 4821"
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <button
                  type="button"
                  onClick={() => handleConfirmReplace(true)}
                  className="neo-btn w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer font-bold text-xs"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Kirim Akun ke WhatsApp Customer (Auto Text)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleConfirmReplace(false)}
                  className="neo-btn w-full py-2 px-4 bg-white hover:bg-slate-100 text-[#0F172A] border-[#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Tandai Selesai di Web Saja</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL PROSES REFUND DANA */}
      {/* ============================================================ */}
      {activeRefundTicket && (
        <div
          className="modal-overlay p-4"
          onClick={() => setActiveRefundTicket(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-md w-full p-5 sm:p-6 text-[#0F172A] my-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-100 border-2 border-[#1E293B] text-lg flex items-center justify-center font-bold shadow-[2px_2px_0px_#1E293B]">
                  💸
                </div>
                <div>
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Proses Refund Dana
                  </h4>
                  <p className="text-[10.5px] text-slate-500 font-bold">
                    Tiket #{activeRefundTicket.id} • {activeRefundTicket.customerName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveRefundTicket(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs">
              {/* Destination Bank Box */}
              {activeRefundTicket.refundAccount ? (
                <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 space-y-1">
                  <span className="text-[10.5px] font-black uppercase text-emerald-800 block">
                    Rekening / E-Wallet Tujuan:
                  </span>
                  <div className="font-mono font-black text-sm">
                    {activeRefundTicket.refundMethod} — {activeRefundTicket.refundAccount}
                  </div>
                  <div className="text-[11px] font-bold text-emerald-900">
                    Atas Nama: {activeRefundTicket.refundAccountName}
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-[11px]">
                  Customer belum mencantumkan rekening di tiket. Tanyakan nomor rekening via WhatsApp.
                </div>
              )}

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nominal Refund (Rp):
                </label>
                <input
                  type="number"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  Nominal ini akan otomatis dicatat sebagai Pengeluaran (Expense) di laporan Keuangan.
                </span>
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Catatan Penyelesaian:
                </label>
                <textarea
                  rows={2}
                  value={refundNote}
                  onChange={(e) => setRefundNote(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              {/* Seller Fault Verification Notice */}
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-[11px] text-amber-900 space-y-1">
                <span className="font-bold flex items-center gap-1 text-amber-950">
                  ⚠️ Kebijakan Refund Toko (Maksimal 3 Hari):
                </span>
                <p>
                  Refund dana hanya dicairkan apabila kendala murni merupakan <strong>kesalahan pihak seller</strong> (stok habis total atau gagal perbaikan dalam batas 1–3 hari).
                </p>
                <p className="text-[10px] text-slate-600">
                  Jika kendala pemakaian biasa atau bukan kesalahan seller, alihkan tiket ini ke <strong>Ganti Akun Baru (Replace)</strong>.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <button
                  type="button"
                  onClick={() => handleConfirmRefund(true)}
                  className="neo-btn w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer font-bold text-xs"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Setujui Refund &amp; Kirim Bukti ke WhatsApp Customer</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleConfirmRefund(false)}
                  className="neo-btn w-full py-2 px-4 bg-white hover:bg-slate-100 text-[#0F172A] border-[#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Setujui Refund di Web Saja (Tanpa Chat WA)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const targetTicket = activeRefundTicket;
                    setActiveRefundTicket(null);
                    if (targetTicket) handleOpenReplace(targetTicket);
                  }}
                  className="neo-btn w-full py-2 px-4 bg-pink-50 hover:bg-pink-100 text-[#FF6B95] border-[#FF6B95] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Bukan Kesalahan Seller (Alihkan ke Replace Akun Baru)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL PREVIEW SCREENSHOT KENDALA CUSTOMER */}
      {/* ============================================================ */}
      {previewProofTicket && (
        <div
          className="modal-overlay p-4"
          onClick={() => setPreviewProofTicket(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-md w-full p-5 text-[#0F172A] my-auto space-y-3 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h4 className="font-fun font-bold text-sm text-[#0F172A]">
                Foto Screenshot Kendala #{previewProofTicket.id}
              </h4>
              <button
                type="button"
                onClick={() => setPreviewProofTicket(null)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl border-2 border-[#1E293B] overflow-hidden bg-slate-100 p-2 flex items-center justify-center max-h-96">
              <img
                src={previewProofTicket.proofUrl}
                alt="Screenshot Kendala"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

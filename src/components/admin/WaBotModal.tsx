'use client';

import React, { useState } from 'react';
import { X, Bot, ShieldCheck, Send, CheckCircle2, AlertCircle, ExternalLink, Key, Smartphone } from 'lucide-react';

interface WaBotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WaBotModal({ isOpen, onClose }: WaBotModalProps) {
  const [testPhone, setTestPhone] = useState('');
  const [testName, setTestName] = useState('Admin Aiyselle');
  const [isSending, setIsSending] = useState(false);
  const [sendResult, setSendResult] = useState<{ success: boolean; message: string; method?: string } | null>(null);

  if (!isOpen) return null;

  const handleSendTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testPhone.trim()) return;

    setIsSending(true);
    setSendResult(null);

    let clean = testPhone.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.substring(2);
    if (!clean.startsWith('0') && clean.length > 0) clean = '0' + clean;

    try {
      const res = await fetch('/api/send-wa-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send',
          phone: clean,
          name: testName.trim() || 'Admin Aiyselle',
        }),
      });
      const data = await res.json();
      setSendResult({
        success: data.success,
        message: data.message || 'Pesan berhasil diproses oleh sistem Bot.',
        method: data.deliveryMethod,
      });
    } catch (err: any) {
      setSendResult({
        success: false,
        message: `Koneksi gagal: ${err.message}`,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="relative w-full max-w-xl bg-white rounded-3xl border-3 border-[#1E293B] shadow-[6px_6px_0px_#4E7C59] p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-xl shadow-[2px_2px_0px_#1E293B]">
              🤖
            </div>
            <div>
              <h3 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] flex items-center gap-2">
                <span>Bot WhatsApp Gateway Resmi</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </h3>
              <p className="text-xs text-slate-500 font-mono font-bold">
                Nomor Bot: +62 851-7531-2601
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border-2 border-[#1E293B] text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-pink-50 border-2 border-[#1E293B] space-y-2 text-xs text-slate-700">
          <div className="flex items-center gap-2 font-fun font-bold text-sm text-[#0F172A]">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Alur Verifikasi Otomatis ke WhatsApp Customer</span>
          </div>
          <p className="text-[11.5px] leading-relaxed">
            Sistem verifikasi Aiyselle Store bekerja secara <strong>outbound</strong>: Bot resmi toko kami (<code>085175312601</code>) otomatis mengirimkan 6-digit kode OTP langsung ke chat WhatsApp customer. Customer membaca kode dari WhatsApp mereka dan mengetiknya di website.
          </p>
        </div>

        {/* Live Test Tool */}
        <div className="p-4 rounded-2xl border-2 border-[#1E293B] bg-slate-50 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-fun font-bold text-xs text-[#0F172A] flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-[#4E7C59]" />
              <span>Uji Coba Kirim OTP WhatsApp dari Bot</span>
            </h4>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-slate-300 text-slate-600 font-bold">
              Test Tool
            </span>
          </div>

          <form onSubmit={handleSendTest} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Nomor WhatsApp Tujuan:
                </label>
                <div className="flex items-center rounded-xl border-2 border-[#1E293B] bg-white overflow-hidden shadow-2xs">
                  <span className="px-2.5 py-1.5 bg-slate-100 text-xs font-mono font-bold text-slate-600 border-r border-slate-200">
                    +62
                  </span>
                  <input
                    type="tel"
                    value={testPhone}
                    onChange={(e) => setTestPhone(e.target.value)}
                    placeholder="812-xxxx-xxxx"
                    className="w-full px-2.5 py-1.5 text-xs font-mono font-bold text-[#0F172A] outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Nama Penerima:
                </label>
                <input
                  type="text"
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="Misal: Kak Tasya"
                  className="w-full px-2.5 py-1.5 text-xs font-bold text-[#0F172A] bg-white rounded-xl border-2 border-[#1E293B] shadow-2xs outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSending || !testPhone.trim()}
              className="neo-btn bg-[#4E7C59] text-white hover:bg-[#3b6645] text-xs py-2 px-4 font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[2px_2px_0px_#1E293B] w-full disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSending ? 'Mengirim pesan dari bot...' : 'Kirim Kode Verifikasi ke WhatsApp Sekarang'}</span>
            </button>
          </form>

          {sendResult && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                sendResult.success
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}
            >
              {sendResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-0.5">
                <p className="font-bold">{sendResult.message}</p>
                {sendResult.method && (
                  <p className="text-[10px] text-slate-500 font-mono">
                    Mode Pengiriman: {sendResult.method}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Integration Instructions */}
        <div className="space-y-2.5 pt-2">
          <h4 className="font-fun font-bold text-xs text-[#0F172A] flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-[#FF6B95]" />
            <span>Cara Menghubungkan WhatsApp Gateway Otomatis (Fonnte / Wablas)</span>
          </h4>

          <div className="p-3.5 rounded-2xl bg-white border-2 border-slate-200 space-y-2 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                1
              </span>
              <div>
                <strong className="text-[#0F172A]">Daftar di Penyedia Gateway:</strong>
                <p className="text-[11px] text-slate-500">
                  Daftar akun gratis di{' '}
                  <a
                    href="https://fonnte.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#FF6B95] underline inline-flex items-center gap-0.5"
                  >
                    fonnte.com <ExternalLink className="w-2.5 h-2.5" />
                  </a>{' '}
                  atau{' '}
                  <a
                    href="https://wablas.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#4E7C59] underline inline-flex items-center gap-0.5"
                  >
                    wablas.com <ExternalLink className="w-2.5 h-2.5" />
                  </a>.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                2
              </span>
              <div>
                <strong className="text-[#0F172A]">Scan QR WhatsApp Nomor Bot:</strong>
                <p className="text-[11px] text-slate-500">
                  Buka menu <strong>Device</strong> di dashboard gateway, lalu tautkan nomor HP Bot (<code>085175312601</code>) dengan scan QR code seperti WhatsApp Web.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                3
              </span>
              <div>
                <strong className="text-[#0F172A]">Simpan API Token di file .env.local:</strong>
                <pre className="mt-1 p-2 bg-[#0F172A] text-emerald-400 rounded-xl font-mono text-[10px] overflow-x-auto">
                  FONNTE_TOKEN=your_token_from_fonnte{'\n'}
                  # atau jika menggunakan Wablas:{'\n'}
                  # WABLAS_TOKEN=your_wablas_token
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="neo-btn text-xs py-2 px-4 bg-[#1E293B] text-white border-[#1E293B] shadow-[2px_2px_0px_#4E7C59] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

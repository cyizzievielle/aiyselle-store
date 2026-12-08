'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import {
  X,
  Phone,
  User,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';

export default function AuthModal() {
  const {
    otpModalOpen,
    closeOtpModal,
    loginCustomer,
    tempPhone,
    customers,
    orders,
  } = useAppStore();

  const [phoneInput, setPhoneInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🌸');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recognizedCust, setRecognizedCust] = useState<{
    name: string;
    orderCount: number;
    avatar?: string;
  } | null>(null);

  useEffect(() => {
    if (otpModalOpen) {
      const initial = tempPhone ? tempPhone.replace(/\D/g, '') : '';
      let clean = initial;
      if (clean.startsWith('62')) clean = clean.substring(2);
      if (clean.startsWith('0')) clean = clean.substring(1);
      setPhoneInput(clean);
      setNameInput('');
      setSelectedAvatar('🌸');
      setErrorMsg('');
      setIsSubmitting(false);
      setRecognizedCust(null);
    }
  }, [otpModalOpen, tempPhone]);

  // Live detection of existing customer as phone is entered
  useEffect(() => {
    let clean = phoneInput.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = clean.substring(2);
    if (clean.startsWith('0')) clean = clean.substring(1);

    if (clean.length >= 8) {
      const fullWa = '0' + clean;
      const matchedCust = customers.find(
        (c) => c.wa.replace(/\D/g, '') === fullWa || c.wa.replace(/\D/g, '').endsWith(clean.slice(-8))
      );
      const matchedOrders = orders.filter(
        (o) => o.customerWa.replace(/\D/g, '') === fullWa || o.customerWa.replace(/\D/g, '').endsWith(clean.slice(-8))
      );

      if (matchedCust) {
        setRecognizedCust({
          name: matchedCust.name,
          orderCount: matchedOrders.length || matchedCust.totalOrders || 1,
          avatar: matchedCust.avatar,
        });
        if (!nameInput) setNameInput(matchedCust.name);
        if (matchedCust.avatar) setSelectedAvatar(matchedCust.avatar);
      } else if (matchedOrders.length > 0) {
        setRecognizedCust({ name: matchedOrders[0].customerName, orderCount: matchedOrders.length });
        if (!nameInput) setNameInput(matchedOrders[0].customerName);
      } else {
        setRecognizedCust(null);
      }
    } else {
      setRecognizedCust(null);
    }
  }, [phoneInput, customers, orders, nameInput]);

  if (!otpModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let clean = phoneInput.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = clean.substring(2);
    if (clean.startsWith('0')) clean = clean.substring(1);

    if (clean.length < 8) {
      setErrorMsg('Masukkan nomor WhatsApp yang valid (minimal 8 digit)');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      loginCustomer(clean, nameInput.trim() || undefined, selectedAvatar);
      setIsSubmitting(false);
    }, 200);
  };

  return (
    <div className="modal-overlay p-4" onClick={closeOtpModal}>
      <div
        className="modal-sheet max-w-md w-full text-[#0F172A] relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b-2 border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-pink-400 border-2 border-[#1E293B] flex items-center justify-center text-xl shadow-[2px_2px_0px_#1E293B] text-white">
              👤
            </div>
            <div>
              <h3 className="font-fun font-bold text-lg text-[#0F172A]">
                Masuk Akun Pelanggan
              </h3>
              <p className="text-[11px] text-slate-500 font-semibold">
                Akses cepat riwayat pesanan &amp; kredensial akun digital
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeOtpModal}
            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Form Login Real */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {/* Recognized Profile Banner */}
          {recognizedCust && (
            <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-xs text-[#0F172A] flex items-center gap-2.5 shadow-xs animate-in fade-in">
              <span className="text-base">✨</span>
              <div className="flex-1 min-w-0">
                <p className="font-black text-[#2D6A4F] truncate">
                  Halo kembali, Kak {recognizedCust.name}!
                </p>
                <p className="text-[11px] text-slate-600 font-medium">
                  {recognizedCust.orderCount} pesanan terhubung dengan nomor ini.
                </p>
              </div>
            </div>
          )}

          {/* Nomor WhatsApp */}
          <div>
            <label className="block text-xs font-black text-[#0F172A] mb-1">
              Nomor WhatsApp Aktif
            </label>
            <div className="flex items-center rounded-2xl border-2 border-[#1E293B] bg-white overflow-hidden shadow-xs focus-within:ring-2 focus-within:ring-[#FF6B95]">
              <span className="px-3 py-2.5 bg-slate-100 border-r-2 border-[#1E293B] text-xs font-black text-slate-700 select-none shrink-0 flex items-center gap-1">
                <span>🇮🇩</span>
                <span>+62</span>
              </span>
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, '');
                  if (val.startsWith('62')) val = val.substring(2);
                  if (val.startsWith('0')) val = val.substring(1);
                  setPhoneInput(val);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="812-3456-7890"
                className="w-full min-w-0 flex-1 px-3 py-2 text-xs font-mono font-bold text-[#0F172A] outline-none bg-transparent"
                required
                autoFocus
              />
            </div>
            <p className="text-[10.5px] text-slate-500 font-medium mt-1">
              Digunakan untuk pengiriman akun dan klaim garansi.
            </p>
          </div>

          {/* Nama Pelanggan */}
          <div>
            <label className="block text-xs font-black text-[#0F172A] mb-1">
              Nama Lengkap / Panggilan
            </label>
            <div className="flex items-center rounded-2xl border-2 border-[#1E293B] bg-white overflow-hidden shadow-xs focus-within:ring-2 focus-within:ring-[#FF6B95]">
              <span className="pl-3 pr-2 text-slate-400 shrink-0">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Contoh: Amanda Putri"
                className="w-full min-w-0 flex-1 py-2 pr-3 text-xs font-bold text-[#0F172A] outline-none bg-transparent"
              />
            </div>
            <p className="text-[10.5px] text-slate-500 font-medium mt-1">
              Boleh nama panggilan atau nama akun kamu.
            </p>
          </div>

          {/* Avatar / Stiker Picker */}
          <div>
            <label className="block text-xs font-black text-[#0F172A] mb-1.5 flex items-center justify-between">
              <span>Pilih Avatar Awal Kamu:</span>
              <span className="text-[10px] text-slate-400 font-normal">Bisa ganti foto di profil</span>
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {['🌸', '🍓', '🎀', '🧸', '✨', '🍿', '🎧', '🦄', '🐱'].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedAvatar(emoji)}
                  className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center text-lg cursor-pointer transition-all shrink-0 ${
                    selectedAvatar === emoji
                      ? 'bg-pink-100 border-[#FF6B95] shadow-[2px_2px_0px_#FF6B95] scale-105'
                      : 'bg-white border-[#1E293B] hover:bg-slate-50'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-[#E11D48] text-xs font-bold animate-in fade-in">
              ⚠️ {errorMsg}
            </div>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="neo-btn-primary w-full py-3 text-xs sm:text-sm font-fun font-bold cursor-pointer flex items-center justify-center gap-2 shadow-[3px_3px_0px_#4E7C59]"
            >
              {isSubmitting ? (
                <span>Memproses Masuk...</span>
              ) : (
                <>
                  <span>Masuk ke Akun Saya</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Launch-Ready Benefits Info */}
        <div className="mt-4 pt-3.5 border-t-2 border-slate-100 space-y-1.5 text-[11px] text-slate-600 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Riwayat akun digital tersimpan aman &amp; tidak hilang</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Form checkout &amp; klaim garansi otomatis terisi</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B95] shrink-0" />
            <span>Privasi terjaga 100% tanpa spam dan tanpa password rumit</span>
          </div>
        </div>
      </div>
    </div>
  );
}

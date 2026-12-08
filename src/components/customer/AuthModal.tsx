'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  AtSign,
  UserPlus,
  LogIn,
  RefreshCw,
} from 'lucide-react';

export default function AuthModal() {
  const {
    otpModalOpen,
    closeOtpModal,
    loginCustomer,
    sendWaVerificationCode,
    verifyWaCode,
    tempPhone,
  } = useAppStore();

  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Login states
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);

  // Register states
  const [regUsername, setRegUsername] = useState('');
  const [regDisplayName, setRegDisplayName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPw, setShowRegPw] = useState(false);
  const [regPhone, setRegPhone] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🌸');

  // Register Step 2: WA OTP verification
  const [regStep, setRegStep] = useState<'form' | 'otp'>('form');
  const [otpInput, setOtpInput] = useState('');
  const [countdown, setCountdown] = useState(0);

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (otpModalOpen) {
      const initial = tempPhone ? tempPhone.replace(/\D/g, '') : '';
      let clean = initial;
      if (clean.startsWith('62')) clean = clean.substring(2);
      if (clean.startsWith('0')) clean = clean.substring(1);
      setRegPhone(clean);
      setLoginIdentifier(clean ? '0' + clean : '');
      setLoginPassword('');
      setRegUsername('');
      setRegDisplayName('');
      setRegPassword('');
      setSelectedAvatar('🌸');
      setRegStep('form');
      setOtpInput('');
      setCountdown(0);
      setErrorMsg('');
      setSuccessMsg('');
      setIsSubmitting(false);
    }
  }, [otpModalOpen, tempPhone]);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  if (!otpModalOpen) return null;

  const formatPhone08 = (raw: string) => {
    let clean = raw.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.substring(2);
    if (clean.length > 0 && !clean.startsWith('0')) clean = '0' + clean;
    return clean;
  };

  // ==========================================
  // HANDLER: LOGIN WITH USERNAME / PHONE + PASSWORD
  // ==========================================
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginIdentifier.trim() || !loginPassword) {
      setErrorMsg('Masukkan username atau nomor WhatsApp dan password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          identifier: loginIdentifier.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      setIsSubmitting(false);

      if (!res.ok || !data.success) {
        setErrorMsg(data.message || 'Gagal masuk. Periksa username/nomor WA dan password.');
        return;
      }

      const acc = data.account;
      loginCustomer(acc.phone, acc.displayName, acc.avatar, {
        username: acc.username,
        waVerified: acc.waVerified,
        banner: acc.banner,
      });
    } catch {
      setIsSubmitting(false);
      setErrorMsg('Gagal menghubungi server. Coba lagi ya.');
    }
  };

  // ==========================================
  // HANDLER: REGISTER STEP 1 -> SEND WA OTP
  // ==========================================
  const handleSendRegisterOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanUser = regUsername.trim().toLowerCase().replace(/^@/, '');
    if (!/^[a-z0-9_.]{3,24}$/.test(cleanUser)) {
      setErrorMsg('Username harus 3–24 karakter (huruf kecil, angka, titik, atau _ tanpa spasi).');
      return;
    }
    if (regDisplayName.trim().length < 2) {
      setErrorMsg('Display name minimal 2 karakter.');
      return;
    }
    if (regPassword.length < 4) {
      setErrorMsg('Password minimal 4 karakter.');
      return;
    }
    const cleanPhone = formatPhone08(regPhone);
    if (cleanPhone.length < 9) {
      setErrorMsg('Masukkan nomor WhatsApp aktif yang valid (minimal 9 digit).');
      return;
    }

    setIsSubmitting(true);
    const otpRes = await sendWaVerificationCode(cleanPhone, regDisplayName.trim());
    setIsSubmitting(false);

    if (!otpRes.success) {
      setErrorMsg(otpRes.message || 'Gagal mengirim kode OTP ke WhatsApp.');
      return;
    }

    setRegStep('otp');
    setCountdown(60);
    setSuccessMsg(`Bot Resmi Aiyselle (0851-7531-2601) mengirim kode 6-digit ke WA +62 ${regPhone}.`);
  };

  // ==========================================
  // HANDLER: REGISTER STEP 2 -> VERIFY OTP & CREATE ACCOUNT
  // ==========================================
  const handleVerifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (otpInput.trim().length < 6) {
      setErrorMsg('Masukkan 6 digit kode OTP yang dikirim ke WhatsApp kamu.');
      return;
    }

    const cleanPhone = formatPhone08(regPhone);
    setIsSubmitting(true);

    // 1. Verify WA OTP
    const verifyRes = await verifyWaCode(cleanPhone, otpInput.trim());
    if (!verifyRes.success) {
      setIsSubmitting(false);
      setErrorMsg(verifyRes.message || 'Kode OTP salah atau sudah kedaluwarsa.');
      return;
    }

    // 2. Register account on server + Supabase (if configured)
    try {
      const regRes = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register',
          username: regUsername.trim().toLowerCase().replace(/^@/, ''),
          displayName: regDisplayName.trim(),
          password: regPassword,
          phone: cleanPhone,
          avatar: selectedAvatar,
          waVerified: true,
        }),
      });
      const regData = await regRes.json();
      setIsSubmitting(false);

      if (!regRes.ok || !regData.success) {
        setErrorMsg(regData.message || 'Gagal mendaftarkan akun.');
        return;
      }

      const acc = regData.account;
      loginCustomer(acc.phone, acc.displayName, acc.avatar, {
        username: acc.username,
        waVerified: true,
      });
    } catch {
      setIsSubmitting(false);
      setErrorMsg('Gagal menghubungi server saat membuat akun.');
    }
  };

  return (
    <div className="modal-overlay p-3 sm:p-4" onClick={closeOtpModal}>
      <div
        className="modal-sheet max-w-md w-full text-[#0F172A] relative animate-in zoom-in-95 duration-200 bg-white !p-0 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-pink-50/80 via-white to-emerald-50/70 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] border-2 border-[#1E293B] flex items-center justify-center text-lg shadow-[2px_2px_0px_#1E293B] text-white shrink-0">
              {mode === 'login' ? '🔐' : '✨'}
            </div>
            <div>
              <h3 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                {mode === 'login' ? 'Masuk Akun Pelanggan' : 'Buat Akun Baru'}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {mode === 'login'
                  ? 'Login dari HP / laptop mana saja dengan akun kamu'
                  : 'Daftar username, display name & verifikasi WhatsApp'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeOtpModal}
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-4 overflow-y-auto space-y-4">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                mode === 'login'
                  ? 'bg-white text-[#0F172A] shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <LogIn className="w-3.5 h-3.5 text-[#FF6B95]" />
              <span>Masuk Akun</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                mode === 'register'
                  ? 'bg-white text-[#0F172A] shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5 text-[#4E7C59]" />
              <span>Daftar Baru</span>
            </button>
          </div>

          {/* ========================================== */}
          {/* TAB 1: LOGIN */}
          {/* ========================================== */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Username atau Nomor WhatsApp
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 overflow-hidden">
                  <span className="pl-3 pr-2 text-slate-400 shrink-0">
                    <AtSign className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => {
                      setLoginIdentifier(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Contoh: cyizzie atau 081234567890"
                    className="w-full min-w-0 flex-1 py-2.5 pr-3 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 overflow-hidden">
                  <span className="pl-3 pr-2 text-slate-400 shrink-0">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showLoginPw ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Masukkan password akun"
                    className="w-full min-w-0 flex-1 py-2.5 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPw((v) => !v)}
                    className="px-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showLoginPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold">
                  ⚠️ {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="neo-btn-primary w-full py-2.5 text-xs sm:text-sm font-fun font-bold cursor-pointer flex items-center justify-center gap-2 shadow-[2px_2px_0px_#4E7C59]"
              >
                {isSubmitting ? (
                  <span>Memeriksa Akun...</span>
                ) : (
                  <>
                    <span>Masuk ke Akun Saya</span>
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-slate-500 font-medium">
                Belum punya akun?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setErrorMsg('');
                  }}
                  className="text-[#FF6B95] font-bold hover:underline cursor-pointer"
                >
                  Daftar Akun Baru →
                </button>
              </p>
            </form>
          )}

          {/* ========================================== */}
          {/* TAB 2: REGISTER + WA OTP VERIFICATION */}
          {/* ========================================== */}
          {mode === 'register' && regStep === 'form' && (
            <form onSubmit={handleSendRegisterOtp} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Username <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] overflow-hidden">
                    <span className="pl-2.5 pr-1 text-slate-400 text-xs font-bold">@</span>
                    <input
                      type="text"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, ''))}
                      placeholder="cyizzie"
                      className="w-full min-w-0 flex-1 py-2 pr-2.5 text-xs font-mono font-bold text-[#0F172A] outline-none bg-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Display Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] overflow-hidden">
                    <span className="pl-2.5 pr-1.5 text-slate-400">
                      <User className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="text"
                      value={regDisplayName}
                      onChange={(e) => setRegDisplayName(e.target.value)}
                      placeholder="Amanda Putri"
                      className="w-full min-w-0 flex-1 py-2 pr-2.5 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password Akun <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] overflow-hidden">
                  <span className="pl-3 pr-2 text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type={showRegPw ? 'text' : 'password'}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimal 4 karakter"
                    className="w-full min-w-0 flex-1 py-2 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPw((v) => !v)}
                    className="px-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showRegPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor WhatsApp Aktif (Untuk Verifikasi OTP) <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] overflow-hidden">
                  <span className="px-3 py-2 bg-slate-100 border-r border-slate-200 text-xs font-bold text-slate-600 shrink-0">
                    +62
                  </span>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.startsWith('62')) val = val.substring(2);
                      if (val.startsWith('0')) val = val.substring(1);
                      setRegPhone(val);
                    }}
                    placeholder="812-3456-7890"
                    className="w-full min-w-0 flex-1 px-3 py-2 text-xs font-mono font-bold text-[#0F172A] outline-none bg-transparent"
                    required
                  />
                </div>
              </div>

              {/* Avatar Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pilih Avatar Awal
                </label>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {['🌸', '🍓', '🎀', '🧸', '✨', '🍿', '🎧', '🦄', '🐱'].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setSelectedAvatar(emoji)}
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center text-base cursor-pointer transition-all shrink-0 ${
                        selectedAvatar === emoji
                          ? 'bg-pink-100 border-[#FF6B95] scale-105'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold">
                  ⚠️ {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="neo-btn-primary w-full py-2.5 text-xs sm:text-sm font-fun font-bold cursor-pointer flex items-center justify-center gap-2 shadow-[2px_2px_0px_#4E7C59]"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Mengirim Kode OTP ke WA...</span>
                  </>
                ) : (
                  <>
                    <span>Kirim Kode Verifikasi WA</span>
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ========================================== */}
          {/* TAB 2 STEP 2: VERIFY WA OTP */}
          {/* ========================================== */}
          {mode === 'register' && regStep === 'otp' && (
            <form onSubmit={handleVerifyAndRegister} className="space-y-3.5 animate-in fade-in">
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verifikasi Nomor WhatsApp</span>
                </p>
                <p className="text-[11px] leading-relaxed">
                  {successMsg || `Masukkan 6-digit kode OTP yang dikirim Bot Aiyselle ke +62 ${regPhone}.`}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Kode OTP (6 Digit)
                  </label>
                  <button
                    type="button"
                    disabled={countdown > 0 || isSubmitting}
                    onClick={handleSendRegisterOtp}
                    className="text-[11px] font-bold text-[#FF6B95] hover:underline disabled:text-slate-400 cursor-pointer"
                  >
                    {countdown > 0 ? `Kirim ulang (${countdown}s)` : 'Kirim Ulang OTP'}
                  </button>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="• • • • • •"
                  className="w-full py-3 px-4 rounded-xl border-2 border-[#1E293B] text-center text-lg font-mono font-black tracking-[0.4em] bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  required
                  autoFocus
                />
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold">
                  ⚠️ {errorMsg}
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRegStep('form');
                    setErrorMsg('');
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  ← Ubah Data
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="neo-btn-primary flex-1 py-2.5 text-xs font-fun font-bold cursor-pointer flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#4E7C59]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSubmitting ? 'Memverifikasi...' : 'Verifikasi & Buat Akun'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Benefits */}
          <div className="pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Bisa login di HP &amp; laptop berbeda dengan username + password</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B95] shrink-0" />
              <span>Nomor WA terverifikasi otomatis oleh Bot Resmi Aiyselle</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

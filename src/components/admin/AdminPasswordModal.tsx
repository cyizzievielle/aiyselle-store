'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/lib/store';
import { Lock, KeyRound, Eye, EyeOff, ShieldCheck, ArrowRight, X } from 'lucide-react';

export default function AdminPasswordModal() {
  const {
    adminPasswordModalOpen,
    closeAdminAuthModal,
    loginAdmin,
    setViewMode,
  } = useAppStore();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (adminPasswordModalOpen) {
      setPassword('');
      setErrorMessage('');
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [adminPasswordModalOpen]);

  if (!adminPasswordModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMessage('Silakan masukkan password admin.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    const result = await loginAdmin(password.trim());
    setIsSubmitting(false);

    if (result.success) {
      setPassword('');
      setErrorMessage('');
    } else {
      setErrorMessage(result.message || 'Password salah! Silakan periksa kembali.');
    }
  };

  const handleCancel = () => {
    closeAdminAuthModal();
    setViewMode('storefront');
  };

  return (
    <div
      className="modal-overlay p-4 z-50 flex items-center justify-center animate-in fade-in duration-200"
      onClick={handleCancel}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl max-w-sm w-full p-6 text-[#0F172A] dark:text-slate-100 relative animate-in zoom-in-95 duration-200 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleCancel}
          className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-xs font-bold absolute right-4 top-4 cursor-pointer"
        >
          ✕
        </button>

        {/* Lock Icon Header */}
        <div className="text-center space-y-2 pt-1">
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] text-white flex items-center justify-center text-2xl mx-auto shadow-md">
            🔐
          </div>
          <div>
            <h3 className="font-fun font-bold text-lg text-[#0F172A] dark:text-white">
              Akses Panel Admin
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Halaman ini bersifat rahasia. Masukkan password admin untuk membuka pusat kendali.
            </p>
          </div>
        </div>

        {/* Form Single Password (No Username!) */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-black text-[#0F172A] mb-1.5">
              Password Admin:
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Masukkan password..."
                className="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border-2 border-[#1E293B] text-xs font-mono font-bold bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95] shadow-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                title={showPassword ? 'Sembunyikan' : 'Tampilkan'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            
            {/* Error Message */}
            {errorMessage ? (
              <p className="text-[11px] text-[#E11D48] font-bold mt-1.5 animate-in fade-in">
                ⚠️ {errorMessage}
              </p>
            ) : (
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                🔒 Akses terbatas khusus pemilik &amp; admin Aiyselle Store.
              </p>
            )}
          </div>

          <div className="space-y-2 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="neo-btn w-full py-2.5 px-4 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer font-bold text-xs transition-transform hover:-translate-y-0.5"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Memverifikasi...' : 'Buka Panel Admin'}</span>
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="neo-btn w-full py-2 px-4 bg-white hover:bg-slate-100 text-[#0F172A] border-[#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
            >
              <span>Kembali ke Toko</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

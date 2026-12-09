'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/lib/store';
import {
  X,
  User,
  Phone,
  Camera,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  Copy,
  Sparkles,
  ArrowRight,
  LogOut,
  Save,
  Check,
  ShoppingBag,
  RefreshCw,
  Lock,
  Eye,
  EyeOff,
  AtSign,
  Edit3,
  ArrowLeft,
  Image as ImageIcon,
} from 'lucide-react';

const BANNER_PRESETS: { id: string; label: string; gradient: string }[] = [
  {
    id: 'strawberry-matcha',
    label: 'Strawberry Matcha',
    gradient: 'linear-gradient(135deg, #FF6B95 0%, #FF8FAB 48%, #4E7C59 100%)',
  },
  {
    id: 'sakura-sunset',
    label: 'Sakura Sunset',
    gradient: 'linear-gradient(135deg, #F43F5E 0%, #FB7185 50%, #FBBF24 100%)',
  },
  {
    id: 'matcha-latte',
    label: 'Matcha Latte',
    gradient: 'linear-gradient(135deg, #2D6A4F 0%, #4E7C59 55%, #A7F3D0 100%)',
  },
  {
    id: 'midnight-aurora',
    label: 'Midnight Aurora',
    gradient: 'linear-gradient(135deg, #0F172A 0%, #312E81 55%, #FF6B95 100%)',
  },
  {
    id: 'cotton-candy',
    label: 'Cotton Candy',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #A855F7 55%, #38BDF8 100%)',
  },
  {
    id: 'peach-cream',
    label: 'Peach Cream',
    gradient: 'linear-gradient(135deg, #FB7185 0%, #FDBA74 60%, #FEF08A 100%)',
  },
];

const getBannerStyle = (bannerVal: string): React.CSSProperties => {
  if (bannerVal && (bannerVal.startsWith('data:image') || bannerVal.startsWith('http'))) {
    return {
      backgroundImage: `url(${bannerVal})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  }
  const preset = BANNER_PRESETS.find((b) => b.id === bannerVal) || BANNER_PRESETS[0];
  return { backgroundImage: preset.gradient };
};

const CUTE_AVATARS = [
  '🌸',
  '🍓',
  '🎀',
  '🧸',
  '✨',
  '🍿',
  '🎧',
  '🎬',
  '📱',
  '🦄',
  '🐱',
  '💖',
  '👑',
  '🎮',
  '⚡',
  '🍵',
  '🍉',
  '🍒',
  '🍰',
  '🍧',
];

export default function ProfileModal() {
  const {
    profileModalOpen,
    closeProfileModal,
    customerUsername,
    customerName,
    customerPhone,
    customerAvatar,
    customerBanner,
    customerWaVerified,
    customerVerificationCode,
    updateCustomerProfile,
    sendWaVerificationCode,
    verifyWaCode,
    loginCustomer,
    orders,
    logout,
  } = useAppStore();

  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [avatarInput, setAvatarInput] = useState('🌸');
  const [bannerInput, setBannerInput] = useState('strawberry-matcha');
  const [modalMode, setModalMode] = useState<'view' | 'edit'>('view');
  const [showSecurityFields, setShowSecurityFields] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [showNewPw, setShowNewPw] = useState(false);
  const [securityError, setSecurityError] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'avatar' | 'verify'>('profile');

  // Verification flow state (via Official Bot)
  const [verificationStep, setVerificationStep] = useState<'idle' | 'sent' | 'success'>('idle');
  const [otpInput, setOtpInput] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [botDispatchInfo, setBotDispatchInfo] = useState<{
    botNumber: string;
    targetPhone: string;
  } | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [verifyNotice, setVerifyNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  // Sync state & lookup server account when modal opens
  useEffect(() => {
    if (profileModalOpen) {
      setNameInput(customerName || 'Sobat Aiyselle');
      let cleanPhone = customerPhone.replace(/\D/g, '');
      if (cleanPhone.startsWith('62')) cleanPhone = cleanPhone.substring(2);
      if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);
      setPhoneInput(cleanPhone);
      setAvatarInput(customerAvatar || '🌸');
      setBannerInput(customerBanner || 'strawberry-matcha');
      setUsernameInput(customerUsername || '');
      setNewPasswordInput('');
      setShowSecurityFields(false);
      setSecurityError('');
      setModalMode('view');
      setVerificationStep('idle');
      setOtpInput('');
      setIsSendingOtp(false);
      setIsVerifyingOtp(false);
      setBotDispatchInfo(null);
      setVerifyNotice(null);
      setSaveSuccessNotice(false);
      setActiveTab('profile');

      if (customerPhone) {
        fetch('/api/customer-auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'lookup', phone: customerPhone }),
        })
          .then((r) => r.json())
          .then((data) => {
            if (data?.success && data.account) {
              const acc = data.account;
              if (acc.username) setUsernameInput(acc.username);
              if (acc.banner) setBannerInput(acc.banner);
              if (acc.avatar) setAvatarInput(acc.avatar);
              loginCustomer(acc.phone, acc.displayName, acc.avatar, {
                username: acc.username,
                waVerified: acc.waVerified,
                banner: acc.banner,
              });
            }
          })
          .catch(() => {});
      }
    }
  }, [profileModalOpen, customerName, customerPhone, customerAvatar, customerBanner, customerUsername, loginCustomer]);

  // Countdown timer for OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  if (!profileModalOpen) return null;

  // Handle local photo upload with canvas compression
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }

    setIsUploadingPhoto(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Compress using canvas to 240x240
        const canvas = document.createElement('canvas');
        const size = 240;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        if (ctx) {
          // Crop square center
          const minDim = Math.min(img.width, img.height);
          const startX = (img.width - minDim) / 2;
          const startY = (img.height - minDim) / 2;

          ctx.drawImage(img, startX, startY, minDim, minDim, 0, 0, size, size);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
          setAvatarInput(compressedDataUrl);
        }
        setIsUploadingPhoto(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Handle custom banner upload with 640x220 canvas compression
  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const targetW = 640;
        const targetH = 220;
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const imgRatio = img.width / img.height;
          const targetRatio = targetW / targetH;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (imgRatio > targetRatio) {
            sw = img.height * targetRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / targetRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
          setBannerInput(canvas.toDataURL('image/jpeg', 0.8));
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Trigger Send WA OTP from Official Bot to Customer
  const handleRequestWaOtp = async () => {
    let cleanNumber = phoneInput.replace(/\D/g, '');
    if (cleanNumber.startsWith('62')) cleanNumber = '0' + cleanNumber.substring(2);
    if (!cleanNumber.startsWith('0') && cleanNumber.length > 0) cleanNumber = '0' + cleanNumber;

    if (cleanNumber.length < 8) {
      setVerifyNotice({
        type: 'error',
        message: 'Masukkan nomor WhatsApp aktif yang valid terlebih dahulu (minimal 8 digit).',
      });
      return;
    }

    setIsSendingOtp(true);
    setVerifyNotice(null);

    const res = await sendWaVerificationCode(cleanNumber, nameInput.trim());
    setIsSendingOtp(false);

    if (res.success) {
      setBotDispatchInfo({
        botNumber: res.botNumber || '085175312601',
        targetPhone: res.targetPhone || cleanNumber,
      });
      setVerificationStep('sent');
      setCountdown(60);
      setVerifyNotice({
        type: 'success',
        message: `Bot Resmi Aiyselle (+62 851-7531-2601) telah mengirimkan kode verifikasi 6-digit langsung ke nomor WhatsApp kamu (+62 ${cleanNumber}). Silakan cek pesan WhatsApp masuk kamu.`,
      });
    } else {
      setVerifyNotice({
        type: 'error',
        message: res.message || 'Gagal mengirim kode via Bot WhatsApp. Silakan coba lagi.',
      });
    }
  };

  // Submit OTP Verification
  const handleSubmitOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpInput.trim()) return;

    let cleanNumber = phoneInput.replace(/\D/g, '');
    if (cleanNumber.startsWith('62')) cleanNumber = '0' + cleanNumber.substring(2);
    if (!cleanNumber.startsWith('0') && cleanNumber.length > 0) cleanNumber = '0' + cleanNumber;

    setIsVerifyingOtp(true);
    setVerifyNotice(null);

    const res = await verifyWaCode(cleanNumber, otpInput.trim());
    setIsVerifyingOtp(false);

    if (res.success) {
      setVerificationStep('success');
      setVerifyNotice({
        type: 'success',
        message: res.message || 'Nomor WhatsApp berhasil diverifikasi oleh Bot Aiyselle!',
      });
    } else {
      setVerifyNotice({
        type: 'error',
        message: res.message || 'Kode verifikasi salah atau sudah kedaluwarsa.',
      });
    }
  };

  // Save entire profile
  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSecurityError('');
    let clean = phoneInput.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.substring(2);
    if (!clean.startsWith('0') && clean.length > 0) clean = '0' + clean;

    const isPhoneChanged = clean !== customerPhone;
    const nextVerified = isPhoneChanged
      ? verificationStep === 'success'
      : customerWaVerified || verificationStep === 'success';
    let savedUsername = customerUsername || '';

    if (activeTab === 'security' || (showSecurityFields && (usernameInput.trim() || newPasswordInput))) {
      const cleanUser = usernameInput.trim().toLowerCase().replace(/^@/, '');
      if (!/^[a-z0-9_.]{3,24}$/.test(cleanUser)) {
        setSecurityError('Username harus 3–24 karakter (huruf kecil, angka, titik, atau _).');
        return;
      }
      if (newPasswordInput && newPasswordInput.length < 4) {
        setSecurityError('Password baru minimal 4 karakter.');
        return;
      }
      try {
        const res = await fetch('/api/customer-auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'set-credentials',
            phone: clean,
            username: cleanUser,
            displayName: nameInput.trim() || 'Sobat Aiyselle',
            newPassword: newPasswordInput,
            avatar: avatarInput,
            banner: bannerInput,
            waVerified: nextVerified,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          setSecurityError(data.message || 'Gagal menyimpan username/password.');
          return;
        }
        savedUsername = data.account?.username || cleanUser;
      } catch {
        setSecurityError('Gagal menghubungi server saat menyimpan password.');
        return;
      }
    }

    if (savedUsername) {
      loginCustomer(clean, nameInput.trim() || 'Sobat Aiyselle', avatarInput, {
        username: savedUsername,
        waVerified: nextVerified,
        banner: bannerInput,
      });
    } else {
      updateCustomerProfile({
        name: nameInput.trim() || 'Sobat Aiyselle',
        phone: clean,
        avatar: avatarInput,
        banner: bannerInput,
        waVerified: nextVerified,
      });
    }

    setSaveSuccessNotice(true);
    setTimeout(() => {
      setSaveSuccessNotice(false);
      setModalMode('view');
    }, 1000);
  };

  // Count orders matching customer
  const cleanCurrentPhone = '0' + phoneInput.replace(/\D/g, '').replace(/^0|^62/, '');
  const matchedOrders = orders.filter(
    (o) =>
      o.customerWa.replace(/\D/g, '') === cleanCurrentPhone ||
      (cleanCurrentPhone.length >= 8 && o.customerWa.replace(/\D/g, '').endsWith(cleanCurrentPhone.slice(-8)))
  );

  const totalSpend = matchedOrders
    .filter((o) => o.status !== 'refunded')
    .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);

  const isImageAvatar = avatarInput.startsWith('data:image') || avatarInput.startsWith('http');

  return (
    <div className="modal-overlay p-3 sm:p-4" onClick={closeProfileModal}>
      <div
        className="modal-sheet max-w-lg w-full text-[#0F172A] dark:text-slate-100 relative animate-in zoom-in-95 duration-200 bg-white dark:bg-slate-900 !p-0 !border !border-slate-200/80 dark:!border-slate-700 !shadow-2xl !rounded-[28px] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========================================== */}
        {/* VIEW PROFILE MODE (DEFAULT FIRST SCREEN) */}
        {/* ========================================== */}
        {modalMode === 'view' ? (
          <div className="overflow-y-auto animate-in fade-in duration-200">
            {/* Customizable Cover Banner */}
            <div
              className="relative h-28 sm:h-32 p-3.5 flex items-start justify-between transition-all duration-300"
              style={getBannerStyle(bannerInput)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />
              <button
                type="button"
                onClick={() => {
                  setModalMode('edit');
                  setActiveTab('profile');
                }}
                className="relative z-10 px-2.5 py-1 rounded-full bg-black/35 hover:bg-black/50 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                title="Ganti Banner Sampul"
              >
                <ImageIcon className="w-3 h-3" />
                <span>Ganti Banner</span>
              </button>

              <button
                type="button"
                onClick={closeProfileModal}
                className="relative z-10 w-8 h-8 rounded-full bg-white/85 hover:bg-white backdrop-blur-md flex items-center justify-center text-slate-700 font-bold text-xs cursor-pointer shadow-sm transition-all"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            {/* Profile Identity */}
            <div className="px-5 pb-5 -mt-11 relative z-10 space-y-4">
              <div className="flex items-end justify-between gap-3">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-3xl bg-white ring-4 ring-white shadow-lg flex items-center justify-center overflow-hidden">
                    {isImageAvatar ? (
                      <img src={avatarInput} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-4xl">{avatarInput}</span>
                    )}
                  </div>
                  {customerWaVerified && (
                    <div
                      className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white text-white flex items-center justify-center text-xs font-black shadow-sm"
                      title="WhatsApp Terverifikasi"
                    >
                      ✓
                    </div>
                  )}
                </div>

                {customerWaVerified ? (
                  <span className="mb-1 text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1 shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Member</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setModalMode('edit');
                      setActiveTab('verify');
                    }}
                    className="mb-1 text-[11px] font-bold px-3 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 cursor-pointer transition-colors"
                  >
                    ⚡ Verifikasi WA
                  </button>
                )}
              </div>

              <div>
                <h3 className="font-fun font-bold text-xl text-[#0F172A] leading-tight">
                  {nameInput || customerName || 'Sobat Aiyselle'}
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  {customerUsername ? `@${customerUsername}` : 'Pelanggan Aiyselle Store'}
                </p>
              </div>

              {/* Member Stats */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-pink-50/70 border border-pink-200/80 transition-transform hover:-translate-y-0.5">
                  <span className="text-[11px] font-semibold text-slate-500 block">
                    🛍️ Total Pesanan
                  </span>
                  <span className="font-fun font-bold text-lg text-[#0F172A]">
                    {matchedOrders.length}x Order
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 transition-transform hover:-translate-y-0.5">
                  <span className="text-[11px] font-semibold text-slate-500 block">
                    💎 Total Belanja
                  </span>
                  <span className="font-fun font-bold text-lg text-[#4E7C59]">
                    Rp {totalSpend.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Clean Info Rows */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 divide-y divide-slate-200/70 text-xs">
                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-slate-500 font-semibold flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#4E7C59]" />
                    <span>WhatsApp</span>
                  </span>
                  <span className="font-mono font-bold text-[#0F172A]">
                    +62 {phoneInput || '-'}
                  </span>
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-slate-500 font-semibold flex items-center gap-2">
                    <AtSign className="w-3.5 h-3.5 text-[#FF6B95]" />
                    <span>Username Login</span>
                  </span>
                  {customerUsername ? (
                    <button
                      type="button"
                      onClick={() => {
                        setModalMode('edit');
                        setActiveTab('security');
                      }}
                      className="font-mono font-bold text-[#0F172A] hover:text-[#FF6B95] flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>@{customerUsername}</span>
                      <span className="text-[10px] font-sans font-bold text-[#FF6B95] underline">Ubah</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setModalMode('edit');
                        setActiveTab('security');
                      }}
                      className="px-2.5 py-1 rounded-full bg-pink-100 hover:bg-pink-200 text-[#E11D48] text-[11px] font-bold cursor-pointer transition-colors"
                    >
                      Atur Username →
                    </button>
                  )}
                </div>
              </div>

              {/* Smooth Action Buttons */}
              <div className="pt-1 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setModalMode('edit');
                    setActiveTab('profile');
                  }}
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs sm:text-sm font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-pink-500/20 active:scale-[0.98] transition-all"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profil</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Yakin ingin keluar dari akun pelanggan ini?')) {
                      logout();
                      closeProfileModal();
                    }
                  }}
                  className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-rose-50 text-rose-600 border border-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 active:scale-[0.98] transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
        {/* ========================================== */}
        {/* EDIT PROFILE MODE */}
        {/* ========================================== */}
        {/* Clean Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-pink-50/80 via-white to-emerald-50/70 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setModalMode('view')}
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-700 cursor-pointer shrink-0 transition-colors"
              title="Kembali ke Profil"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-fun font-bold text-base text-[#0F172A] leading-tight">
                  Edit Profil
                </h3>
                {customerWaVerified ? (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Verified ✓
                  </span>
                ) : (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                    Belum Verifikasi
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 font-medium truncate">
                {customerUsername ? `@${customerUsername} • ` : ''}Ubah foto, nama, password &amp; verifikasi WA
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeProfileModal}
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs cursor-pointer transition-colors shrink-0"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="px-5 pt-3.5 pb-5 overflow-y-auto space-y-4">
          {/* Soft Segmented Tab Bar (4 clear tabs) */}
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-1.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                activeTab === 'profile'
                  ? 'bg-white text-[#0F172A] shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <User className="w-3.5 h-3.5 text-[#FF6B95] shrink-0" />
              <span>Profil</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('security')}
              className={`px-1.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                activeTab === 'security'
                  ? 'bg-white text-[#0F172A] shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-[#FF6B95] shrink-0" />
              <span>Akun &amp; PW</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('avatar')}
              className={`px-1.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                activeTab === 'avatar'
                  ? 'bg-white text-[#0F172A] shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Avatar</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('verify')}
              className={`px-1.5 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                activeTab === 'verify'
                  ? 'bg-white text-[#0F172A] shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Verif WA</span>
              {customerWaVerified && (
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white text-[8px] font-black flex items-center justify-center shrink-0">
                  ✓
                </span>
              )}
            </button>
          </div>

          {/* Tab: AKUN & PASSWORD (DEDICATED, SUPER CLEAR) */}
          {activeTab === 'security' && (
            <form onSubmit={handleSaveProfile} className="space-y-3.5 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-2xl bg-pink-50/70 border border-pink-200 text-xs text-slate-700 space-y-1">
                <p className="font-bold text-[#0F172A] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#FF6B95]" />
                  <span>Login Lintas HP &amp; Browser</span>
                </p>
                <p className="text-[11px] leading-relaxed text-slate-600">
                  atur <strong>Username</strong> &amp; <strong>Password</strong> biar Custie bisa login ke akun ini dari HP, laptop, atau browser mana aja.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Username Login <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 overflow-hidden">
                  <span className="pl-3 pr-1.5 text-slate-400">
                    <AtSign className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => {
                      setUsernameInput(e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, ''));
                      setSecurityError('');
                    }}
                    placeholder="contoh: cyizzie"
                    className="w-full min-w-0 flex-1 py-2.5 pr-3 text-xs font-mono font-bold text-[#0F172A] outline-none bg-transparent"
                    required
                  />
                </div>
                <p className="text-[10.5px] text-slate-400 font-medium mt-1">
                  3–24 karakter: huruf kecil, angka, titik, atau underscore tanpa spasi.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password Baru {customerUsername ? '(kosongkan jika tidak ingin ganti)' : <span className="text-rose-500">*</span>}
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 overflow-hidden">
                  <span className="pl-3 pr-2 text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showNewPw ? 'text' : 'password'}
                    value={newPasswordInput}
                    onChange={(e) => {
                      setNewPasswordInput(e.target.value);
                      setSecurityError('');
                    }}
                    placeholder="Minimal 4 karakter"
                    className="w-full min-w-0 flex-1 py-2.5 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((v) => !v)}
                    className="px-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {securityError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-[#E11D48]">
                  ⚠️ {securityError}
                </div>
              )}

              {saveSuccessNotice && (
                <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Username &amp; password berhasil disimpan!</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs sm:text-sm font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-pink-500/20 active:scale-[0.98] transition-all"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Username &amp; Password</span>
              </button>
            </form>
          )}

          {/* Tab 1: DATA AKUN & UPLOAD FOTO */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              {/* Compact Foto & Avatar Row */}
              <div className="p-3.5 rounded-2xl bg-pink-50/60 border border-pink-200 flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center overflow-hidden">
                    {isImageAvatar ? (
                      <img src={avatarInput} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-3xl">{avatarInput}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#FF6B95] text-white border-2 border-white flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform"
                    title="Upload Foto Baru"
                  >
                    <Camera className="w-3 h-3" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div>
                    <p className="font-fun font-bold text-xs sm:text-sm text-[#0F172A]">
                      Foto &amp; Avatar Profil
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Upload foto galeri atau pakai stiker lucu
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploadingPhoto}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-[11px] font-bold text-[#0F172A] border border-slate-300 shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Camera className="w-3 h-3 text-[#FF6B95]" />
                      <span>{isUploadingPhoto ? 'Memproses...' : 'Ganti Foto'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('avatar')}
                      className="px-3 py-1.5 rounded-xl bg-pink-100 hover:bg-pink-200 text-[11px] font-bold text-[#E11D48] border border-pink-200 cursor-pointer transition-colors"
                    >
                      ✨ Pilih Stiker
                    </button>
                  </div>
                </div>
              </div>

              {/* Banner Sampul Picker */}
              <div className="p-3 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-[#FF6B95]" />
                    <span>Banner Sampul Profil</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => bannerInputRef.current?.click()}
                    className="text-[11px] font-bold text-[#FF6B95] hover:underline cursor-pointer"
                  >
                    📷 Upload Gambar
                  </button>
                  <input
                    ref={bannerInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleBannerUpload}
                    className="hidden"
                  />
                </div>

                <div className="grid grid-cols-6 gap-1.5">
                  {BANNER_PRESETS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBannerInput(b.id)}
                      title={b.label}
                      style={{ backgroundImage: b.gradient }}
                      className={`h-7 rounded-xl cursor-pointer transition-all ${
                        bannerInput === b.id
                          ? 'ring-2 ring-[#FF6B95] ring-offset-1 scale-105'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Nama & WhatsApp */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Lengkap / Panggilan
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 transition-all overflow-hidden">
                    <span className="pl-3 pr-2 text-slate-400 shrink-0">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Contoh: Amanda Putri"
                      className="w-full min-w-0 flex-1 py-2.5 pr-3 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-700">
                      Nomor WhatsApp
                    </label>
                    {customerWaVerified ? (
                      <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Terverifikasi</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('verify')}
                        className="text-[11px] font-bold text-[#FF6B95] hover:underline cursor-pointer"
                      >
                        ⚡ Verifikasi Sekarang
                      </button>
                    )}
                  </div>

                  <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 transition-all overflow-hidden">
                    <span className="px-3 py-2.5 bg-slate-100 border-r border-slate-200 text-xs font-bold text-slate-600 select-none shrink-0">
                      +62
                    </span>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.startsWith('62')) val = val.substring(2);
                        if (val.startsWith('0')) val = val.substring(1);
                        setPhoneInput(val);
                      }}
                      placeholder="812-3456-7890"
                      className="w-full min-w-0 flex-1 px-3 py-2.5 text-xs font-mono font-semibold text-[#0F172A] outline-none bg-transparent"
                      required
                    />
                  </div>
                  <p className="text-[10.5px] text-slate-400 font-medium mt-1">
                    Akun digital, invoice, dan garansi dikirim ke nomor ini.
                  </p>
                </div>

                {/* Atur / Ganti Username & Password */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSecurityFields((v) => !v);
                      setSecurityError('');
                    }}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-[#0F172A] flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-[#FF6B95]" />
                      <span>Atur / Ganti Username &amp; Password</span>
                    </span>
                    <span className="text-[11px] text-[#FF6B95]">
                      {showSecurityFields ? 'Tutup ▲' : 'Ubah ▼'}
                    </span>
                  </button>

                  {showSecurityFields && (
                    <div className="mt-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 animate-in fade-in">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Username Login
                        </label>
                        <div className="flex items-center rounded-xl border border-slate-300 bg-white focus-within:border-[#FF6B95] overflow-hidden">
                          <span className="pl-2.5 pr-1 text-slate-400">
                            <AtSign className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="text"
                            value={usernameInput}
                            onChange={(e) =>
                              setUsernameInput(e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, ''))
                            }
                            placeholder="misal: cyizzie"
                            className="w-full min-w-0 flex-1 py-2 pr-2.5 text-xs font-mono font-bold text-[#0F172A] outline-none bg-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Password Baru (untuk login lintas HP/browser)
                        </label>
                        <div className="flex items-center rounded-xl border border-slate-300 bg-white focus-within:border-[#FF6B95] overflow-hidden">
                          <span className="pl-2.5 pr-1.5 text-slate-400">
                            <Lock className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type={showNewPw ? 'text' : 'password'}
                            value={newPasswordInput}
                            onChange={(e) => setNewPasswordInput(e.target.value)}
                            placeholder="Minimal 4 karakter"
                            className="w-full min-w-0 flex-1 py-2 text-xs font-semibold text-[#0F172A] outline-none bg-transparent"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPw((v) => !v)}
                            className="px-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                          >
                            {showNewPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      {securityError && (
                        <p className="text-[11px] font-bold text-[#E11D48]">⚠️ {securityError}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Compact Order Counter */}
              <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between text-xs text-[#0F172A]">
                <div className="flex items-center gap-2 text-emerald-900">
                  <ShoppingBag className="w-4 h-4 text-[#4E7C59]" />
                  <span className="font-semibold">Riwayat Pesanan Terhubung</span>
                </div>
                <span className="font-black bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200 text-[#4E7C59]">
                  {matchedOrders.length} Pesanan
                </span>
              </div>

              {/* Save Notice */}
              {saveSuccessNotice && (
                <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Profil berhasil diperbarui!</span>
                </div>
              )}

              {/* Action Buttons - Always visible */}
              <div className="pt-1 flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-pink-500/20 active:scale-[0.98] transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>

                {!confirmLogout ? (
                  <button
                    type="button"
                    onClick={() => setConfirmLogout(true)}
                    className="px-3.5 py-2.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-600 border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 shrink-0 animate-in fade-in duration-150">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmLogout(false);
                        logout();
                        closeProfileModal();
                      }}
                      className="px-3 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer transition-colors"
                    >
                      Ya, Keluar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmLogout(false)}
                      className="px-2.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 text-xs font-bold cursor-pointer transition-colors"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </form>
          )}

          {/* Tab: KOLEKSI AVATAR / STIKER LUCU */}
          {activeTab === 'avatar' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="min-w-0">
                  <p className="font-fun font-bold text-sm text-[#0F172A]">
                    Pilih Stiker atau Upload Foto
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Klik salah satu stiker aesthetic atau unggah foto dari galeri
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-pink-50 border border-pink-200 flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
                  {isImageAvatar ? (
                    <img src={avatarInput} alt="Avatar saat ini" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl">{avatarInput || '🌸'}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-60 overflow-y-auto p-1">
                {CUTE_AVATARS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setAvatarInput(emoji)}
                    className={`h-12 rounded-2xl border flex items-center justify-center text-2xl transition-all duration-150 cursor-pointer ${
                      avatarInput === emoji
                        ? 'bg-pink-50 border-[#FF6B95] ring-2 ring-[#FF6B95]/30 scale-105 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-pink-300 hover:bg-pink-50/40 active:scale-95'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <div className="pt-1 flex items-center gap-2">
                <label className="px-3.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0">
                  <Camera className="w-3.5 h-3.5 text-[#FF6B95]" />
                  <span>Upload Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveProfile();
                  }}
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs font-fun font-bold cursor-pointer shadow-md shadow-pink-500/20 active:scale-[0.98] transition-all"
                >
                  Simpan Avatar ✓
                </button>
              </div>
            </div>
          )}

        {/* Tab 3: VERIFIKASI NOMOR WHATSAPP */}
        {activeTab === 'verify' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {/* Status Card */}
            <div
              className={`p-4 rounded-2xl border space-y-2 ${
                customerWaVerified || verificationStep === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {customerWaVerified || verificationStep === 'success' ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="font-fun font-bold text-sm">
                    {customerWaVerified || verificationStep === 'success'
                      ? 'Nomor WhatsApp Kamu Sudah Terverifikasi ✓'
                      : 'Verifikasi Nomor WhatsApp Kamu'}
                  </h4>
                  <p className="text-[11.5px] leading-relaxed mt-1 opacity-90">
                    {customerWaVerified || verificationStep === 'success'
                      ? 'Lencana terverifikasi aktif. Kredensial akun digital dan klaim garansi dapat diproses instan tanpa validasi ulang.'
                      : 'Nomor WhatsApp yang terverifikasi memudahkan klaim garansi ganti baru dan pengiriman akun kilat 100% aman.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Verification Form */}
            {!(customerWaVerified || verificationStep === 'success') ? (
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nomor WhatsApp yang akan diverifikasi:
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 overflow-hidden focus-within:border-[#FF6B95]">
                    <span className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border-r border-slate-300 dark:border-slate-600 text-xs font-bold text-slate-700 dark:text-slate-200">
                      🇮🇩 +62
                    </span>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.startsWith('62')) val = val.substring(2);
                        if (val.startsWith('0')) val = val.substring(1);
                        setPhoneInput(val);
                      }}
                      placeholder="812-3456-7890"
                      className="w-full px-3 py-2.5 text-xs font-mono font-bold text-[#0F172A] dark:text-white outline-none bg-transparent"
                    />
                  </div>
                </div>

                {verificationStep === 'idle' && (
                  <button
                    type="button"
                    onClick={handleRequestWaOtp}
                    disabled={isSendingOtp}
                    className="w-full py-2.5 px-4 rounded-2xl bg-[#4E7C59] hover:bg-[#3d6946] text-white text-xs font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isSendingOtp ? 'Menghubungi Bot WhatsApp...' : '📲 Kirim Kode Verifikasi via Bot WhatsApp'}</span>
                  </button>
                )}

                {verificationStep === 'sent' && (
                  <div className="space-y-3.5 animate-in fade-in">
                    {/* Official Bot Delivery Banner */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-white to-pink-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 border border-emerald-200 dark:border-slate-700 text-xs text-[#0F172A] dark:text-slate-100 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-base font-bold shadow-xs">
                            🤖
                          </div>
                          <div>
                            <p className="font-fun font-bold text-xs text-[#0F172A] dark:text-white">
                              Bot Resmi Aiyselle Store
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono font-bold">
                              +62 851-7531-2601 • Online
                            </p>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700">
                          TERKIRIM KE WA ✓
                        </span>
                      </div>

                      <div className="space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed text-[11.5px]">
                        <p>
                          Bot resmi Aiyselle telah mengirimkan <strong>6 digit kode verifikasi</strong> ke chat WhatsApp kamu:
                        </p>
                        <p className="font-mono font-black text-sm text-[#0F172A] dark:text-white bg-white dark:bg-slate-900 py-1 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 inline-block shadow-xs">
                          📱 +62 {phoneInput}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Silakan buka aplikasi WhatsApp kamu sekarang, cek pesan dari Aiyselle Store, lalu ketik kodenya di bawah:
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof window !== 'undefined') {
                              const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
                              if (isMobile) {
                                window.location.href = 'whatsapp://';
                              } else {
                                window.open('https://web.whatsapp.com', '_blank');
                              }
                            }
                          }}
                          className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 py-1.5 px-3 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Buka Aplikasi WhatsApp</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleRequestWaOtp}
                          disabled={countdown > 0 || isSendingOtp}
                          className="text-[11px] font-bold text-[#FF6B95] hover:underline cursor-pointer disabled:opacity-50 disabled:no-underline"
                        >
                          {countdown > 0 ? `Kirim ulang (${countdown}s)` : 'Kirim Ulang Kode Bot'}
                        </button>
                      </div>
                    </div>

                    {/* Input OTP Form */}
                    <form onSubmit={handleSubmitOtp} className="space-y-2.5">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Ketik 6 Digit Kode dari WhatsApp Bot:
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="• • • • • •"
                        className="text-center font-mono font-black text-xl tracking-[0.4em] py-2.5 w-full bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white rounded-xl border border-slate-300 dark:border-slate-600 focus:border-[#FF6B95] outline-none"
                        autoFocus
                      />

                      <button
                        type="submit"
                        disabled={otpInput.length < 6 || isVerifyingOtp}
                        className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-pink-500/20 active:scale-[0.98] transition-all disabled:opacity-50"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>{isVerifyingOtp ? 'Memverifikasi...' : 'Verifikasi Sekarang ✓'}</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/50 border border-emerald-300 dark:border-emerald-700 text-emerald-600 flex items-center justify-center text-2xl mx-auto">
                  ✓
                </div>
                <p className="font-fun font-bold text-base text-emerald-800 dark:text-emerald-300">
                  Nomor WhatsApp Berhasil Diverifikasi!
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
                  Profil kamu kini memiliki tanda centang hijau resmi <strong>Verified Customer</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
                >
                  Lihat Profil Saya
                </button>
              </div>
            )}

            {/* Notice Message */}
            {verifyNotice && (
              <div
                className={`p-3 rounded-2xl border text-xs font-bold ${
                  verifyNotice.type === 'success'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-rose-50 border-rose-300 text-rose-800'
                }`}
              >
                {verifyNotice.message}
              </div>
            )}
          </div>
        )}
        </div>
          </>
        )}
      </div>
    </div>
  );
}

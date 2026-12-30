'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import AppLogo from '@/components/ui/AppLogo';
import {
  X,
  Tag,
  ShieldCheck,
  QrCode,
  Check,
  AlertCircle,
  Sparkles,
  ArrowRight,
  User,
  Phone,
  Zap,
  Clock,
  Lock,
  Receipt,
  Flame,
  CheckCircle2,
  Smartphone,
  MapPin,
} from 'lucide-react';

export default function CheckoutModal() {
  const {
    checkoutModalOpen,
    closeCheckout,
    selectedProduct,
    selectedVariant,
    setSelectedVariant,
    selectedDuration,
    setSelectedDuration,
    appliedVoucher,
    applyVoucherCode,
    removeVoucher,
    createOrder,
    customerPhone,
    customerName,
    customerWaVerified,
    isLoggedIn,
  } = useAppStore();

  const [inputName, setInputName] = useState('');
  const [inputWa, setInputWa] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const [inputDevice, setInputDevice] = useState('');
  const [inputLocation, setInputLocation] = useState('');
  const [voucherInput, setVoucherInput] = useState('');
  const [voucherMsg, setVoucherMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync logged in customer info or sensible defaults
  useEffect(() => {
    if (isLoggedIn && customerPhone) {
      setInputName(customerName || '');
      let cleanPhone = customerPhone.replace(/\D/g, '');
      if (cleanPhone.startsWith('62')) cleanPhone = cleanPhone.substring(2);
      if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);
      setInputWa(cleanPhone);
      setInputEmail(customerName ? `${customerName.toLowerCase().replace(/\s+/g, '')}@gmail.com` : '');
    } else {
      setInputName('');
      setInputWa('');
      setInputEmail('');
    }
  }, [isLoggedIn, customerPhone, customerName]);

  // Handle active variant & options
  const variants = selectedProduct?.variants || [];
  const [currentVariant, setCurrentVariant] = useState(
    selectedVariant || variants[0]?.name || ''
  );

  useEffect(() => {
    if (selectedProduct) {
      const initialVariant = selectedVariant || selectedProduct.variants?.[0]?.name || '';
      setCurrentVariant(initialVariant);
      const varObj = selectedProduct.variants?.find((v) => v.name === initialVariant);
      const firstOpt = varObj?.options[0]?.duration || selectedProduct.prices[0]?.duration || '1 Bulan';
      setSelectedDuration(firstOpt);
    }
  }, [selectedProduct, selectedVariant, setSelectedDuration]);

  if (!checkoutModalOpen || !selectedProduct) return null;

  const isWebsiteOrder = selectedProduct.category === 'Website';

  // Find options based on selected variant
  const activeVariantObj = variants.find((v) => v.name === currentVariant);
  const availableOptions = activeVariantObj
    ? activeVariantObj.options
    : selectedProduct.prices.map((p) => ({ duration: p.duration, price: p.price }));

  // Find current price
  const activePriceItem =
    availableOptions.find((o) => o.duration === selectedDuration) ||
    availableOptions[0] || { duration: '1 Bulan', price: selectedProduct.startingPrice };

  const basePrice = activePriceItem.price;

  let discountAmount = 0;
  if (appliedVoucher) {
    discountAmount = Math.round((basePrice * appliedVoucher.discount) / 100);
  }
  const finalPrice = Math.max(0, basePrice - discountAmount);

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherInput.trim()) return;
    const res = applyVoucherCode(voucherInput);
    setVoucherMsg({ text: res.message, isError: !res.success });
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!inputName.trim() || !inputWa.trim()) {
      setSubmitError('Mohon lengkapi Nama Penerima dan Nomor WhatsApp.');
      return;
    }

    let fullWa = inputWa.trim().replace(/\D/g, '');
    if (!fullWa.startsWith('0') && !fullWa.startsWith('62')) {
      fullWa = '0' + fullWa;
    }

    setIsSubmitting(true);
    try {
      // Server-side price, stock & voucher verification
      const apiRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          variant: currentVariant,
          duration: selectedDuration,
          voucherCode: appliedVoucher?.code || '',
          customerName: inputName.trim(),
          customerWa: fullWa,
          customerEmail:
            inputEmail.trim() || `${inputName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
          device: isWebsiteOrder ? '-' : inputDevice.trim() || 'Semua Device',
          location: isWebsiteOrder ? '-' : inputLocation.trim() || 'Indonesia',
          paymentMethod: 'QRIS',
        }),
      });
      const apiData = await apiRes.json();
      if (!apiRes.ok || !apiData.success) {
        setSubmitError(apiData.message || 'Gagal memproses pesanan.');
        setIsSubmitting(false);
        return;
      }

      createOrder({
        customerName: inputName.trim(),
        customerWa: fullWa,
        customerEmail:
          inputEmail.trim() || `${inputName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        device: isWebsiteOrder ? '-' : inputDevice.trim() || 'Semua Device',
        location: isWebsiteOrder ? '-' : inputLocation.trim() || 'Indonesia',
        paymentMethod: 'QRIS',
      });
    } catch {
      setSubmitError('Gagal menghubungi server. Coba beberapa saat lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay p-3 sm:p-5" onClick={closeCheckout}>
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl max-w-4xl w-full text-[#0F172A] dark:text-slate-100 overflow-hidden flex flex-col my-auto max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP BAR / HEADER (STRAWBERRY & MATCHA) */}
        <div className="bg-gradient-to-r from-pink-50/90 via-white to-emerald-50/90 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 px-5 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {/* Squircle product official icon */}
            <AppLogo
              product={selectedProduct}
              className="w-10 h-10 rounded-2xl shadow-[2px_2px_0px_#74B483]"
              textClassName="text-lg"
            />

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                  {selectedProduct.name}
                </h3>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300">
                  {selectedProduct.category}
                </span>
                {selectedProduct.badge && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                    <Flame className="w-2.5 h-2.5 text-amber-600 fill-amber-500" />
                    <span>{selectedProduct.badge}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-[10.5px] font-bold text-slate-500 mt-0.5">
                <span className="flex items-center gap-1 text-[#2D6A4F]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#74B483]" />
                  <span>Garansi Replace 100%</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-amber-700">
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  <span>Kirim Kilat 5–10 Menit</span>
                </span>
              </div>
            </div>
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={closeCheckout}
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer shadow-xs transition-transform hover:scale-105 active:scale-95"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        {/* 2-COLUMN MAIN BODY (STRICT 50/50 BALANCED FLEXBOX) */}
        <form onSubmit={handleOrderSubmit} className="min-w-0 w-full overflow-y-auto">
          <div className="flex flex-col md:flex-row min-w-0 w-full">
            {/* LEFT COLUMN: 50% WIDTH */}
            <div className="w-full md:w-1/2 min-w-0 p-5 sm:p-6 space-y-4">
              {/* STEP 1: PILIH VARIAN / TIPE PAKET */}
              {variants.length > 1 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-black text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF6B95]" />
                      <span>1. Pilih Tipe Paket</span>
                    </label>
                    <span className="text-[10px] font-bold text-slate-400">
                      {variants.length} Opsi
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {variants.map((v) => {
                      const isSelected = v.name === currentVariant;
                      const lowest = v.options[0]?.price || 0;
                      return (
                        <button
                          key={v.name}
                          type="button"
                          onClick={() => {
                            setCurrentVariant(v.name);
                            setSelectedVariant?.(v.name);
                            setSelectedDuration(v.options[0]?.duration || '1 Bulan');
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-pink-50 border-[#FF6B95] text-[#FF6B95] shadow-[2px_2px_0px_#74B483]'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isSelected ? 'bg-[#FF6B95]' : 'bg-slate-300'
                            }`}
                          />
                          <span>{v.name}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.2 rounded font-black ${
                              isSelected
                                ? 'bg-pink-100 text-[#FF6B95]'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {(lowest / 1000).toFixed(0)}k
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Catatan Khusus PIN Profil Netflix */}
                  {selectedProduct.name.toLowerCase().includes('netflix') && (
                    <div className="p-2.5 rounded-xl border border-pink-200 bg-pink-50/70 text-[10.5px] font-semibold text-[#0F172A] flex items-center gap-2 mt-2">
                      {currentVariant.toLowerCase().includes('private') || currentVariant.toLowerCase().includes('semi') ? (
                        <>
                          <span className="text-sm">✨</span>
                          <span>
                            <strong>Paket {currentVariant}:</strong> Mendapatkan <strong>PIN Bebas</strong> (kamu bebas memasang &amp; mengatur PIN profil kamu sendiri).
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-sm">🔒</span>
                          <span>
                            <strong>Paket Sharing ({currentVariant}):</strong> PIN profil ditentukan admin (<strong>Dilarang mengubah PIN / nama profil</strong>).
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: PILIH DURASI */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B95]" />
                    <span>{variants.length > 1 ? '2.' : '1.'} Pilih Durasi Langganan</span>
                  </label>
                  <span className="text-[10px] font-extrabold text-[#FF6B95]">
                    {availableOptions.length} Pilihan Tersedia
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {availableOptions.map((opt) => {
                    const isSelected = selectedDuration === opt.duration;
                    return (
                      <button
                        key={opt.duration}
                        type="button"
                        onClick={() => setSelectedDuration(opt.duration)}
                        className={`p-2.5 rounded-xl border-2 text-left transition-all relative cursor-pointer min-w-0 ${
                          isSelected
                            ? 'border-[#FF6B95] bg-pink-50/80 shadow-[2px_2px_0px_#74B483]'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#FF6B95] text-white flex items-center justify-center text-[10px] font-black">
                            ✓
                          </span>
                        )}
                        <span className="text-xs font-bold text-slate-700 block truncate pr-4">
                          {opt.duration}
                        </span>
                        <span className="text-xs font-black text-[#FF6B95] block mt-0.5">
                          Rp {opt.price.toLocaleString('id-ID')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 3: DATA PENERIMA AKUN (WHATSAPP DELIVERY) */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/40 border-2 border-emerald-200/80 space-y-2.5 min-w-0">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#74B483]" />
                    <span>{variants.length > 1 ? '3.' : '2.'} Data Pengiriman Akun</span>
                  </label>
                  <span className="text-[9px] font-bold text-[#2D6A4F] bg-emerald-100/80 px-2 py-0.5 rounded-full border border-emerald-300">
                    Kirim Otomatis ke WhatsApp
                  </span>
                </div>

                <div className="space-y-2">
                  {/* Nama Lengkap */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">
                      Nama Penerima
                    </label>
                    <div className="flex items-center rounded-xl border-2 border-slate-200 bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 transition-all overflow-hidden">
                      <span className="pl-3 pr-2 text-slate-400 shrink-0">
                        <User className="w-3.5 h-3.5" />
                      </span>
                      <input
                        type="text"
                        value={inputName}
                        onChange={(e) => setInputName(e.target.value)}
                        placeholder="Nama Lengkap Kamu"
                        className="w-full min-w-0 flex-1 py-2 pr-3 text-xs font-bold text-[#0F172A] outline-none bg-transparent"
                        required
                      />
                    </div>
                  </div>

                  {/* Nomor WhatsApp */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[10px] font-bold text-slate-600">
                        Nomor WhatsApp
                      </label>
                      {customerWaVerified && (
                        <span className="text-[9.5px] font-black text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-300 flex items-center gap-0.5">
                          <span>✓</span>
                          <span>Terverifikasi</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center rounded-xl border-2 border-slate-200 bg-white focus-within:border-[#FF6B95] focus-within:ring-2 focus-within:ring-pink-100 transition-all overflow-hidden">
                      <span className="px-3 py-2 bg-slate-100 border-r-2 border-slate-200 text-xs font-black text-slate-600 select-none shrink-0">
                        +62
                      </span>
                      <input
                        type="tel"
                        value={inputWa}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, '');
                          if (val.startsWith('62')) val = val.substring(2);
                          if (val.startsWith('0')) val = val.substring(1);
                          setInputWa(val);
                        }}
                        placeholder="812-3456-7890"
                        className="w-full min-w-0 flex-1 px-3 py-2 text-xs font-bold font-mono text-[#0F172A] outline-none bg-transparent"
                        required
                      />
                    </div>
                  </div>

                  {/* Step 2 Rule: Data Device & Lokasi (Hanya untuk akun digital, order website tidak pakai) */}
                  {!isWebsiteOrder && (
                    <div className="pt-2 border-t border-emerald-200/60 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-black text-[#0F172A] uppercase tracking-wider flex items-center gap-1">
                          <span>📱 Data Device &amp; Lokasi</span>
                          <span className="text-[#E11D48]">*</span>
                        </label>
                        <span className="text-[9px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                          Wajib Garansi
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {/* Tipe Device */}
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 mb-0.5">
                            Tipe Device
                          </label>
                          <div className="flex items-center rounded-xl border-2 border-slate-200 bg-white focus-within:border-[#FF6B95] transition-all overflow-hidden">
                            <span className="pl-2.5 pr-1.5 text-slate-400 shrink-0">
                              <Smartphone className="w-3.5 h-3.5" />
                            </span>
                            <input
                              type="text"
                              value={inputDevice}
                              onChange={(e) => setInputDevice(e.target.value)}
                              placeholder="iPhone / Laptop"
                              className="w-full min-w-0 flex-1 py-1.5 pr-2 text-xs font-bold text-[#0F172A] outline-none bg-transparent"
                              required
                            />
                          </div>
                        </div>

                        {/* Lokasi / Kota */}
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 mb-0.5">
                            Lokasi / Kota
                          </label>
                          <div className="flex items-center rounded-xl border-2 border-slate-200 bg-white focus-within:border-[#FF6B95] transition-all overflow-hidden">
                            <span className="pl-2.5 pr-1.5 text-slate-400 shrink-0">
                              <MapPin className="w-3.5 h-3.5" />
                            </span>
                            <input
                              type="text"
                              value={inputLocation}
                              onChange={(e) => setInputLocation(e.target.value)}
                              placeholder="Jakarta Selatan"
                              className="w-full min-w-0 flex-1 py-1.5 pr-2 text-xs font-bold text-[#0F172A] outline-none bg-transparent"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Cute notice from user's rules */}
                      <div className="p-2 rounded-xl bg-pink-50/70 border border-pink-200 text-[10px] text-slate-700 font-semibold leading-tight flex items-start gap-1.5">
                        <span className="shrink-0 text-xs">‼️</span>
                        <span>
                          <strong>wajib diisi</strong> buat kebutuhan garansi &amp; bantu menghindari akun ke-logout admin yaa ♡
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                  {isWebsiteOrder
                    ? '🌐 Setelah pembayaran terverifikasi, silakan isi Form Data Website atau kirim detail request langsung ke WhatsApp Admin (pengerjaan sesuai antrean).'
                    : '⚡ Kredensial akun digital (email, password & PIN) akan dikirimkan langsung oleh admin melalui WhatsApp di atas setelah bukti transfer diverifikasi (5–10 menit).'}
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: 50% WIDTH WITH CLEAN DIVIDER AND BREATHING ROOM */}
            <div className="w-full md:w-1/2 min-w-0 p-5 sm:p-6 bg-slate-50/50 border-t-2 md:border-t-0 md:border-l-2 border-slate-200 flex flex-col justify-between space-y-4">
              <div className="space-y-3.5 min-w-0">
                {/* METODE PEMBAYARAN: QRIS MANUAL */}
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-[#0F172A]">
                    <span className="flex items-center gap-1.5">
                      <QrCode className="w-3.5 h-3.5 text-[#FF6B95]" />
                      <span>Metode Pembayaran</span>
                    </span>
                    <span className="text-[9px] font-black text-[#2D6A4F] bg-emerald-100/80 px-2 py-0.5 rounded-full border border-emerald-300 shrink-0">
                      Semua Bank &amp; E-Wallet
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl border-2 border-[#1E293B] bg-white shadow-[2px_2px_0px_#1E293B] space-y-2.5 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF6B95] to-[#74B483] text-white flex items-center justify-center font-black shadow-xs shrink-0">
                          <QrCode className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-black text-[#0F172A] truncate">
                              QRIS &amp; DANA Aiyselle Store
                            </span>
                            <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-pink-100 text-[#FF6B95] shrink-0 border border-pink-300">
                              Official
                            </span>
                          </div>
                          <span className="text-[10px] text-[#BE123C] font-bold block truncate">
                            ⚠️ Transfer Manual (Bukan Otomatis) • Bukti via Web / WA
                          </span>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#74B483] shrink-0 ml-1.5" />
                    </div>

                    {/* Supported Apps Chips: QRIS & DANA Only */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-[9px] font-black text-slate-700">
                      <span className="px-2 py-0.5 rounded-lg bg-pink-50 border border-pink-300 text-[#BE123C]">
                        QRIS Aiyselle Store
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-blue-50 border border-blue-300 text-[#0284C7]">
                        DANA: 081368819354 (Cisa Lxx Vxx)
                      </span>
                      <span className="text-slate-500 font-bold ml-1">Upload Bukti di Web / WA ✓</span>
                    </div>
                  </div>
                </div>

                {/* VOUCHER PROMO INPUT */}
                <div className="space-y-1.5 min-w-0">
                  <div className="rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50/60 p-1.5 flex items-center gap-2 min-w-0">
                    <Tag className="w-4 h-4 text-[#FF6B95] shrink-0 ml-2" />
                    <input
                      type="text"
                      value={voucherInput}
                      onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                      placeholder="Kode Promo (Cth: AIYSELLE10)"
                      className="w-full min-w-0 flex-1 bg-transparent text-xs font-mono font-bold uppercase text-[#0F172A] outline-none placeholder:text-slate-400"
                    />
                    <button
                      type="button"
                      onClick={handleApplyVoucher}
                      className="px-3.5 py-1.5 rounded-xl bg-[#74B483] hover:bg-[#3D6E4A] text-white text-xs font-black cursor-pointer shadow-xs transition-colors shrink-0"
                    >
                      Pakai
                    </button>
                  </div>

                  {voucherMsg && (
                    <p
                      className={`text-[10px] font-bold flex items-center gap-1 ${
                        voucherMsg.isError ? 'text-rose-600' : 'text-emerald-700'
                      }`}
                    >
                      {voucherMsg.isError ? (
                        <AlertCircle className="w-3 h-3 shrink-0" />
                      ) : (
                        <Check className="w-3 h-3 shrink-0" />
                      )}
                      <span>{voucherMsg.text}</span>
                    </p>
                  )}

                  {appliedVoucher && (
                    <div className="flex items-center justify-between text-[11px] bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-xl border border-emerald-300 font-bold">
                      <span>Voucher <strong>{appliedVoucher.code}</strong> (-{appliedVoucher.discount}%)</span>
                      <button
                        type="button"
                        onClick={removeVoucher}
                        className="text-[10px] text-rose-600 font-black hover:underline cursor-pointer ml-2"
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </div>

                {/* SLIP TAGIHAN / RINCIAN BIAYA (ELEGANT RECEIPT CARD) */}
                <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2 text-xs min-w-0">
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                    <span className="font-fun font-bold text-slate-800 flex items-center gap-1.5 text-xs">
                      <Receipt className="w-3.5 h-3.5 text-[#FF6B95]" />
                      <span>Rincian Pembayaran</span>
                    </span>
                    <span className="text-[9px] font-bold text-[#2D6A4F] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0">
                      Garansi Aktif
                    </span>
                  </div>

                  <div className="space-y-1.5 text-slate-600 font-semibold text-xs">
                    <div className="flex justify-between items-center">
                      <span className="truncate pr-2">
                        {selectedProduct.name} ({currentVariant ? `${currentVariant} • ` : ''}{selectedDuration})
                      </span>
                      <span className="font-bold text-[#0F172A] shrink-0">
                        Rp {basePrice.toLocaleString('id-ID')}
                      </span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between items-center text-emerald-700 font-bold">
                        <span>Diskon Voucher</span>
                        <span>-Rp {discountAmount.toLocaleString('id-ID')}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-slate-400 text-[10.5px]">
                      <span>Garansi 100% Replace</span>
                      <span className="text-[#2D6A4F] font-bold">GRATIS</span>
                    </div>
                  </div>

                  {/* Perforated dashed divider */}
                  <div className="pt-2 border-t-2 border-dashed border-slate-200 flex items-baseline justify-between">
                    <div>
                      <span className="text-[9.5px] font-bold text-slate-500 block uppercase tracking-wider leading-none">
                        Total Tagihan:
                      </span>
                      <span className="font-fun font-bold text-2xl text-[#FF6B95] leading-none mt-1 block">
                        Rp {finalPrice.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <span className="text-[10px] font-black text-[#2D6A4F] bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 shrink-0">
                      Siap Bayar
                    </span>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTON & SECURITY BADGE */}
              <div className="space-y-1.5 pt-1">
                {submitError && (
                  <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-bold text-[#E11D48]">
                    ⚠️ {submitError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-sm sm:text-base font-fun font-bold cursor-pointer shadow-lg shadow-pink-500/20 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Membuat Invoice QRIS...</span>
                    </span>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <span>Lanjut Bayar QRIS • Rp {finalPrice.toLocaleString('id-ID')}</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-bold">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Transaksi Aman • Garansi Replace 100%</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

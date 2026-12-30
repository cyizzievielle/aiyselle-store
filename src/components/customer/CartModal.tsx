'use client';

import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { isSupabaseConfigured, insertSupabaseOrder } from '@/lib/supabase';
import AppLogo from '@/components/ui/AppLogo';
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  User,
  Phone,
  Smartphone,
  MapPin,
  Check,
  AlertCircle,
} from 'lucide-react';

export default function CartModal() {
  const {
    cart,
    cartModalOpen,
    closeCartModal,
    removeFromCart,
    updateCartQty,
    clearCart,
    appliedVoucher,
    applyVoucherCode,
    removeVoucher,
    createCartOrder,
    isLoggedIn,
    customerName,
    customerPhone,
  } = useAppStore();

  const [inputName, setInputName] = useState('');
  const [inputWa, setInputWa] = useState('');
  const [inputDevice, setInputDevice] = useState('');
  const [inputLocation, setInputLocation] = useState('');
  const [voucherInput, setVoucherInput] = useState('');
  const [voucherMsg, setVoucherMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isLoggedIn && customerPhone) {
      setInputName(customerName || '');
      let clean = customerPhone.replace(/\D/g, '');
      if (clean.startsWith('62')) clean = clean.substring(2);
      if (clean.startsWith('0')) clean = clean.substring(1);
      setInputWa(clean);
    }
  }, [isLoggedIn, customerName, customerPhone]);

  if (!cartModalOpen) return null;

  const isWebsiteOnlyCart =
    cart.length > 0 &&
    cart.every(
      (item) => item.product.category === 'Website' || item.product.id.startsWith('web-')
    );

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = appliedVoucher
    ? Math.round((subtotal * appliedVoucher.discount) / 100)
    : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherInput.trim()) return;
    const res = applyVoucherCode(voucherInput);
    setVoucherMsg({ text: res.message, isError: !res.success });
  };

  const handleCheckoutCart = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (cart.length === 0) {
      setErrorMsg('Keranjang masih kosong nih custie.');
      return;
    }

    if (!inputName.trim() || !inputWa.trim()) {
      setErrorMsg('Lengkapi Nama & Nomor WhatsApp dulu ya custie!');
      return;
    }

    let fullWa = inputWa.trim().replace(/\D/g, '');
    if (!fullWa.startsWith('0') && !fullWa.startsWith('62')) {
      fullWa = '0' + fullWa;
    }

    setIsSubmitting(true);
    try {
      const order = createCartOrder({
        customerName: inputName.trim(),
        customerWa: fullWa,
        device: isWebsiteOnlyCart ? '-' : inputDevice.trim() || 'Semua Device',
        location: isWebsiteOnlyCart ? '-' : inputLocation.trim() || 'Indonesia',
        paymentMethod: 'QRIS',
      });

      if (order && isSupabaseConfigured()) {
        await insertSupabaseOrder(order).catch((err) => {
          console.error('Supabase cart order error:', err);
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay p-3 sm:p-5" onClick={closeCartModal}>
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl max-w-2xl w-full text-[#0F172A] dark:text-slate-100 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-pink-50/90 via-white to-emerald-50/90 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#74B483] text-white flex items-center justify-center shadow-sm">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white flex items-center gap-2">
                <span>Keranjang Custie</span>
                {totalItems > 0 && (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950/60 text-[#FF6B95] border border-pink-200 dark:border-pink-800">
                    {totalItems} item
                  </span>
                )}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                checkout banyak paket sekaligus dalam 1 transaksi QRIS
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCartModal}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="Tutup keranjang"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {cart.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <div className="w-14 h-14 rounded-3xl bg-pink-50 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800 text-[#FF6B95] flex items-center justify-center mx-auto">
              <ShoppingCart className="w-7 h-7" />
            </div>
            <h4 className="font-fun font-bold text-base text-[#0F172A] dark:text-white">
              Keranjang masih kosong nih custie
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
              klik tombol keranjang di katalog produk atau menu pricelist untuk nambahin paket favoritmu!
            </p>
            <button
              type="button"
              onClick={closeCartModal}
              className="px-5 py-2 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] text-white text-xs font-bold cursor-pointer shadow-sm"
            >
              gass pilih produk
            </button>
          </div>
        ) : (
          <form onSubmit={handleCheckoutCart} className="flex flex-col flex-1 overflow-hidden">
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
              {/* Items List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span>Daftar Paket ({totalItems})</span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] text-rose-500 hover:underline cursor-pointer font-bold"
                  >
                    Kosongkan
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <AppLogo
                        product={item.product}
                        className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-600 shadow-none"
                        textClassName="text-sm"
                      />
                      <div className="min-w-0">
                        <h5 className="font-fun font-bold text-xs sm:text-sm text-[#0F172A] dark:text-white truncate">
                          {item.product.name}
                        </h5>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold truncate">
                          {item.variant ? `${item.variant} • ` : ''}
                          {item.duration}
                        </p>
                        <p className="text-xs font-extrabold text-[#FF6B95] mt-0.5">
                          Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-black">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center hover:bg-rose-100 cursor-pointer ml-1"
                        title="Hapus item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Nama Penerima <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5">
                    <User className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                    <input
                      type="text"
                      value={inputName}
                      onChange={(e) => setInputName(e.target.value)}
                      placeholder="Nama kamu"
                      className="w-full py-2 text-xs font-semibold outline-none bg-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Nomor WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 overflow-hidden">
                    <span className="px-2.5 py-2 bg-slate-100 dark:bg-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-200 border-r border-slate-300 dark:border-slate-600 flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      +62
                    </span>
                    <input
                      type="tel"
                      value={inputWa}
                      onChange={(e) => setInputWa(e.target.value.replace(/\D/g, ''))}
                      placeholder="81234567890"
                      className="w-full px-2.5 py-2 text-xs font-mono font-bold outline-none bg-transparent"
                      required
                    />
                  </div>
                </div>

                {!isWebsiteOnlyCart && (
                  <>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Device Dipakai
                      </label>
                      <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                        <input
                          type="text"
                          value={inputDevice}
                          onChange={(e) => setInputDevice(e.target.value)}
                          placeholder="cth: iPhone 14 / Windows"
                          className="w-full py-2 text-xs font-semibold outline-none bg-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Kota / Lokasi
                      </label>
                      <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                        <input
                          type="text"
                          value={inputLocation}
                          onChange={(e) => setInputLocation(e.target.value)}
                          placeholder="cth: Jakarta / Bandung"
                          className="w-full py-2 text-xs font-semibold outline-none bg-transparent"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Voucher */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 rounded-xl border border-dashed border-pink-300 dark:border-pink-700 bg-pink-50/50 dark:bg-pink-950/30 p-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#FF6B95] ml-2 shrink-0" />
                  <input
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                    placeholder="Kode promo (cth: AIYSELLE10)"
                    className="flex-1 min-w-0 bg-transparent text-xs font-mono font-bold uppercase outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyVoucher}
                    className="px-3 py-1.5 rounded-lg bg-[#74B483] hover:bg-[#5FA06F] text-white text-[11px] font-bold cursor-pointer"
                  >
                    Pakai
                  </button>
                </div>
                {voucherMsg && (
                  <p className={`text-[10.5px] font-bold flex items-center gap-1 ${voucherMsg.isError ? 'text-rose-500' : 'text-emerald-600'}`}>
                    {voucherMsg.isError ? <AlertCircle className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                    <span>{voucherMsg.text}</span>
                  </p>
                )}
                {appliedVoucher && (
                  <div className="flex items-center justify-between text-[11px] bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 font-bold">
                    <span>Voucher {appliedVoucher.code} (-{appliedVoucher.discount}%)</span>
                    <button type="button" onClick={removeVoucher} className="text-rose-500 hover:underline cursor-pointer">
                      Hapus
                    </button>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-bold text-[#E11D48]">
                  ⚠️ {errorMsg}
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            <div className="px-5 py-3.5 bg-slate-50/90 dark:bg-slate-800/70 border-t border-slate-200 dark:border-slate-700 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500 dark:text-slate-400">
                  Total Tagihan ({totalItems} item)
                  {discountAmount > 0 && ` • Hemat Rp ${discountAmount.toLocaleString('id-ID')}`}
                </span>
                <span className="font-fun font-bold text-xl text-[#FF6B95]">
                  Rp {finalTotal.toLocaleString('id-ID')}
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs sm:text-sm font-fun font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-pink-500/20 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Membuat Invoice QRIS...' : `gass co semua • Rp ${finalTotal.toLocaleString('id-ID')}`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

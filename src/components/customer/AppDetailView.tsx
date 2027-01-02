'use client';

import React, { useState } from 'react';
import { Product, ProductVariant, ProductPriceItem } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { getProductPath } from '@/lib/product-url';
import AppLogo from '@/components/ui/AppLogo';
import {
  ArrowLeft,
  ShieldCheck,
  Zap,
  Sparkles,
  Clock,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  HelpCircle,
  Flame,
  CheckCircle2,
  ArrowRight,
  Filter,
  Info,
  Lock,
  Smartphone,
  Check,
  Copy,
  Tag,
  Star,
  Award,
  Rocket,
  Palette,
  ShoppingCart,
} from 'lucide-react';

interface AppDetailViewProps {
  product: Product;
  onBack: () => void;
}

export default function AppDetailView({ product, onBack }: AppDetailViewProps) {
  const { openCheckout, addToCart } = useAppStore();
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const handleAddToCart = (variantName: string, duration: string) => {
    addToCart(product, variantName, duration);
    const key = `${variantName}::${duration}`;
    setAddedKey(key);
    setTimeout(() => setAddedKey((prev) => (prev === key ? null : prev)), 1400);
  };

  const [houseRulesOpen, setHouseRulesOpen] = useState(false);
  const [packageGuideOpen, setPackageGuideOpen] = useState(false);
  const [selectedVariantTab, setSelectedVariantTab] = useState<string>('');
  const [selectedDurationIdx, setSelectedDurationIdx] = useState<number>(0);
  const [linkCopied, setLinkCopied] = useState(false);

  const productPath = getProductPath(product);

  const handleCopyProductLink = () => {
    if (typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}${productPath}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 1800);
  };

  const variants = product.variants || [];
  const isNetflix = product.id === 'netflix' || product.name.toLowerCase().includes('netflix');

  // Helper to generate dynamic feature bullets based on category & variant
  const getPackageFeatures = (variantName: string, duration: string) => {
    const isPrivate =
      variantName.toLowerCase().includes('private') &&
      !variantName.toLowerCase().includes('semi');
    const isSemi = variantName.toLowerCase().includes('semi');
    const cat = product.category;

    const list: string[] = [];

    if (cat === 'Website') {
      return [
        'Desain Custom Estetik & Responsif (HP & PC)',
        'Bisa Request Warna, Tema & Fitur Sesuai Keinginan',
        'Gratis Setup Deploy (.pages.dev / .vercel.app)',
        'Include Revisi Ringan & Bantuan Sampai Live',
      ];
    }

    // Profile & device rule (PIN is strictly for Netflix only)
    if (isNetflix) {
      if (isPrivate) {
        list.push('Full 1 Akun Milik Sendiri (Bebas 5 Profil)');
        list.push('✨ PIN Bebas (Bebas Buat & Pasang PIN Sendiri)');
      } else if (isSemi) {
        list.push('1 Profil Khusus (Bebas Login 2 Device)');
        list.push('✨ PIN Bebas (Bebas Pasang PIN Profil Sendiri)');
      } else {
        list.push('1 Profil Slot Khusus');
        list.push('🔒 PIN Ditentukan Admin (Dilarang Ubah PIN & Profil!)');
        list.push('1 Device Aktif (Aman & Nyaman)');
      }
    } else {
      if (isPrivate) {
        list.push('Full 1 Akun Milik Sendiri (Akses Penuh)');
        list.push('Bisa ganti Password & Pengaturan Akun');
      } else if (isSemi) {
        list.push('Akun Siap Pakai Langsung (Bebas Login 2 Device)');
        list.push('Riwayat & Aktivitas Aman Tanpa Gangguan');
      } else {
        list.push('Akun Siap Pakai Langsung (Tinggal Login)');
        list.push('1 Device Aktif (Aman & Nyaman)');
      }
    }

    // App-specific capability
    if (cat === 'Streaming') {
      list.push('Kualitas 4K Ultra HD + Audio Spatial');
      list.push('Unlock Semua Film, Anime & Series Original');
    } else if (cat === 'Editing') {
      list.push('Unlock Fitur Pro & Aset Premium Tanpa Batas');
      list.push('Export Kualitas Tinggi Tanpa Watermark');
    } else if (cat === 'Musik') {
      list.push('Bebas Iklan & Audio Jernih 320kbps / Lossless');
      list.push('Bisa Download Lagu Offline Sepuasnya');
    } else if (cat === 'AI & Belajar') {
      list.push('Model AI Tercanggih dengan Respon Cepat');
      list.push('Akses Penuh Fitur Eksklusif Pro');
    } else {
      list.push('Akses Fitur Premium Penuh Tanpa Iklan');
      list.push('Akun Premium & Stabil');
    }

    // Standard guarantees
    list.push(`Garansi Replace 100% Selama ${duration}`);
    list.push('Proses Cepat Admin 5–10 Menit');

    return list;
  };

  // Collect all flat options with their parent variant name
  const allFlattenedOptions: {
    variantName: string;
    duration: string;
    price: number;
    isDaily: boolean;
    isMonthly: boolean;
  }[] = [];

  if (variants.length > 0) {
    variants.forEach((v) => {
      v.options.forEach((opt) => {
        const isDaily = opt.duration.toLowerCase().includes('hari');
        const isMonthly =
          opt.duration.toLowerCase().includes('bulan') ||
          opt.duration.toLowerCase().includes('tahun') ||
          opt.duration.toLowerCase().includes('minggu') ||
          opt.duration.toLowerCase().includes('lifetime');
        allFlattenedOptions.push({
          variantName: v.name,
          duration: opt.duration,
          price: opt.price,
          isDaily,
          isMonthly,
        });
      });
    });
  } else {
    product.prices.forEach((p) => {
      const isDaily = p.duration.toLowerCase().includes('hari');
      const isMonthly =
        p.duration.toLowerCase().includes('bulan') ||
        p.duration.toLowerCase().includes('tahun') ||
        p.duration.toLowerCase().includes('minggu') ||
        p.duration.toLowerCase().includes('lifetime');
      allFlattenedOptions.push({
        variantName: p.variant || 'Standard',
        duration: p.duration,
        price: p.price,
        isDaily,
        isMonthly,
      });
    });
  }

  const groupedByVariant: Record<string, typeof allFlattenedOptions> = {};
  allFlattenedOptions.forEach((item) => {
    if (!groupedByVariant[item.variantName]) {
      groupedByVariant[item.variantName] = [];
    }
    groupedByVariant[item.variantName].push(item);
  });

  const variantNames = Object.keys(groupedByVariant);
  const activeVariantName =
    selectedVariantTab && groupedByVariant[selectedVariantTab]
      ? selectedVariantTab
      : variantNames[0] || '';
  const activeOptions = groupedByVariant[activeVariantName] || [];
  const safeDurationIdx = Math.min(selectedDurationIdx, Math.max(0, activeOptions.length - 1));
  const selectedOption = activeOptions[safeDurationIdx] || activeOptions[0];

  const [discordTab, setDiscordTab] = useState<'all' | 'nitro' | 'boost' | 'deco'>('all');
  const [boostPeriod, setBoostPeriod] = useState<'1m' | '3m'>('1m');
  const [discordGuideOpen, setDiscordGuideOpen] = useState(false);

  const waConsultUrl = `https://wa.me/6285175312601?text=${encodeURIComponent(
    `Halo Admin Aiyselle! Saya ingin konsultasi paket *${product.name}*.`
  )}`;

  // ==========================================
  // DEDICATED DESIGN FOR DISCORD NEED (NOT APP PREMIUM)
  // ==========================================
  if (product.id === 'discord') {
    const nitroVariant = variants.find((v) => v.name.includes('Nitro'));
    const boostVariant = variants.find((v) => v.name.includes('Server Boost'));
    const decoVariant = variants.find((v) => v.name.includes('Shop Deco'));

    const boost1M = (boostVariant?.options || []).filter((o) => o.duration.includes('1 Bulan'));
    const boost3M = (boostVariant?.options || []).filter((o) => o.duration.includes('3 Bulan'));
    const activeBoostItems = boostPeriod === '1m' ? boost1M : boost3M;
    const originalDecoPrices = [33000, 36000, 39000, 52000, 65000, 71000, 78000, 91000, 100000];

    return (
      <div className="space-y-4 sm:space-y-6 pb-16 animate-in fade-in slide-in-from-bottom-2 duration-200">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-900 hover:bg-pink-50 border border-pink-200 dark:border-slate-700 shadow-xs text-xs font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#FF6B95]" />
            <span>Kembali</span>
          </button>

          <div className="flex items-center gap-2">
            <a
              href={waConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-[#2D6A4F] border border-emerald-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tanya Admin</span>
              <span className="sm:hidden">Chat</span>
            </a>

            <button
              type="button"
              onClick={handleCopyProductLink}
              className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-900 hover:bg-pink-50 border border-pink-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#74B483]" />
                  <span className="text-[#74B483]">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#FF6B95]" />
                  <span>Salin Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Sleek Discord Need Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFF1F5] via-white to-[#ECFDF5] dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_24px_rgba(255,107,149,0.08)] p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <AppLogo
                product={product}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-pink-200 shadow-xs shrink-0"
                textClassName="text-2xl"
              />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] text-[10px] font-black uppercase tracking-wider">
                    Discord Needs
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] text-[10px] font-bold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Aman &amp; Anti Revoke</span>
                  </span>
                </div>
                <h1 className="font-fun font-bold text-xl sm:text-2xl text-[#0F172A] dark:text-white leading-snug">
                  Discord Nitro, Server Boost &amp; Shop Deco
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium max-w-xl">
                  Upgrade akun &amp; server Discord resmi tanpa kartu kredit luar negeri. Proses cepat via Vilog atau Link Invite Server.
                </p>
              </div>
            </div>
          </div>

          {/* Collapsible Short Guide (Mobile Friendly) */}
          <div className="mt-4 pt-3 border-t border-pink-100/80 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setDiscordGuideOpen((o) => !o)}
              className="w-full flex items-center justify-between text-left text-xs font-bold text-[#0F172A] dark:text-slate-200 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#FF6B95]" />
                <span>Cara Proses &amp; Perbedaan Metode Order</span>
              </span>
              {discordGuideOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>
            {discordGuideOpen && (
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800 border border-pink-100 dark:border-slate-700">
                  <p className="font-bold text-[#FF6B95] mb-0.5">Via Login (Nitro &amp; Shop Deco)</p>
                  <p>Admin login sebentar untuk aktivasi legal (5–15 menit). Bisa untuk akun lama maupun baru.</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700">
                  <p className="font-bold text-[#2D6A4F] mb-0.5">Via Link Invite (Server Boost)</p>
                  <p>Tidak perlu login akun. Cukup kirim link invite server Discord Anda &amp; garansi penuh selama durasi.</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Clean Category Switcher Bar */}
        <div className="p-1.5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-xs flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Semua Layanan', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'nitro', label: 'Nitro Boost', icon: <Zap className="w-3.5 h-3.5" /> },
            { id: 'boost', label: 'Server Boost', icon: <Rocket className="w-3.5 h-3.5" /> },
            { id: 'deco', label: 'Shop Deco', icon: <Palette className="w-3.5 h-3.5" /> },
          ].map((tab) => {
            const active = discordTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDiscordTab(tab.id as any)}
                className={`flex-1 min-w-[110px] px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  active
                    ? 'bg-[#FF6B95] text-white shadow-xs'
                    : 'bg-pink-50/50 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 hover:bg-pink-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SECTION 1: NITRO BOOST ALL USER */}
        {(discordTab === 'all' || discordTab === 'nitro') && nitroVariant && (
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-pink-100 text-[#FF6B95] inline-flex items-center justify-center">
                    <Zap className="w-4 h-4 fill-[#FF6B95]" />
                  </span>
                  <span>Nitro Boost All User (Vilog)</span>
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  Berlaku untuk akun lama maupun baru, langsung aktif di akun Discord pribadi Anda.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {nitroVariant.options.map((opt) => (
                <div
                  key={opt.duration}
                  className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] hover:border-[#FF6B95] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-pink-50 text-[#FF6B95] border border-pink-200 text-xs font-extrabold">
                        {opt.duration}
                      </span>
                      <span className="text-[11px] font-bold text-[#74B483]">
                        ● All User Eligible
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-fun font-bold text-[#0F172A] dark:text-white">
                      Rp {opt.price.toLocaleString('id-ID')}
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 font-medium">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#74B483] shrink-0" />
                        <span>Bonus 2x Free Server Boost selama aktif</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#74B483] shrink-0" />
                        <span>Streaming 4K 60fps &amp; Upload file s/d 500MB</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#74B483] shrink-0" />
                        <span>Custom Emoji, Sticker &amp; Animated Banner</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(nitroVariant.name, opt.duration)}
                      className={`px-3 py-2.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all shrink-0 ${
                        addedKey === `${nitroVariant.name}::${opt.duration}`
                          ? 'bg-[#74B483] text-white border-[#74B483]'
                          : 'bg-pink-50 hover:bg-pink-100 text-[#FF6B95] border-pink-200'
                      }`}
                    >
                      {addedKey === `${nitroVariant.name}::${opt.duration}` ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Masuk</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span>+ Keranjang</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openCheckout(product, nitroVariant.name, opt.duration)}
                      className="flex-1 py-2.5 px-4 rounded-2xl bg-[#FF6B95] hover:bg-[#E11D48] text-white text-xs sm:text-sm font-fun font-bold cursor-pointer flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all"
                    >
                      <Zap className="w-4 h-4 fill-white" />
                      <span>Order Nitro</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 2: SERVER BOOST (1 BULAN & 3 BULAN WITH CLEAN TOGGLE) */}
        {(discordTab === 'all' || discordTab === 'boost') && boostVariant && (
          <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(116,180,131,0.08)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-100 dark:border-slate-800">
              <div>
                <h2 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-emerald-100 text-[#74B483] inline-flex items-center justify-center">
                    <Rocket className="w-4 h-4" />
                  </span>
                  <span>Server Boost Discord</span>
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                  Cukup kirim link invite server Discord (tanpa login). Garansi penuh selama durasi.
                </p>
              </div>

              {/* 1 Bulan vs 3 Bulan Segmented Switch */}
              <div className="inline-flex p-1 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setBoostPeriod('1m')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                    boostPeriod === '1m'
                      ? 'bg-[#74B483] text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#2D6A4F]'
                  }`}
                >
                  1 Bulan
                </button>
                <button
                  type="button"
                  onClick={() => setBoostPeriod('3m')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-1 ${
                    boostPeriod === '3m'
                      ? 'bg-[#FF6B95] text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#FF6B95]'
                  }`}
                >
                  <span>3 Bulan</span>
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${boostPeriod === '3m' ? 'bg-white/25 text-white' : 'bg-pink-100 text-[#FF6B95]'}`}>
                    Hemat
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {activeBoostItems.map((opt) => {
                const boostCount = parseInt(opt.duration.replace(/\D/g, ''), 10) || 2;
                const levelBadge =
                  boostCount >= 14 ? 'Level 3 MAX' : boostCount >= 7 ? 'Level 2' : 'Level 1';
                return (
                  <div
                    key={opt.duration}
                    className="p-3.5 rounded-2xl bg-emerald-50/40 dark:bg-slate-800/70 hover:bg-emerald-50/80 border border-emerald-200/80 dark:border-slate-700 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                          {opt.duration}
                        </p>
                        <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-[#2D6A4F] border border-emerald-200">
                          {levelBadge}
                        </span>
                      </div>
                      <span className="font-fun font-bold text-base text-[#FF6B95] shrink-0">
                        Rp {opt.price.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(boostVariant.name, opt.duration)}
                        title="Tambah ke Keranjang"
                        className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                          addedKey === `${boostVariant.name}::${opt.duration}`
                            ? 'bg-[#74B483] text-white border-[#74B483]'
                            : 'bg-white dark:bg-slate-900 hover:bg-pink-50 text-[#FF6B95] border-pink-200'
                        }`}
                      >
                        {addedKey === `${boostVariant.name}::${opt.duration}` ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <ShoppingCart className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openCheckout(product, boostVariant.name, opt.duration)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-[#74B483] hover:bg-[#5FA06F] text-white text-xs font-bold cursor-pointer active:scale-95 transition-all"
                      >
                        Order Sekarang
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION 3: PROFILE / AVATAR / NAMEPLATES / FRAME */}
        {(discordTab === 'all' || discordTab === 'deco') && decoVariant && (
          <section className="space-y-3">
            <div>
              <h2 className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-pink-100 text-[#FF6B95] inline-flex items-center justify-center">
                  <Palette className="w-4 h-4" />
                </span>
                <span>Shop Deco: Profile / Avatar / Nameplates / Frame</span>
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Harga lebih hemat dibandingkan harga IDR resmi Discord Shop. Pilih nominal sesuai item incaran Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {decoVariant.options.map((opt, idx) => {
                const origPrice = originalDecoPrices[idx] || opt.price + 10000;
                const saved = Math.max(0, origPrice - opt.price);
                return (
                  <div
                    key={opt.duration}
                    className="p-3.5 sm:p-4 rounded-2xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_4px_14px_rgba(255,107,149,0.06)] hover:border-[#FF6B95] transition-all flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-extrabold text-[#0F172A] dark:text-white truncate">
                        {opt.duration}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10.5px] line-through text-slate-400 font-semibold">
                          Rp {origPrice.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-[#2D6A4F] border border-emerald-200">
                          Hemat Rp {saved.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <p className="font-fun font-bold text-base sm:text-lg text-[#FF6B95]">
                        Rp {opt.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(decoVariant.name, opt.duration)}
                        title="Tambah ke Keranjang"
                        className={`p-2 rounded-xl border cursor-pointer transition-colors ${
                          addedKey === `${decoVariant.name}::${opt.duration}`
                            ? 'bg-[#74B483] text-white border-[#74B483]'
                            : 'bg-pink-50 hover:bg-pink-100 text-[#FF6B95] border-pink-200'
                        }`}
                      >
                        {addedKey === `${decoVariant.name}::${opt.duration}` ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <ShoppingCart className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openCheckout(product, decoVariant.name, opt.duration)}
                        className="px-3.5 py-2 rounded-xl bg-[#FF6B95] hover:bg-[#E11D48] text-white text-xs font-bold cursor-pointer shrink-0 active:scale-95 transition-all shadow-xs"
                      >
                        Order
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-200">
      {/* 1. TOP BREADCRUMB & BACK BUTTON */}
      <div className="flex items-center justify-between gap-2 pb-1">
        <button
          type="button"
          onClick={onBack}
          className="neo-btn text-xs sm:text-sm py-2 px-3.5 sm:px-4 bg-white hover:bg-rose-50/50 flex items-center gap-1.5 sm:gap-2 shadow-[2.5px_2.5px_0px_#74B483] cursor-pointer transition-transform hover:-translate-x-0.5"
        >
          <ArrowLeft className="w-4 h-4 text-[#FF6B95]" />
          <span className="sm:hidden">Kembali</span>
          <span className="hidden sm:inline">Kembali ke Rak Akun Digital</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="text-xs font-bold text-slate-500 hidden md:flex items-center gap-2">
            <span>Katalog Produk</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-600">{product.category}</span>
            <span className="text-slate-300">/</span>
            <span className="px-2.5 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] font-black border border-pink-200 font-mono">
              {productPath}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyProductLink}
            className="neo-pill-tag text-[11px] font-black bg-white hover:bg-pink-50 border-slate-300"
            title={`Salin link ${productPath}`}
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Link Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#FF6B95]" />
                <span>Salin Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. APP HERO IDENTITY BANNER (COMPACT & MOBILE FRIENDLY) */}
      <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-pink-50/70 via-white to-emerald-50/50 border border-pink-200/90 shadow-[0_6px_18px_rgba(255,107,149,0.08)] relative overflow-hidden">
        <div
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ backgroundColor: product.color || '#FF6B95' }}
        />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3 min-w-0 w-full">
            <AppLogo
              product={product}
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl shadow-xs shrink-0"
              textClassName="text-xl sm:text-2xl"
            />

            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1 className="font-fun font-bold text-base sm:text-2xl text-[#0F172A] tracking-tight leading-tight">
                  {product.name}
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95]">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">
                    <Flame className="w-2.5 h-2.5 text-amber-600 fill-amber-500" />
                    <span>{product.badge}</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-slate-600">
                <span className="px-2 py-0.5 rounded-full bg-pink-50 text-[#BE123C]">
                  {allFlattenedOptions.length} Paket
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#2D6A4F]">
                  {product.category === 'Website' ? '✓ Revisi' : '✓ Garansi Replace'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">
                  ⚡ {product.category === 'Website' ? 'Cepat' : '5–10 Mnt'}
                </span>
              </div>
            </div>
          </div>

          {/* Compact Starting Price */}
          <div className="shrink-0 px-3 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-white border border-pink-200 self-stretch lg:self-auto flex lg:flex-col justify-between items-center lg:items-end gap-1">
            <span className="text-[10px] font-bold text-slate-400">Mulai Dari</span>
            <span className="font-fun font-bold text-base sm:text-xl text-[#FF6B95] leading-tight">
              Rp {(product.startingPrice || 1000).toLocaleString('id-ID')}
            </span>
          </div>
        </div>
      </div>

      {/* 3. HOUSE RULES & GARANSI ACCORDION (Tertutup by default agar langsung lihat harga) */}
      {product.category !== 'Website' && (
      <div className="rounded-2xl border border-pink-200/90 bg-white overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => setHouseRulesOpen(!houseRulesOpen)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-pink-50/50 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-[#FF6B95] shrink-0" />
            <span className="text-xs font-bold text-[#0F172A] truncate">
              Aturan &amp; Garansi {product.name}
            </span>
            <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-pink-50 text-[#FF6B95] shrink-0">
              {houseRulesOpen ? 'Tutup' : 'Baca'}
            </span>
          </div>
          {houseRulesOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {houseRulesOpen && (
          <div className="p-4 sm:p-5 border-t-2 border-pink-200/80 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-800 font-medium">
              {/* Rule 1: Garansi */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-emerald-200 border border-emerald-300 text-[#2D6A4F] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-[#1E3A2F] font-extrabold text-xs mb-0.5">
                    Garansi Replace 100% Penuh
                  </strong>
                  <span className="text-emerald-900 leading-relaxed text-[11px]">
                    Jika akun mengalami kendala login atau limit screen selama masa durasi aktif, kami ganti akun baru secara instan tanpa ribet.
                  </span>
                </div>
              </div>

              {/* Rule 2: Device/Sharing rule (PIN only for Netflix) */}
              <div className="p-3.5 rounded-2xl bg-pink-50/70 border border-pink-200 flex items-start gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-pink-200 border border-pink-300 text-[#E11D48] flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-[#4C0519] font-extrabold text-xs mb-0.5">
                    {isNetflix ? 'Aturan Profil & PIN Netflix' : '1 Perangkat Aktif (Sesuai Paket)'}
                  </strong>
                  <span className="text-rose-900 leading-relaxed text-[11px]">
                    {isNetflix
                      ? '✨ PIN Bebas HANYA untuk paket Semi Private & Private (bebas atur PIN sendiri). Untuk paket Sharing (1P1U/1P2U), PIN sudah ditentukan admin dan DILARANG diubah agar tidak bentrok dengan slot lain.'
                      : 'Gunakan akun sesuai ketentuan batas perangkat pada paket langganan. Dilarang login melebihi kapasitas perangkat yang diizinkan.'}
                  </span>
                </div>
              </div>

              {/* Rule 3 */}
              <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-start gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-rose-100 border border-rose-300 text-rose-700 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-rose-950 font-extrabold text-xs mb-0.5">
                    Dilarang Ubah Email &amp; Password
                  </strong>
                  <span className="text-rose-800 leading-relaxed text-[11px]">
                    Dilarang mengubah email, password utama, atau utak-atik profil pengguna lain pada akun sharing agar garansi tetap aktif.
                  </span>
                </div>
              </div>

              {/* Rule 4 */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-emerald-200 border border-emerald-300 text-[#2D6A4F] flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-[#1E3A2F] font-extrabold text-xs mb-0.5">
                    Proses Cepat 5–10 Menit
                  </strong>
                  <span className="text-emerald-900 leading-relaxed text-[11px]">
                    Setelah pembayaran QRIS / DANA dicek &amp; diverifikasi oleh admin (estimasi 5–10 menit), kredensial akun (email &amp; password) akan dikirim ke halaman Riwayat Order &amp; WhatsApp kamu.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      )}

      {/* 4. SMART GUIDE: SHARING VS PRIVATE (COLLAPSIBLE, TERTUTUP BY DEFAULT) */}
      {isNetflix && (
        <div className="rounded-2xl border border-emerald-200/90 bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setPackageGuideOpen(!packageGuideOpen)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-emerald-50/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-sm shrink-0">💡</span>
              <span className="text-xs font-bold text-[#0F172A] truncate">
                Bedanya Sharing vs Private
              </span>
              <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#2D6A4F] shrink-0">
                {packageGuideOpen ? 'Tutup' : 'Panduan'}
              </span>
            </div>
            {packageGuideOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
            )}
          </button>

          {packageGuideOpen && (
          <div className="p-3.5 sm:p-4 border-t border-emerald-100 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {/* Card 1: Sharing */}
            <div className="p-4 rounded-2xl bg-white border-2 border-pink-300/80 shadow-xs space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-pink-100">
                  <span className="font-fun font-bold text-sm text-[#FF6B95] flex items-center gap-1.5">
                    <span>Tipe Sharing (1P1U / 1P2U)</span>
                  </span>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-200">
                    Hemat Maksimal
                  </span>
                </div>
                <ul className="space-y-1.5 text-slate-600 font-semibold text-[11px]">
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#FF6B95] shrink-0 mt-0.5" />
                    <span>Dapat 1 profil pribadi dengan PIN khusus kamu sendiri</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#FF6B95] shrink-0 mt-0.5" />
                    <span>Riwayat tontonan/desain aman dan tidak tercampur</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#FF6B95] shrink-0 mt-0.5" />
                    <span>Akun siap pakai langsung dari kami (tinggal login)</span>
                  </li>
                </ul>
              </div>
              <div className="p-2 rounded-xl bg-pink-50 border border-pink-200 text-[10.5px] font-bold text-pink-900">
                🎯 <strong>Cocok untuk:</strong> Pemakaian personal harian/bulanan dengan budget hemat mulai 4rb-an!
              </div>
            </div>

            {/* Card 2: Private */}
            <div className="p-4 rounded-2xl bg-white border-2 border-emerald-300/80 shadow-xs space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-emerald-100">
                  <span className="font-fun font-bold text-sm text-[#2D6A4F] flex items-center gap-1.5">
                    <span>Tipe Private (Full Akun 100%)</span>
                  </span>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] border border-emerald-200">
                    Bebas &amp; Lengkap
                  </span>
                </div>
                <ul className="space-y-1.5 text-slate-600 font-semibold text-[11px]">
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#74B483] shrink-0 mt-0.5" />
                    <span>Full 1 akun milik kamu sendiri tanpa sharing orang lain</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#74B483] shrink-0 mt-0.5" />
                    <span>Bebas buat hingga 5 profil &amp; bisa ganti password</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#74B483] shrink-0 mt-0.5" />
                    <span>Bisa login di TV, laptop, HP bersama keluarga atau sahabat</span>
                  </li>
                </ul>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[10.5px] font-bold text-[#1E3A2F]">
                🎯 <strong>Cocok untuk:</strong> Nonton sekeluarga, kerja tim, atau yang mau akun privat tanpa batas!
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-slate-200 text-xs">
            <div className="flex items-center gap-2 text-slate-700 font-bold">
              <HelpCircle className="w-4 h-4 text-[#FF6B95]" />
              <span>Masih ragu mau ambil yang mana? Chat Min-Aiy yuk, dibantu pilihin!</span>
            </div>

            <a
              href={waConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn text-xs py-2 px-4 bg-[#74B483] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] flex items-center gap-2 shrink-0 cursor-pointer transition-transform hover:scale-102"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Admin WA ➔</span>
            </a>
          </div>
          </div>
          )}
        </div>
      )}

      {/* 5. CREATIVE 2-STEP INTERACTIVE PACKAGE PICKER */}
      <section className="p-3.5 sm:p-5 rounded-3xl bg-white border border-pink-200/90 shadow-[0_8px_24px_rgba(255,107,149,0.08)] space-y-4">
        {/* Step 1: Pilih Tipe / Varian */}
        {variantNames.length > 1 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500">1. Pilih Tipe Paket</span>
              <span className="text-[10px] font-bold text-[#5CA984]">
                ● {product.category === 'Website' ? 'Open Order' : 'Ready Stock'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {variantNames.map((vName) => {
                const active = activeVariantName === vName;
                return (
                  <button
                    key={vName}
                    type="button"
                    onClick={() => {
                      setSelectedVariantTab(vName);
                      setSelectedDurationIdx(0);
                    }}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-fun font-bold whitespace-nowrap cursor-pointer transition-all shrink-0 ${
                      active
                        ? 'bg-[#FF6B95] text-white shadow-[0_4px_12px_rgba(255,107,149,0.28)]'
                        : 'bg-pink-50/70 hover:bg-pink-100 text-[#0F172A] border border-pink-200/70'
                    }`}
                  >
                    {vName}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Pilih Durasi & Harga */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">
              {variantNames.length > 1 ? '2. Pilih Durasi' : 'Pilih Paket & Durasi'}
            </span>
            <span className="text-[10.5px] font-bold text-[#FF6B95]">
              {activeOptions.length} pilihan
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {activeOptions.map((item, idx) => {
              const isSelected = safeDurationIdx === idx;
              return (
                <button
                  key={`${item.variantName}-${item.duration}-${idx}`}
                  type="button"
                  onClick={() => setSelectedDurationIdx(idx)}
                  className={`relative p-3 rounded-2xl text-left cursor-pointer transition-all flex flex-col justify-between gap-1 ${
                    isSelected
                      ? 'bg-gradient-to-br from-pink-50 to-rose-50/80 border-2 border-[#FF6B95] shadow-[0_4px_14px_rgba(255,107,149,0.18)]'
                      : 'bg-slate-50/70 hover:bg-pink-50/50 border border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-slate-700 truncate">
                      {item.duration}
                    </span>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-[#FF6B95] text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="font-fun font-bold text-sm sm:text-base text-[#FF6B95]">
                    Rp {item.price.toLocaleString('id-ID')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1-Line Compact Perk Summary */}
        {selectedOption && (
          <div className="px-3 py-2 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-[10.5px] font-semibold text-[#2D6A4F] flex items-center gap-2 overflow-x-auto no-scrollbar">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#5CA984] shrink-0" />
            <span className="truncate">
              {getPackageFeatures(selectedOption.variantName, selectedOption.duration)
                .slice(0, 3)
                .join(' • ')}
            </span>
          </div>
        )}

        {/* Website Custom Order Shortcut */}
        {product.category === 'Website' && (
          <div className="p-3 rounded-2xl bg-pink-50/70 border border-pink-200 flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#0F172A]">🎀 Sudah order? Isi format web di sini</span>
            <a
              href="/order-website"
              className="px-3 py-1.5 rounded-full bg-[#FF6B95] text-white font-bold text-[11px] shrink-0"
            >
              Isi Form →
            </a>
          </div>
        )}

        {/* Sticky Interactive Checkout Bar */}
        {selectedOption && (
          <div className="sticky bottom-0 pt-3 border-t border-pink-100 bg-white/95 backdrop-blur-sm flex items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="text-[10.5px] font-bold text-slate-500 truncate">
                {selectedOption.variantName} · {selectedOption.duration}
              </div>
              <div className="font-fun font-bold text-lg sm:text-xl text-[#FF6B95] leading-tight">
                Rp {selectedOption.price.toLocaleString('id-ID')}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleAddToCart(selectedOption.variantName, selectedOption.duration)}
                title="Tambah ke Keranjang"
                className={`h-10 px-3 rounded-2xl border flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer transition-all ${
                  addedKey === `${selectedOption.variantName}::${selectedOption.duration}`
                    ? 'bg-[#74B483] border-[#74B483] text-white'
                    : 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-[#FF6B95]'
                }`}
              >
                {addedKey === `${selectedOption.variantName}::${selectedOption.duration}` ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span className="hidden sm:inline">Masuk</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span className="hidden sm:inline">+ Keranjang</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => openCheckout(product, selectedOption.variantName, selectedOption.duration)}
                className="h-10 px-5 rounded-2xl bg-gradient-to-r from-[#FF7AA2] to-[#FF6B95] hover:from-[#FF6B95] hover:to-[#E11D48] text-white text-xs sm:text-sm font-fun font-bold cursor-pointer flex items-center gap-1.5 shadow-[0_6px_18px_rgba(255,107,149,0.3)] active:scale-95 transition-all"
              >
                <span>Beli Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

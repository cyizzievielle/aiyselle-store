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

  const [houseRulesOpen, setHouseRulesOpen] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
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
      list.push('Akun Blackmarket (BM) & Stabil');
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

  // Filter options based on active tab
  const filteredOptions = allFlattenedOptions.filter((item) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'daily') return item.isDaily;
    if (selectedFilter === 'monthly') return item.isMonthly;
    return item.variantName === selectedFilter;
  });

  // Group filtered options by Variant
  const dailyOptions = allFlattenedOptions.filter((item) => item.isDaily);
  const monthlyOptions = allFlattenedOptions.filter((item) => item.isMonthly);

  const groupedByVariant: Record<string, typeof filteredOptions> = {};
  filteredOptions.forEach((item) => {
    if (!groupedByVariant[item.variantName]) {
      groupedByVariant[item.variantName] = [];
    }
    groupedByVariant[item.variantName].push(item);
  });

  const [discordTab, setDiscordTab] = useState<'all' | 'nitro' | 'boost' | 'deco'>('all');

  const waConsultUrl = `https://wa.me/6285175312601?text=${encodeURIComponent(
    `Halo Min-Aiy! Mau tanya-tanya rekomendasi paket untuk *${product.name}* dong`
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
    const originalDecoPrices = [33000, 36000, 39000, 52000, 65000, 71000, 78000, 91000, 100000];

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-200">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2 pb-1">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-2xl bg-white hover:bg-pink-50 border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#4E7C59] text-xs sm:text-sm font-bold text-[#0F172A] flex items-center gap-2 cursor-pointer transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF6B95]" />
            <span>Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={handleCopyProductLink}
            className="px-3.5 py-2 rounded-full bg-white hover:bg-pink-50 border border-slate-300 text-[11px] font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4E7C59]" />
                <span className="text-[#4E7C59]">Link Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#FF6B95]" />
                <span>Salin Link</span>
              </>
            )}
          </button>
        </div>

        {/* Discord Need Hero Header (Strawberry Pink & Matcha Green Theme) */}
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-pink-100/90 via-[#FCFAF7] to-emerald-100/85 border-2 border-[#1E293B] shadow-[5px_5px_0px_#1E293B] p-6 sm:p-8 text-[#0F172A]">
          <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-pink-300/30 blur-3xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-56 h-56 rounded-full bg-emerald-300/25 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <AppLogo
                product={product}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59]"
                textClassName="text-3xl"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300 text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Discord Need Center</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#4E7C59] border border-emerald-300 text-[10px] font-bold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Aman • Anti Revoke</span>
                  </span>
                </div>
                <h1 className="font-fun font-bold text-2xl sm:text-3xl leading-tight text-[#0F172A]">
                  Discord Nitro, Server Boost &amp; Shop Deco
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl">
                  buat custie yang mau upgrade akun &amp; server Discord tanpa cc luar negeri. proses gercep via Vilog / Invite Link Server!
                </p>
              </div>
            </div>

            <a
              href={waConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-[#4E7C59] hover:bg-[#3d6946] text-white text-xs font-extrabold flex items-center justify-center gap-2 border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] shrink-0 transition-transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>chat Min-Aiy dulu</span>
            </a>
          </div>

          {/* Section Switcher Pills */}
          <div className="relative z-10 flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-200/80">
            {[
              { id: 'all', label: 'Semua Layanan', icon: <Sparkles className="w-3.5 h-3.5" /> },
              { id: 'nitro', label: 'Nitro Boost Vilog', icon: <Zap className="w-3.5 h-3.5" /> },
              { id: 'boost', label: 'Server Boost (1–3 Bln)', icon: <Rocket className="w-3.5 h-3.5" /> },
              { id: 'deco', label: 'Profile / Avatar / Frame', icon: <Palette className="w-3.5 h-3.5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDiscordTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border inline-flex items-center gap-1.5 ${
                  discordTab === tab.id
                    ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                    : 'bg-white/90 text-[#0F172A] border-slate-200 hover:border-pink-300 hover:bg-pink-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 1: NITRO BOOST ALL USER */}
        {(discordTab === 'all' || discordTab === 'nitro') && nitroVariant && (
          <section className="space-y-3">
            <div>
              <h2 className="font-fun font-bold text-lg text-[#0F172A] flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-pink-100 text-[#FF6B95] border border-pink-300 inline-flex items-center justify-center">
                  <Zap className="w-4 h-4 fill-[#FF6B95]" />
                </span>
                <span>Nitro Boost All User (Vilog)</span>
              </h2>
              <p className="text-xs text-slate-500">
                Bisa untuk akun lama maupun baru, langsung aktif di akun Discord pribadi kamu.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nitroVariant.options.map((opt) => (
                <div
                  key={opt.duration}
                  className="p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] hover:shadow-[5px_5px_0px_#4E7C59] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-pink-50 text-[#FF6B95] border border-pink-200 text-xs font-extrabold">
                        {opt.duration}
                      </span>
                      <span className="text-[11px] font-bold text-[#4E7C59]">
                        ● All User Eligible
                      </span>
                    </div>
                    <div className="text-3xl font-fun font-bold text-[#0F172A]">
                      Rp {opt.price.toLocaleString('id-ID')}
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E7C59] shrink-0" />
                        <span>Bonus 2x Free Server Boost selama aktif</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E7C59] shrink-0" />
                        <span>Streaming 4K 60fps + Upload file s/d 500MB</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4E7C59] shrink-0" />
                        <span>Custom Emoji, Sticker &amp; Animated Profile Banner</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(nitroVariant.name, opt.duration)}
                      className={`px-3 py-2.5 rounded-2xl border-2 border-[#1E293B] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all shrink-0 ${
                        addedKey === `${nitroVariant.name}::${opt.duration}`
                          ? 'bg-[#4E7C59] text-white'
                          : 'bg-pink-50 hover:bg-pink-100 text-[#FF6B95]'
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
                      className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs sm:text-sm font-fun font-bold cursor-pointer flex items-center justify-center gap-2 border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#4E7C59] active:scale-[0.98] transition-all"
                    >
                      <Zap className="w-4 h-4 fill-white" />
                      <span>gass order Nitro</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 2: SERVER BOOST (1 BULAN & 3 BULAN) */}
        {(discordTab === 'all' || discordTab === 'boost') && boostVariant && (
          <section className="space-y-3">
            <div>
              <h2 className="font-fun font-bold text-lg text-[#0F172A] flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-emerald-100 text-[#4E7C59] border border-emerald-300 inline-flex items-center justify-center">
                  <Rocket className="w-4 h-4" />
                </span>
                <span>Server Boost Discord (1 &amp; 3 Bulan)</span>
              </h2>
              <p className="text-xs text-slate-500">
                Cukup kirim link invite server Discord kamu (tidak perlu login akun). Naikkan Level Server &amp; unlock Vanity URL!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[
                { title: 'Paket 1 Bulan', icon: <Clock className="w-4 h-4 text-[#4E7C59]" />, badge: 'Fleksibel', items: boost1M },
                { title: 'Paket 3 Bulan', icon: <Flame className="w-4 h-4 text-[#FF6B95]" />, badge: 'Lebih Hemat', items: boost3M },
              ].map((group) => (
                <div
                  key={group.title}
                  className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B] space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h3 className="font-fun font-bold text-sm sm:text-base text-[#0F172A] flex items-center gap-2">
                      {group.icon}
                      <span>{group.title}</span>
                    </h3>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#4E7C59] border border-emerald-200">
                      {group.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {group.items.map((opt) => {
                      const boostCount = parseInt(opt.duration.replace(/\D/g, ''), 10) || 2;
                      const levelBadge =
                        boostCount >= 14 ? 'Level 3 MAX' : boostCount >= 7 ? 'Level 2' : 'Level 1';
                      return (
                        <div
                          key={opt.duration}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-pink-50/40 hover:bg-pink-50 border border-slate-200 hover:border-pink-300 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                              {opt.duration}
                            </p>
                            <span className="text-[10px] font-semibold text-[#4E7C59]">
                              {levelBadge} • Garansi Full Durasi
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="font-fun font-bold text-sm sm:text-base text-[#FF6B95]">
                              Rp {opt.price.toLocaleString('id-ID')}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAddToCart(boostVariant.name, opt.duration)}
                              title="Tambah ke Keranjang"
                              className={`p-1.5 rounded-xl border border-slate-300 cursor-pointer transition-colors ${
                                addedKey === `${boostVariant.name}::${opt.duration}`
                                  ? 'bg-[#4E7C59] text-white border-[#4E7C59]'
                                  : 'bg-white hover:bg-pink-50 text-[#FF6B95]'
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
                              className="px-3 py-1.5 rounded-xl bg-[#4E7C59] hover:bg-[#3d6946] text-white text-[11px] font-bold cursor-pointer active:scale-95 transition-all"
                            >
                              Beli
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 3: PROFILE / AVATAR / NAMEPLATES / FRAME */}
        {(discordTab === 'all' || discordTab === 'deco') && decoVariant && (
          <section className="space-y-3">
            <div>
              <h2 className="font-fun font-bold text-lg text-[#0F172A] flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-pink-100 text-[#FF6B95] border border-pink-300 inline-flex items-center justify-center">
                  <Palette className="w-4 h-4" />
                </span>
                <span>Shop Deco: Profile / Avatar / Nameplates / Frame</span>
              </h2>
              <p className="text-xs text-slate-500">
                Beli dekorasi Discord Shop lebih murah dari harga IDR resmi! Pilih nominal yang sesuai item incaranmu:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {decoVariant.options.map((opt, idx) => {
                const origPrice = originalDecoPrices[idx] || opt.price + 10000;
                const saved = Math.max(0, origPrice - opt.price);
                return (
                  <div
                    key={opt.duration}
                    className="p-4 rounded-2xl bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:border-[#FF6B95] transition-all flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-extrabold text-[#0F172A] truncate">
                        {opt.duration}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] line-through text-slate-400 font-semibold">
                          Rp {origPrice.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-[#4E7C59] border border-emerald-200">
                          Hemat Rp {saved.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <p className="font-fun font-bold text-lg text-[#FF6B95]">
                        Rp {opt.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(decoVariant.name, opt.duration)}
                        title="Tambah ke Keranjang"
                        className={`p-2 rounded-xl border border-slate-300 cursor-pointer transition-colors ${
                          addedKey === `${decoVariant.name}::${opt.duration}`
                            ? 'bg-[#4E7C59] text-white border-[#4E7C59]'
                            : 'bg-pink-50 hover:bg-pink-100 text-[#FF6B95]'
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
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs font-bold cursor-pointer shrink-0 active:scale-95 transition-all shadow-xs"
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
          className="neo-btn text-xs sm:text-sm py-2 px-3.5 sm:px-4 bg-white hover:bg-rose-50/50 flex items-center gap-1.5 sm:gap-2 shadow-[2.5px_2.5px_0px_#4E7C59] cursor-pointer transition-transform hover:-translate-x-0.5"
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

      {/* 2. APP HERO IDENTITY BANNER */}
      <div className="p-6 sm:p-8 rounded-[28px] bg-gradient-to-br from-pink-50/80 via-[#FCFAF7] to-emerald-50/60 border-[2.5px] border-[#1E293B] shadow-[6px_6px_0px_#1E293B] relative overflow-hidden">
        {/* Soft decorative background tint */}
        <div
          className="absolute -right-12 -top-12 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ backgroundColor: product.color || '#FF6B95' }}
        />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            {/* App Logo Squircle */}
            <AppLogo
              product={product}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl shadow-[3px_3px_0px_#4E7C59]"
              textClassName="text-3xl sm:text-4xl"
            />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-fun font-bold text-2xl sm:text-3xl lg:text-4xl text-[#0F172A] tracking-tight">
                  {product.name}
                </h1>
                <span className="text-xs font-black px-3 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                    <Flame className="w-3 h-3 text-amber-600 fill-amber-500" />
                    <span>{product.badge}</span>
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl leading-relaxed">
                {product.description}
              </p>

              {/* Badges Info Bar */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-bold text-slate-700">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-pink-50 border border-pink-200 text-[#BE123C] shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF6B95]" />
                  <span>{allFlattenedOptions.length} Paket Pilihan</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-300 text-[#2D6A4F] shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4E7C59]" />
                  <span>Garansi Replace 100%</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 shadow-xs">
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  <span>Kirim 5–10 Menit Otomatis</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Starting Price Badge */}
          <div className="shrink-0 p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] self-stretch lg:self-auto flex lg:flex-col justify-between items-center lg:items-end gap-2">
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                Mulai Dari
              </span>
              <span className="font-fun font-bold text-2xl sm:text-3xl text-[#FF6B95] block leading-tight">
                Rp {(product.startingPrice || 1000).toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-black text-[#2D6A4F] bg-emerald-100/70 px-2.5 py-1 rounded-xl border border-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4E7C59]" />
              <span>Blackmarket (BM) • Bergaransi</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. HOUSE RULES & GARANSI ACCORDION */}
      <div className="rounded-2xl border-2 border-[#1E293B] bg-gradient-to-r from-pink-50/90 via-[#FCFAF7] to-rose-50/70 shadow-[3px_3px_0px_#4E7C59] overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => setHouseRulesOpen(!houseRulesOpen)}
          className="w-full p-4 sm:p-4.5 flex items-center justify-between text-left hover:bg-pink-100/60 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-pink-200/80 border border-pink-300 flex items-center justify-center text-[#E11D48] shrink-0 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#FF6B95]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-black text-[#0F172A]">
                  House Rules &amp; Ketentuan Akun {product.name}
                </span>
                <span className="text-[9px] font-black px-2 py-0.2 rounded-full bg-pink-100 text-[#E11D48] border border-pink-300 uppercase">
                  Wajib Baca
                </span>
              </div>
              <span className="text-[11px] text-[#4E7C59] font-semibold block mt-0.5">
                Klik untuk {houseRulesOpen ? 'menutup' : 'melihat'} syarat garansi &amp; tata cara pemakaian akun digital
              </span>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-white border border-[#1E293B] flex items-center justify-center text-slate-700 shrink-0 shadow-xs">
            {houseRulesOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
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

      {/* 4. SMART GUIDE: SHARING VS PRIVATE (KHUSUS NETFLIX SAJA) */}
      {isNetflix && (
        <div className="p-5 sm:p-6 rounded-2xl border-2 border-[#1E293B] bg-gradient-to-br from-pink-50/80 via-[#FCFAF7] to-emerald-50/80 shadow-[4px_4px_0px_#1E293B] space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              💡
            </div>
            <div>
              <h3 className="font-fun font-bold text-sm sm:text-base text-[#0F172A] leading-tight">
                Panduan Memilih Paket: Sharing vs Private
              </h3>
              <span className="text-[11px] font-semibold text-slate-600">
                Biar nggak salah beli, baca perbedaan singkat tipe akun di bawah ini:
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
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
                    <Check className="w-3.5 h-3.5 text-[#4E7C59] shrink-0 mt-0.5" />
                    <span>Full 1 akun milik kamu sendiri tanpa sharing orang lain</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#4E7C59] shrink-0 mt-0.5" />
                    <span>Bebas buat hingga 5 profil &amp; bisa ganti password</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#4E7C59] shrink-0 mt-0.5" />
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
              className="neo-btn text-xs py-2 px-4 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] flex items-center gap-2 shrink-0 cursor-pointer transition-transform hover:scale-102"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Admin di WhatsApp ➔</span>
            </a>
          </div>
        </div>
      )}

      {/* 5. INTERACTIVE PACKAGE FILTER TABS */}
      <div className="space-y-3.5 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-pink-100 border border-pink-300 flex items-center justify-center text-[#FF6B95]">
              <Filter className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A] leading-tight">
                Pilih Paket &amp; Durasi {product.name}
              </h2>
              <span className="text-[11px] text-slate-500 font-semibold">
                Tersedia {filteredOptions.length} pilihan paket aktif siap order
              </span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            className={`neo-pill-tag text-xs py-2 px-4 transition-all cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#4E7C59]'
                : 'bg-white hover:bg-pink-50 text-slate-700'
            }`}
          >
            <span>Semua Paket ({allFlattenedOptions.length})</span>
          </button>

          {dailyOptions.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedFilter('daily')}
              className={`neo-pill-tag text-xs py-2 px-4 transition-all cursor-pointer ${
                selectedFilter === 'daily'
                  ? 'bg-[#4E7C59] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#FF6B95]'
                  : 'bg-white hover:bg-emerald-50 text-slate-700'
              }`}
            >
              <span>⚡ Paket Harian (Pilihan Cepat)</span>
            </button>
          )}

          {monthlyOptions.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedFilter('monthly')}
              className={`neo-pill-tag text-xs py-2 px-4 transition-all cursor-pointer ${
                selectedFilter === 'monthly'
                  ? 'bg-[#4E7C59] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#FF6B95]'
                  : 'bg-white hover:bg-emerald-50 text-slate-700'
              }`}
            >
              <span>Paket Bulanan &amp; Tahunan</span>
            </button>
          )}

          {/* Individual variant filter pills */}
          {variants.length > 1 &&
            variants.map((v) => (
              <button
                key={v.name}
                type="button"
                onClick={() => setSelectedFilter(v.name)}
                className={`neo-pill-tag text-xs py-2 px-4 transition-all cursor-pointer ${
                  selectedFilter === v.name
                    ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2.5px_2.5px_0px_#4E7C59]'
                    : 'bg-white hover:bg-pink-50 text-slate-700'
                }`}
              >
                <span>{v.name}</span>
              </button>
            ))}
        </div>
      </div>

      {/* 6. PACKAGE CARDS LIST (3-COLUMN RESPONSIVE BENTO GRID WITH RICH DETAILS) */}
      <div className="space-y-7">
        {Object.entries(groupedByVariant).map(([variantName, items]) => (
          <div key={variantName} className="space-y-3.5">
            {/* Group Header Badge */}
            <div className="flex items-center justify-between pb-2 border-b-2 border-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B95]" />
                <span className="font-fun font-bold text-base sm:text-lg text-[#0F172A] uppercase tracking-wider">
                  {variantName}
                </span>
              </div>
              <span className="text-[10.5px] font-black px-2.5 py-0.5 rounded-full bg-pink-50 text-[#FF6B95] border border-pink-200">
                {items.length} Pilihan Durasi
              </span>
            </div>

            {/* 3-Column Responsive Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item, idx) => {
                const features = getPackageFeatures(item.variantName, item.duration);
                return (
                  <div
                    key={`${item.variantName}-${item.duration}-${idx}`}
                    className="neo-card p-5 flex flex-col justify-between bg-white hover:border-[#FF6B95] hover:shadow-[6px_6px_0px_#4E7C59] transition-all group"
                  >
                    <div className="space-y-3">
                      {/* Top Duration and Variant row */}
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-xl bg-pink-50 border border-pink-200 text-[#FF6B95] font-extrabold text-xs flex items-center gap-1.5 shadow-xs">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{item.duration}</span>
                        </span>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-emerald-50 text-[#2D6A4F] border border-emerald-200">
                          {item.variantName}
                        </span>
                      </div>

                      {/* Price display */}
                      <div className="py-1">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">
                          Harga Resmi Aiyselle
                        </span>
                        <span className="font-fun font-bold text-2xl sm:text-3xl text-[#FF6B95] block mt-0.5">
                          Rp {item.price.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[10px] text-[#2D6A4F] font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 inline-block mt-1">
                          Hemat s/d 75% vs Langganan Mandiri
                        </span>
                      </div>

                      {/* Meticulous Package Feature Checklist */}
                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                          Benefit &amp; Ketentuan:
                        </span>
                        <ul className="space-y-1 text-slate-600 font-semibold text-[11px]">
                          {features.slice(0, 4).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-1.5 leading-snug">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#4E7C59] shrink-0 mt-0.5" />
                              <span className="text-slate-700">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Bottom CTA */}
                    <div className="pt-3.5 border-t border-slate-100 mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-[#2D6A4F] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4E7C59] animate-pulse" />
                          <span>Ready Stock</span>
                        </span>
                        <span className="text-slate-400 font-medium">Auto-Verify QRIS</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(item.variantName, item.duration)}
                          title="Tambah ke Keranjang"
                          className={`py-2.5 px-3 rounded-2xl border-2 border-[#1E293B] text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all shrink-0 ${
                            addedKey === `${item.variantName}::${item.duration}`
                              ? 'bg-[#4E7C59] text-white'
                              : 'bg-pink-50 hover:bg-pink-100 text-[#FF6B95]'
                          }`}
                        >
                          {addedKey === `${item.variantName}::${item.duration}` ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Masuk</span>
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
                          onClick={() => openCheckout(product, item.variantName, item.duration)}
                          className="neo-btn-primary flex-1 py-2.5 text-xs sm:text-sm font-fun font-bold shadow-[2.5px_2.5px_0px_#4E7C59] hover:shadow-[3.5px_3.5px_0px_#4E7C59] active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Zap className="w-4 h-4 fill-white" />
                          <span>Beli Sekarang</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 7. BOTTOM PAYMENT NOTICE BANNER */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-pink-50/70 via-[#FCFAF7] to-emerald-50/70 border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] text-center space-y-2">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-black text-[#0F172A]">
          <span>💳 Metode Pembayaran Resmi:</span>
          <span className="px-2.5 py-1 rounded-xl bg-pink-50 text-[#BE123C] border border-pink-300">
            QRIS Aiyselle Store
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-blue-50 text-[#0284C7] border border-blue-300">
            DANA: 081368819354 (an. Cisa Lxx Vxx)
          </span>
        </div>
        <p className="text-xs text-slate-600 font-medium max-w-xl mx-auto leading-relaxed">
          Transfer manual via QRIS Aiyselle Store atau DANA, lalu kirim screenshot bukti transfer ke WhatsApp Admin. Data akun akan langsung dikirimkan oleh admin via WhatsApp dalam 5–10 menit ♡
        </p>
      </div>
    </div>
  );
}

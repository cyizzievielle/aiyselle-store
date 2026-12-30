'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import ProductCard from './ProductCard';
import AppDetailView from './AppDetailView';
import InfoNoticeModal from './InfoNoticeModal';
import QuizModal from './QuizModal';
import PricelistModal from './PricelistModal';
import AppLogo from '@/components/ui/AppLogo';
import { ScrollProgressBar, ScrollReveal, Tilt3D, CountUp, GsapHero3D } from '@/components/ui/MotionEffects';
import {
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  CreditCard,
  HelpCircle,
  Flame,
  Award,
  SlidersHorizontal,
  RotateCcw,
  MessageCircle,
  Heart,
  CheckCircle2,
  ThumbsUp,
  FileText,
  Star,
  Gamepad2,
  Gem,
  ShoppingBag,
  Film,
  Music,
  Bot,
  Wand2,
  Smartphone,
  Trophy,
  Clock,
  Target,
  Globe,
} from 'lucide-react';
import {
  StrawberryIcon,
  SparkleIcon,
  RibbonHeartIcon,
  MatchaLeafIcon,
  CrownBadgeIcon,
  MedalRankBadge,
  TelegramCustomIcon,
} from '@/components/ui/CustomIcons';

const CATEGORIES = [
  { id: 'Semua', label: 'Semua Produk', icon: 'strawberry' },
  { id: 'Streaming', label: 'Streaming & Film', icon: 'film' },
  { id: 'Musik', label: 'Musik & Podcast', icon: 'music' },
  { id: 'AI & Belajar', label: 'AI & Edukasi', icon: 'bot' },
  { id: 'Editing', label: 'Desain & Editing', icon: 'wand' },
  { id: 'Website', label: 'Katalog Website', icon: 'globe' },
  { id: 'Tools & Lain', label: 'Tools & Utility', icon: 'phone' },
];

const BUDGET_RANGES = [
  { id: 'all', label: 'Semua Harga', max: Infinity, min: 0 },
  { id: 'under-10k', label: 'Di bawah 10rb', max: 10000, min: 0 },
  { id: '10k-25k', label: '10rb – 25rb', max: 25000, min: 10000 },
  { id: '25k-50k', label: '25rb – 50rb', max: 50000, min: 25000 },
  { id: 'above-50k', label: 'Di atas 50rb', max: Infinity, min: 50000 },
];

const maskBuyerName = (rawName: string): string => {
  const trimmed = rawName.trim();
  if (!trimmed) return 'Cu***';
  return trimmed
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => (part.length <= 2 ? `${part[0]}*` : `${part.slice(0, 2)}***`))
    .join(' ');
};

export default function StorefrontView({ initialCategory }: { initialCategory?: string } = {}) {
  const {
    products,
    orders,
    testimonials,
    openCheckout,
    detailProduct,
    openAppDetail,
    closeAppDetail,
    setViewMode,
  } = useAppStore();

  // Top Buyers Leaderboard computed from non-refunded orders
  const topBuyers = useMemo(() => {
    const map = new Map<string, { name: string; count: number; totalSpend: number; lastProduct: string }>();
    orders.forEach((o) => {
      if (o.status === 'refunded') return;
      const key = (o.customerWa || o.customerName).replace(/\D/g, '').slice(-9) || o.customerName.toLowerCase();
      const prev = map.get(key);
      if (prev) {
        prev.count += 1;
        prev.totalSpend += Number(o.amount) || 0;
      } else {
        map.set(key, {
          name: o.customerName,
          count: 1,
          totalSpend: Number(o.amount) || 0,
          lastProduct: o.product,
        });
      }
    });
    return Array.from(map.values())
      .sort((a, b) => b.totalSpend - a.totalSpend || b.count - a.count)
      .slice(0, 5);
  }, [orders]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'Semua');

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      setTimeout(() => {
        document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [initialCategory]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'name'>('popular');
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [pricelistModalOpen, setPricelistModalOpen] = useState(false);
  const [comingSoonHub, setComingSoonHub] = useState<'robux' | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(400, window.scrollY || 0));
        rafId = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Filter & sort logic (App Premium only — Discord Need has its own dedicated hub & view)
  const discordProduct = useMemo(
    () => products.find((p) => p.id === 'discord'),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (p.id === 'discord') return false;

        // Category filter
        const matchCat =
          selectedCategory === 'Semua' || p.category === selectedCategory;

        // Search query
        const q = searchQuery.toLowerCase().trim();
        const matchSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);

        // Budget filter
        const budgetObj = BUDGET_RANGES.find((b) => b.id === selectedBudget);
        const matchBudget =
          !budgetObj ||
          (p.startingPrice >= budgetObj.min && p.startingPrice <= budgetObj.max);

        return matchCat && matchSearch && matchBudget;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.startingPrice - b.startingPrice;
        if (sortBy === 'price-desc') return b.startingPrice - a.startingPrice;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0; // Default order
      });
  }, [products, selectedCategory, searchQuery, selectedBudget, sortBy]);

  // Top 4 Spotlight Bestsellers
  const topBestsellers = [
    { rank: '1', product: products.find((p) => p.id === 'netflix') || products[0], medal: '🥇', tag: 'Paling Laris' },
    { rank: '2', product: products.find((p) => p.id === 'canva') || products[6], medal: '🥈', tag: 'Favorit Mahasiswa' },
    { rank: '3', product: products.find((p) => p.id === 'spotify') || products[7], medal: '🥉', tag: 'Best Audio' },
    { rank: '4', product: products.find((p) => p.id === 'chatgpt') || products[14], medal: '⭐', tag: 'AI Paling Diburu' },
  ];

  // If an app is selected for detail view, render the dedicated AppDetailView!
  if (detailProduct) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 pb-20">
        <AppDetailView product={detailProduct} onBack={closeAppDetail} />
      </div>
    );
  }

  return (
    <>
    <div className="space-y-4 sm:space-y-8 pb-16 sm:pb-20 animate-fade-up">
      <ScrollProgressBar />

      {/* SECTION 1: KIDCORE PASTEL HERO + OFFICIAL BANNER */}
      <GsapHero3D>
      <section className="relative overflow-hidden rounded-[28px] border-2 border-[#1E293B] dark:border-slate-700 shadow-[5px_5px_0px_#1E293B] bg-gradient-to-br from-[#FFF1F5] via-[#FFFDF7] to-[#FEF9C3]/70 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-4 sm:p-6 lg:p-7">
        {/* Soft Kidcore Pastel Blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-sky-200/35 blur-3xl pointer-events-none -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-yellow-200/35 blur-3xl pointer-events-none -ml-16 -mb-16" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
          {/* Left: Punchy Headline & CTA */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-3">
            {/* Kidcore Sticker Status Pill */}
            <div className="gsap-hero-stagger inline-flex flex-wrap items-center justify-center lg:justify-start gap-1.5 text-[10.5px] font-black">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FEF08A] text-[#0F172A] border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                ⭐ Toko Resmi
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#BBF7D0] text-[#0F172A] border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                🛡️ Garansi 100%
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#BAE6FD] text-[#0F172A] border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B]">
                ⏰ 08.00–23.00
              </span>
            </div>

            {/* Main Title */}
            <h1 className="gsap-hero-stagger font-fun font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-[#0F172A] dark:text-white tracking-tight leading-snug">
              Jajan Akun Gemes,{' '}
              <span className="text-[#FF6B95]">Full Garansi Manis</span>{' '}
              Mulai <span className="text-[#74B483]">1k Aja ♡</span>
            </h1>

            <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 max-w-md">
              Streaming, Musik, Editing, AI &amp; Discord. Proses kilat 5–10 mnt!
            </p>

            {/* Compact Trust Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[10.5px] sm:text-xs font-black text-[#0F172A] dark:text-slate-200">
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-800 border-2 border-[#1E293B] shadow-[1.5px_1.5px_0px_#FF6B95] inline-flex items-center gap-1">
                <Zap className="w-3 h-3 text-[#FF6B95] fill-[#FF6B95]" />
                <CountUp target={1240} suffix="+" /> Order
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-800 border-2 border-[#1E293B] shadow-[1.5px_1.5px_0px_#FACC15] inline-flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
                <CountUp target={4.9} decimals={1} suffix="/5" /> Rating
              </span>
            </div>

            {/* Clean Primary Action Buttons */}
            <div className="gsap-hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white text-xs sm:text-sm font-fun font-bold border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer transition-all"
              >
                <Flame className="w-4 h-4 fill-white" />
                <span>Lihat Katalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setPricelistModalOpen(true)}
                className="px-4 py-2.5 rounded-2xl bg-[#FEF08A] hover:bg-[#fde047] border-2 border-[#1E293B] text-[#0F172A] text-xs sm:text-sm font-fun font-bold shadow-[3px_3px_0px_#1E293B] hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Zap className="w-4 h-4 text-[#0F172A]" />
                <span>Pricelist</span>
              </button>

              <button
                type="button"
                onClick={() => setQuizModalOpen(true)}
                className="px-3.5 py-2.5 rounded-2xl bg-[#BAE6FD] hover:bg-[#7dd3fc] border-2 border-[#1E293B] text-[#0F172A] text-xs font-fun font-bold shadow-[3px_3px_0px_#1E293B] hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kuis Paket</span>
              </button>
            </div>
          </div>

          {/* Right: Official Brand Visual Banner Card */}
          <div className="lg:col-span-5">
            <Tilt3D maxTilt={4} className="rounded-2xl">
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] bg-[#FFF5F8]">
                <img
                  src="/images/aiyselle-banner.jpg"
                  alt="Aiyselle Store — @fairyiellea"
                  className="w-full h-auto block"
                />
              </div>
            </Tilt3D>
          </div>
        </div>
      </section>
      </GsapHero3D>

      {/* SECTION 1B: 4 STORE HUBS (APP PREMIUM, DISCORD NEED, ROBUX, TOP UP) */}
      <section className="space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {/* 1. App Premium */}
          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => {
              setComingSoonHub(null);
              document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-pink-50 via-white to-emerald-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF6B95] to-[#74B483] text-white border border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                35 Apps Ready
              </span>
            </div>
            <h3 className="font-fun font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#FF6B95] transition-colors">
              App Premium
            </h3>
            <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
              Netflix, Spotify, Canva, ChatGPT, dll.
            </p>
          </motion.button>

          {/* 2. Discord Need */}
          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => {
              if (discordProduct) openAppDetail(discordProduct);
            }}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-pink-100/90 via-[#FFFDF9] to-emerald-100/90 text-[#0F172A] border-2 border-[#1E293B] shadow-[3px_3px_0px_#FF6B95] transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-9 h-9 rounded-xl bg-[#5865F2] border border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center p-1.5">
                <img src="/images/apps/discord.svg" alt="Discord" className="w-full h-full object-contain" />
              </span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300">
                Nitro &amp; Boost
              </span>
            </div>
            <h3 className="font-fun font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#FF6B95] transition-colors flex items-center gap-1.5">
              <span>Discord Need</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </h3>
            <p className="text-[11px] text-slate-600 font-medium line-clamp-1">
              Nitro Vilog, Server Boost, Shop Deco
            </p>
          </motion.button>

          {/* 3. Katalog Website */}
          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => {
              setComingSoonHub(null);
              setSelectedCategory('Website');
              document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-[#FEF08A]/70 via-[#FFFDF9] to-[#BAE6FD]/60 text-[#0F172A] border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-9 h-9 rounded-xl bg-[#74B483] text-white border border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FEF08A] text-[#0F172A] border border-[#1E293B]">
                Start 90k
              </span>
            </div>
            <h3 className="font-fun font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#FF6B95] transition-colors flex items-center gap-1.5">
              <span>Katalog Website</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </h3>
            <p className="text-[11px] text-slate-600 font-medium line-clamp-1">
              Webstore, Birthday, Undangan &amp; Custom
            </p>
          </motion.button>

          {/* 4. Robux Coming Soon */}
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => setComingSoonHub((prev) => (prev === 'robux' ? null : 'robux'))}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 hover:border-amber-400 transition-colors cursor-pointer relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 border border-amber-300 flex items-center justify-center">
                <Gamepad2 className="w-4 h-4" />
              </span>
              <span className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 uppercase">
                Coming Soon
              </span>
            </div>
            <h3 className="font-fun font-bold text-sm sm:text-base text-slate-700">
              Robux Murah
            </h3>
            <p className="text-[11px] text-slate-400 font-medium line-clamp-1">
              Gamepass &amp; Via Login • Segera Hadir
            </p>
          </motion.button>
        </div>

        {comingSoonHub === 'robux' && (
          <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs animate-in fade-in duration-200">
            <div className="font-semibold text-amber-900 flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Layanan Robux Rate Murah (Gamepass &amp; Via Login) sedang disiapkan dan segera dibuka di Aiyselle Store!</span>
            </div>
            <button
              type="button"
              onClick={() => setComingSoonHub(null)}
              className="text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline self-end sm:self-auto cursor-pointer shrink-0"
            >
              Tutup ✕
            </button>
          </div>
        )}
      </section>

      {/* SECTION 2: SEARCH, CATEGORY TABS, INLINE BUDGET & SORT */}
      <section id="katalog-produk" className="space-y-3 scroll-mt-24">
        {/* Search Input */}
        <div className="relative w-full flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="cari app fav kamu custie... (netflix, spotify, canva, website)"
            style={{ paddingLeft: '2.5rem', paddingRight: '2.25rem' }}
            className="w-full py-2.5 rounded-2xl border-2 border-[#1E293B] bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white shadow-[2.5px_2.5px_0px_#1E293B] outline-none focus:border-[#FF6B95]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center cursor-pointer z-10"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count =
                cat.id === 'Semua'
                  ? products.length
                  : products.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-black transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${isSelected
                    ? 'bg-[#FF6B95] text-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B]'
                    : 'bg-white text-[#0F172A] border-2 border-[#1E293B] hover:bg-slate-50 shadow-[2px_2px_0px_#1E293B]'
                    }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {cat.icon === 'strawberry' && <StrawberryIcon className="w-3.5 h-3.5" />}
                    {cat.icon === 'film' && <Film className="w-3.5 h-3.5" />}
                    {cat.icon === 'music' && <Music className="w-3.5 h-3.5" />}
                    {cat.icon === 'bot' && <Bot className="w-3.5 h-3.5" />}
                    {cat.icon === 'wand' && <Wand2 className="w-3.5 h-3.5" />}
                    {cat.icon === 'globe' && <Globe className="w-3.5 h-3.5" />}
                    {cat.icon === 'phone' && <Smartphone className="w-3.5 h-3.5" />}
                    <span>{cat.label}</span>
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <span className="text-xs font-bold text-slate-500">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-bold py-1.5 px-3 rounded-xl border-2 border-[#1E293B] bg-white shadow-[2px_2px_0px_#1E293B] outline-none"
            >
              <option value="popular">Paling Populer</option>
              <option value="price-asc">Harga Termurah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="name">Nama A–Z</option>
            </select>
          </div>
        </div>

        {/* Compact Inline Budget Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-[11px] font-black text-slate-500 shrink-0 mr-1">Budget:</span>
          {BUDGET_RANGES.map((b) => {
            const isSelected = selectedBudget === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBudget(b.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-black transition-all cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#1E293B] text-white border border-[#1E293B]'
                    : 'bg-white text-slate-600 border border-slate-300 hover:border-[#FF6B95]'
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>

        {selectedCategory === 'Website' && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-50 via-white to-emerald-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#FF6B95] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="font-fun font-bold text-sm text-[#0F172A]">
                🎀 Mau Pesan Custom Website Store?
              </p>
              <p className="text-xs text-slate-600 font-medium">
                Isi form data toko, warna, produk, metode bayar &amp; domain kamu langsung di sini!
              </p>
            </div>
            <Link
              href="/order-website"
              className="px-4 py-2 rounded-xl bg-[#FF6B95] hover:bg-[#ff5583] text-white text-xs font-fun font-bold border-2 border-[#1E293B] shadow-[2px_2px_0px_#74B483] inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Isi Form Order Website</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </section>

      {/* SECTION 5: CATALOG PRODUCT GRID (RAK AKUN DIGITAL) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs sm:text-sm font-black text-[#0F172A]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-pink-100 border border-[#1E293B] flex items-center justify-center">
              <StrawberryIcon className="w-3.5 h-3.5" />
            </span>
            <span>RAK AKUN DIGITAL :</span>
            <span className="text-[#FF6B95]">
              {filteredProducts.length} akun ready stock
            </span>
          </div>

          {(searchQuery || selectedCategory !== 'Semua' || selectedBudget !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
                setSelectedBudget('all');
              }}
              className="text-xs text-[#0284C7] hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Semua Filter</span>
            </button>
          )}
        </div>

        {/* Product Cards Grid (compact 2 cols mobile, 3 tablet, 5 desktop) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {filteredProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delayMs={(idx % 5) * 40} className="h-full">
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="neo-card p-12 text-center space-y-3 bg-white">
            <div className="text-4xl">🥺</div>
            <h4 className="font-fun font-bold text-lg text-[#0F172A]">
              Ups, Akun Tidak Ditemukan
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Tidak ada produk yang cocok dengan pencarian &quot;{searchQuery}&quot; pada filter ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
                setSelectedBudget('all');
              }}
              className="neo-btn-primary text-xs py-2 px-5"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        )}
      </section>

      {/* SECTION 4: COMPACT CARA ORDER & PEMBAYARAN */}
      <section className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#74B483] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-fun font-bold text-sm sm:text-base text-[#0F172A]">
            ✨ Cara Order Singkat &amp; Pembayaran
          </h3>
          <button
            type="button"
            onClick={() => setNoticeModalOpen(true)}
            className="px-3 py-1 rounded-full bg-[#FEF08A] hover:bg-[#fde047] border border-[#1E293B] text-[11px] font-black text-[#0F172A] cursor-pointer"
          >
            S&amp;K Garansi
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold">
          <div className="p-2.5 rounded-2xl bg-pink-50/70 border border-pink-200">
            <span className="text-[#FF6B95] block">1. Pilih Produk</span>
            <span className="text-slate-600 font-semibold">Klik paket &amp; durasi</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-yellow-50/70 border border-yellow-200">
            <span className="text-amber-700 block">2. Isi Data</span>
            <span className="text-slate-600 font-semibold">Nama &amp; No. WhatsApp</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <span className="text-[#4E8C5E] block">3. Bayar QRIS/DANA</span>
            <span className="text-slate-600 font-semibold">Upload bukti / kirim WA</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-sky-50/70 border border-sky-200">
            <span className="text-sky-700 block">4. Akun Dikirim</span>
            <span className="text-slate-600 font-semibold">Proses kilat 5–10 mnt</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10.5px] font-black text-[#0F172A]">
          <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-300">
            💳 QRIS Aiyselle Store
          </span>
          <span className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200">
            💙 DANA: 081368819354 (Cisa Lxx Vxx)
          </span>
        </div>
      </section>

      {/* SECTION 5: LIVE CUSTIE REVIEWS TICKER */}
      <ScrollReveal delayMs={80}>
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-7 h-7 rounded-xl bg-pink-100 border border-[#1E293B] flex items-center justify-center shadow-[1.5px_1.5px_0px_#74B483]">
              <RibbonHeartIcon className="w-4 h-4" />
            </span>
            <span className="font-fun font-bold text-lg text-[#0F172A]">
              Kata Custie Aiyselle&apos;s Store
            </span>
            <span className="text-xs text-slate-500 font-bold">
              • {testimonials.length} Real Testimoni
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="/testimoni"
              className="px-3.5 py-1.5 rounded-full bg-[#74B483] hover:bg-[#5FA06F] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <span>Lihat Semua (/testimoni)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setViewMode('history')}
              className="px-3.5 py-1.5 rounded-full bg-pink-100 hover:bg-pink-200 text-[#E11D48] border border-pink-300 text-xs font-black cursor-pointer transition-colors inline-flex items-center gap-1.5"
            >
              <Star className="w-3.5 h-3.5 text-[#E11D48] fill-[#FF6B95]" />
              <span>Sudah Order? Tulis Testimoni</span>
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2">
          {testimonials.slice(0, 16).map((rev) => (
            <div
              key={rev.id}
              className="min-w-[260px] max-w-[280px] shrink-0 snap-start p-3.5 rounded-2xl bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] space-y-1.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-[#0F172A] truncate">{rev.customerName}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] shrink-0">
                    {rev.product}
                  </span>
                </div>
                <div className="text-[11px] text-amber-500 font-black tracking-wide">
                  {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Telegram Proofs Channel Banner */}
        <div className="p-4 rounded-3xl bg-gradient-to-r from-sky-50 via-white to-pink-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0088cc] border border-[#1E293B] text-white flex items-center justify-center shadow-xs shrink-0">
              <TelegramCustomIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-fun font-bold text-sm text-[#0F172A]">
                  Channel Bukti &amp; Testimoni Transaksi Aiyselle
                </h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  Verified ✓
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Cek ratusan bukti screenshot transaksi &amp; kepuasan custie di: <span className="font-mono font-bold text-[#0088cc]">t.me/aiyselleproofs</span>
              </p>
            </div>
          </div>

          <a
            href="https://t.me/aiyselleproofs"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn bg-[#0088cc] hover:bg-[#0077b5] text-white py-2 px-4 text-xs font-black shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 shrink-0"
          >
            <span>Kunjungi t.me/aiyselleproofs ↗</span>
          </a>
        </div>
      </section>
      </ScrollReveal>

      </div>

      {/* FLOATING WHATSAPP CUSTOMER CARE WIDGET */}
      <a
        href="https://wa.me/6285175312601"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-30 flex items-center gap-2.5 p-2 sm:pr-4 rounded-full bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#74B483] hover:scale-105 transition-transform group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-[#74B483] border-2 border-[#1E293B] flex items-center justify-center text-white text-base shadow-xs shrink-0 group-hover:rotate-6 transition-transform">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <div className="hidden sm:block text-left pr-1">
          <span className="text-[11px] font-black text-slate-800 block leading-tight">
            Ada kendala?
          </span>
          <span className="text-[10px] font-extrabold text-[#FF6B95] block -mt-0.5">
            WA: 0851-7531-2601
          </span>
        </div>
      </a>

      {/* Modals (rendered outside animate-fade-up so position:fixed anchors to viewport) */}
      <InfoNoticeModal
        isOpen={noticeModalOpen}
        onClose={() => setNoticeModalOpen(false)}
      />
      <QuizModal
        isOpen={quizModalOpen}
        onClose={() => setQuizModalOpen(false)}
      />
      <PricelistModal
        isOpen={pricelistModalOpen}
        onClose={() => setPricelistModalOpen(false)}
      />
    </>
  );
}

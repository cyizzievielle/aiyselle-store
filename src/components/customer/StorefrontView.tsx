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
  const [comingSoonHub, setComingSoonHub] = useState<'robux' | 'topup' | null>(null);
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
    <div className="space-y-4 sm:space-y-8 pb-16 sm:pb-20 animate-fade-up">
      <ScrollProgressBar />

      {/* OFFICIAL AIYSELLE STORE VISUAL BANNER (FULL 16:9 UNCROPPED) */}
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B] bg-[#FFF5F8]">
          <img
            src="/images/aiyselle-banner.jpg"
            alt="Aiyselle Store — @fairyiellea"
            className="w-full h-auto block"
          />
        </div>
      </div>

      {/* SECTION 1: HERO BANNER (PINK & GREEN PASTEL PALETTE) */}
      <GsapHero3D>
      <section className="relative overflow-hidden rounded-2xl sm:rounded-[28px] border-[2px] border-[#1E293B] shadow-[4px_4px_0px_#1E293B] bg-gradient-to-br from-pink-100/90 via-[#FCFAF7] to-emerald-100/80 px-4 py-4 sm:px-8 sm:py-6">
        {/* Floating Pastel Bubbles & Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-pink-300/35 blur-3xl pointer-events-none -mr-16 -mt-16 animate-blob" />
        <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-emerald-300/35 blur-3xl pointer-events-none -ml-16 -mb-16 animate-blob" />

        {/* Interactive Floating App Shortcut Icons with GSAP 3D Float & Scroll Parallax */}
        {[
          { id: 'netflix', pos: 'top-4 left-5', depth: 0.06, rot: -0.02 },
          { id: 'spotify', pos: 'bottom-4 left-8', depth: -0.05, rot: 0.02 },
          { id: 'canva', pos: 'top-4 right-5', depth: 0.06, rot: 0.02 },
          { id: 'chatgpt', pos: 'bottom-4 right-8', depth: -0.05, rot: -0.02 },
        ].map((item) => {
          const prod = products.find((p) => p.id === item.id);
          if (!prod) return null;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openAppDetail(prod)}
              title={`Lihat paket ${prod.name}`}
              style={{
                transform: `translate3d(0, ${(scrollY * item.depth).toFixed(1)}px, 0) rotate(${(
                  scrollY * item.rot
                ).toFixed(1)}deg)`,
              }}
              className={`gsap-float-icon hidden md:flex absolute ${item.pos} z-10 p-1 rounded-2xl bg-white/90 border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] hover:scale-110 active:scale-95 transition-transform cursor-pointer`}
            >
              <AppLogo product={prod} className="w-8 h-8 rounded-xl shadow-none border-0" />
            </button>
          );
        })}

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-2.5 sm:gap-3.5">
          {/* Mascot Status Pill - Pink & Green Palette */}
          <div className="gsap-hero-stagger flex justify-center w-full">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-3 py-1 rounded-full bg-white border-2 border-[#1E293B] shadow-[2px_2px_0px_#4E7C59] text-[10px] sm:text-[11px] font-black text-[#0F172A] select-none">
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B95]" />
                <span className="text-[#FF6B95]">Toko Resmi</span>
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4E7C59]" />
                <span className="text-[#4E7C59]">Garansi Replace 100%</span>
              </span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-700 font-extrabold">08.00–23.00 WIB</span>
              </span>
            </div>
          </div>

          {/* Main Title with Pink & Green Highlights */}
          <h1 className="gsap-hero-stagger font-fun font-bold text-xl sm:text-3xl lg:text-[2.25rem] text-[#0F172A] tracking-tight leading-snug max-w-2xl mx-auto">
            Jajan Akun Digital,{' '}
            <span className="text-[#FF6B95] underline decoration-wavy decoration-pink-300 decoration-2">
              Full Garansi Replace
            </span>{' '}
            Mulai{' '}
            <span className="text-[#4E7C59] underline decoration-wavy decoration-emerald-300 decoration-2">
              1k Saja!
            </span>
          </h1>

          <p className="text-xs sm:text-sm font-semibold text-slate-600 max-w-xl mx-auto leading-relaxed">
            buat custie yang mau streaming film bioskop, dengerin lagu no ads, edit no watermark,
            sampe AI coding tercanggih. proses gercep 5–10 mnt &amp; garansi replace 100%!
          </p>

          {/* Live Social Proof Micro-Strip with Animated CountUp */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 text-[10px] sm:text-xs font-extrabold text-slate-700">
            <span className="px-2.5 py-0.5 rounded-full bg-white/85 border border-pink-200 shadow-xs inline-flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#FF6B95] fill-[#FF6B95]" />
              <CountUp target={1240} suffix="+" /> Order Custie
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/85 border border-amber-200 shadow-xs inline-flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
              <CountUp target={4.9} decimals={1} suffix="/5" /> Rating Custie
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/85 border border-emerald-200 shadow-xs inline-flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#4E7C59]" />
              <span>gercep 5–10 mnt</span>
            </span>
          </div>

          {/* Interactive Universal Search Input */}
          <div className="max-w-xl w-full mx-auto pt-0.5">
            <div className="relative w-full flex items-center">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="cari app fav kamu custie... cth: netflix, spotify, canva, nitro..."
                style={{ paddingLeft: '3rem', paddingRight: '2.5rem' }}
                className="neo-input text-xs sm:text-sm py-2.5 sm:py-3 w-full bg-white/95 shadow-[3px_3px_0px_#1E293B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-700 flex items-center justify-center cursor-pointer z-10"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Keyword Suggestion Tags: Alternating Pink & Green */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
              <span className="text-[11px] font-black text-slate-500">Paling dicari:</span>
              {[
                { tag: 'Netflix 4K', q: 'Netflix', color: 'hover:border-[#FF6B95] hover:bg-pink-50' },
                { tag: 'Canva 1k', q: 'Canva', color: 'hover:border-[#4E7C59] hover:bg-emerald-50' },
                { tag: 'Spotify 25k', q: 'Spotify', color: 'hover:border-[#4E7C59] hover:bg-emerald-50' },
                { tag: 'ChatGPT Plus', q: 'ChatGPT', color: 'hover:border-[#FF6B95] hover:bg-pink-50' },
                { tag: 'Disney+ 5k', q: 'Disney', color: 'hover:border-[#FF6B95] hover:bg-pink-50' },
                { tag: 'CapCut Pro', q: 'CapCut', color: 'hover:border-[#4E7C59] hover:bg-emerald-50' },
              ].map((item) => (
                <button
                  key={item.tag}
                  type="button"
                  onClick={() => setSearchQuery(item.q)}
                  className={`px-2.5 py-0.5 rounded-full bg-white/90 border border-slate-300 ${item.color} text-[11px] font-bold text-[#0F172A] transition-all cursor-pointer shadow-xs`}
                >
                  {item.tag}
                </button>
              ))}
            </div>
          </div>

          {/* Clean Primary Action Buttons (Simplified, Less Clutter) */}
          <div className="gsap-hero-stagger flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="neo-btn-primary py-2.5 px-5 text-xs sm:text-sm font-fun font-bold flex items-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4 fill-white" />
              <span>gass jelajahi katalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setPricelistModalOpen(true)}
              className="neo-btn py-2.5 px-4 text-xs sm:text-sm font-fun font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#4E7C59]" />
              <span>Menu Pricelist</span>
            </button>

            <button
              type="button"
              onClick={() => setQuizModalOpen(true)}
              className="neo-pill-tag py-2 px-3.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-900"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B95]" />
              <span>Kuis Paket</span>
            </button>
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
              <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] text-white border border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center">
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

          {/* 3. Robux Coming Soon */}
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

          {/* 4. Top Up Game Coming Soon */}
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => setComingSoonHub((prev) => (prev === 'topup' ? null : 'topup'))}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 hover:border-pink-400 transition-colors cursor-pointer relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-9 h-9 rounded-xl bg-pink-100 text-[#FF6B95] border border-pink-300 flex items-center justify-center">
                <Gem className="w-4 h-4" />
              </span>
              <span className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-pink-100 text-[#FF6B95] border border-pink-300 uppercase">
                Coming Soon
              </span>
            </div>
            <h3 className="font-fun font-bold text-sm sm:text-base text-slate-700">
              Top Up Game
            </h3>
            <p className="text-[11px] text-slate-400 font-medium line-clamp-1">
              MLBB, Valorant, Genshin, FF • Segera Hadir
            </p>
          </motion.button>
        </div>

        {comingSoonHub && (
          <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs animate-in fade-in duration-200">
            <div className="font-semibold text-amber-900 flex items-center gap-2">
              {comingSoonHub === 'robux' ? (
                <>
                  <Gamepad2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Layanan Robux Rate Murah (Gamepass &amp; Via Login) sedang disiapkan dan segera dibuka di Aiyselle Store!</span>
                </>
              ) : (
                <>
                  <Gem className="w-4 h-4 text-[#FF6B95] shrink-0" />
                  <span>Layanan Top Up All Game (MLBB, Valorant, Genshin, Free Fire, dll.) segera hadir dengan proses kilat!</span>
                </>
              )}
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

      {/* SECTION 2: INTERACTIVE BUDGET FILTER & SMART FINDER WIDGET */}
      <ScrollReveal>
      <section className="p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border-[2.5px] border-[#1E293B] shadow-[3px_3px_0px_#1E293B] sm:shadow-[4px_4px_0px_#1E293B] space-y-2.5 sm:space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-pink-100 border border-[#1E293B] flex items-center justify-center shadow-[1.5px_1.5px_0px_#4E7C59]">
                <Target className="w-4 h-4 text-[#FF6B95]" />
              </span>
              <span className="text-sm sm:text-lg font-fun font-bold text-[#0F172A]">
                Filter Budget
              </span>
              <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 rounded-full bg-rose-100 text-[#FF6B95] font-black border border-rose-300">
                {filteredProducts.length} akun cocok
              </span>
            </div>
            <p className="hidden sm:block text-xs text-slate-500 font-medium">
              Pilih kisaran harga untuk menemukan paket akun yang paling pas dengan kantongmu
            </p>
          </div>

          <button
            type="button"
            onClick={() => setQuizModalOpen(true)}
            className="hidden sm:inline-flex neo-btn bg-amber-200 hover:bg-amber-300 text-xs py-2 px-4 shadow-[2px_2px_0px_#1E293B] shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Bingung Sharing / Private? Cek Kuis</span>
          </button>
        </div>

        {/* Budget Pills Selector */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 sm:gap-2 pt-0.5">
          {BUDGET_RANGES.map((b) => {
            const isSelected = selectedBudget === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBudget(b.id)}
                className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-black transition-all cursor-pointer shrink-0 ${isSelected
                  ? 'bg-[#1E293B] text-white border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#FF6B95]'
                  : 'bg-slate-50 text-slate-700 border-2 border-slate-200 hover:border-slate-400'
                  }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </section>
      </ScrollReveal>

      {/* SECTION 3: TOP 4 SPOTLIGHT BESTSELLERS (INTERACTIVE 3D TILT) */}
      <ScrollReveal delayMs={60}>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-[#FF6B95] text-white border border-[#1E293B] flex items-center justify-center shadow-[1.5px_1.5px_0px_#1E293B]">
              <Flame className="w-4 h-4 fill-white" />
            </span>
            <span className="font-fun font-bold text-lg sm:text-xl text-[#0F172A]">
              Top 4 Paling Diburu Custie
            </span>
            <span className="text-xs text-slate-500 font-semibold hidden sm:inline">
              • Tap akun buat langsung checkout
            </span>
          </div>

          <span className="text-xs font-black text-[#FF6B95] inline-flex items-center gap-1">
            <span>Diupdate Setiap Hari</span>
            <SparkleIcon className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {topBestsellers.map((item, bIdx) => (
            <Tilt3D key={item.product.id} maxTilt={6} className="rounded-[26px] h-full">
            <div
              onClick={() => openAppDetail(item.product)}
              className="neo-card p-4 flex flex-col justify-between bg-gradient-to-br from-white via-white to-pink-50/40 cursor-pointer group hover:border-[#FF6B95] transition-all h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <MedalRankBadge rank={bIdx + 1} />
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-100 text-[#FF6B95] border border-rose-300">
                    {item.tag}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <AppLogo
                    product={item.product}
                    className="w-10 h-10 rounded-2xl shadow-[2px_2px_0px_#1E293B] group-hover:scale-105 transition-transform"
                    textClassName="text-lg"
                  />
                  <div>
                    <h4 className="font-fun font-bold text-base text-[#0F172A] leading-tight">
                      {item.product.name}
                    </h4>
                    <span className="text-[11px] font-extrabold text-[#FF6B95]">
                      Mulai Rp {(item.product.startingPrice / 1000).toFixed(0)}rb
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-2 font-medium">
                  {item.product.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-slate-400 line-through">
                  Rp {item.product.originalPrice.toLocaleString('id-ID')}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openAppDetail(item.product);
                  }}
                  className="inline-flex items-center gap-1 bg-[#FF6B95] hover:bg-[#E11D48] text-white font-black text-[10px] py-1 px-2.5 rounded-xl border-1.5 border-[#1E293B] shadow-[2px_2px_0px_#4E7C59] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                  <span>Detail &amp; Paket</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>
            </Tilt3D>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* SECTION: HOW'S TO SHOP IN AIYSELLE STORE */}
      <ScrollReveal delayMs={80}>
      <section className="bg-gradient-to-br from-pink-50 via-white to-emerald-50 rounded-3xl border-3 border-[#1E293B] p-5 sm:p-6 shadow-[5px_5px_0px_#1E293B]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b-2 border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B95] text-white border-2 border-[#1E293B] text-[11px] font-black tracking-wider uppercase mb-1 shadow-[2px_2px_0px_#1E293B]">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>PANDUAN BELANJA</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight flex items-center gap-2">
              <span>How&apos;s to Shop in Aiyselle Store</span>
              <StrawberryIcon className="w-5 h-5 shrink-0" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Ikuti 5 langkah simpel ini biar transaksi kilat &amp; garansi akunmu tetap aman terjaga yaa ♡
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNoticeModalOpen(true)}
            className="px-4 py-2 bg-white text-[#0F172A] hover:bg-[#FFE5EC] border-2 border-[#1E293B] rounded-2xl text-xs font-black shadow-[3px_3px_0px_#1E293B] transition-transform active:translate-x-0.5 active:translate-y-0.5 cursor-pointer self-start sm:self-auto shrink-0 flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-[#FF6B95]" />
            <span>Baca Ketentuan Garansi</span>
          </button>
        </div>

        {/* 5 Steps Grid (Horizontal swipe on mobile, grid on desktop) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:overflow-visible sm:pb-0">
          {/* Step 1 */}
          <div className="min-w-[220px] sm:min-w-0 snap-start bg-white rounded-2xl border-2 border-[#1E293B] p-3.5 shadow-[3px_3px_0px_#1E293B] flex flex-col justify-between hover:-translate-y-0.5 transition-transform">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-8 h-8 rounded-xl bg-pink-100 border border-[#1E293B] flex items-center justify-center shadow-[1px_1px_0px_#1E293B]">
                  <StrawberryIcon className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-slate-700">Langkah 1</span>
              </div>
              <h4 className="font-black text-xs text-[#0F172A] mb-1">choose ur app + duration</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                pilih aplikasi &amp; durasi yang kamu mau, harga langsung kelihatan di web yaa ♡
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="min-w-[220px] sm:min-w-0 snap-start bg-white rounded-2xl border-2 border-[#1E293B] p-3.5 shadow-[3px_3px_0px_#1E293B] flex flex-col justify-between hover:-translate-y-0.5 transition-transform">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-8 h-8 rounded-xl bg-emerald-100 border border-[#1E293B] flex items-center justify-center shadow-[1px_1px_0px_#1E293B]">
                  <Smartphone className="w-4 h-4 text-[#4E7C59]" />
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800">Langkah 2</span>
              </div>
              <h4 className="font-black text-xs text-[#0F172A] mb-1">isi data device + lokasi</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                wajib diisi buat kebutuhan garansi &amp; bantu menghindari akun ke-logout admin
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="min-w-[220px] sm:min-w-0 snap-start bg-white rounded-2xl border-2 border-[#1E293B] p-3.5 shadow-[3px_3px_0px_#1E293B] flex flex-col justify-between hover:-translate-y-0.5 transition-transform">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-8 h-8 rounded-xl bg-amber-100 border border-[#1E293B] flex items-center justify-center shadow-[1px_1px_0px_#1E293B]">
                  <CreditCard className="w-4 h-4 text-amber-700" />
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800">Langkah 3</span>
              </div>
              <h4 className="font-black text-xs text-[#0F172A] mb-1">payment time!</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                transfer sesuai total → kirim bukti pembayaran ke WhatsApp Aiyselle Store yang tersedia di web
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="min-w-[220px] sm:min-w-0 snap-start bg-white rounded-2xl border-2 border-[#1E293B] p-3.5 shadow-[3px_3px_0px_#1E293B] flex flex-col justify-between hover:-translate-y-0.5 transition-transform">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-8 h-8 rounded-xl bg-purple-100 border border-[#1E293B] flex items-center justify-center shadow-[1px_1px_0px_#1E293B]">
                  <Clock className="w-4 h-4 text-purple-700" />
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-100 border border-purple-300 text-purple-800">Langkah 4</span>
              </div>
              <h4 className="font-black text-xs text-[#0F172A] mb-1">kindly wait 5–10 mins</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                pesanan biasanya diproses dalam 5–10 menit. kalau lewat dari itu belum ada kabar, boleh chat ulang yaa!
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="min-w-[220px] sm:min-w-0 snap-start bg-rose-50 rounded-2xl border-2 border-rose-300 p-3.5 shadow-[3px_3px_0px_#1E293B] flex flex-col justify-between hover:-translate-y-0.5 transition-transform sm:col-span-2 lg:col-span-1">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-8 h-8 rounded-xl bg-rose-200 border border-[#1E293B] flex items-center justify-center shadow-[1px_1px_0px_#1E293B]">
                  <RibbonHeartIcon className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-200 border border-rose-400 text-rose-900">Garansi ♡</span>
              </div>
              <h4 className="font-black text-xs text-[#E11D48] mb-1">ada kendala login?</h4>
              <p className="text-[11px] text-rose-900 leading-relaxed font-medium">
                jangan langsung panik atau claim penipu yaa, beberapa kendala memang bisa terjadi. chat Aiyselle Store baik-baik &amp; ikuti SNK supaya bisa dibantu / claim garansi ♡
              </p>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* SECTION 4: CATEGORY TABS & SORT CONTROLS */}
      <section id="katalog-produk" className="space-y-3 scroll-mt-24">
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

        {/* Product Cards Grid (2 columns compact on mobile, 4 on desktop, staggered scroll reveal) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {filteredProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delayMs={(idx % 4) * 55} className="h-full">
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

      {/* SECTION 6: PAYMENT METHODS BANNER */}
      <section className="p-6 rounded-3xl bg-gradient-to-r from-pink-100/90 via-[#FCFAF7] to-emerald-100/80 border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#1E293B] text-xs font-black text-[#0F172A] shadow-xs">
          <CreditCard className="w-3.5 h-3.5 text-[#FF6B95]" />
          <span>Metode Pembayaran Resmi</span>
        </div>
        <h3 className="font-fun font-bold text-xl sm:text-2xl text-[#0F172A]">
          Payment : QRIS Aiyselle Store &amp; DANA
        </h3>
        <p className="text-xs text-slate-600 font-semibold max-w-lg mx-auto">
          Mendukung Scan QRIS Aiyselle Store serta Transfer DANA (081368819354 an. Cisa Lxx Vxx).
          Setelah transfer, kirim bukti pembayaran tanpa crop/edit ke WhatsApp Admin untuk proses kilat 5–10 menit!
        </p>

        {/* Bank & E-Wallet Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {['QRIS Aiyselle Store', 'DANA : 081368819354 (an. Cisa Lxx Vxx)', 'Bukti ke WA (Tanpa Crop/Edit)', 'Akun Dikirim via WhatsApp'].map((method) => (
            <span
              key={method}
              className="px-3.5 py-1.5 rounded-full bg-white border-2 border-[#1E293B] text-[11px] font-black text-[#0F172A] shadow-[2px_2px_0px_#4E7C59]"
            >
              ✓ {method}
            </span>
          ))}
        </div>
      </section>

      {/* SECTION 6.5: LEADERBOARD PEMBELIAN (TOP BUYERS) */}
      <ScrollReveal delayMs={60}>
      <section className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-pink-50/70 border-[2.5px] border-[#1E293B] shadow-[4px_4px_0px_#1E293B] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-amber-100 border border-[#1E293B] flex items-center justify-center shadow-[1.5px_1.5px_0px_#FF6B95]">
                <CrownBadgeIcon className="w-4 h-4" />
              </span>
              <h2 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A]">
                Leaderboard Pembeli Terbaik
              </h2>
              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 inline-flex items-center gap-1">
                <span>Top Sultans</span>
                <SparkleIcon className="w-3 h-3" />
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Peringkat pelanggan paling aktif di Aiyselle Store (nama disensor sebagian demi privasi).
            </p>
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:overflow-visible sm:pb-0">
          {topBuyers.map((buyer, idx) => {
            return (
              <div
                key={`${buyer.name}-${idx}`}
                className={`min-w-[165px] sm:min-w-0 snap-start p-3.5 rounded-2xl border-2 border-[#1E293B] flex flex-col justify-between gap-2 ${idx === 0
                  ? 'bg-gradient-to-br from-amber-100/80 to-white shadow-[3px_3px_0px_#FF6B95]'
                  : 'bg-white shadow-[2.5px_2.5px_0px_#4E7C59]'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <MedalRankBadge rank={idx + 1} />
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] border border-emerald-200">
                    {buyer.count}x Order
                  </span>
                </div>

                <div>
                  <p className="font-fun font-bold text-sm text-[#0F172A] truncate">
                    {maskBuyerName(buyer.name)}
                  </p>
                  <p className="text-[11px] font-extrabold text-[#FF6B95]">
                    Rp {buyer.totalSpend.toLocaleString('id-ID')}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">
                    Favorit: {buyer.lastProduct}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      </ScrollReveal>

      {/* SECTION 7: LIVE CUSTIE REVIEWS TICKER */}
      <ScrollReveal delayMs={80}>
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-7 h-7 rounded-xl bg-pink-100 border border-[#1E293B] flex items-center justify-center shadow-[1.5px_1.5px_0px_#4E7C59]">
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
              className="px-3.5 py-1.5 rounded-full bg-[#4E7C59] hover:bg-[#3d6946] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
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

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:pb-0">
          {testimonials.slice(0, 8).map((rev) => (
            <div
              key={rev.id}
              className="min-w-[250px] sm:min-w-0 snap-start p-3.5 rounded-2xl bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] space-y-1.5 flex flex-col justify-between"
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
        <div className="p-4 rounded-3xl bg-gradient-to-r from-sky-50 via-white to-pink-50 border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] flex flex-col sm:flex-row items-center justify-between gap-3">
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

      {/* FLOATING WHATSAPP CUSTOMER CARE WIDGET */}
      <a
        href="https://wa.me/6285175312601"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-30 flex items-center gap-2.5 p-2 sm:pr-4 rounded-full bg-white border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] hover:scale-105 transition-transform group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-[#4E7C59] border-2 border-[#1E293B] flex items-center justify-center text-white text-base shadow-xs shrink-0 group-hover:rotate-6 transition-transform">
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

      {/* Modals */}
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
    </div>
  );
}

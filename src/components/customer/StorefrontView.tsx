'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import ProductCard from './ProductCard';
import AppDetailView from './AppDetailView';
import InfoNoticeModal from './InfoNoticeModal';
import QuizModal from './QuizModal';
import PricelistModal from './PricelistModal';
import AppLogo from '@/components/ui/AppLogo';
import { ScrollProgressBar, ScrollReveal, Tilt3D, CountUp, GsapHero3D } from '@/components/ui/MotionEffects';
import { HubAssetIcon } from '@/components/ui/InteractiveAssets';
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
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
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
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [isReviewPaused, setIsReviewPaused] = useState(false);

  const featuredReviews = useMemo(() => testimonials.slice(0, 12), [testimonials]);

  useEffect(() => {
    if (isReviewPaused || featuredReviews.length <= 1) return;
    const timer = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % featuredReviews.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isReviewPaused, featuredReviews.length]);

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

  return (
    <>
    <div className="space-y-4 sm:space-y-8 pb-16 sm:pb-20 animate-fade-up">
      <ScrollProgressBar />

      {/* SECTION 1: COMPACT AESTHETIC AIYSELLE HERO */}
      <GsapHero3D>
      <section className="relative overflow-hidden rounded-3xl border border-pink-200/90 dark:border-slate-700 shadow-[0_10px_26px_rgba(255,107,149,0.10)] bg-gradient-to-br from-[#FFF1F5] via-white to-[#ECFDF5] dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-3 sm:p-5">
        {/* Soft Ambient Orbs */}
        <div className="absolute -top-12 -left-10 w-36 h-36 rounded-full bg-pink-200/35 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-14 -right-10 w-40 h-40 rounded-full bg-emerald-200/35 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 items-center">
          {/* Left: Compact Branded Header & Actions */}
          <div className="lg:col-span-7 flex flex-col items-stretch sm:items-start gap-2 sm:gap-2.5">
            {/* Single-line Trust Badges */}
            <div className="gsap-hero-stagger flex items-center justify-center sm:justify-start gap-1 overflow-x-auto no-scrollbar text-[9.5px] sm:text-[10.5px] font-bold">
              <span className="px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 border border-pink-200/80 dark:border-slate-700 inline-flex items-center gap-1 shrink-0">
                <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-500" />
                <span>08.00–23.00</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50/90 dark:bg-emerald-950/50 text-[#2D6A4F] dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 inline-flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#5CA984]" />
                <span>Garansi 100%</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-pink-50/90 dark:bg-pink-950/40 text-[#0F172A] dark:text-white border border-pink-200/80 dark:border-pink-800 inline-flex items-center gap-1 shrink-0">
                <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#FF6B95] fill-[#FF6B95]" />
                <CountUp target={1.5} decimals={1} suffix="k++ Proofs" /> • <CountUp target={4.9} decimals={1} suffix="★" />
              </span>
            </div>

            {/* Profile Avatar + Headline Side-by-Side */}
            <div className="gsap-hero-stagger flex items-center gap-2.5 sm:gap-3.5 text-left">
              <img
                src="/images/aiyselle-profile.png"
                alt="Aiyselle Profile"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-contain bg-white/90 border-2 border-pink-200 shadow-[0_4px_12px_rgba(255,107,149,0.16)] shrink-0"
              />
              <div className="space-y-0.5 min-w-0">
                <h1 className="font-fun font-bold text-lg sm:text-2xl lg:text-[2rem] text-[#0F172A] dark:text-white tracking-tight leading-tight">
                  Upgrade Digitalmu di{' '}
                  <span className="bg-gradient-to-r from-[#FF6B95] via-[#FB7185] to-[#5CA984] bg-clip-text text-transparent">
                    Aiyselle Store
                  </span>
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium leading-snug">
                  App Premium, Discord Needs &amp; Custom Website — proses 5–10 menit, full garansi mulai 1k.
                </p>
              </div>
            </div>

            {/* Single-row 3 Action Buttons */}
            <div className="gsap-hero-stagger grid grid-cols-3 sm:inline-flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setPricelistModalOpen(true)}
                className="px-2 sm:px-3.5 py-1.5 rounded-full bg-[#FEF08A] hover:bg-[#fde047] text-[#0F172A] text-[11px] sm:text-xs font-fun font-bold shadow-xs hover:-translate-y-0.5 flex items-center justify-center gap-1 cursor-pointer transition-all whitespace-nowrap"
              >
                <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>Pricelist</span>
              </button>

              <button
                type="button"
                onClick={() => setQuizModalOpen(true)}
                className="px-2 sm:px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-800 hover:bg-sky-50 text-sky-900 dark:text-sky-200 border border-sky-200 dark:border-slate-700 text-[11px] sm:text-xs font-fun font-bold shadow-xs hover:-translate-y-0.5 flex items-center justify-center gap-1 cursor-pointer transition-all whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-500 shrink-0" />
                <span>Kuis Paket</span>
              </button>

              <Link
                href="/order-website"
                className="px-2 sm:px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-[11px] sm:text-xs font-fun font-bold shadow-xs hover:-translate-y-0.5 flex items-center justify-center gap-1 transition-all whitespace-nowrap"
              >
                <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>Order Web</span>
              </Link>
            </div>
          </div>

          {/* Right: Compact Banner */}
          <div className="lg:col-span-5">
            <Tilt3D maxTilt={4} className="rounded-2xl">
              <div className="relative overflow-hidden rounded-2xl border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_20px_rgba(255,107,149,0.14)] bg-[#FFF5F8] h-24 sm:h-40 lg:h-44">
                <img
                  src="/images/aiyselle-banner.jpg"
                  alt="Aiyselle Store"
                  className="w-full h-full object-cover block"
                />
              </div>
            </Tilt3D>
          </div>
        </div>
      </section>
      </GsapHero3D>

      {/* SECTION 1B: INTERACTIVE QUICK HUB */}
      <section className="space-y-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setComingSoonHub(null);
              setSelectedCategory('Semua');
              document.getElementById('katalog-produk')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_4px_14px_rgba(255,107,149,0.08)] hover:border-[#FF6B95] hover:-translate-y-0.5 transition-all cursor-pointer text-left"
          >
            <HubAssetIcon kind="apps" />
            <div className="min-w-0">
              <div className="font-fun font-bold text-xs text-[#0F172A] dark:text-white truncate">App Premium</div>
              <div className="text-[10px] font-bold text-[#FF6B95] truncate">35+ Ready</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              if (discordProduct) openAppDetail(discordProduct);
            }}
            className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-indigo-200/90 dark:border-slate-700 shadow-[0_4px_14px_rgba(99,102,241,0.08)] hover:border-indigo-400 hover:-translate-y-0.5 transition-all cursor-pointer text-left"
          >
            <HubAssetIcon kind="discord" />
            <div className="min-w-0">
              <div className="font-fun font-bold text-xs text-[#0F172A] dark:text-white truncate">Discord Need</div>
              <div className="text-[10px] font-bold text-indigo-600 truncate">Nitro &amp; Boost</div>
            </div>
          </button>

          <Link
            href="/order-website"
            className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-700 shadow-[0_4px_14px_rgba(116,180,131,0.08)] hover:border-[#5CA984] hover:-translate-y-0.5 transition-all cursor-pointer text-left"
          >
            <HubAssetIcon kind="website" />
            <div className="min-w-0">
              <div className="font-fun font-bold text-xs text-[#0F172A] dark:text-white truncate">Custom Web</div>
              <div className="text-[10px] font-bold text-[#5CA984] truncate">Start 90k</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setComingSoonHub((prev) => (prev === 'robux' ? null : 'robux'))}
            className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-amber-200/90 dark:border-slate-700 shadow-[0_4px_14px_rgba(245,158,11,0.08)] hover:border-amber-400 hover:-translate-y-0.5 transition-all cursor-pointer text-left"
          >
            <HubAssetIcon kind="game" />
            <div className="min-w-0">
              <div className="font-fun font-bold text-xs text-[#0F172A] dark:text-white truncate">Robux Murah</div>
              <div className="text-[10px] font-bold text-amber-600 truncate">Segera Hadir</div>
            </div>
          </button>
        </div>

        {comingSoonHub === 'robux' && (
          <div className="p-2.5 px-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-amber-900">🎮 Layanan Robux segera dibuka!</span>
            <button
              type="button"
              onClick={() => setComingSoonHub(null)}
              className="text-[11px] font-bold text-amber-700 hover:underline cursor-pointer shrink-0"
            >
              Tutup
            </button>
          </div>
        )}
      </section>

      {/* SECTION 2: COMPACT SEARCH, CATEGORY, BUDGET & SORT TOOLBAR */}
      <section id="katalog-produk" className="space-y-2.5 scroll-mt-24">
        <div className="p-2.5 sm:p-3.5 rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.07)] space-y-2">
          {/* Row 1: Search + Compact Sort */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 flex items-center min-w-0">
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B95] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Netflix, Canva, Website..."
                style={{ paddingLeft: '2.15rem', paddingRight: '2rem' }}
                className="w-full py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-pink-200 dark:border-slate-700 bg-pink-50/40 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white outline-none focus:border-[#FF6B95] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 text-[9px] font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center cursor-pointer z-10"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-pink-200 dark:border-slate-700 bg-pink-50/40 dark:bg-slate-800 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF6B95]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Urutkan produk"
                className="text-[11px] sm:text-xs font-bold bg-transparent text-[#0F172A] dark:text-white outline-none cursor-pointer"
              >
                <option value="popular">Populer</option>
                <option value="price-asc">Termurah</option>
                <option value="price-desc">Termahal</option>
                <option value="name">A–Z</option>
              </select>
            </div>
          </div>

          {/* Row 2: Single-Line Horizontal Scrollable Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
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
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                    isSelected
                      ? 'bg-[#FF6B95] text-white shadow-xs'
                      : 'bg-pink-50/60 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 border border-pink-200/70 dark:border-slate-700 hover:border-[#FF6B95]'
                  }`}
                >
                  {cat.icon === 'strawberry' && <StrawberryIcon className="w-3 h-3 shrink-0" />}
                  {cat.icon === 'film' && <Film className="w-3 h-3 shrink-0" />}
                  {cat.icon === 'music' && <Music className="w-3 h-3 shrink-0" />}
                  {cat.icon === 'bot' && <Bot className="w-3 h-3 shrink-0" />}
                  {cat.icon === 'wand' && <Wand2 className="w-3 h-3 shrink-0" />}
                  {cat.icon === 'globe' && <Globe className="w-3 h-3 shrink-0" />}
                  {cat.icon === 'phone' && <Smartphone className="w-3 h-3 shrink-0" />}
                  <span>{cat.label}</span>
                  <span
                    className={`text-[9.5px] px-1 rounded-full ${
                      isSelected ? 'bg-white/25 text-white' : 'bg-white text-[#FF6B95]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row 3: Single-Line Compact Budget Filter + Reset */}
          <div className="pt-1.5 border-t border-pink-100/80 dark:border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <span className="text-[10.5px] font-black text-slate-500 shrink-0 mr-0.5">Budget:</span>
              {BUDGET_RANGES.map((b) => {
                const isSelected = selectedBudget === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBudget(b.id)}
                    className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[#1E293B] text-white'
                        : 'bg-slate-100/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-pink-50 hover:text-[#FF6B95]'
                    }`}
                  >
                    {b.label}
                  </button>
                );
              })}
            </div>

            {(selectedCategory !== 'Semua' || selectedBudget !== 'all' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSelectedBudget('all');
                  setSearchQuery('');
                }}
                className="px-2 py-0.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-[10.5px] font-bold cursor-pointer shrink-0"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {selectedCategory === 'Website' && (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-pink-50/80 via-white to-emerald-50/80 border border-pink-200 shadow-[0_4px_14px_rgba(255,107,149,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <p className="font-fun font-bold text-sm text-[#0F172A]">
                🎀 Jasa Custom Website (Rp 90k – 250k)
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                Pilih paket, isi format data, bayar QRIS, lalu pantau progres sampai live!
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/order-website?tab=track"
                className="px-3.5 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-[#2D6A4F] border border-emerald-200 text-xs font-bold"
              >
                🔍 Track Order
              </Link>
              <Link
                href="/order-website"
                className="px-4 py-2 rounded-full bg-[#FF6B95] hover:bg-[#E11D48] text-white text-xs font-fun font-bold inline-flex items-center gap-1.5 shadow-xs"
              >
                <span>Order Website</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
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

      {/* SECTION 4: COMPACT CARA ORDER (COLLAPSIBLE) */}
      <details className="rounded-2xl bg-white/95 dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-700 shadow-[0_4px_14px_rgba(116,180,131,0.06)] overflow-hidden group">
        <summary className="px-4 py-3 flex items-center justify-between cursor-pointer select-none">
          <span className="font-fun font-bold text-xs sm:text-sm text-[#0F172A] dark:text-white flex items-center gap-2">
            <span>✨ Cara Order Singkat</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#2D6A4F]">
              4 Langkah
            </span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setNoticeModalOpen(true);
              }}
              className="px-2.5 py-0.5 rounded-full bg-[#FEF08A] text-[10.5px] font-black text-[#0F172A] cursor-pointer"
            >
              S&amp;K
            </button>
            <span className="text-[11px] font-bold text-[#5CA984]">Buka ▾</span>
          </div>
        </summary>

        <div className="px-4 pb-4 pt-1 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold border-t border-emerald-100/80">
          <div className="p-2.5 rounded-2xl bg-pink-50/70 border border-pink-100">
            <span className="text-[#FF6B95] block">1. Pilih Paket</span>
            <span className="text-slate-500 font-semibold">Klik app &amp; durasi</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-yellow-50/70 border border-yellow-100">
            <span className="text-amber-700 block">2. Isi Data</span>
            <span className="text-slate-500 font-semibold">Nama &amp; WhatsApp</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
            <span className="text-[#4E8C5E] block">3. Bayar QRIS</span>
            <span className="text-slate-500 font-semibold">Upload bukti bayar</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-sky-50/70 border border-sky-100">
            <span className="text-sky-700 block">4. Akun Dikirim</span>
            <span className="text-slate-500 font-semibold">Proses 5–10 mnt</span>
          </div>
        </div>
      </details>

      {/* SECTION 5: LIVE CUSTIE REVIEWS */}
      <ScrollReveal delayMs={80}>
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RibbonHeartIcon className="w-4 h-4" />
            <span className="font-fun font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Testimoni Custie
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-pink-50 text-[#FF6B95] font-bold">
              {testimonials.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href="/testimoni"
              className="px-3 py-1.5 rounded-full bg-[#74B483] hover:bg-[#5FA06F] text-white text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <span>Semua</span>
              <ArrowRight className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={() => setViewMode('history')}
              className="px-3 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 text-[#FF6B95] border border-pink-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
            >
              <Star className="w-3 h-3 fill-[#FF6B95]" />
              <span>Tulis Review</span>
            </button>
          </div>
        </div>

        {/* Creative Auto-Rotating Spotlight + Continuous Marquee */}
        {featuredReviews.length > 0 && (() => {
          const safeIdx = activeReviewIdx % featuredReviews.length;
          const activeRev = featuredReviews[safeIdx];
          return (
            <div
              className="space-y-3"
              onMouseEnter={() => setIsReviewPaused(true)}
              onMouseLeave={() => setIsReviewPaused(false)}
            >
              {/* Spotlight Card */}
              <div className="relative overflow-hidden p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-[#FFF1F5] via-white to-[#ECFDF5] dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_22px_rgba(255,107,149,0.09)]">
                <Quote className="w-12 h-12 text-pink-200/70 dark:text-slate-700 absolute right-4 top-3 pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRev.id}
                    initial={{ opacity: 0, y: 8, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.99 }}
                    transition={{ duration: 0.28 }}
                    className="relative z-10 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pr-8">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6B95] to-[#74B483] text-white font-fun font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                          {(activeRev.customerName || 'C').charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white truncate">
                              {activeRev.customerName}
                            </span>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#74B483] shrink-0" />
                          </div>
                          <div className="text-[11px] text-amber-500 font-black leading-none mt-0.5">
                            {'★'.repeat(activeRev.rating)}
                          </div>
                        </div>
                      </div>

                      <span className="text-[10.5px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 text-[#FF6B95] border border-pink-200 dark:border-slate-700 shadow-2xs">
                        {activeRev.product}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                      &ldquo;{activeRev.comment}&rdquo;
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Controls & Progress Dots */}
                <div className="relative z-10 flex items-center justify-between gap-2 pt-3 mt-3 border-t border-pink-100/80 dark:border-slate-800">
                  <div className="flex items-center gap-1 overflow-hidden">
                    {featuredReviews.map((r, i) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setActiveReviewIdx(i)}
                        aria-label={`Lihat testimoni ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === safeIdx
                            ? 'w-5 bg-[#FF6B95]'
                            : 'w-1.5 bg-pink-200 dark:bg-slate-700 hover:bg-pink-300'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsReviewPaused((p) => !p)}
                      aria-label={isReviewPaused ? 'Putar otomatis' : 'Jeda otomatis'}
                      className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 text-[#FF6B95] flex items-center justify-center cursor-pointer hover:bg-pink-50"
                    >
                      {isReviewPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveReviewIdx((prev) => (prev - 1 + featuredReviews.length) % featuredReviews.length)
                      }
                      aria-label="Testimoni sebelumnya"
                      className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 text-[#0F172A] dark:text-white flex items-center justify-center cursor-pointer hover:bg-pink-50"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveReviewIdx((prev) => (prev + 1) % featuredReviews.length)}
                      aria-label="Testimoni berikutnya"
                      className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 text-[#0F172A] dark:text-white flex items-center justify-center cursor-pointer hover:bg-pink-50"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Continuous Auto-Scrolling Marquee Strip */}
              <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
                <motion.div
                  className="flex gap-2.5 w-max"
                  animate={isReviewPaused ? undefined : { x: ['0%', '-50%'] }}
                  transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
                >
                  {[...featuredReviews, ...featuredReviews].map((rev, idx) => {
                    const realIdx = idx % featuredReviews.length;
                    const isCurrent = realIdx === safeIdx;
                    return (
                      <button
                        key={`${rev.id}-${idx}`}
                        type="button"
                        onClick={() => setActiveReviewIdx(realIdx)}
                        className={`text-left min-w-[200px] max-w-[220px] shrink-0 p-2.5 rounded-2xl border transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-pink-50/90 dark:bg-slate-800 border-[#FF6B95] shadow-xs'
                            : 'bg-white/90 dark:bg-slate-900 border-pink-200/70 dark:border-slate-700 hover:border-[#FF6B95]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-1">
                          <span className="text-[11px] font-bold text-[#0F172A] dark:text-white truncate">
                            {rev.customerName}
                          </span>
                          <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-pink-50 text-[#FF6B95] shrink-0">
                            {rev.product}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-snug">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      </button>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          );
        })()}

        {/* Compact Proofs Bar */}
        <div className="p-3.5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200 dark:border-slate-700 shadow-[0_4px_14px_rgba(14,165,233,0.08)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0088cc] text-white flex items-center justify-center shrink-0">
              <TelegramCustomIcon className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-fun font-bold text-[#0F172A] dark:text-white">Channel Proof Resmi</span>
              <span className="text-slate-500 ml-1.5 font-mono">t.me/aiyselleproofs</span>
            </div>
          </div>

          <a
            href="https://t.me/aiyselleproofs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-full bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-bold flex items-center gap-1 shrink-0"
          >
            <span>Buka Telegram ↗</span>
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
        className="fixed bottom-20 sm:bottom-5 right-3 sm:right-5 z-30 flex items-center gap-2 p-1.5 sm:pr-3.5 rounded-full bg-white/95 border border-emerald-200 shadow-[0_6px_18px_rgba(116,180,131,0.2)] hover:scale-105 transition-transform group cursor-pointer"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#74B483] flex items-center justify-center text-white shrink-0">
          <MessageCircle className="w-4 h-4" />
        </div>
        <div className="hidden sm:block text-left">
          <span className="text-[11px] font-bold text-slate-800 block leading-tight">
            Chat Admin
          </span>
          <span className="text-[10px] font-bold text-[#5CA984] block -mt-0.5">
            0851-7531-2601
          </span>
        </div>
      </a>

      {/* App Detail Popup Modal (Tanpa pindah halaman) */}
      {detailProduct && (
        <div
          className="modal-overlay p-2.5 sm:p-5"
          onClick={closeAppDetail}
        >
          <div
            className="bg-[#FFFDF9] dark:bg-slate-900 border border-pink-200 rounded-3xl shadow-[0_20px_50px_rgba(255,107,149,0.2)] max-w-4xl w-full max-h-[92vh] overflow-y-auto p-3.5 sm:p-6 my-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <AppDetailView product={detailProduct} onBack={closeAppDetail} />
          </div>
        </div>
      )}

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

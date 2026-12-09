'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import Navbar from '@/components/ui/Navbar';
import AuthModal from '@/components/customer/AuthModal';
import ProfileModal from '@/components/customer/ProfileModal';
import CartModal from '@/components/customer/CartModal';
import InfoNoticeModal from '@/components/customer/InfoNoticeModal';
import {
  ArrowLeft,
  MessageCircle,
  Sparkles,
  Star,
  CheckCheck,
  Send,
  ExternalLink,
  Search,
  LayoutGrid,
  MessagesSquare,
  CheckCircle2,
} from 'lucide-react';

const MIN_AIY_REPLIES = [
  'makasih banyak custie ♡ enjoy terus ya!',
  'yeayy makasih udh jajan di Aiyselle Store 🌸',
  'noted custie! kalo butuh apa2 tinggal chat Min-Aiy yaa ♡',
  'aamiin makasih reviewnya custie, ditunggu next ordernya ✨',
];

export default function TestimoniPage() {
  const { testimonials, addTestimonial, customerName, isLoggedIn, products } = useAppStore();

  const productOptions = useMemo(() => {
    const names = products.map((p) => p.name);
    const extras = ['Discord Nitro Vilog', 'Discord Server Boost', 'Discord Shop Deco'];
    return Array.from(new Set([...names, ...extras]));
  }, [products]);

  const [viewStyle, setViewStyle] = useState<'chat' | 'cards'>('chat');
  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  // Submit form state
  const [nameInput, setNameInput] = useState(isLoggedIn && customerName ? customerName : '');
  const [productInput, setProductInput] = useState('Netflix');
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return testimonials;
    return testimonials.filter(
      (t) =>
        t.customerName.toLowerCase().includes(q) ||
        t.product.toLowerCase().includes(q) ||
        t.comment.toLowerCase().includes(q)
    );
  }, [testimonials, searchQuery]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !commentInput.trim()) return;

    addTestimonial({
      orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: nameInput.trim(),
      product: productInput.trim() || 'App Premium',
      rating: ratingInput,
      comment: commentInput.trim(),
    });

    setCommentInput('');
    setSubmittedNotice(true);
    setTimeout(() => {
      setSubmittedNotice(false);
      setFormOpen(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] dark:bg-slate-950 text-[#0F172A] dark:text-slate-100">
      <Navbar onOpenNotice={() => setNoticeOpen(true)} />

      <main className="max-w-6xl mx-auto w-full px-3 sm:px-6 py-5 sm:py-8 space-y-6 flex-1">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 hover:bg-pink-50 border-2 border-[#1E293B] dark:border-slate-700 shadow-[2.5px_2.5px_0px_#4E7C59] text-xs sm:text-sm font-bold flex items-center gap-2 transition-transform hover:-translate-x-0.5"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF6B95]" />
            <span>Kembali ke Katalog</span>
          </Link>

          <a
            href="https://t.me/aiyselleproofs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <span>Channel Telegram Proofs</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-pink-100/90 via-[#FCFAF7] to-emerald-100/85 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 border-2 border-[#1E293B] dark:border-slate-700 shadow-[5px_5px_0px_#1E293B] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-pink-300 dark:border-pink-700 text-[11px] font-black text-[#FF6B95]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Real Chat &amp; Review Custie Aiyselle</span>
              </div>
              <h1 className="font-fun font-bold text-2xl sm:text-3xl text-[#0F172A] dark:text-white">
                Kata Custie &amp; Bukti Kepuasan
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                kumpulan chat asli &amp; review jujur dari custie yang udah jajan App Premium &amp; Discord Need di Aiyselle Store ♡
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFormOpen((v) => !v)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#FF6B95] to-[#FB7185] hover:brightness-105 text-white text-xs sm:text-sm font-fun font-bold border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] flex items-center justify-center gap-2 cursor-pointer shrink-0 active:scale-95 transition-all"
            >
              <Star className="w-4 h-4 fill-white" />
              <span>{formOpen ? 'Tutup Form' : 'Tulis Testimoni'}</span>
            </button>
          </div>

          {/* Search & Style Toggle */}
          <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="cari testi netflix, nitro, spotify, canva..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
              />
            </div>

            <div className="inline-flex p-1 rounded-2xl bg-white/90 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setViewStyle('chat')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                  viewStyle === 'chat'
                    ? 'bg-[#FF6B95] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <MessagesSquare className="w-3.5 h-3.5" />
                <span>Chat Proof</span>
              </button>
              <button
                type="button"
                onClick={() => setViewStyle('cards')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                  viewStyle === 'cards'
                    ? 'bg-[#4E7C59] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Text Cards</span>
              </button>
            </div>
          </div>
        </section>

        {/* Write Testimonial Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] dark:border-slate-700 shadow-[4px_4px_0px_#FF6B95] space-y-4 animate-in fade-in duration-200"
          >
            <h3 className="font-fun font-bold text-base text-[#0F172A] dark:text-white">
              Kirim Testimoni Custie
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Nama / Inisial Custie
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="cth: Keysha A."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Produk yang Dibeli
                </label>
                <select
                  value={productInput}
                  onChange={(e) => setProductInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95] cursor-pointer"
                  required
                >
                  {productOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Rating
                </label>
                <div className="flex items-center gap-1 py-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingInput(star)}
                      className="cursor-pointer p-0.5"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= ratingInput
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Kata Custie
              </label>
              <textarea
                rows={2}
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="tulis pengalaman order kamu di Aiyselle Store..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                required
              />
            </div>

            {submittedNotice && (
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Makasih testimoninya custie! Sudah langsung tampil di wall ♡</span>
              </div>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#4E7C59] hover:bg-[#3d6946] text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim Testimoni</span>
            </button>
          </form>
        )}

        {/* VIEW 1: CHAT PROOF WALL */}
        {viewStyle === 'chat' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((rev, idx) => {
              const replyText = MIN_AIY_REPLIES[idx % MIN_AIY_REPLIES.length];
              const timeStr = new Date(rev.createdAt).toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
              });
              return (
                <div
                  key={rev.id}
                  className="p-4 rounded-3xl bg-[#F5F7F4] dark:bg-slate-900 border-2 border-[#1E293B] dark:border-slate-700 shadow-[3px_3px_0px_#4E7C59] space-y-3 flex flex-col justify-between"
                >
                  {/* Chat Window Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] text-white text-xs font-black flex items-center justify-center">
                        {rev.customerName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-black text-[#0F172A] dark:text-white">
                          {rev.customerName}
                        </p>
                        <p className="text-[10px] font-bold text-[#4E7C59] dark:text-emerald-400">
                          Order #{rev.orderId} • {rev.product}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Chat Bubbles */}
                  <div className="space-y-2.5 text-xs">
                    {/* Customer Bubble (Left) */}
                    <div className="flex justify-start">
                      <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 shadow-xs space-y-1">
                        <p className="text-[#0F172A] dark:text-slate-100 font-medium leading-relaxed">
                          {rev.comment}
                        </p>
                        <div className="flex items-center justify-end gap-1 text-[9.5px] text-slate-400 font-mono">
                          <span>{timeStr}</span>
                        </div>
                      </div>
                    </div>

                    {/* Min-Aiy Reply Bubble (Right) */}
                    <div className="flex justify-end">
                      <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-pink-100/90 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-800 px-3.5 py-2 text-[#881337] dark:text-pink-200 space-y-0.5">
                        <p className="font-semibold leading-snug">{replyText}</p>
                        <div className="flex items-center justify-end gap-1 text-[9.5px] text-[#FF6B95] font-mono">
                          <span>Min-Aiy</span>
                          <CheckCheck className="w-3 h-3 text-[#4E7C59]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* VIEW 2: TEXT CARD WALL */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filtered.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-[#1E293B] dark:border-slate-700 shadow-[3px_3px_0px_#FF6B95] space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-[#0F172A] dark:text-white truncate">
                      {rev.customerName}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950/60 text-[#FF6B95] shrink-0">
                      {rev.product}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <p className="text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-100 dark:border-slate-800">
                  Verified Order #{rev.orderId}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      <AuthModal />
      <ProfileModal />
      <CartModal />
      <InfoNoticeModal isOpen={noticeOpen} onClose={() => setNoticeOpen(false)} />
    </div>
  );
}

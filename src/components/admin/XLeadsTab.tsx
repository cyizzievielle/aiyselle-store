'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Tweet } from '@/lib/types';
import {
  Radio,
  ExternalLink,
  MessageSquare,
  Sparkles,
  RefreshCw,
  Hash,
  Filter,
  CheckCircle2,
  X,
  Plus,
  Settings,
  Flame,
  Clock,
  Layers,
  Search,
  Send,
  Zap,
  Key,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  Trash2,
  Save,
} from 'lucide-react';

export default function XLeadsTab() {
  const {
    tweets,
    xSettings,
    isScraping,
    lastScrapedAt,
    openQuickReply,
    updateTweetStatus,
    toggleWatchedProduct,
    addTag,
    removeTag,
    updateXSettings,
    fetchLiveXLeads,
    testXConnection,
  } = useAppStore();

  const [leadFilter, setLeadFilter] = useState<'all' | 'new' | 'followed' | 'done'>('all');
  const [productFilter, setProductFilter] = useState<string>('all');
  const [newHashtagInput, setNewHashtagInput] = useState('');
  const [newBuyKwInput, setNewBuyKwInput] = useState('');
  const [newIgnoreKwInput, setNewIgnoreKwInput] = useState('');
  const [activeSettingsTab, setActiveSettingsTab] = useState<'feed' | 'keywords' | 'engine'>('feed');
  const [liveQuery, setLiveQuery] = useState('netflix OR spotify OR canva');
  const [autoPolling, setAutoPolling] = useState(true);

  // X API Bearer Token Management State
  const [tokenInput, setTokenInput] = useState(xSettings.apiKey || '');
  const [showToken, setShowToken] = useState(false);
  const [isTestingToken, setIsTestingToken] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    valid?: boolean;
    message: string;
    status?: number;
    details?: any;
  } | null>(null);
  const [tokenSaved, setTokenSaved] = useState(false);

  // Relative time helper
  const formatRelativeTime = (dateStr: string): string => {
    try {
      const diffMs = Date.now() - new Date(dateStr).getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      if (diffMins < 1) return 'Baru saja 🔥';
      if (diffMins < 60) return `${diffMins}m yang lalu`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}j yang lalu`;
      return `${Math.floor(diffHours / 24)}h yang lalu`;
    } catch {
      return 'Baru saja';
    }
  };

  // Sync tokenInput when xSettings changes
  useEffect(() => {
    if (xSettings.apiKey) {
      setTokenInput(xSettings.apiKey);
    }
  }, [xSettings.apiKey]);

  // Initial fetch on mount
  useEffect(() => {
    fetchLiveXLeads(liveQuery);
  }, []);

  // Real-time automatic polling every 30 seconds
  useEffect(() => {
    if (!autoPolling) return;
    const interval = setInterval(() => {
      fetchLiveXLeads(liveQuery);
    }, 30000);
    return () => clearInterval(interval);
  }, [autoPolling, liveQuery]);

  const handleSaveToken = () => {
    updateXSettings({ apiKey: tokenInput.trim() });
    setTokenSaved(true);
    setTestResult(null);
    setTimeout(() => setTokenSaved(false), 3000);
    fetchLiveXLeads(liveQuery, tokenInput.trim());
  };

  const handleTestToken = async () => {
    setIsTestingToken(true);
    setTestResult(null);
    const res = await testXConnection(tokenInput.trim());
    setTestResult(res);
    setIsTestingToken(false);
  };

  const handleClearToken = () => {
    setTokenInput('');
    updateXSettings({ apiKey: '' });
    setTestResult(null);
    fetchLiveXLeads(liveQuery, '');
  };

  const handleLiveSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveQuery.trim()) return;
    fetchLiveXLeads(liveQuery.trim());
  };

  const handleQuickKeywordClick = (kw: string) => {
    setLiveQuery(kw);
    fetchLiveXLeads(kw);
  };

  // Filter tweets
  const filteredTweets = tweets.filter((t) => {
    const matchStatus = leadFilter === 'all' || t.status === leadFilter;
    const matchProduct =
      productFilter === 'all' || t.product.toLowerCase() === productFilter.toLowerCase();
    return matchStatus && matchProduct;
  });

  // Highlight words helper
  const renderHighlightedText = (text: string, keywords: string[]) => {
    if (!keywords || keywords.length === 0) return text;

    const escaped = keywords.map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');

    const parts = text.split(regex);
    return parts.map((part, index) => {
      const isMatch = keywords.some(
        (kw) => kw.toLowerCase() === part.toLowerCase()
      );
      if (isMatch) {
        return (
          <mark key={index} className="keyword-highlight">
            {part}
          </mark>
        );
      }
      return part;
    });
  };

  const handleAddTagSubmit = (
    type: 'hashtag' | 'buyKeyword' | 'ignoreKeyword',
    val: string,
    resetFn: () => void
  ) => {
    if (!val.trim()) return;
    addTag(type, val.trim());
    resetFn();
  };

  return (
    <div className="space-y-5 text-[#1B365D]">
      {/* Top Banner & Scraper Trigger Engine */}
      <div className="neo-card-flat p-5 bg-gradient-to-r from-pink-50 via-white to-emerald-50 border-2 border-[#1E293B]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <h2 className="font-fun font-bold text-lg sm:text-xl text-[#1E293B] flex items-center gap-2 flex-wrap">
                <span>X Social Listening Lead Engine 📡</span>
                {xSettings.apiKey ? (
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border-2 border-emerald-400 flex items-center gap-1 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    REAL X API v2 (Aktif)
                  </span>
                ) : (
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border-2 border-amber-400 flex items-center gap-1 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    MODE STANDAR (BEBAS LIMIT)
                  </span>
                )}
              </h2>
            </div>
            <p className="text-xs text-slate-600 font-medium mt-1 max-w-xl leading-relaxed">
              {xSettings.apiKey ? (
                <>Terhubung langsung ke <strong>Official X (Twitter) API v2</strong> menggunakan Bearer Token resmi. Memantau calon pembeli nyata secara instan!</>
              ) : (
                <>Memantau calon pembeli nyata di <strong>𝕏 (Twitter)</strong> secara real-time. Anda bisa memasang <strong>API Key X Resmi</strong> di tab <button type="button" onClick={() => setActiveSettingsTab('engine')} className="underline font-bold text-[#FF6B95] cursor-pointer">Engine &amp; API</button>!</>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPolling(!autoPolling)}
              className={`neo-btn py-2 px-3 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B] ${
                autoPolling
                  ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-500'
                  : 'bg-slate-100 text-slate-600'
              }`}
              title="Aktifkan/Matikan pemantauan otomatis setiap 30 detik"
            >
              <Radio className={`w-3.5 h-3.5 ${autoPolling ? 'text-emerald-600 animate-pulse' : 'text-slate-400'}`} />
              <span>{autoPolling ? '📡 Streaming: ON (30s)' : 'Streaming: OFF'}</span>
            </button>

            <span className="text-[10.5px] text-slate-500 font-mono font-bold bg-white px-2.5 py-1 rounded-xl border border-slate-200">
              {lastScrapedAt}
            </span>
            <button
              type="button"
              onClick={() => fetchLiveXLeads(liveQuery)}
              disabled={isScraping}
              className="neo-btn bg-[#FF6B95] text-white hover:bg-[#ff5583] py-2 px-4 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B] disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScraping ? 'animate-spin' : ''}`} />
              <span>{isScraping ? 'Menarik API Live...' : 'Tarik Data Live X'}</span>
            </button>
          </div>
        </div>

        {/* Real Live API Search Bar */}
        <form onSubmit={handleLiveSearchSubmit} className="mt-4 pt-3 border-t border-slate-200 flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={liveQuery}
              onChange={(e) => setLiveQuery(e.target.value)}
              placeholder="Cari kata kunci live di X (contoh: wtb netflix, butuh spotify, canva murah, wetv)..."
              style={{ paddingLeft: '2.5rem' }}
              className="neo-input text-xs w-full py-2 bg-white font-bold"
            />
          </div>
          <button
            type="submit"
            disabled={isScraping}
            className="neo-btn bg-[#4E7C59] text-white hover:bg-[#3d6946] py-2 px-4 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B] shrink-0"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Cari Peluang di X</span>
          </button>
        </form>

        {/* Quick Keyword Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2.5 no-scrollbar text-xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase shrink-0">Preset:</span>
          {[
            { label: '🎬 WTB Netflix', q: 'wtb netflix OR butuh netflix' },
            { label: '🎵 WTB Spotify', q: 'wtb spotify OR cari spotify' },
            { label: '🎨 Canva Pro', q: 'canva pro murah OR butuh canva' },
            { label: '▶️ YouTube Prem', q: 'youtube premium murah OR wtb yt' },
            { label: '🍿 WeTV & Viu', q: 'wetv murah OR viu premium' },
            { label: '🤖 ChatGPT Plus', q: 'chatgpt plus murah OR wtb gpt' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleQuickKeywordClick(item.q)}
              className="px-2.5 py-1 rounded-xl bg-white hover:bg-yellow-50 text-[10.5px] font-bold text-[#1E293B] border border-slate-200 shrink-0 cursor-pointer transition-all hover:border-[#1E293B]"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* View Subtabs */}
      <div className="flex items-center gap-2 border-b-2 border-[#1B365D] pb-2">
        <button
          type="button"
          onClick={() => setActiveSettingsTab('feed')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
            activeSettingsTab === 'feed'
              ? 'bg-[#1B365D] text-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#FAC815]'
              : 'bg-white text-[#1B365D] border-2 border-[#1B365D] hover:bg-yellow-50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Peluang Masuk (Lead Feed)</span>
          <span className="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-[#E11D48] text-white">
            {tweets.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSettingsTab('keywords')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
            activeSettingsTab === 'keywords'
              ? 'bg-[#1B365D] text-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#FAC815]'
              : 'bg-white text-[#1B365D] border-2 border-[#1B365D] hover:bg-yellow-50'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          <span>Hashtag &amp; Kata Kunci</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSettingsTab('engine')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
            activeSettingsTab === 'engine'
              ? 'bg-[#1B365D] text-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#FAC815]'
              : 'bg-white text-[#1B365D] border-2 border-[#1B365D] hover:bg-yellow-50'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Engine &amp; API Scraper</span>
        </button>
      </div>

      {/* Tab 1: LEAD FEED */}
      {activeSettingsTab === 'feed' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {[
                { id: 'all', label: 'Semua Lead' },
                { id: 'new', label: 'Baru 🔥' },
                { id: 'followed', label: 'Ditindaklanjuti' },
                { id: 'done', label: 'Selesai' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLeadFilter(tab.id as any)}
                  className={`px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 cursor-pointer ${
                    leadFilter === tab.id
                      ? 'bg-[#1B365D] text-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#FAC815]'
                      : 'bg-white text-[#1B365D] border-2 border-[#1B365D] hover:bg-yellow-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
              <span className="text-slate-400 font-bold lowercase-aesthetic">filter:</span>
              {['all', 'Netflix', 'Canva Pro', 'Spotify', 'ChatGPT Plus', 'YouTube Premium'].map(
                (p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setProductFilter(p)}
                    className={`px-2.5 py-1 rounded-xl font-bold shrink-0 transition-all cursor-pointer ${
                      productFilter === p
                        ? 'bg-yellow-100 text-[#1B365D] border-2 border-[#1B365D] font-black'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {p === 'all' ? 'Semua Produk' : p}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Tweet Lead Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTweets.length > 0 ? (
              filteredTweets.map((tweet) => {
                const isNew = tweet.status === 'new';
                return (
                  <div
                    key={tweet.id}
                    className={`neo-card p-5 flex flex-col justify-between space-y-3.5 relative overflow-hidden bg-white ${
                      isNew ? 'border-[#E11D48] shadow-[5px_5px_0px_#E11D48]' : ''
                    }`}
                  >
                    {isNew && (
                      <div className="absolute top-0 right-0">
                        <span className="px-3 py-1 rounded-bl-2xl bg-[#E11D48] text-white text-[10px] font-black uppercase tracking-wider border-l-2 border-b-2 border-[#1B365D]">
                          🔥 Baru Masuk
                        </span>
                      </div>
                    )}

                    {/* Author & Header */}
                    <div>
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <div className="w-10 h-10 rounded-2xl bg-yellow-100 border-2 border-[#1B365D] flex items-center justify-center text-xl shadow-[2px_2px_0px_#1B365D]">
                          {tweet.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-fun font-bold text-sm text-[#1B365D]">
                              {tweet.displayName}
                            </h4>
                            <span className="text-xs text-slate-400 font-mono font-bold">
                              @{tweet.username}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 font-bold">
                            <span className="font-black text-black">𝕏 Tweet</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span className="text-slate-600 font-bold">{formatRelativeTime(tweet.postedAt)}</span>
                            </span>
                            <span>•</span>
                            <span className="text-[#E11D48] font-black">
                              {tweet.product}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Tweet Content with Highlighted Keywords */}
                      <div className="p-3.5 rounded-2xl bg-slate-50 border-2 border-[#1B365D] text-xs sm:text-[13px] text-slate-800 leading-relaxed font-medium">
                        {renderHighlightedText(tweet.text, tweet.matchedKeywords)}
                      </div>

                      {/* Matched Keyword Badges */}
                      <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
                        <span className="text-[10px] text-slate-400 font-bold lowercase-aesthetic">
                          keyword:
                        </span>
                        {tweet.matchedKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="text-[10px] font-black px-2 py-0.5 rounded-md bg-yellow-100 text-[#1B365D] border border-[#1B365D]"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-3 border-t-2 border-slate-100 flex items-center justify-between gap-2">
                      <select
                        value={tweet.status}
                        onChange={(e) =>
                          updateTweetStatus(tweet.id, e.target.value as any)
                        }
                        className="text-xs font-black py-1.5 px-2.5 rounded-xl border-2 border-[#1B365D] bg-white text-[#1B365D] outline-none cursor-pointer"
                      >
                        <option value="new">Status: Baru</option>
                        <option value="followed">Status: Ditindaklanjuti</option>
                        <option value="done">Status: Selesai</option>
                      </select>

                      <div className="flex items-center gap-1.5">
                        <a
                          href={tweet.tweetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full bg-slate-100 border-2 border-[#1B365D] flex items-center justify-center text-[#1B365D] shadow-[1.5px_1.5px_0px_#1B365D] hover:bg-slate-200"
                          title="Buka Tweet Asli di Tab Baru"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => openQuickReply(tweet)}
                          className="neo-btn-primary py-1.5 px-3.5 text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Balas pakai template</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full neo-card p-10 text-center text-slate-400 font-bold">
                <p>Tidak ada tweet yang sesuai dengan filter.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: HASHTAG & KATA KUNCI */}
      {activeSettingsTab === 'keywords' && (
        <div className="space-y-5">
          {/* Produk Pantauan Toggles */}
          <div className="neo-card-flat p-5 space-y-3 bg-white">
            <h3 className="font-fun font-bold text-base text-[#1B365D]">
              Produk Pantauan (Toggle Produk)
            </h3>
            <p className="text-[11px] text-slate-500 font-bold lowercase-aesthetic">
              hanya lacak calon pembeli yang mencari aplikasi berikut di X
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { id: 'netflix', name: 'Netflix', icon: '🎬' },
                { id: 'spotify', name: 'Spotify', icon: '🎵' },
                { id: 'canva', name: 'Canva Pro', icon: '🎨' },
                { id: 'youtube', name: 'YouTube Premium', icon: '▶️' },
                { id: 'chatgpt', name: 'ChatGPT Plus', icon: '🤖' },
                { id: 'disney', name: 'Disney+', icon: '🏰' },
                { id: 'capcut', name: 'CapCut Pro', icon: '🎞️' },
              ].map((p) => {
                const isWatched = xSettings.watchedProducts.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleWatchedProduct(p.id)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                      isWatched
                        ? 'bg-[#1B365D] text-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#FAC815]'
                        : 'bg-white text-slate-500 border-2 border-slate-300 hover:border-[#1B365D]'
                    }`}
                  >
                    <span>{p.icon}</span>
                    <span>{p.name}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                        isWatched ? 'bg-[#FAC815] text-[#1B365D]' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isWatched ? 'Aktif' : 'Mati'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Tag Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Hashtags */}
            <div className="neo-card-flat p-4 space-y-3 bg-white">
              <div className="flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-[#1B365D]" />
                <h4 className="font-fun font-bold text-sm text-[#1B365D]">
                  Hashtag Pantauan
                </h4>
              </div>

              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newHashtagInput}
                  onChange={(e) => setNewHashtagInput(e.target.value)}
                  placeholder="Contoh: #disney"
                  className="neo-input text-xs py-1.5 px-2.5 font-bold"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTagSubmit('hashtag', newHashtagInput, () =>
                        setNewHashtagInput('')
                      );
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    handleAddTagSubmit('hashtag', newHashtagInput, () =>
                      setNewHashtagInput('')
                    )
                  }
                  className="neo-btn-primary py-1.5 px-3 text-xs shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {xSettings.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-black px-2.5 py-1 rounded-xl bg-purple-50 text-[#1B365D] border-2 border-[#1B365D] flex items-center gap-1 shadow-[1.5px_1.5px_0px_#1B365D]"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => removeTag('hashtag', tag)}
                      className="text-slate-400 hover:text-[#E11D48] cursor-pointer"
                    >
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Buy Keywords */}
            <div className="neo-card-flat p-4 space-y-3 bg-white">
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#E11D48]" />
                <h4 className="font-fun font-bold text-sm text-[#1B365D]">
                  Tanda Ingin Membeli (WTB/Cari)
                </h4>
              </div>

              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newBuyKwInput}
                  onChange={(e) => setNewBuyKwInput(e.target.value)}
                  placeholder="Contoh: butuh segera"
                  className="neo-input text-xs py-1.5 px-2.5 font-bold"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTagSubmit('buyKeyword', newBuyKwInput, () =>
                        setNewBuyKwInput('')
                      );
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    handleAddTagSubmit('buyKeyword', newBuyKwInput, () =>
                      setNewBuyKwInput('')
                    )
                  }
                  className="neo-btn-primary py-1.5 px-3 text-xs shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {xSettings.buyKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs font-black px-2.5 py-1 rounded-xl bg-pink-50 text-[#E11D48] border-2 border-[#1B365D] flex items-center gap-1 shadow-[1.5px_1.5px_0px_#1B365D]"
                  >
                    <span>{kw}</span>
                    <button
                      type="button"
                      onClick={() => removeTag('buyKeyword', kw)}
                      className="text-slate-400 hover:text-black cursor-pointer"
                    >
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* 3. Ignore Keywords */}
            <div className="neo-card-flat p-4 space-y-3 bg-white">
              <div className="flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-slate-500" />
                <h4 className="font-fun font-bold text-sm text-[#1B365D]">
                  Abaikan Kata (Filter Negatif)
                </h4>
              </div>

              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newIgnoreKwInput}
                  onChange={(e) => setNewIgnoreKwInput(e.target.value)}
                  placeholder="Contoh: giveaway"
                  className="neo-input text-xs py-1.5 px-2.5 font-bold"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTagSubmit('ignoreKeyword', newIgnoreKwInput, () =>
                        setNewIgnoreKwInput('')
                      );
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    handleAddTagSubmit('ignoreKeyword', newIgnoreKwInput, () =>
                      setNewIgnoreKwInput('')
                    )
                  }
                  className="neo-btn py-1.5 px-3 text-xs shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {xSettings.ignoreKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs font-black px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 border-2 border-[#1B365D] flex items-center gap-1 shadow-[1.5px_1.5px_0px_#1B365D]"
                  >
                    <span>{kw}</span>
                    <button
                      type="button"
                      onClick={() => removeTag('ignoreKeyword', kw)}
                      className="text-slate-400 hover:text-black cursor-pointer"
                    >
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: API & ENGINE SETTINGS */}
      {activeSettingsTab === 'engine' && (
        <div className="space-y-5 max-w-3xl">
          {/* Main X API v2 Real Integration Card */}
          <div className="neo-card-flat p-6 space-y-5 bg-white border-2 border-[#1E293B]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#1B365D]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#1B365D] text-white flex items-center justify-center font-black text-lg border-2 border-[#1B365D] shadow-[2px_2px_0px_#FF6B95]">
                  𝕏
                </div>
                <div>
                  <h3 className="font-fun font-bold text-base text-[#1B365D] flex items-center gap-2">
                    <span>Official X (Twitter) API v2 Integration</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 font-bold lowercase-aesthetic">
                    koneksi real api developer resmi twitter untuk pencarian tweet akurat
                  </p>
                </div>
              </div>

              <div>
                {xSettings.apiKey ? (
                  <span className="text-[11px] font-black px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border-2 border-emerald-400 flex items-center gap-1.5 shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Bearer Token Terpasang</span>
                  </span>
                ) : (
                  <span className="text-[11px] font-black px-3 py-1 rounded-full bg-amber-100 text-amber-800 border-2 border-amber-400 flex items-center gap-1.5 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span>Mode Standar (Tanpa Token)</span>
                  </span>
                )}
              </div>
            </div>

            {/* Token Input Form */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-black text-[#1B365D] flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-[#FF6B95]" />
                    <span>X API Bearer Token (Official)</span>
                  </label>
                  <span className="text-[10.5px] text-slate-500 font-medium">
                    Bisa juga diatur lewat <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-slate-700">.env.local</code> (<code className="font-bold">X_BEARER_TOKEN</code>)
                  </span>
                </div>

                <div className="relative">
                  <input
                    type={showToken ? 'text' : 'password'}
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="Contoh: AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs..."
                    className="neo-input text-xs w-full py-2.5 px-3.5 pr-10 font-mono font-bold bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowToken(!showToken)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1B365D] cursor-pointer p-1"
                    title={showToken ? 'Sembunyikan Token' : 'Tampilkan Token'}
                  >
                    {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleSaveToken}
                  className="neo-btn bg-[#FF6B95] text-white hover:bg-[#ff5583] py-2 px-4 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan API Key</span>
                </button>

                <button
                  type="button"
                  onClick={handleTestToken}
                  disabled={isTestingToken || !tokenInput.trim()}
                  className="neo-btn bg-[#4E7C59] text-white hover:bg-[#3d6946] py-2 px-4 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B] disabled:opacity-50"
                >
                  <Zap className={`w-3.5 h-3.5 ${isTestingToken ? 'animate-spin' : ''}`} />
                  <span>{isTestingToken ? 'Menguji Token...' : 'Test Koneksi X API Resmi'}</span>
                </button>

                {tokenInput && (
                  <button
                    type="button"
                    onClick={handleClearToken}
                    className="neo-btn bg-slate-100 text-slate-700 hover:bg-slate-200 py-2 px-3 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1E293B]"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                    <span>Hapus Key</span>
                  </button>
                )}

                {tokenSaved && (
                  <span className="text-xs font-black text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Token Berhasil Disimpan &amp; Diaktifkan!</span>
                  </span>
                )}
              </div>

              {/* Test Result Alert Banner */}
              {testResult && (
                <div
                  className={`p-4 rounded-2xl border-2 text-xs font-medium transition-all ${
                    testResult.valid || testResult.success
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                      : 'bg-rose-50 border-rose-500 text-rose-900'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {testResult.valid || testResult.success ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className="font-black text-sm">
                        {testResult.valid || testResult.success
                          ? 'Koneksi X (Twitter) API v2 Berhasil!'
                          : 'Koneksi X API Mengalami Kendala'}
                      </p>
                      <p className="leading-relaxed">{testResult.message}</p>
                      {testResult.status === 401 && (
                        <p className="text-[11px] text-rose-700 font-bold mt-1">
                          Tips: Pastikan token yang Anda salin adalah <strong>Bearer Token</strong> (bukan API Key atau API Secret) dari Developer Portal X.
                        </p>
                      )}
                      {testResult.status === 429 && (
                        <p className="text-[11px] text-amber-700 font-bold mt-1">
                          Tips: Kuota bulanan X API v2 tercapai. Radar Aiyselle Store akan otomatis mengaktifkan RSS Engine live scraper agar feed tetap update tanpa jeda!
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Panduan Cara Mendapatkan Bearer Token X */}
            <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-xs text-[#1B365D] space-y-2.5">
              <p className="font-black flex items-center gap-1.5 text-sm">
                <span>📖 Panduan Mendapatkan Bearer Token X Gratis:</span>
              </p>
              <ol className="list-decimal list-inside space-y-1.5 text-[11.5px] leading-relaxed text-slate-700">
                <li>Buka Twitter Developer Portal di <a href="https://developer.x.com" target="_blank" rel="noopener noreferrer" className="font-bold underline text-[#FF6B95]">developer.x.com</a> dan login dengan akun 𝕏 Anda.</li>
                <li>Buat <strong>Project &amp; App</strong> baru (Free/Basic tier tersedia untuk recent search v2).</li>
                <li>Masuk ke menu <strong>Keys and Tokens</strong> pada App Anda.</li>
                <li>Cari bagian <strong>Bearer Token</strong>, lalu klik <strong>Generate / Regenerate</strong> dan salin token yang muncul.</li>
                <li>Tempel token pada form di atas lalu klik <strong>Simpan API Key</strong> atau letakkan pada file <code className="font-mono bg-white px-1 border border-slate-300 rounded font-bold">.env.local</code> dengan variabel <code className="font-mono bg-white px-1 border border-slate-300 rounded font-bold">X_BEARER_TOKEN</code>.</li>
              </ol>
            </div>

            {/* Proteksi & Fallback Engine */}
            <div className="p-4 rounded-2xl bg-pink-50/70 border-2 border-pink-200 text-xs text-[#1B365D] space-y-2">
              <p className="font-black flex items-center gap-1.5 text-sm text-[#FF6B95]">
                <ShieldCheck className="w-4 h-4 text-[#FF6B95]" />
                <span>Proteksi Anti-Limit &amp; Anti-Ban 100%</span>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[11.5px] text-slate-700 leading-relaxed">
                <li>
                  <strong>Otomatis Fallback:</strong> Jika Anda belum memiliki Bearer Token X atau kuota bulanan habis (Error 429), radar Aiyselle Store otomatis beralih ke engine Google News RSS &amp; live leads sehingga sistem tidak akan pernah error atau kosong.
                </li>
                <li>
                  <strong>Bebas Ban Akun:</strong> Balasan lead menggunakan <strong>Twitter Web Intent</strong> (`https://x.com/intent/tweet?in_reply_to=...`), sehingga tidak ada bot otomatis yang berisiko membuat akun X Anda terkena suspend.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

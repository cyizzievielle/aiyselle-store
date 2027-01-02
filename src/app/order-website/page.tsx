'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import WebsitePreviewThumb from '@/components/ui/WebsitePreviewThumb';
import AuthModal from '@/components/customer/AuthModal';
import ProfileModal from '@/components/customer/ProfileModal';
import CartModal from '@/components/customer/CartModal';
import InfoNoticeModal from '@/components/customer/InfoNoticeModal';
import { useAppStore } from '@/lib/store';
import {
  DEFAULT_WEBSITE_ORDERS,
  getDeletedWebsiteOrderIds,
  getInitialWebsiteOrders,
  saveWebsiteOrders,
  sortWebsiteOrders,
  WebsiteOrder,
  WebsiteOrderStatus,
  WebsitePricelistFile,
  WebsitePricelistItem,
} from '@/lib/website-orders-data';
import {
  fetchSupabaseWebsiteOrders,
  subscribeToWebsiteOrders,
  uploadWebsiteAssetToSupabase,
  upsertSupabaseWebsiteOrder,
} from '@/lib/supabase';
import {
  ArrowLeft,
  Check,
  Copy,
  Globe,
  Palette,
  Send,
  Sparkles,
  Store,
  MessageCircle,
  CreditCard,
  ShoppingBag,
  Image as ImageIcon,
  Plus,
  Trash2,
  FileText,
  Upload,
  Search,
  ExternalLink,
} from 'lucide-react';

const STYLE_OPTIONS = [
  'Pastel Lucu',
  'Coquette Ribbon',
  'Matcha Aesthetic',
  'Dark Cute',
  'Minimalis',
] as const;

const COLOR_PRESETS = [
  { label: '🌸 Strawberry Milk', primary: '#FF6B95', accent: '#74B483', extra: '#FFFDF9' },
  { label: '🍵 Matcha Cream', primary: '#74B483', accent: '#FF8FAB', extra: '#F7FAF7' },
  { label: '🎀 Coquette Pink', primary: '#EC4899', accent: '#F472B6', extra: '#FFF5F8' },
  { label: '🌙 Midnight Cute', primary: '#A855F7', accent: '#EC4899', extra: '#0F172A' },
] as const;

const PAYMENT_OPTIONS = [
  'QRIS',
  'DANA',
  'GoPay',
  'OVO',
  'ShopeePay',
  'LinkAja',
  'SeaBank',
  'BCA',
  'BRI',
  'Mandiri',
  'BNI',
  'BSI',
  'Bank Jago',
  'Blu by BCA',
] as const;
const FREE_HOST_OPTIONS = [
  '.vercel.app',
  '.pages.dev',
  '.github.io',
] as const;
const DOMAIN_ADDON_OPTIONS = [
  'Tidak pakai dulu',
  'Pakai domain sendiri (sudah punya)',
  '.my.id',
  '.web.id',
  '.biz.id',
  '.com',
  '.id',
  '.xyz',
  '.store',
  '.shop',
  'Custom lain',
] as const;

type WebOrderType = 'store' | 'game' | 'birthday' | 'undangan' | 'custom';

const WEB_TYPE_TABS: { id: WebOrderType; emoji: string; label: string; desc: string }[] = [
  { id: 'store', emoji: '🛍️', label: 'Website Store', desc: 'App prem / toko online' },
  { id: 'game', emoji: '🎮', label: 'Web Game Needs', desc: 'Top up / Robux / MLBB' },
  { id: 'birthday', emoji: '🎂', label: 'Web Birthday', desc: 'Ucapan ultah interaktif' },
  { id: 'undangan', emoji: '💌', label: 'Web Undangan', desc: 'Nikah / event / RSVP' },
  { id: 'custom', emoji: '✨', label: 'Web Lainnya', desc: 'Bio link / portfolio' },
];

const GAME_NEEDS_SERVICES = [
  'Robux Via Send',
  'Robux Via Login',
  'Robux Gift Gamepass',
  'Roblox Blox Fruits / Pet',
  'Diamond MLBB',
  'MLBB Weekly Diamond Pass',
  'Gift Skin / Starlight MLBB',
  'Free Fire Diamond',
  'Valorant Points',
  'Genshin Impact Genesis',
  'Honkai: Star Rail',
  'PUBG Mobile UC',
  'Honor of Kings Tokens',
  'Steam Wallet / Gift',
  'Nitro / Discord Boost',
  'Jasa Joki / Rank Boost',
  'Voucher & Game Pass',
] as const;

const GAME_STORE_FEATURES = [
  '🎮 Form Input ID / Username + Server',
  '🔎 Cek Nickname Game Otomatis',
  '🧮 Kalkulator Rate & Tax Robux',
  '⚡ Estimasi Proses Kilat (1–20 mnt)',
  '🏷️ Kategori Game & Filter Harga',
  '🔐 Akses Admin Panel',
  '📊 Rekap Order & Keuangan',
  '🛒 Keranjang Belanja (Cart)',
  '🎟️ Voucher & Kode Promo',
  '🧾 Invoice & Upload Bukti Bayar',
  '🔒 Link Invoice Privat (Buyer & Admin)',
  '📜 Riwayat Order Pelanggan',
  '🔍 Track Order Website',
  '🏆 Leaderboard Top Sultan / Buyers',
  '💎 Loyalty Poin / Cashback Member',
  '🎧 Backsound Musik Estetik',
  '💬 Testimoni Wall & Channel Proof',
  '📱 Notifikasi WhatsApp Otomatis',
  '💬 Floating Chat WhatsApp CS',
  '🌙 Dark / Light Mode Toggle',
  '📦 Database Cloud (Supabase Live)',
  '📄 Export Rekap Excel / PDF',
] as const;

const WEB_PRICE_TIERS = [
  { price: 90000, label: '90k', desc: 'Basic' },
  { price: 95000, label: '95k', desc: 'Cute' },
  { price: 100000, label: '100k', desc: 'Standard' },
  { price: 110000, label: '110k', desc: 'Plus' },
  { price: 120000, label: '120k', desc: 'Populer' },
  { price: 130000, label: '130k', desc: 'Pro' },
  { price: 140000, label: '140k', desc: 'Extra' },
  { price: 150000, label: '150k', desc: 'Custom' },
  { price: 175000, label: '175k', desc: 'Admin' },
  { price: 200000, label: '200k', desc: 'Premium' },
  { price: 250000, label: '250k', desc: 'Full Custom' },
] as const;

const BIRTHDAY_FEATURES = [
  'Tiup Lilin Interaktif 🎂',
  'Amplop Surat Ucapan 💌',
  'Efek Kembang Api / Confetti 🎆',
  'Galeri Foto Kenangan 📸',
  'Musik Latar Otomatis 🎶',
  'Mini Quiz / Game Lucu 🎮',
] as const;

const CUSTOM_WEB_PURPOSES = [
  '🎀 Bio Link / Linktree Lucu',
  '💼 Portfolio & CV Kreatif',
  '🏢 Company / UMKM Profile',
  '🎮 Server / Komunitas Discord',
  '📸 Galeri / Fanbase / Carrd',
  '📝 Katalog Jasa / Pricelist',
  '🚀 Landing Page Produk',
  '🌷 Custom Bebas',
] as const;

const CUSTOM_WEB_FEATURE_OPTIONS = [
  'Musik Player Otomatis 🎶',
  'Animasi Lucu & 3D Tilt ✨',
  'Dark / Light Mode Toggle 🌙',
  'Galeri Foto / Video 📸',
  'Form Kontak / Order ke WA 💌',
  'Efek Kursor / Sparkle 🌸',
  'Custom Font Aesthetic 🖋️',
  'Badge Status / Counter 👀',
] as const;

const STORE_FEATURES = [
  '🔐 Akses Admin Panel',
  '💬 Live Chat Real-Time (Buyer & Admin)',
  '⚡ Auto-Send Akun / Delivery Otomatis',
  '📦 Manajemen Stok Produk Real-Time',
  '🛡️ Klaim Garansi & Tiket Bantuan',
  '💳 QRIS Dinamis / Auto-Verifikasi Bayar',
  '📊 Rekap Order & Statistik Omzet',
  '🛒 Keranjang Belanja (Cart)',
  '🎟️ Voucher, Kode Promo & Flash Sale',
  '🤝 Sistem Reseller & Harga Khusus',
  '👤 Akun Member & Login Pelanggan',
  '💎 Loyalty Card / Poin Member',
  '🔔 Reminder Perpanjangan Langganan',
  '🧾 Invoice & Upload Bukti Bayar',
  '🔒 Link Invoice Privat (Buyer & Admin)',
  '📜 Riwayat Order Pelanggan',
  '🔎 Filter Kategori, Search & Wishlist',
  '🏆 Leaderboard Top Buyers',
  '💘 Kuis Rekomendasi Paket',
  '💬 Testimoni Wall & Form Review',
  '🔍 Track Order Website',
  '📱 Notifikasi WhatsApp Otomatis',
  '💬 Floating Chat WhatsApp CS',
  '🔔 Notifikasi Real-Time Order Masuk',
  '📦 Database Cloud (Supabase Live)',
  '📄 Export Rekap Excel / PDF',
  '🎧 Backsound Musik Estetik',
  '✨ Loading Splash & Popup S&K',
  '🌙 Dark / Light Mode Toggle',
] as const;

interface CustomLinkRowItem {
  id: string;
  label: string;
  value: string;
}

interface ProductRowItem {
  id: string;
  name: string;
  typeDuration: string;
  price: string;
  cost: string;
}

const STATUS_META: Record<
  WebsiteOrderStatus,
  { label: string; step: number; badgeClass: string; emoji: string }
> = {
  queued: {
    label: 'Antrean',
    step: 1,
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    emoji: '⏳',
  },
  building: {
    label: 'Dikerjakan',
    step: 2,
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    emoji: '🛠️',
  },
  preview: {
    label: 'Preview',
    step: 3,
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
    emoji: '👀',
  },
  live: {
    label: 'Live! 🚀',
    step: 4,
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    emoji: '✨',
  },
};

export default function OrderWebsitePage() {
  const { isAdminAuthenticated } = useAppStore();
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pageTab, setPageTab] = useState<'choose' | 'form' | 'track'>('choose');
  const [websiteOrders, setWebsiteOrders] = useState<WebsiteOrder[]>(DEFAULT_WEBSITE_ORDERS);
  const [lastSavedOrderId, setLastSavedOrderId] = useState<string | null>(null);
  const [lastSavedAccessKey, setLastSavedAccessKey] = useState<string>('');
  const [myInvoiceIds, setMyInvoiceIds] = useState<string[]>([]);
  const [trackQuery, setTrackQuery] = useState('');
  const [trackStatusFilter, setTrackStatusFilter] = useState<'all' | WebsiteOrderStatus>('all');
  const [webType, setWebType] = useState<WebOrderType>('store');

  // Game Needs fields
  const [selectedGameServices, setSelectedGameServices] = useState<string[]>([
    'Robux Via Send',
    'Diamond MLBB',
  ]);
  const [gameTargetInputNote, setGameTargetInputNote] = useState('ID + Server / Username Roblox');
  const [selectedGameFeatures, setSelectedGameFeatures] = useState<string[]>([
    '🎮 Form Input ID / Username + Server',
    '🔐 Akses Admin Panel',
    '🧾 Invoice & Upload Bukti Bayar',
    '🔍 Track Order Website',
  ]);

  useEffect(() => {
    const initial = getInitialWebsiteOrders();
    setWebsiteOrders(initial);
    if (typeof window !== 'undefined') {
      const tab = new URLSearchParams(window.location.search).get('tab');
      if (tab === 'track' || tab === 'form') {
        setPageTab(tab);
      }
    }

    let active = true;
    const syncRemote = () => {
      fetchSupabaseWebsiteOrders().then((remote) => {
        if (!active || !remote || remote.length === 0) return;
        const deletedIds = getDeletedWebsiteOrderIds();
        setWebsiteOrders((prev) => {
          const byId = new Map<string, WebsiteOrder>();
          prev.forEach((o) => byId.set(o.id, o));
          remote.forEach((o) => {
            if (!deletedIds.has(o.id)) byId.set(o.id, o);
          });
          const merged = sortWebsiteOrders(Array.from(byId.values()));
          saveWebsiteOrders(merged);
          return merged;
        });
      });
    };
    syncRemote();
    const unsub = subscribeToWebsiteOrders(syncRemote);
    return () => {
      active = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (pageTab !== 'track') return;
    fetchSupabaseWebsiteOrders().then((remote) => {
      if (!remote || remote.length === 0) return;
      const deletedIds = getDeletedWebsiteOrderIds();
      setWebsiteOrders((prev) => {
        const byId = new Map<string, WebsiteOrder>();
        prev.forEach((o) => byId.set(o.id, o));
        remote.forEach((o) => {
          if (!deletedIds.has(o.id)) byId.set(o.id, o);
        });
        const merged = sortWebsiteOrders(Array.from(byId.values()));
        saveWebsiteOrders(merged);
        return merged;
      });
    });
  }, [pageTab]);

  // Birthday fields
  const [bdayRecipient, setBdayRecipient] = useState('');
  const [bdayAge, setBdayAge] = useState('');
  const [bdayDate, setBdayDate] = useState('');
  const [bdaySender, setBdaySender] = useState('');
  const [bdayMessage, setBdayMessage] = useState('');
  const [bdayMusic, setBdayMusic] = useState('');
  const [bdayPhotos, setBdayPhotos] = useState('Kirim foto via chat WA');
  const [bdayFeatures, setBdayFeatures] = useState<string[]>([
    'Tiup Lilin Interaktif 🎂',
    'Amplop Surat Ucapan 💌',
    'Musik Latar Otomatis 🎶',
  ]);

  // Undangan fields
  const [eventTitle, setEventTitle] = useState('');
  const [eventDateTime, setEventDateTime] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventMusic, setEventMusic] = useState('');
  const [eventRsvpWa, setEventRsvpWa] = useState('');
  const [eventGiftAccount, setEventGiftAccount] = useState('');
  const [eventGalleryNote, setEventGalleryNote] = useState('Kirim foto via chat WA');

  // Custom / Web Lainnya fields
  const [customWebName, setCustomWebName] = useState('');
  const [customWebPurpose, setCustomWebPurpose] = useState('🎀 Bio Link / Linktree Lucu');
  const [customWebTagline, setCustomWebTagline] = useState('');
  const [customWebContent, setCustomWebContent] = useState('');
  const [customWebFeaturesList, setCustomWebFeaturesList] = useState<string[]>([
    'Animasi Lucu & 3D Tilt ✨',
    'Form Kontak / Order ke WA 💌',
  ]);
  const [customWebExtraFeature, setCustomWebExtraFeature] = useState('');
  const [customLinkRows, setCustomLinkRows] = useState<CustomLinkRowItem[]>([]);
  const [draftLinkLabel, setDraftLinkLabel] = useState('');
  const [draftLinkValue, setDraftLinkValue] = useState('');
  const [customMusicNote, setCustomMusicNote] = useState('');
  const [customPhotoNote, setCustomPhotoNote] = useState('Kirim foto/logo via chat WA');

  // Identitas Toko
  const [storeName, setStoreName] = useState('');
  const [tagline, setTagline] = useState('');
  const [onlineHours, setOnlineHours] = useState('08.00 – 23.00 WIB');
  const [logoNote, setLogoNote] = useState('Kirim gambar via chat WA');
  const [bannerNote, setBannerNote] = useState('Kirim gambar via chat WA');

  // Tema & Desain
  const [primaryColor, setPrimaryColor] = useState('#FF6B95');
  const [accentColor, setAccentColor] = useState('#74B483');
  const [extraColor, setExtraColor] = useState('#FFFDF9');
  const [viewStyle, setViewStyle] = useState<string>('Pastel Lucu');
  const [specialRequest, setSpecialRequest] = useState('');

  // Kontak & Sosmed
  const [whatsapp, setWhatsapp] = useState('');
  const [telegram, setTelegram] = useState('');
  const [twitterX, setTwitterX] = useState('');
  const [instagram, setInstagram] = useState('');

  // Produk & Pricelist
  const [categories, setCategories] = useState('Streaming, Musik, AI, Editing');
  const [productList, setProductList] = useState('');
  const [productRows, setProductRows] = useState<ProductRowItem[]>([]);
  const [draftAppName, setDraftAppName] = useState('');
  const [draftTypeDuration, setDraftTypeDuration] = useState('');
  const [draftPrice, setDraftPrice] = useState('');
  const [draftCost, setDraftCost] = useState('');
  const [promoCode, setPromoCode] = useState('HEMAT10');
  const [warrantyTerms, setWarrantyTerms] = useState('Full Garansi Replace 100% sesuai S&K');

  // Pembayaran & Admin
  const [selectedPayments, setSelectedPayments] = useState<string[]>(['QRIS', 'DANA']);
  const [paymentDetail, setPaymentDetail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  // Fitur Website Store
  const [selectedStoreFeatures, setSelectedStoreFeatures] = useState<string[]>([
    '🔐 Akses Admin Panel',
    '🛡️ Klaim Garansi & Tiket Bantuan',
    '📊 Rekap Order & Statistik Omzet',
    '🛒 Keranjang Belanja (Cart)',
    '🧾 Invoice & Upload Bukti Bayar',
  ]);
  const [storeExtraFeature, setStoreExtraFeature] = useState('');

  const toggleStoreFeature = (feat: string) => {
    setSelectedStoreFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  // Link & Testi
  const [freeSubdomainName, setFreeSubdomainName] = useState('');
  const [freeHostSuffix, setFreeHostSuffix] = useState<string>('.pages.dev');
  const [domainAddon, setDomainAddon] = useState<string>('Tidak pakai dulu');
  const [customDomainName, setCustomDomainName] = useState('');
  const [testiLink, setTestiLink] = useState('');
  const [extraLink, setExtraLink] = useState('');
  const [selectedWebPrice, setSelectedWebPrice] = useState<number>(90000);
  const [showInvoiceQris, setShowInvoiceQris] = useState(false);
  const [logoUrl, setLogoUrl] = useState('');
  const [bannerUrl, setBannerUrl] = useState('');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');
  const [pricelistFiles, setPricelistFiles] = useState<WebsitePricelistFile[]>([]);
  const [uploadingField, setUploadingField] = useState<string>('');
  const [copiedInvoiceLink, setCopiedInvoiceLink] = useState(false);

  const togglePayment = (method: string) => {
    setSelectedPayments((prev) =>
      prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method]
    );
  };

  const toggleBdayFeature = (feat: string) => {
    setBdayFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const toggleCustomFeature = (feat: string) => {
    setCustomWebFeaturesList((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleAddCustomLinkRow = () => {
    if (!draftLinkLabel.trim()) return;
    setCustomLinkRows((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: draftLinkLabel.trim(),
        value: draftLinkValue.trim() || '-',
      },
    ]);
    setDraftLinkLabel('');
    setDraftLinkValue('');
  };

  const handleRemoveCustomLinkRow = (id: string) => {
    setCustomLinkRows((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddProductRow = () => {
    if (!draftAppName.trim() || !draftPrice.trim()) return;
    setProductRows((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: draftAppName.trim(),
        typeDuration: draftTypeDuration.trim() || '1 Bulan',
        price: draftPrice.trim(),
        cost: draftCost.trim(),
      },
    ]);
    setDraftAppName('');
    setDraftTypeDuration('');
    setDraftPrice('');
    setDraftCost('');
  };

  const handleRemoveProductRow = (id: string) => {
    setProductRows((prev) => prev.filter((r) => r.id !== id));
  };

  const completionPercent = useMemo(() => {
    if (webType === 'birthday') {
      const checks = [
        Boolean(bdayRecipient.trim()),
        Boolean(bdaySender.trim()),
        Boolean(bdayMessage.trim()),
        Boolean(whatsapp.trim()),
        Boolean(freeSubdomainName.trim() || customDomainName.trim()),
      ];
      return Math.round((checks.filter(Boolean).length / checks.length) * 100);
    }
    if (webType === 'undangan') {
      const checks = [
        Boolean(eventTitle.trim()),
        Boolean(eventDateTime.trim()),
        Boolean(eventLocation.trim()),
        Boolean(whatsapp.trim()),
        Boolean(freeSubdomainName.trim() || customDomainName.trim()),
      ];
      return Math.round((checks.filter(Boolean).length / checks.length) * 100);
    }
    if (webType === 'custom') {
      const checks = [
        Boolean(customWebName.trim()),
        Boolean(customLinkRows.length > 0 || customWebContent.trim()),
        Boolean(whatsapp.trim()),
        Boolean(freeSubdomainName.trim() || customDomainName.trim()),
      ];
      return Math.round((checks.filter(Boolean).length / checks.length) * 100);
    }
    const checks = [
      Boolean(storeName.trim()),
      Boolean(tagline.trim()),
      Boolean(whatsapp.trim()),
      Boolean(webType === 'game' ? selectedGameServices.length > 0 : categories.trim()),
      Boolean(productRows.length > 0 || productList.trim()),
      selectedPayments.length > 0,
      Boolean(freeSubdomainName.trim() || customDomainName.trim()),
    ];
    const doneCount = checks.filter(Boolean).length;
    return Math.round((doneCount / checks.length) * 100);
  }, [
    webType,
    bdayRecipient,
    bdaySender,
    bdayMessage,
    eventTitle,
    eventDateTime,
    eventLocation,
    customWebName,
    customLinkRows.length,
    customWebContent,
    storeName,
    tagline,
    whatsapp,
    categories,
    productRows.length,
    productList,
    selectedPayments.length,
    freeSubdomainName,
    customDomainName,
  ]);

  const formattedForm = useMemo(() => {
    const freeLink = freeSubdomainName.trim()
      ? `${freeSubdomainName.trim().toLowerCase().replace(/[^a-z0-9-]/g, '')}${freeHostSuffix}`
      : `(${freeHostSuffix})`;

    const domainText =
      domainAddon === 'Tidak pakai dulu'
        ? '-'
        : customDomainName.trim()
        ? `${customDomainName.trim()} (${domainAddon})`
        : domainAddon;

    const paymentText =
      selectedPayments.length > 0
        ? `${selectedPayments.join(', ')}${paymentDetail.trim() ? ` (${paymentDetail.trim()})` : ''}`
        : paymentDetail.trim() || '-';

    const rowLines = productRows.map(
      (r) => `    • ${r.name} | ${r.typeDuration} | ${r.price}${r.cost ? ` | modal ${r.cost}` : ''}`
    );
    const textLines = productList.trim()
      ? productList
          .trim()
          .split('\n')
          .map((l) => `    • ${l}`)
      : [];
    const combinedProducts = [...rowLines, ...textLines];
    const productSectionText = combinedProducts.length > 0 ? combinedProducts.join('\n') : '    -';

    if (webType === 'birthday') {
      return [
        '══════════════════════════════',
        'FORM DATA CUSTOM WEB BIRTHDAY',
        'Aiyselle Digital Studio',
        '══════════════════════════════',
        '',
        '[1] DATA PENERIMA & UCAPAN',
        `• Nama Penerima   : ${bdayRecipient.trim() || '-'}`,
        `• Ulang Tahun Ke- : ${bdayAge.trim() || '-'}`,
        `• Tanggal         : ${bdayDate.trim() || '-'}`,
        `• Pengirim        : ${bdaySender.trim() || '-'}`,
        `• Pesan / Ucapan  : ${bdayMessage.trim() || '-'}`,
        '',
        '[2] FITUR, MUSIK & GALERI',
        `• Fitur Dipilih   : ${bdayFeatures.length > 0 ? bdayFeatures.join(', ') : '-'}`,
        `• Musik Latar     : ${bdayMusic.trim() || '-'}`,
        `• Galeri Foto     : ${bdayPhotos.trim() || '(kirim via WhatsApp)'}`,
        '',
        '[3] TEMA & DESAIN',
        `• Warna Utama     : ${primaryColor}`,
        `• Warna Aksen     : ${accentColor}`,
        `• Warna Tambahan  : ${extraColor}`,
        `• Gaya Tampilan   : ${viewStyle}`,
        `• Catatan Khusus  : ${specialRequest.trim() || '-'}`,
        '',
        '[4] KONTAK & DOMAIN',
        `• WhatsApp        : ${whatsapp.trim() || '-'}`,
        `• Subdomain Gratis: ${freeLink}`,
        `• Domain Add-On   : ${domainText}`,
        '',
        '──────────────────────────────',
        'Aiyselle Digital Studio • aiyselle.my.id',
      ].join('\n');
    }

    if (webType === 'undangan') {
      return [
        '══════════════════════════════',
        'FORM DATA WEB UNDANGAN / EVENT',
        'Aiyselle Digital Studio',
        '══════════════════════════════',
        '',
        '[1] DETAIL ACARA',
        `• Judul / Mempelai: ${eventTitle.trim() || '-'}`,
        `• Tanggal & Waktu : ${eventDateTime.trim() || '-'}`,
        `• Lokasi / Maps   : ${eventLocation.trim() || '-'}`,
        `• Galeri Foto     : ${eventGalleryNote.trim() || '(kirim via WhatsApp)'}`,
        `• Musik Latar     : ${eventMusic.trim() || '-'}`,
        `• RSVP WhatsApp   : ${eventRsvpWa.trim() || whatsapp.trim() || '-'}`,
        `• Amplop Digital  : ${eventGiftAccount.trim() || '-'}`,
        '',
        '[2] TEMA & DESAIN',
        `• Warna Utama     : ${primaryColor}`,
        `• Warna Aksen     : ${accentColor}`,
        `• Warna Tambahan  : ${extraColor}`,
        `• Gaya Tampilan   : ${viewStyle}`,
        `• Catatan Khusus  : ${specialRequest.trim() || '-'}`,
        '',
        '[3] KONTAK & DOMAIN',
        `• WhatsApp        : ${whatsapp.trim() || '-'}`,
        `• Subdomain Gratis: ${freeLink}`,
        `• Domain Add-On   : ${domainText}`,
        '',
        '──────────────────────────────',
        'Aiyselle Digital Studio • aiyselle.my.id',
      ].join('\n');
    }

    if (webType === 'custom') {
      const customLinkLines = customLinkRows.map((r) => `  • ${r.label} : ${r.value}`);
      const customTextLines = customWebContent.trim()
        ? customWebContent
            .trim()
            .split('\n')
            .map((l) => `  • ${l}`)
        : [];
      const combinedCustomContent = [...customLinkLines, ...customTextLines];
      const customContentText =
        combinedCustomContent.length > 0 ? combinedCustomContent.join('\n') : '  -';

      const allFeatures = [
        ...customWebFeaturesList,
        ...(customWebExtraFeature.trim() ? [customWebExtraFeature.trim()] : []),
      ];

      return [
        '══════════════════════════════',
        'FORM DATA CUSTOM WEBSITE',
        'Aiyselle Digital Studio',
        '══════════════════════════════',
        '',
        '[1] IDENTITAS WEBSITE',
        `• Nama Web/Brand  : ${customWebName.trim() || '-'}`,
        `• Jenis / Tujuan  : ${customWebPurpose.trim() || '-'}`,
        `• Tagline / Bio   : ${customWebTagline.trim() || '-'}`,
        `• Foto / Logo     : ${customPhotoNote.trim() || '(kirim via WhatsApp)'}`,
        `• Musik Latar     : ${customMusicNote.trim() || '-'}`,
        '',
        '[2] DAFTAR TAUTAN & KONTEN',
        `${customContentText}`,
        '',
        '[3] FITUR INTERAKTIF',
        `• Fitur Dipilih   : ${allFeatures.length > 0 ? allFeatures.join(', ') : '-'}`,
        '',
        '[4] TEMA & DESAIN',
        `• Warna Utama     : ${primaryColor}`,
        `• Warna Aksen     : ${accentColor}`,
        `• Warna Tambahan  : ${extraColor}`,
        `• Gaya Tampilan   : ${viewStyle}`,
        `• Catatan Khusus  : ${specialRequest.trim() || '-'}`,
        '',
        '[5] KONTAK & DOMAIN',
        `• WhatsApp        : ${whatsapp.trim() || '-'}`,
        `• Instagram / X   : ${instagram.trim() || twitterX.trim() || '-'}`,
        `• Subdomain Gratis: ${freeLink}`,
        `• Domain Add-On   : ${domainText}`,
        `• Link Tambahan   : ${extraLink.trim() || '-'}`,
        '',
        '──────────────────────────────',
        'Aiyselle Digital Studio • aiyselle.my.id',
      ].join('\n');
    }

    if (webType === 'game') {
      const allGameFeatures = [
        ...selectedGameFeatures,
        ...(storeExtraFeature.trim() ? [storeExtraFeature.trim()] : []),
      ];

      return [
        '══════════════════════════════',
        'FORM DATA WEB STORE GAME NEEDS',
        'Aiyselle Digital Studio',
        '══════════════════════════════',
        '',
        '[1] IDENTITAS TOKO',
        `• Nama Toko       : ${storeName.trim() || '-'}`,
        `• Tagline         : ${tagline.trim() || '-'}`,
        `• Jam Operasional : ${onlineHours.trim() || '-'}`,
        `• Logo Profil     : ${logoNote.trim() || '(kirim gambar)'}`,
        `• Banner Toko     : ${bannerNote.trim() || '(kirim gambar)'}`,
        '',
        '[2] LAYANAN & PRICELIST GAME',
        `• Layanan Game    : ${selectedGameServices.length > 0 ? selectedGameServices.join(', ') : '-'}`,
        `• Input Data Buyer: ${gameTargetInputNote.trim() || '-'}`,
        `• Daftar Produk   :\n${productSectionText}`,
        `• Kode Promo      : ${promoCode.trim() || 'Tidak ada'}`,
        `• Ketentuan Proses: ${warrantyTerms.trim() || '-'}`,
        '',
        '[3] TEMA & DESAIN',
        `• Warna Utama     : ${primaryColor}`,
        `• Warna Aksen     : ${accentColor}`,
        `• Warna Tambahan  : ${extraColor}`,
        `• Gaya Tampilan   : ${viewStyle}`,
        `• Catatan Khusus  : ${specialRequest.trim() || '-'}`,
        '',
        '[4] KONTAK, PEMBAYARAN & ADMIN',
        `• WhatsApp        : ${whatsapp.trim() || '-'}`,
        `• Telegram        : ${telegram.trim() || '-'}`,
        `• X / Twitter     : ${twitterX.trim() || '-'}`,
        `• Metode Bayar    : ${paymentText}`,
        `• Sandi Admin     : ${adminPassword.trim() || '-'}`,
        '',
        '[5] FITUR WEBSITE',
        `• Fitur Dipilih   : ${allGameFeatures.length > 0 ? allGameFeatures.join(', ') : '-'}`,
        '',
        '[6] DOMAIN & TAUTAN',
        `• Subdomain Gratis: ${freeLink}`,
        `• Domain Add-On   : ${domainText}`,
        `• Link Testimoni  : ${testiLink.trim() || '-'}`,
        `• Link Tambahan   : ${extraLink.trim() || '-'}`,
        '',
        '──────────────────────────────',
        'Aiyselle Digital Studio • aiyselle.my.id',
      ].join('\n');
    }

    const allStoreFeatures = [
      ...selectedStoreFeatures,
      ...(storeExtraFeature.trim() ? [storeExtraFeature.trim()] : []),
    ];

    return [
      '══════════════════════════════',
      'FORM DATA CUSTOM WEBSITE STORE',
      'Aiyselle Digital Studio',
      '══════════════════════════════',
      '',
      '[1] IDENTITAS TOKO',
      `• Nama Toko       : ${storeName.trim() || '-'}`,
      `• Tagline         : ${tagline.trim() || '-'}`,
      `• Jam Operasional : ${onlineHours.trim() || '-'}`,
      `• Logo Profil     : ${logoNote.trim() || '(kirim gambar)'}`,
      `• Banner Toko     : ${bannerNote.trim() || '(kirim gambar)'}`,
      '',
      '[2] TEMA & DESAIN',
      `• Warna Utama     : ${primaryColor}`,
      `• Warna Aksen     : ${accentColor}`,
      `• Warna Tambahan  : ${extraColor}`,
      `• Gaya Tampilan   : ${viewStyle}`,
      `• Catatan Khusus  : ${specialRequest.trim() || '-'}`,
      '',
      '[3] KONTAK & MEDIA SOSIAL',
      `• WhatsApp        : ${whatsapp.trim() || '-'}`,
      `• Telegram        : ${telegram.trim() || '-'}`,
      `• X / Twitter     : ${twitterX.trim() || '-'}`,
      `• Instagram       : ${instagram.trim() || '-'}`,
      '',
      '[4] PRODUK & PRICELIST',
      `• Kategori        : ${categories.trim() || '-'}`,
      `• Daftar Produk   :\n${productSectionText}`,
      `• Kode Promo      : ${promoCode.trim() || 'Tidak ada'}`,
      `• Ketentuan       : ${warrantyTerms.trim() || '-'}`,
      '',
      '[5] PEMBAYARAN & ADMIN',
      `• Metode Bayar    : ${paymentText}`,
      `• Sandi Admin     : ${adminPassword.trim() || '-'}`,
      '',
      '[6] FITUR WEBSITE',
      `• Fitur Dipilih   : ${allStoreFeatures.length > 0 ? allStoreFeatures.join(', ') : '-'}`,
      '',
      '[7] DOMAIN & TAUTAN',
      `• Subdomain Gratis: ${freeLink}`,
      `• Domain Add-On   : ${domainText}`,
      `• Link Testimoni  : ${testiLink.trim() || '-'}`,
      `• Link Tambahan   : ${extraLink.trim() || '-'}`,
      '',
      '──────────────────────────────',
      'Aiyselle Digital Studio • aiyselle.my.id',
    ].join('\n');
  }, [
    storeName,
    tagline,
    onlineHours,
    logoNote,
    bannerNote,
    primaryColor,
    accentColor,
    extraColor,
    viewStyle,
    specialRequest,
    whatsapp,
    telegram,
    twitterX,
    instagram,
    categories,
    productList,
    productRows,
    promoCode,
    warrantyTerms,
    selectedPayments,
    paymentDetail,
    adminPassword,
    selectedStoreFeatures,
    storeExtraFeature,
    freeSubdomainName,
    freeHostSuffix,
    domainAddon,
    customDomainName,
    testiLink,
    extraLink,
    webType,
    bdayRecipient,
    bdayAge,
    bdayDate,
    bdaySender,
    bdayMessage,
    bdayMusic,
    bdayPhotos,
    bdayFeatures,
    eventTitle,
    eventDateTime,
    eventLocation,
    eventMusic,
    eventRsvpWa,
    eventGiftAccount,
    eventGalleryNote,
    customWebName,
    customWebPurpose,
    customWebTagline,
    customWebContent,
    customWebFeaturesList,
    customWebExtraFeature,
    customLinkRows,
    customMusicNote,
    customPhotoNote,
  ]);

  const handleCopyForm = () => {
    navigator.clipboard.writeText(formattedForm);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aiyselle_my_website_invoices');
      if (saved) setMyInvoiceIds(JSON.parse(saved));
    } catch {
      // ignore
    }
    let active = true;
    fetchSupabaseWebsiteOrders().then((remote) => {
      if (!active || remote.length === 0) return;
      setWebsiteOrders((prev) => {
        const byId = new Map<string, WebsiteOrder>();
        prev.forEach((o) => byId.set(o.id, o));
        remote.forEach((o) => byId.set(o.id, o));
        const merged = Array.from(byId.values());
        saveWebsiteOrders(merged);
        return merged;
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const parsedPricelistItems = useMemo<WebsitePricelistItem[]>(() => {
    if (productRows.length > 0) {
      return productRows.map((r) => ({
        app: r.name,
        variant: r.typeDuration,
        price: r.price,
        modal: r.cost || '',
      }));
    }
    if (!productList.trim()) return [];
    return productList
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && l.includes('|'))
      .map((l) => {
        const parts = l.replace(/^[•\-\*]\s*/, '').split('|').map((s) => s.trim());
        return {
          app: parts[0] || '',
          variant: parts[1] || '-',
          price: parts[2] || '-',
          modal: parts[3] || '',
        };
      })
      .filter((item) => item.app);
  }, [productRows, productList]);

  const draftInvoiceId = useMemo(
    () => lastSavedOrderId || `WEB-${String(websiteOrders.length + 1).padStart(3, '0')}`,
    [lastSavedOrderId, websiteOrders.length]
  );

  const handleUploadImageAsset = async (
    folder: 'logo' | 'banner' | 'proof',
    file?: File
  ) => {
    if (!file) return;
    setUploadingField(folder);
    const res = await uploadWebsiteAssetToSupabase(draftInvoiceId, folder, file);
    if (res.url) {
      if (folder === 'logo') {
        setLogoUrl(res.url);
        setLogoNote(`Terlampir di invoice (${file.name})`);
      } else if (folder === 'banner') {
        setBannerUrl(res.url);
        setBannerNote(`Terlampir di invoice (${file.name})`);
      } else {
        setPaymentProofUrl(res.url);
      }
    }
    setUploadingField('');
  };

  const handleUploadPricelistFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingField('pricelist');
    const uploaded: WebsitePricelistFile[] = [];
    for (const file of files) {
      const res = await uploadWebsiteAssetToSupabase(draftInvoiceId, 'pricelist', file);
      if (res.url) {
        uploaded.push({
          name: file.name,
          url: res.url,
          size: file.size,
          type: file.type,
        });
      }
    }
    if (uploaded.length > 0) {
      setPricelistFiles((prev) => [...prev, ...uploaded]);
    }
    setUploadingField('');
  };

  const saveCurrentOrderToWeb = (): { id: string; key: string } => {
    const newId = lastSavedOrderId || `WEB-${String(websiteOrders.length + 1).padStart(3, '0')}`;
    const existingOrder = websiteOrders.find((o) => o.id === newId);
    const accessKey =
      lastSavedAccessKey ||
      existingOrder?.accessKey ||
      Math.random().toString(36).slice(2, 10);
    const resolvedName =
      webType === 'store' || webType === 'game'
        ? storeName.trim() || (webType === 'game' ? 'Custom Game Store' : 'Custom Store')
        : webType === 'birthday'
        ? `Birthday: ${bdayRecipient.trim() || 'Special'}`
        : webType === 'undangan'
        ? eventTitle.trim() || 'Undangan Event'
        : customWebName.trim() || 'Custom Website';

    const resolvedTarget = freeSubdomainName.trim()
      ? `https://${freeSubdomainName.trim().toLowerCase().replace(/[^a-z0-9-]/g, '')}${freeHostSuffix}`
      : customDomainName.trim()
      ? `https://${customDomainName.trim()}`
      : '-';

    const newOrder: WebsiteOrder = {
      id: newId,
      accessKey,
      webType,
      storeName: resolvedName,
      tagline:
        webType === 'store' || webType === 'game'
          ? tagline.trim() || '-'
          : webType === 'birthday'
          ? bdaySender.trim() || '-'
          : webType === 'undangan'
          ? eventDateTime.trim() || '-'
          : customWebTagline.trim() || '-',
      onlineHours: onlineHours.trim() || '-',
      logoNote: logoNote.trim() || '-',
      bannerNote: bannerNote.trim() || '-',
      logoUrl: logoUrl || undefined,
      bannerUrl: bannerUrl || undefined,
      paymentProofUrl: paymentProofUrl || undefined,
      price: selectedWebPrice,
      pricelistFiles: pricelistFiles.length > 0 ? pricelistFiles : undefined,
      pricelistItems: parsedPricelistItems.length > 0 ? parsedPricelistItems : undefined,
      colors: `${primaryColor}, ${accentColor}, ${extraColor}`,
      style: viewStyle,
      specialRequest: specialRequest.trim() || '-',
      whatsapp: whatsapp.trim() || '-',
      telegram: telegram.trim() || '-',
      twitter: twitterX.trim() || '-',
      instagram: instagram.trim() || '-',
      categories:
        webType === 'game'
          ? selectedGameServices.join(', ') || 'Game Needs'
          : categories.trim() || '-',
      productList: productList.trim() || '-',
      promoCode: promoCode.trim() || '-',
      warrantyTerms: warrantyTerms.trim() || '-',
      paymentMethods: selectedPayments.join(', ') || '-',
      adminPassword: adminPassword.trim() ? '••••••••' : '-',
      targetUrl: resolvedTarget,
      domainAddon:
        domainAddon === 'Tidak pakai dulu'
          ? '-'
          : customDomainName.trim()
          ? `${customDomainName.trim()} (${domainAddon})`
          : domainAddon,
      testiLink: testiLink.trim() || '-',
      status: 'queued',
      progressNote: 'Form baru masuk dari website, menunggu konfirmasi admin ✨',
      createdAt: new Date().toISOString(),
      rawForm: formattedForm,
    };

    const updated = websiteOrders.some((o) => o.id === newId)
      ? websiteOrders.map((o) => (o.id === newId ? newOrder : o))
      : [newOrder, ...websiteOrders];
    setWebsiteOrders(updated);
    saveWebsiteOrders(updated);
    setLastSavedOrderId(newId);
    setLastSavedAccessKey(accessKey);
    setMyInvoiceIds((prev) => {
      const next = prev.includes(newId) ? prev : [newId, ...prev];
      try {
        localStorage.setItem('aiyselle_my_website_invoices', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    upsertSupabaseWebsiteOrder(newOrder);
    return { id: newId, key: accessKey };
  };

  const handleUpdateOrderStatus = (id: string, nextStatus: WebsiteOrderStatus) => {
    const noteMap: Record<WebsiteOrderStatus, string> = {
      queued: 'Dalam antrean pengerjaan ⏳',
      building: 'Sedang proses desain & setup website 🛠️',
      preview: 'Preview siap dicek! 👀',
      live: 'Website sudah live! 🚀✨',
    };
    const updated = websiteOrders.map((o) =>
      o.id === id ? { ...o, status: nextStatus, progressNote: noteMap[nextStatus] } : o
    );
    setWebsiteOrders(updated);
    saveWebsiteOrders(updated);
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = saveCurrentOrderToWeb();
    const invoiceUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/order-website/${saved.id}?key=${saved.key}`
        : `https://aiyselle.my.id/order-website/${saved.id}?key=${saved.key}`;
    const msg = `${formattedForm}\n\n💳 *INVOICE #${saved.id}* · Paket Rp ${selectedWebPrice.toLocaleString('id-ID')}\n🔒 *Link Invoice Privat (Admin & Buyer):* ${invoiceUrl}`;
    const url = `https://wa.me/6285175312601?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredTrackOrders = useMemo(() => {
    const q = trackQuery.trim().toLowerCase();
    const list = websiteOrders.filter((o) => {
      const matchStatus = trackStatusFilter === 'all' || o.status === trackStatusFilter;
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.storeName.toLowerCase().includes(q) ||
        o.whatsapp.toLowerCase().includes(q) ||
        o.targetUrl.toLowerCase().includes(q) ||
        o.domainAddon.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
    return sortWebsiteOrders(list);
  }, [websiteOrders, trackQuery, trackStatusFilter]);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FFFDF9] dark:bg-slate-950 text-[#0F172A] dark:text-slate-100"
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 107, 149, 0.14) 1.25px, transparent 1.25px)',
        backgroundSize: '22px 22px',
      }}
    >
      <Navbar onOpenNotice={() => setNoticeOpen(true)} />

      <main className="max-w-4xl mx-auto w-full px-3.5 sm:px-6 py-3 sm:py-5 space-y-3.5 flex-1 pb-20">
        {/* Compact Top Bar (1 baris rapi) */}
        <div className="flex items-center justify-between gap-2">
          {pageTab === 'choose' ? (
            <Link
              href="/website"
              className="px-3 py-1.5 rounded-full bg-white/95 dark:bg-slate-900 hover:bg-pink-50 border border-pink-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FF6B95]" />
              <span>Kembali</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setPageTab('choose')}
              className="px-3 py-1.5 rounded-full bg-white/95 dark:bg-slate-900 hover:bg-pink-50 border border-pink-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FF6B95]" />
              <span>Menu</span>
            </button>
          )}

          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-white/95 dark:bg-slate-900 border border-pink-200 dark:border-slate-700 shadow-2xs">
            <button
              type="button"
              onClick={() => setPageTab('form')}
              className={`px-3 py-1 rounded-full text-[11.5px] font-fun font-bold flex items-center gap-1 cursor-pointer transition-all ${
                pageTab === 'form'
                  ? 'bg-[#FF6B95] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#FF6B95]'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Isi Form</span>
            </button>

            <button
              type="button"
              onClick={() => setPageTab('track')}
              className={`px-3 py-1 rounded-full text-[11.5px] font-fun font-bold flex items-center gap-1 cursor-pointer transition-all ${
                pageTab === 'track'
                  ? 'bg-[#8FD9B6] text-[#0F172A]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#5CA984]'
              }`}
            >
              <Search className="w-3 h-3" />
              <span>Track</span>
              <span className="text-[10px] px-1.5 rounded-full bg-pink-50 text-[#FF6B95] font-black">
                {websiteOrders.length}
              </span>
            </button>
          </div>
        </div>

        {/* STEP 0: PILIH MAU ISI FORM ATAU LIHAT TRACK (Minimalis Miwa + Kidcore) */}
        {pageTab === 'choose' && (
          <section className="space-y-3 pt-1">
            <div className="text-center space-y-1 py-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF08A]/80 border border-amber-300 text-[10.5px] font-black text-[#0F172A]">
                🎀 Custom Website · Mulai Rp 90k
              </span>
              <h1 className="font-fun font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white">
                Mau ngapain hari ini? ✨
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Card 1: Isi Form Order */}
              <motion.div
                whileHover={{ y: -2 }}
                className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-white via-[#FFFDFE] to-[#FFF0F5] dark:from-slate-900 dark:to-slate-900 border border-pink-200 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.1)] flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-2xl bg-pink-100 dark:bg-pink-950/60 border border-pink-200 flex items-center justify-center text-base shrink-0">
                      📝
                    </span>
                    <div>
                      <h2 className="font-fun font-bold text-base text-[#0F172A] dark:text-white leading-tight">
                        Isi Form Order
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Pilih jenis web &amp; kirim format ke WA
                      </p>
                    </div>
                  </div>

                  {/* Quick jump pills per jenis web */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {WEB_TYPE_TABS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setWebType(t.id);
                          setPageTab('form');
                        }}
                        className="px-2.5 py-1 rounded-full bg-white hover:bg-pink-100 dark:bg-slate-800 border border-pink-200 dark:border-slate-700 text-[10.5px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
                      >
                        {t.emoji} {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPageTab('form')}
                  className="w-full py-2.5 rounded-2xl bg-[#FF6B95] hover:bg-[#f25582] text-white font-fun font-bold text-xs sm:text-sm cursor-pointer shadow-xs transition-all"
                >
                  Mulai Isi Form →
                </button>
              </motion.div>

              {/* Card 2: Track Order */}
              <motion.div
                whileHover={{ y: -2 }}
                className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-white via-[#FDFFFE] to-[#ECFDF5] dark:from-slate-900 dark:to-slate-900 border border-emerald-200 dark:border-slate-700 shadow-[0_6px_18px_rgba(116,180,131,0.1)] flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 flex items-center justify-center text-base shrink-0">
                        🔍
                      </span>
                      <div>
                        <h2 className="font-fun font-bold text-base text-[#0F172A] dark:text-white leading-tight">
                          Lihat Track Order
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Cek progres &amp; hasil web yang live
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] text-[10px] font-black shrink-0">
                      {websiteOrders.length} web
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPageTab('track')}
                  className="w-full py-2.5 rounded-2xl bg-[#8FD9B6] hover:bg-[#7bc9a4] text-[#0F172A] font-fun font-bold text-xs sm:text-sm cursor-pointer shadow-xs transition-all"
                >
                  Lihat Track Order →
                </button>
              </motion.div>
            </div>
          </section>
        )}

        {lastSavedOrderId && pageTab === 'form' && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border-2 border-[#74B483] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
              ✅ Form berhasil masuk ke web dengan ID <span className="font-mono font-black">{lastSavedOrderId}</span>! Kamu bisa pantau progresnya di Track Order.
            </div>
            <button
              type="button"
              onClick={() => {
                setTrackQuery(lastSavedOrderId);
                setPageTab('track');
              }}
              className="px-3.5 py-1.5 rounded-xl bg-[#74B483] text-white text-xs font-bold cursor-pointer"
            >
              Lacak {lastSavedOrderId} →
            </button>
          </div>
        )}

        {pageTab === 'form' && (
        <>
        {/* 3-Step Clear Flow Indicator */}
        <div className="grid grid-cols-3 gap-2 text-[10.5px] sm:text-xs font-bold">
          <div className="px-3 py-2 rounded-2xl bg-pink-50/90 border border-pink-200 text-[#FF6B95] flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-[#FF6B95] text-white text-[10px] font-black flex items-center justify-center shrink-0">1</span>
            <span className="truncate">Pilih Jenis &amp; Paket</span>
          </div>
          <div className="px-3 py-2 rounded-2xl bg-white border border-pink-200/80 text-slate-700 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-pink-100 text-[#FF6B95] text-[10px] font-black flex items-center justify-center shrink-0">2</span>
            <span className="truncate">Isi Data Web</span>
          </div>
          <div className="px-3 py-2 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-[#2D6A4F] flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-[#8FD9B6] text-[#0F172A] text-[10px] font-black flex items-center justify-center shrink-0">3</span>
            <span className="truncate">QRIS &amp; Kirim WA</span>
          </div>
        </div>

        {/* Compact Package Price Selector right under Step 1 */}
        <section className="p-3.5 sm:p-4 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.07)] space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#0F172A] dark:text-white">🏷️ Pilih Paket Harga</span>
            <span className="font-fun font-bold text-sm text-[#FF6B95]">
              Rp {selectedWebPrice.toLocaleString('id-ID')}
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {WEB_PRICE_TIERS.map((tier) => {
              const active = selectedWebPrice === tier.price;
              return (
                <button
                  key={tier.price}
                  type="button"
                  onClick={() => setSelectedWebPrice(tier.price)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#FF6B95] text-white shadow-xs'
                      : 'bg-pink-50/70 hover:bg-pink-100 text-[#0F172A] border border-pink-200/80'
                  }`}
                >
                  {tier.label} · {tier.desc}
                </button>
              );
            })}
          </div>
        </section>

        {/* Web Type Selector (5 types incl. Game Needs) */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {WEB_TYPE_TABS.map((tab) => {
            const active = webType === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setWebType(tab.id)}
                className={`group p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center gap-2.5 ${
                  active
                    ? 'bg-[#FF6B95] text-white border-[#FF6B95] shadow-[0_6px_16px_rgba(255,107,149,0.25)]'
                    : 'bg-white/95 dark:bg-slate-900 text-[#0F172A] dark:text-white border-pink-200 dark:border-slate-700 hover:border-[#FF85A9] hover:bg-pink-50/40'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105 ${
                    active
                      ? 'bg-white/25 border-white/40'
                      : 'bg-pink-50/80 border-pink-200'
                  }`}
                >
                  {tab.id === 'store' && (
                    <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
                      <path d="M7 11h18l-1.5 14a2 2 0 0 1-2 1.8h-11a2 2 0 0 1-2-1.8L7 11Z" fill={active ? '#FFFDF9' : '#FF85A9'} stroke="#1E293B" strokeWidth="1.8" />
                      <path d="M12 11V8.5a4 4 0 0 1 8 0V11" stroke={active ? '#FFFDF9' : '#1E293B'} strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M13.5 18c0-1.2 1-2 2.5-.8 1.5-1.2 2.5-.4 2.5.8 0 1.6-2.5 3-2.5 3s-2.5-1.4-2.5-3Z" fill={active ? '#FF6B95' : '#FFFDF9'} />
                    </svg>
                  )}
                  {tab.id === 'game' && (
                    <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
                      <rect x="4" y="10" width="24" height="14" rx="7" fill={active ? '#FFFDF9' : '#A7F3D0'} stroke="#1E293B" strokeWidth="1.8" />
                      <path d="M11 14v6M8 17h6" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
                      <circle cx="21" cy="15.5" r="1.4" fill="#FF6B95" />
                      <circle cx="23.5" cy="18.5" r="1.4" fill="#F59E0B" />
                    </svg>
                  )}
                  {tab.id === 'birthday' && (
                    <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
                      <rect x="6" y="15" width="20" height="11" rx="3" fill={active ? '#FFFDF9' : '#FFC2D9'} stroke="#1E293B" strokeWidth="1.8" />
                      <path d="M6 19c2.5 2 5 2 7.5 0s5-2 7.5 0 3.5 1.5 5 0" stroke={active ? '#FF6B95' : '#FFFDF9'} strokeWidth="2" strokeLinecap="round" />
                      <path d="M16 9v6" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
                      <path d="M16 5c1.4 1.5 1.4 3.2 0 4-1.4-.8-1.4-2.5 0-4Z" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.2" />
                    </svg>
                  )}
                  {tab.id === 'undangan' && (
                    <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
                      <rect x="5" y="8" width="22" height="16" rx="3.5" fill={active ? '#FFFDF9' : '#DCFCE7'} stroke="#1E293B" strokeWidth="1.8" />
                      <path d="M6 10l10 7 10-7" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M14 16.5c0-.9.8-1.5 2-.6 1.2-.9 2-.3 2 .6 0 1.3-2 2.4-2 2.4s-2-1.1-2-2.4Z" fill="#FF6B95" />
                    </svg>
                  )}
                  {tab.id === 'custom' && (
                    <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
                      <path d="M16 5l2.4 6.6L25 14l-6.6 2.4L16 23l-2.4-6.6L7 14l6.6-2.4L16 5Z" fill={active ? '#FEF08A' : '#FF85A9'} stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
                      <circle cx="24.5" cy="8.5" r="2" fill={active ? '#FFFDF9' : '#9BE0BE'} stroke="#1E293B" strokeWidth="1.2" />
                    </svg>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-fun font-bold text-xs sm:text-sm leading-tight truncate">{tab.label}</div>
                  <div className={`text-[10px] font-semibold mt-0.5 line-clamp-1 ${active ? 'text-white/90' : 'text-slate-500'}`}>
                    {tab.desc}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </section>

        {/* Form + Live Preview Grid */}
        <form onSubmit={handleSendWhatsApp} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Inputs */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1A. BIRTHDAY FORM */}
            {webType === 'birthday' && (
              <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-pink-100 dark:border-slate-800">
                  <span className="w-8 h-8 rounded-2xl bg-pink-100 border border-pink-300 flex items-center justify-center text-base shrink-0">
                    🎂
                  </span>
                  <h2 className="font-fun font-bold text-base">Data Penerima Ucapan</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Nama Penerima / Yang Ultah *
                    </label>
                    <input
                      type="text"
                      required
                      value={bdayRecipient}
                      onChange={(e) => setBdayRecipient(e.target.value)}
                      placeholder="cth: Keysha / Sayang"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Ultah Ke- &amp; Tanggal
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        value={bdayAge}
                        onChange={(e) => setBdayAge(e.target.value)}
                        placeholder="ke-20"
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                      />
                      <input
                        type="text"
                        value={bdayDate}
                        onChange={(e) => setBdayDate(e.target.value)}
                        placeholder="30 Des"
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Dari Siapa
                    </label>
                    <input
                      type="text"
                      value={bdaySender}
                      onChange={(e) => setBdaySender(e.target.value)}
                      placeholder="cth: Dari pacarmu / sahabat"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Lagu / Musik Latar
                    </label>
                    <input
                      type="text"
                      value={bdayMusic}
                      onChange={(e) => setBdayMusic(e.target.value)}
                      placeholder="cth: Happy Birthday / Niki - Lowkey"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Pesan / Surat Ucapan
                  </label>
                  <textarea
                    rows={3}
                    value={bdayMessage}
                    onChange={(e) => setBdayMessage(e.target.value)}
                    placeholder="tulis ucapan manis buat dia (atau tulis: kirim terpisah via WA)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Pilih Fitur Interaktif Lucu
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {BIRTHDAY_FEATURES.map((feat) => {
                      const active = bdayFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => toggleBdayFeature(feat)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold border cursor-pointer transition-all ${
                            active
                              ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {active ? '✓ ' : ''}{feat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Foto / Galeri Kenangan
                  </label>
                  <input
                    type="text"
                    value={bdayPhotos}
                    onChange={(e) => setBdayPhotos(e.target.value)}
                    placeholder="Kirim foto via chat WA / link Google Drive"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              </section>
            )}

            {/* 1B. UNDANGAN / EVENT FORM */}
            {webType === 'undangan' && (
              <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-pink-100 dark:border-slate-800">
                  <span className="w-8 h-8 rounded-2xl bg-pink-100 border border-pink-300 flex items-center justify-center text-base shrink-0">
                    💌
                  </span>
                  <h2 className="font-fun font-bold text-base">Detail Acara &amp; Undangan</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Judul Acara / Nama Mempelai *
                    </label>
                    <input
                      type="text"
                      required
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      placeholder="cth: Sweet 17th Keysha / Raka & Ayla"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Tanggal &amp; Waktu
                    </label>
                    <input
                      type="text"
                      value={eventDateTime}
                      onChange={(e) => setEventDateTime(e.target.value)}
                      placeholder="cth: Minggu, 12 Jan • 10.00 WIB"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Lokasi / Link Google Maps
                  </label>
                  <input
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="cth: Hotel Aston / https://maps.app.goo.gl/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Musik Latar
                    </label>
                    <input
                      type="text"
                      value={eventMusic}
                      onChange={(e) => setEventMusic(e.target.value)}
                      placeholder="Judul lagu / link"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      No. WA RSVP
                    </label>
                    <input
                      type="text"
                      value={eventRsvpWa}
                      onChange={(e) => setEventRsvpWa(e.target.value)}
                      placeholder="628..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Amplop Digital / Rekening (opsional)
                    </label>
                    <input
                      type="text"
                      value={eventGiftAccount}
                      onChange={(e) => setEventGiftAccount(e.target.value)}
                      placeholder="BCA 123xxx an. Nama / Tidak pakai"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Galeri Foto
                    </label>
                    <input
                      type="text"
                      value={eventGalleryNote}
                      onChange={(e) => setEventGalleryNote(e.target.value)}
                      placeholder="Kirim foto via chat WA"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>
              </section>
            )}

            {/* 1C. CUSTOM / WEB LAINNYA FORM */}
            {webType === 'custom' && (
              <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-pink-100 dark:border-slate-800">
                  <span className="w-8 h-8 rounded-2xl bg-pink-100 border border-pink-300 flex items-center justify-center text-base shrink-0">
                    ✨
                  </span>
                  <div>
                    <h2 className="font-fun font-bold text-base">Identitas &amp; Konsep Website</h2>
                    <p className="text-[10.5px] text-slate-500 font-semibold">
                      Cocok untuk bio link, portofolio, company profile, fanbase, atau kebutuhan custom lainnya.
                    </p>
                  </div>
                </div>

                {/* Pilihan Jenis Web */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Pilih Jenis Website
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CUSTOM_WEB_PURPOSES.map((purpose) => {
                      const active = customWebPurpose === purpose;
                      return (
                        <motion.button
                          key={purpose}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setCustomWebPurpose(purpose)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold border cursor-pointer transition-all ${
                            active
                              ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-pink-200 dark:border-slate-700 hover:bg-pink-50'
                          }`}
                        >
                          {purpose}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Nama Web / Brand / Kamu *
                    </label>
                    <input
                      type="text"
                      required
                      value={customWebName}
                      onChange={(e) => setCustomWebName(e.target.value)}
                      placeholder="cth: Cyizzie Space / Studio"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Tagline / Bio Singkat
                    </label>
                    <input
                      type="text"
                      value={customWebTagline}
                      onChange={(e) => setCustomWebTagline(e.target.value)}
                      placeholder="cth: Digital Creator & Designer ♡"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Foto / Logo Profil
                    </label>
                    <input
                      type="text"
                      value={customPhotoNote}
                      onChange={(e) => setCustomPhotoNote(e.target.value)}
                      placeholder="Kirim foto/logo via chat WA"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Musik Latar (opsional)
                    </label>
                    <input
                      type="text"
                      value={customMusicNote}
                      onChange={(e) => setCustomMusicNote(e.target.value)}
                      placeholder="Judul lagu / Tidak pakai"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>

                {/* Daftar Link / Section Builder */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      Daftar Link &amp; Section Konten
                    </label>
                    <div className="flex flex-wrap items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setCustomWebContent(
                            'Tentang Aku / Bio\nPortofolio Karya\nPricelist & Cara Order\nTestimoni Pelanggan'
                          )
                        }
                        className="px-2 py-0.5 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-[10px] font-bold text-[#FF6B95] cursor-pointer"
                      >
                        + Contoh Section
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomWebContent('Kirim detail konten terpisah via chat WA')}
                        className="px-2 py-0.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[10px] font-bold text-[#74B483] cursor-pointer"
                      >
                        Kirim via WA
                      </button>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-pink-50/60 dark:bg-slate-800/70 border border-pink-200 dark:border-slate-700 space-y-2 mb-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5">
                      <input
                        type="text"
                        value={draftLinkLabel}
                        onChange={(e) => setDraftLinkLabel(e.target.value)}
                        placeholder="Judul (cth: Shopee / Portofolio)"
                        className="sm:col-span-5 px-2.5 py-1.5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-semibold outline-none focus:border-[#FF6B95]"
                      />
                      <div className="sm:col-span-7 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={draftLinkValue}
                          onChange={(e) => setDraftLinkValue(e.target.value)}
                          placeholder="URL atau isi singkat (cth: https://...)"
                          className="w-full px-2.5 py-1.5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-semibold outline-none focus:border-[#FF6B95]"
                        />
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.92 }}
                          type="button"
                          onClick={handleAddCustomLinkRow}
                          className="px-2.5 py-1.5 rounded-xl bg-[#FF6B95] hover:bg-[#ff5583] text-white text-[11px] font-black flex items-center gap-0.5 cursor-pointer shrink-0 shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </motion.button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {customLinkRows.length > 0 && (
                        <div className="space-y-1 pt-1">
                          {customLinkRows.map((row) => (
                            <motion.div
                              key={row.id}
                              initial={{ opacity: 0, y: -6, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, x: 12, scale: 0.95 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-pink-200 dark:border-slate-700 text-[11px]"
                            >
                              <span className="font-semibold truncate">
                                <strong className="text-[#FF6B95]">{row.label}</strong> →{' '}
                                <span className="text-slate-600 dark:text-slate-300">{row.value}</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveCustomLinkRow(row.id)}
                                className="text-rose-500 hover:text-rose-700 cursor-pointer shrink-0 p-0.5"
                                aria-label="Hapus link"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </AnimatePresence>
                  </div>

                  <textarea
                    rows={3}
                    value={customWebContent}
                    onChange={(e) => setCustomWebContent(e.target.value)}
                    placeholder="Catatan tambahan isi web / daftar halaman yang kamu mau..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>

                {/* Fitur Interaktif */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Pilih Fitur Interaktif &amp; Estetik
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {CUSTOM_WEB_FEATURE_OPTIONS.map((feat) => {
                      const active = customWebFeaturesList.includes(feat);
                      return (
                        <motion.button
                          key={feat}
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleCustomFeature(feat)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold border cursor-pointer transition-all ${
                            active
                              ? 'bg-[#74B483] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {active ? '✓ ' : ''}{feat}
                        </motion.button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={customWebExtraFeature}
                    onChange={(e) => setCustomWebExtraFeature(e.target.value)}
                    placeholder="Fitur custom lainnya (opsional)..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              </section>
            )}

            {/* 1. IDENTITAS TOKO (STORE & GAME) */}
            {(webType === 'store' || webType === 'game') && (
            <section className="p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
              <div className="flex items-center gap-2.5 pb-2.5 border-b border-pink-100 dark:border-slate-800">
                <span className="w-8 h-8 rounded-2xl bg-pink-100 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-800 flex items-center justify-center shrink-0">
                  <Store className="w-4 h-4 text-[#FF6B95]" />
                </span>
                <h2 className="font-fun font-bold text-base">
                  {webType === 'game' ? 'Identitas Toko Game' : 'Identitas Toko'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Nama Toko *
                  </label>
                  <input
                    type="text"
                    required
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder={webType === 'game' ? 'cth: Kedai Miwaa' : 'cth: Aiyselle Store'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Jam Online
                  </label>
                  <input
                    type="text"
                    value={onlineHours}
                    onChange={(e) => setOnlineHours(e.target.value)}
                    placeholder="cth: 08.00 – 23.00 WIB"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Tagline Toko
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder={
                    webType === 'game'
                      ? 'cth: Top Up Game Cepat, Aman, & Terpercaya'
                      : 'cth: Toko Akun Premium Terpercaya & Bergaransi'
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Logo / Foto Profil (Upload Gambar atau Link)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={logoNote}
                      onChange={(e) => setLogoNote(e.target.value)}
                      placeholder="Link gambar / catatan"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                    <label className="px-3 py-2 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-300 text-[#FF6B95] text-[11px] font-black cursor-pointer shrink-0 inline-flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingField === 'logo' ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUploadImageAsset('logo', e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {logoUrl && (
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-50 border border-emerald-200">
                      <img src={logoUrl} alt="Logo preview" className="w-9 h-9 rounded-lg object-cover border border-slate-300 bg-white" />
                      <span className="text-[10.5px] font-bold text-emerald-800 flex-1">Logo tersimpan di invoice ✓</span>
                      <button type="button" onClick={() => setLogoUrl('')} className="text-[10px] font-bold text-rose-500 cursor-pointer">Hapus</button>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Banner Toko (Upload Gambar atau Link)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={bannerNote}
                      onChange={(e) => setBannerNote(e.target.value)}
                      placeholder="Link banner / catatan"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                    <label className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-[#2D6A4F] text-[11px] font-black cursor-pointer shrink-0 inline-flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingField === 'banner' ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUploadImageAsset('banner', e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {bannerUrl && (
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-50 border border-emerald-200">
                      <img src={bannerUrl} alt="Banner preview" className="w-14 h-9 rounded-lg object-cover border border-slate-300 bg-white" />
                      <span className="text-[10.5px] font-bold text-emerald-800 flex-1">Banner tersimpan di invoice ✓</span>
                      <button type="button" onClick={() => setBannerUrl('')} className="text-[10px] font-bold text-rose-500 cursor-pointer">Hapus</button>
                    </div>
                  )}
                </div>
              </div>
              <p className="text-[10.5px] text-slate-500 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5 text-[#FF6B95]" />
                <span>Upload foto profile/logo &amp; banner langsung di sini agar otomatis muncul di Link Invoice kamu.</span>
              </p>
            </section>
            )}

            {/* 2. TEMA & DESAIN */}
            <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(116,180,131,0.08)] space-y-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-emerald-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center shrink-0">
                    <Palette className="w-4 h-4 text-[#74B483]" />
                  </span>
                  <h2 className="font-fun font-bold text-base">Tema &amp; Desain</h2>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs" title="Preview Palet Warna">
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ backgroundColor: primaryColor }} />
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ backgroundColor: accentColor }} />
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ backgroundColor: extraColor }} />
                </div>
              </div>

              {/* Preset Palet Lucu */}
              <div className="flex flex-wrap items-center gap-1.5">
                {COLOR_PRESETS.map((preset) => (
                  <motion.button
                    key={preset.label}
                    type="button"
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setPrimaryColor(preset.primary);
                      setAccentColor(preset.accent);
                      setExtraColor(preset.extra);
                    }}
                    className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 hover:bg-pink-50 border border-pink-200 dark:border-slate-700 text-[10.5px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: preset.primary }} />
                    <span>{preset.label}</span>
                  </motion.button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Warna Utama
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Warna Aksen
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Warna Tambahan
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={extraColor}
                      onChange={(e) => setExtraColor(e.target.value)}
                      className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      value={extraColor}
                      onChange={(e) => setExtraColor(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Gaya Tampilan
                </label>
                <div className="flex flex-wrap gap-2">
                  {STYLE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setViewStyle(opt)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-all ${
                        viewStyle === opt
                          ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Request Khusus
                </label>
                <textarea
                  rows={2}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="cth: mau ada kuis rekomendasi paket, animasi lucu, atau section khusus..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
            </section>

            {/* 3. KONTAK & MEDIA SOSIAL */}
            <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <MessageCircle className="w-4 h-4 text-[#FF6B95]" />
                <h2 className="font-fun font-bold text-base">
                  {webType === 'birthday' || webType === 'undangan'
                    ? 'Kontak Pemesan'
                    : 'Kontak & Media Sosial'}
                </h2>
              </div>

              <div className={`grid grid-cols-1 ${webType === 'birthday' || webType === 'undangan' ? '' : 'sm:grid-cols-2'} gap-3`}>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="628..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
                {webType !== 'birthday' && webType !== 'undangan' && (
                  <>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Telegram
                      </label>
                      <input
                        type="text"
                        value={telegram}
                        onChange={(e) => setTelegram(e.target.value)}
                        placeholder="@..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        X / Twitter
                      </label>
                      <input
                        type="text"
                        value={twitterX}
                        onChange={(e) => setTwitterX(e.target.value)}
                        placeholder="@..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Instagram
                      </label>
                      <input
                        type="text"
                        value={instagram}
                        onChange={(e) => setInstagram(e.target.value)}
                        placeholder="@..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                      />
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* 4. PRODUK & PRICELIST (STORE & GAME) */}
            {(webType === 'store' || webType === 'game') && (
            <>
            {webType === 'game' && (
              <section className="p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 shadow-[0_6px_18px_rgba(116,180,131,0.1)] space-y-3.5">
                <div className="flex items-center gap-2 pb-2 border-b border-emerald-100 dark:border-slate-800">
                  <span className="text-base">🎮</span>
                  <h2 className="font-fun font-bold text-base">Layanan Game Needs</h2>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Pilih Game / Layanan yang Dijual
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {GAME_NEEDS_SERVICES.map((srv) => {
                      const active = selectedGameServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() =>
                            setSelectedGameServices((prev) =>
                              prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
                            )
                          }
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold border cursor-pointer transition-all ${
                            active
                              ? 'bg-[#8FD9B6] text-[#0F172A] border-[#5CA984]'
                              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-emerald-200 dark:border-slate-700 hover:bg-emerald-50'
                          }`}
                        >
                          {active ? '✓ ' : ''}{srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Data Input Pembeli di Checkout Game
                  </label>
                  <input
                    type="text"
                    value={gameTargetInputNote}
                    onChange={(e) => setGameTargetInputNote(e.target.value)}
                    placeholder="cth: ID + Server (MLBB), Username Roblox, UID Genshin"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#74B483]"
                  />
                </div>
              </section>
            )}

            <section className="p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <ShoppingBag className="w-4 h-4 text-[#FF6B95]" />
                <h2 className="font-fun font-bold text-base">
                  {webType === 'game' ? 'Pricelist Item & Top Up' : 'Produk & Pricelist'}
                </h2>
              </div>

              {webType === 'store' && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Kategori Produk
                  </label>
                  <input
                    type="text"
                    value={categories}
                    onChange={(e) => setCategories(e.target.value)}
                    placeholder="cth: Streaming, Musik, AI, Editing, Discord"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    List Produk (nama | nominal / durasi | harga | modal *opsional)
                  </label>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() =>
                        setProductList(
                          webType === 'game'
                            ? 'Robux | 100 R$ Via Send | 15.000\nMLBB | 86 Diamonds | 22.000\nValorant | 475 VP | 52.000'
                            : 'Netflix | 1P1U 1 Bulan | 25.000 | 20.000\nCanva | Pro 1 Bulan | 3.000 | 1.500\nSpotify | Famplan 1 Bulan | 15.000 | 10.000'
                        )
                      }
                      className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 border border-slate-300 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      + Contoh Format
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() =>
                        setProductList(
                          webType === 'game'
                            ? 'Robux | 100 R$ Via Send | 15.000\nRobux | 500 R$ Via Send | 70.000\nMLBB | 86 Diamonds | 22.000\nMLBB | Weekly Diamond Pass | 28.000'
                            : 'Pakai katalog default (sesuaikan harga jual nanti)'
                        )
                      }
                      className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-slate-800 hover:bg-amber-100 border border-amber-200 dark:border-slate-700 text-[10px] font-bold text-amber-800 dark:text-amber-300 cursor-pointer"
                    >
                      {webType === 'game' ? 'Pakai Pricelist Game' : 'Pakai Katalog Default'}
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setProductList('Kirim terpisah via chat WA')}
                      className="px-2 py-0.5 rounded-full bg-pink-50 dark:bg-slate-800 hover:bg-pink-100 border border-pink-200 dark:border-slate-700 text-[10px] font-bold text-[#FF6B95] cursor-pointer"
                    >
                      Kirim terpisah via WA
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setProductList('Link pricelist: https://')}
                      className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-slate-800 hover:bg-emerald-100 border border-emerald-200 dark:border-slate-700 text-[10px] font-bold text-[#74B483] cursor-pointer"
                    >
                      + Link pricelist
                    </motion.button>
                  </div>
                </div>

                {/* Interactive Row Builder */}
                <div className="p-3 rounded-2xl bg-pink-50/60 dark:bg-slate-800/70 border border-pink-200 dark:border-slate-700 space-y-2 mb-2.5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    <input
                      type="text"
                      value={draftAppName}
                      onChange={(e) => setDraftAppName(e.target.value)}
                      placeholder={webType === 'game' ? 'Nama Game (cth: Robux)' : 'Nama App (cth: Netflix)'}
                      className="px-2.5 py-1.5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-semibold outline-none focus:border-[#FF6B95]"
                    />
                    <input
                      type="text"
                      value={draftTypeDuration}
                      onChange={(e) => setDraftTypeDuration(e.target.value)}
                      placeholder={webType === 'game' ? 'Nominal / Paket' : 'Jenis & Durasi'}
                      className="px-2.5 py-1.5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-semibold outline-none focus:border-[#FF6B95]"
                    />
                    <input
                      type="text"
                      value={draftPrice}
                      onChange={(e) => setDraftPrice(e.target.value)}
                      placeholder={webType === 'game' ? 'Harga Jual (15.000)' : 'Harga Jual (25.000)'}
                      className="px-2.5 py-1.5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-semibold outline-none focus:border-[#FF6B95]"
                    />
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={draftCost}
                        onChange={(e) => setDraftCost(e.target.value)}
                        placeholder="Modal*"
                        className="w-full px-2 py-1.5 rounded-xl border border-pink-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-semibold outline-none focus:border-[#FF6B95]"
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.92 }}
                        type="button"
                        onClick={handleAddProductRow}
                        title="Tambah ke List"
                        className="px-2.5 py-1.5 rounded-xl bg-[#FF6B95] hover:bg-[#ff5583] text-white text-[11px] font-black flex items-center gap-0.5 cursor-pointer shrink-0 shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </motion.button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {productRows.length > 0 && (
                      <div className="space-y-1 pt-1">
                        {productRows.map((row) => (
                          <motion.div
                            key={row.id}
                            initial={{ opacity: 0, y: -6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 12, scale: 0.95 }}
                            transition={{ duration: 0.18 }}
                            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-pink-200 dark:border-slate-700 text-[11px]"
                          >
                            <span className="font-semibold truncate">
                              <strong className="text-[#FF6B95]">{row.name}</strong> • {row.typeDuration} •{' '}
                              <span className="text-[#74B483] font-bold">{row.price}</span>
                              {row.cost && <span className="text-slate-400"> (modal {row.cost})</span>}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveProductRow(row.id)}
                              className="text-rose-500 hover:text-rose-700 cursor-pointer shrink-0 p-0.5"
                              aria-label="Hapus item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </AnimatePresence>
                </div>
                <textarea
                  rows={4}
                  value={productList}
                  onChange={(e) => setProductList(e.target.value)}
                  placeholder={
                    webType === 'game'
                      ? "Robux | 100 R$ Via Send | 15.000\nMLBB | 86 Diamonds | 22.000\nValorant | 475 VP | 52.000\n(atau tulis: kirim terpisah / tempel link pricelist kamu di sini)"
                      : "Netflix | 1P1U 1 Bulan | 25.000 | 20.000\nCanva | Pro 1 Bulan | 3.000\n(atau tulis: kirim terpisah / tempel link pricelist kamu di sini)"
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-medium outline-none focus:border-[#FF6B95]"
                />
                <p className="text-[10.5px] text-slate-500 mt-1">
                  Format:{' '}
                  <span className="font-mono font-semibold">
                    {webType === 'game'
                      ? 'nama game | nominal / paket | harga jual | modal'
                      : 'nama app | jenis & durasi | harga jual | modal'}
                  </span>{' '}
                  — paste banyak baris sekaligus akan otomatis jadi tabel rapi di invoice!
                </p>

                {/* Live Parsed Table Preview for Bulk Pricelist */}
                {parsedPricelistItems.length > 0 && (
                  <div className="mt-2 rounded-2xl border border-pink-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900">
                    <div className="px-3 py-1.5 bg-pink-50 dark:bg-slate-800 text-[10.5px] font-black text-[#FF6B95] flex items-center justify-between">
                      <span>📋 Preview Tabel Pricelist ({parsedPricelistItems.length} Produk)</span>
                    </div>
                    <div className="max-h-40 overflow-y-auto overflow-x-auto">
                      <table className="w-full text-left text-[11px]">
                        <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 font-bold">
                          <tr>
                            <th className="py-1.5 px-2.5">{webType === 'game' ? 'Game / Item' : 'App'}</th>
                            <th className="py-1.5 px-2.5">{webType === 'game' ? 'Nominal / Paket' : 'Jenis & Durasi'}</th>
                            <th className="py-1.5 px-2.5">Harga</th>
                            <th className="py-1.5 px-2.5">Modal</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {parsedPricelistItems.map((it, idx) => (
                            <tr key={`${it.app}-${idx}`}>
                              <td className="py-1 px-2.5 font-bold">{it.app}</td>
                              <td className="py-1 px-2.5">{it.variant}</td>
                              <td className="py-1 px-2.5 font-mono font-bold text-[#E11D48]">{it.price}</td>
                              <td className="py-1 px-2.5 font-mono text-slate-400">{it.modal || '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Upload File Pricelist (PDF / Word / Excel / Gambar) */}
                <div className="mt-3 p-3 rounded-2xl bg-emerald-50/60 dark:bg-slate-800/60 border border-dashed border-emerald-300 dark:border-slate-700 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] font-bold text-[#2D6A4F] dark:text-emerald-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Punya file pricelist? Upload PDF / Word / Excel / Gambar</span>
                    </div>
                    <label className="px-3 py-1.5 rounded-xl bg-[#74B483] hover:bg-[#62a371] text-white text-[11px] font-black cursor-pointer inline-flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingField === 'pricelist' ? 'Mengunggah...' : '+ Upload File'}</span>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,image/*"
                        onChange={handleUploadPricelistFiles}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {pricelistFiles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {pricelistFiles.map((f, idx) => (
                        <div
                          key={`${f.name}-${idx}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 text-[11px] font-bold"
                        >
                          <FileText className="w-3 h-3 text-[#FF6B95]" />
                          <span className="max-w-[160px] truncate">{f.name}</span>
                          <button
                            type="button"
                            onClick={() => setPricelistFiles((prev) => prev.filter((_, i) => i !== idx))}
                            className="text-rose-500 hover:text-rose-700 cursor-pointer ml-1"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Kode Promo
                  </label>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="HEMAT10 / tidak ada"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    {webType === 'game' ? 'Ketentuan Proses & Refund Game' : 'Ketentuan Garansi'}
                  </label>
                  <input
                    type="text"
                    value={warrantyTerms}
                    onChange={(e) => setWarrantyTerms(e.target.value)}
                    placeholder={
                      webType === 'game'
                        ? 'cth: Proses 1–20 menit, no refund jika salah ID/Server'
                        : 'cth: Full Garansi Replace 100%'
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              </div>
            </section>

            {/* 5. PEMBAYARAN & ADMIN (STORE ONLY) */}
            <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(116,180,131,0.08)] space-y-3.5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <CreditCard className="w-4 h-4 text-[#74B483]" />
                <h2 className="font-fun font-bold text-base">Pembayaran &amp; Admin</h2>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Metode Bayar
                </label>
                <div className="flex flex-wrap gap-2">
                  {PAYMENT_OPTIONS.map((m) => {
                    const active = selectedPayments.includes(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => togglePayment(m)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                          active
                            ? 'bg-[#74B483] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {active ? '✓ ' : ''}{m}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    No. Rekening / E-Wallet &amp; Atas Nama
                  </label>
                  <input
                    type="text"
                    value={paymentDetail}
                    onChange={(e) => setPaymentDetail(e.target.value)}
                    placeholder="cth: DANA 0812xxx an. Nama"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Sandi Admin Panel
                  </label>
                  <input
                    type="text"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="cth: sandi rahasia panel admin"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                </div>
              </div>
            </section>

            {/* 5B. FITUR WEBSITE STORE */}
            <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-pink-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-2xl bg-pink-100 dark:bg-pink-950/60 border border-pink-300 dark:border-pink-800 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#FF6B95]" />
                  </span>
                  <div>
                    <h2 className="font-fun font-bold text-base">
                      {webType === 'game' ? 'Fitur Website Game Store' : 'Fitur Website Store'}
                    </h2>
                    <p className="text-[10.5px] text-slate-500 font-semibold">
                      Pilih fitur yang ingin dipasang pada website toko Anda.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedStoreFeatures([...STORE_FEATURES])}
                    className="px-2.5 py-1 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-[10px] font-bold text-[#FF6B95] cursor-pointer"
                  >
                    Pilih Semua
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedStoreFeatures([])}
                    className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[10px] font-bold text-slate-600 cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(webType === 'game' ? GAME_STORE_FEATURES : STORE_FEATURES).map((feat) => {
                  const active =
                    webType === 'game'
                      ? selectedGameFeatures.includes(feat)
                      : selectedStoreFeatures.includes(feat);
                  return (
                    <motion.button
                      key={feat}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        webType === 'game'
                          ? setSelectedGameFeatures((prev) =>
                              prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
                            )
                          : toggleStoreFeature(feat)
                      }
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold border cursor-pointer transition-all ${
                        active
                          ? 'bg-[#FF6B95] text-white border-[#FF6B95] shadow-xs'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-pink-200 dark:border-slate-700 hover:bg-pink-50'
                      }`}
                    >
                      {active ? '✓ ' : ''}{feat}
                    </motion.button>
                  );
                })}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Fitur Tambahan Lainnya (opsional)
                </label>
                <input
                  type="text"
                  value={storeExtraFeature}
                  onChange={(e) => setStoreExtraFeature(e.target.value)}
                  placeholder="cth: sistem reseller, cek stok otomatis, integrasi midtrans..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                />
              </div>
            </section>
            </>
            )}

            {/* 6. DOMAIN & TAUTAN */}
            <section className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_18px_rgba(255,107,149,0.08)] space-y-3.5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                <Globe className="w-4 h-4 text-[#FF6B95]" />
                <h2 className="font-fun font-bold text-base">
                  {webType === 'store' || webType === 'game' ? 'Domain & Tautan Toko' : 'Domain & Link Website'}
                </h2>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Subdomain Gratis (pilih 1 + nama link)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={freeSubdomainName}
                    onChange={(e) => setFreeSubdomainName(e.target.value)}
                    placeholder={
                      webType === 'birthday'
                        ? 'hbd-nama'
                        : webType === 'undangan'
                        ? 'undangan-acara'
                        : webType === 'custom'
                        ? 'nama-web'
                        : 'nama-toko'
                    }
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                  />
                  <select
                    value={freeHostSuffix}
                    onChange={(e) => setFreeHostSuffix(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold outline-none focus:border-[#FF6B95] cursor-pointer"
                  >
                    {FREE_HOST_OPTIONS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Domain (Add-On)
                  </label>
                  <select
                    value={domainAddon}
                    onChange={(e) => setDomainAddon(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold outline-none focus:border-[#FF6B95] cursor-pointer"
                  >
                    {DOMAIN_ADDON_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {domainAddon !== 'Tidak pakai dulu' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Nama Domain Diinginkan
                    </label>
                    <input
                      type="text"
                      value={customDomainName}
                      onChange={(e) => setCustomDomainName(e.target.value)}
                      placeholder="cth: tokokamu.my.id"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                )}
              </div>

              {(webType === 'store' || webType === 'game' || webType === 'custom') && (
                <div className={`grid grid-cols-1 ${webType === 'custom' ? '' : 'sm:grid-cols-2'} gap-3`}>
                  {(webType === 'store' || webType === 'game') && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Link Testimoni (opsional)
                      </label>
                      <input
                        type="text"
                        value={testiLink}
                        onChange={(e) => setTestiLink(e.target.value)}
                        placeholder="t.me/... / padlet.com/..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      {webType === 'custom' ? 'Link Referensi Desain (opsional)' : 'Link Tambahan (opsional)'}
                    </label>
                    <input
                      type="text"
                      value={extraLink}
                      onChange={(e) => setExtraLink(e.target.value)}
                      placeholder={webType === 'custom' ? 'cth: contoh web / carrd / inspirasi' : 'bio / katalog / grup info'}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                    />
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Live Formatted Preview & Submit */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:from-slate-900 dark:to-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_24px_rgba(255,107,149,0.1)] space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-fun font-bold text-sm text-[#0F172A] dark:text-white">
                    ✨ Ringkasan &amp; Pembayaran
                  </h3>
                  <p className="text-[10.5px] text-slate-500 font-semibold">
                    {completionPercent >= 85
                      ? '🎀 Lengkap! Siap simpan & bayar'
                      : `${completionPercent}% terisi`}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={handleCopyForm}
                  className="px-3 py-1.5 rounded-full bg-pink-50 dark:bg-slate-800 hover:bg-pink-100 border border-pink-200 text-[11px] font-bold text-[#FF6B95] flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin ✓' : 'Salin'}</span>
                </motion.button>
              </div>

              {/* Animated Progress Bar */}
              <div className="h-2 w-full rounded-full bg-pink-100 dark:bg-slate-800 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF6B95] to-[#8FD9B6]"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercent}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </div>

              {/* Live Interactive Mini Website Theme Card */}
              <div
                className="rounded-2xl border border-pink-200/80 overflow-hidden shadow-xs"
                style={{ backgroundColor: extraColor || '#FFFDF9' }}
              >
                <div
                  className="px-3 py-1.5 flex items-center justify-between text-[10px] font-bold text-white"
                  style={{ background: `linear-gradient(90deg, ${primaryColor}, ${accentColor})` }}
                >
                  <span className="truncate">
                    {webType === 'birthday'
                      ? bdayRecipient || 'Happy Birthday'
                      : webType === 'undangan'
                      ? eventTitle || 'Undangan Spesial'
                      : webType === 'custom'
                      ? customWebName || 'Custom Web'
                      : storeName || 'Nama Toko Kamu'}
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[9px] shrink-0">
                    {viewStyle}
                  </span>
                </div>
                <div className="p-2.5 flex items-center justify-between gap-2 text-[10.5px]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs" style={{ backgroundColor: primaryColor }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs" style={{ backgroundColor: accentColor }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-200 shadow-2xs" style={{ backgroundColor: extraColor }} />
                    <span className="font-semibold text-slate-600 ml-1">Live Theme</span>
                  </div>
                  <span className="font-mono font-bold text-[10px]" style={{ color: primaryColor }}>
                    {freeSubdomainName ? `${freeSubdomainName}${freeHostSuffix}` : freeHostSuffix}
                  </span>
                </div>
              </div>

              {/* Collapsible Preview Teks Format (closed by default on mobile) */}
              <details className="rounded-2xl bg-pink-50/40 dark:bg-slate-950 border border-pink-100 dark:border-slate-800 overflow-hidden">
                <summary className="px-3.5 py-2 flex items-center justify-between cursor-pointer text-[11px] font-bold text-slate-700 dark:text-slate-200 select-none">
                  <span>📄 Lihat Preview Teks Format</span>
                  <span className="text-[#FF6B95]">Buka ▾</span>
                </summary>
                <pre className="p-3.5 pt-2 text-[11px] font-sans whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-200 max-h-[300px] overflow-y-auto border-t border-pink-100">
                  {formattedForm}
                </pre>
              </details>

              {/* Selected Price Summary */}
              <div className="p-3 rounded-2xl bg-pink-50/70 dark:bg-slate-800/70 border border-pink-200 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-300">Paket Terpilih</span>
                <span className="text-[#FF6B95] font-fun font-bold text-base">
                  Rp {selectedWebPrice.toLocaleString('id-ID')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  saveCurrentOrderToWeb();
                  setShowInvoiceQris(true);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF7AA2] to-[#FF6B95] hover:from-[#FF6B95] hover:to-[#E11D48] text-white font-fun font-bold text-xs sm:text-sm shadow-[0_6px_18px_rgba(255,107,149,0.28)] flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <CreditCard className="w-4 h-4" />
                <span>Simpan &amp; Tampilkan QRIS</span>
              </button>

              {/* Invoice & QRIS Pembayaran Langsung di Bawah Format */}
              {(showInvoiceQris || lastSavedOrderId) && (
                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-white to-pink-50/80 dark:from-slate-800 dark:to-slate-900 border border-emerald-200 dark:border-slate-700 shadow-xs space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
                    <div>
                      <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-300 uppercase">
                        Invoice Pembayaran Web
                      </span>
                      <div className="font-mono font-black text-sm text-[#0F172A] dark:text-white">
                        {lastSavedOrderId || 'WEB-ORDER'}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-500 block">Total Bayar</span>
                      <span className="font-mono font-black text-base text-[#E11D48]">
                        Rp {selectedWebPrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-2 bg-white dark:bg-slate-950 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <img
                      src="/images/qris-aiyselle.png"
                      alt="QRIS Aiyselle Store"
                      className="w-44 h-auto rounded-xl border border-slate-200"
                    />
                    <div className="text-center text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Scan QRIS Aiyselle Store · atau DANA:{' '}
                      <span className="font-mono text-[#0284C7]">081368819354</span> (Cxxx)
                    </div>
                  </div>

                  {/* Upload Bukti Transfer & Link Invoice */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-pink-200 dark:border-slate-700 text-[11px]">
                      <span className="font-mono font-bold text-[#FF6B95] truncate">
                        /order-website/{lastSavedOrderId || draftInvoiceId}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const saved = lastSavedOrderId
                              ? { id: lastSavedOrderId, key: lastSavedAccessKey }
                              : saveCurrentOrderToWeb();
                            const url = `${window.location.origin}/order-website/${saved.id}${saved.key ? `?key=${saved.key}` : ''}`;
                            navigator.clipboard.writeText(url);
                            setCopiedInvoiceLink(true);
                            setTimeout(() => setCopiedInvoiceLink(false), 2000);
                          }}
                          className="px-2 py-1 rounded-lg bg-pink-50 border border-pink-300 text-[#FF6B95] font-black cursor-pointer"
                        >
                          {copiedInvoiceLink ? 'Tersalin ✓' : 'Salin Link'}
                        </button>
                        <Link
                          href={`/order-website/${lastSavedOrderId || draftInvoiceId}${lastSavedAccessKey ? `?key=${lastSavedAccessKey}` : ''}`}
                          className="px-2 py-1 rounded-lg bg-[#74B483] text-white font-black inline-flex items-center gap-1"
                        >
                          <span>Buka</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>

                    <label className="w-full py-2 px-3 rounded-xl bg-white dark:bg-slate-950 hover:bg-pink-50 border-2 border-dashed border-pink-300 text-[#0F172A] dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#FF6B95]" />
                      <span>
                        {uploadingField === 'proof'
                          ? 'Mengunggah Bukti...'
                          : paymentProofUrl
                          ? '✅ Bukti Transfer Terlampir (Klik untuk Ganti)'
                          : 'Upload Bukti Transfer QRIS / DANA'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUploadImageAsset('proof', e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1fb857] hover:brightness-105 text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Link Invoice &amp; Konfirmasi ke WA 💌</span>
                  </motion.button>
                </div>
              )}

              {!(showInvoiceQris || lastSavedOrderId) && (
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-2xl bg-[#25D366] hover:brightness-105 text-white font-fun font-bold text-xs border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Atau Langsung Kirim Format ke WA Admin</span>
                </motion.button>
              )}
            </motion.div>
          </div>
        </form>
        </>
        )}

        {/* TAB 2: TRACK ORDER WEBSITE (DESIGNER SHOWCASE) */}
        {pageTab === 'track' && (
          <section className="space-y-4">
            {/* Search + Status Filter Pills */}
            <div className="p-3.5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_6px_20px_rgba(255,107,149,0.08)] space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#FF6B95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  placeholder="Cari nama toko, ID (WEB-012), atau link..."
                  className="w-full pl-10 pr-8 py-2 rounded-2xl border border-pink-200 dark:border-slate-700 bg-pink-50/30 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-[#FF6B95]"
                />
                {trackQuery && (
                  <button
                    type="button"
                    onClick={() => setTrackQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 hover:text-[#FF6B95] cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {[
                  { id: 'all', label: 'Semua', count: websiteOrders.length },
                  { id: 'live', label: 'Live', count: websiteOrders.filter((o) => o.status === 'live').length },
                  { id: 'preview', label: 'Preview', count: websiteOrders.filter((o) => o.status === 'preview').length },
                  { id: 'building', label: 'Dikerjakan', count: websiteOrders.filter((o) => o.status === 'building').length },
                  { id: 'queued', label: 'Antrean', count: websiteOrders.filter((o) => o.status === 'queued').length },
                ].map((f) => {
                  const active = trackStatusFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setTrackStatusFilter(f.id as 'all' | WebsiteOrderStatus)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#FF6B95] text-white shadow-xs'
                          : 'bg-pink-50/70 hover:bg-pink-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span>{f.label}</span>
                      <span
                        className={`text-[9.5px] px-1.5 rounded-full font-black ${
                          active ? 'bg-white/25 text-white' : 'bg-white text-[#FF6B95]'
                        }`}
                      >
                        {f.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTrackOrders.map((order) => {
                const meta = STATUS_META[order.status];
                const canVisit =
                  (order.status === 'live' || order.status === 'preview') &&
                  order.targetUrl.startsWith('http');
                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_24px_rgba(255,107,149,0.08)] hover:border-[#FF6B95] hover:shadow-[0_12px_28px_rgba(255,107,149,0.14)] transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-pink-50 text-[#FF6B95]">
                              {order.id}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase">
                              {order.webType}
                            </span>
                          </div>
                          <h3 className="font-fun font-bold text-base text-[#0F172A] dark:text-white mt-1 truncate">
                            {order.storeName}
                          </h3>
                          <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
                            {order.tagline}
                          </p>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${meta.badgeClass}`}
                        >
                          {meta.emoji} {meta.label}
                        </span>
                      </div>

                      <WebsitePreviewThumb order={order} />

                      {/* Connected Milestone Node Stepper */}
                      <div className="relative pt-1 px-2">
                        <div className="absolute left-6 right-6 top-3 h-0.5 bg-slate-200 dark:bg-slate-700" />
                        <div
                          className="absolute left-6 top-3 h-0.5 bg-gradient-to-r from-[#FF6B95] to-[#8FD9B6] transition-all duration-300"
                          style={{ width: `${((meta.step - 1) / 3) * 82}%` }}
                        />
                        <div className="relative grid grid-cols-4 gap-1">
                          {(['queued', 'building', 'preview', 'live'] as WebsiteOrderStatus[]).map((st, i) => {
                            const active = meta.step >= i + 1;
                            const current = meta.step === i + 1;
                            return (
                              <div key={st} className="flex flex-col items-center gap-1">
                                <span
                                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                                    active
                                      ? 'bg-[#FF6B95] border-white shadow-xs'
                                      : 'bg-white border-slate-300'
                                  } ${current ? 'ring-2 ring-pink-200 scale-110' : ''}`}
                                >
                                  {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </span>
                                <span
                                  className={`text-[9.5px] font-bold text-center ${
                                    active ? 'text-[#0F172A] dark:text-white' : 'text-slate-400'
                                  }`}
                                >
                                  {STATUS_META[st].label.replace(' 🚀', '')}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Clean Action Footer */}
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-pink-50/70 via-white to-emerald-50/70 dark:from-slate-800/80 dark:to-slate-900 border border-pink-100 dark:border-slate-700 space-y-2">
                      <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                        {order.progressNote}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-pink-100/80 text-[11px]">
                        {order.targetUrl !== '-' ? (
                          <span className="inline-flex items-center gap-1 font-mono font-bold text-[#2D6A4F] dark:text-emerald-300 truncate max-w-[180px]">
                            <Globe className="w-3 h-3 shrink-0 text-[#5CA984]" />
                            <span className="truncate">{order.targetUrl.replace('https://', '')}</span>
                          </span>
                        ) : (
                          <span className="text-[10.5px] font-bold text-amber-700">
                            Domain disiapkan
                          </span>
                        )}

                        <div className="flex items-center gap-1.5">
                          {(isAdminAuthenticated || myInvoiceIds.includes(order.id)) && (
                            <Link
                              href={`/order-website/${order.id}${order.accessKey ? `?key=${order.accessKey}` : ''}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-pink-50 text-[#FF6B95] font-bold text-[10.5px] border border-pink-200"
                            >
                              <span>Invoice</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                          )}

                          {canVisit && (
                            <a
                              href={order.targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#74B483] hover:bg-[#5CA984] text-white font-bold text-[10.5px] shadow-xs transition-transform hover:-translate-y-0.5"
                            >
                              <span>Buka Web</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <AuthModal />
      <ProfileModal />
      <CartModal />
      <InfoNoticeModal isOpen={noticeOpen} onClose={() => setNoticeOpen(false)} />
    </div>
  );
}

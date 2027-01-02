// ============================================================
// Aiyselle Store — Mock Data
// ============================================================
import type { Product, Order, Customer, Warranty, Renew, Voucher, Transaction, Tweet, XSettings, ReplyTemplate } from './types';

export const PRODUCTS: Product[] = [
  // 1. NETFLIX
  {
    id: 'netflix',
    name: 'Netflix',
    logo: '🎬',
    category: 'Streaming',
    description: 'Nonton film & series original tanpa batas. 4K Ultra HD, unlock semua device.',
    originalPrice: 186000,
    startingPrice: 4000,
    badge: '🔥 Terlaris',
    color: '#E50914',
    variants: [
      {
        name: '1P1U',
        options: [
          { duration: '1 Hari', price: 5000 },
          { duration: '3 Hari', price: 12000 },
          { duration: '7 Hari', price: 16000 },
          { duration: '1 Bulan', price: 40000 },
          { duration: '2 Bulan', price: 70000 },
        ],
      },
      {
        name: '1P2U',
        options: [
          { duration: '1 Hari', price: 4000 },
          { duration: '3 Hari', price: 8000 },
          { duration: '7 Hari', price: 13000 },
          { duration: '1 Bulan', price: 30000 },
          { duration: '2 Bulan', price: 55000 },
        ],
      },
      {
        name: 'Semi Private',
        options: [
          { duration: '1 Bulan', price: 45000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '7 Hari', price: 60000 },
          { duration: '1 Bulan', price: 180000 },
        ],
      },
    ],
    prices: [
      { duration: '1P2U • 1 Hari', price: 4000, variant: '1P2U' },
      { duration: '1P1U • 1 Hari', price: 5000, variant: '1P1U' },
      { duration: '1P2U • 7 Hari', price: 13000, variant: '1P2U' },
      { duration: '1P1U • 7 Hari', price: 16000, variant: '1P1U' },
      { duration: '1P2U • 1 Bulan', price: 30000, variant: '1P2U' },
      { duration: '1P1U • 1 Bulan', price: 40000, variant: '1P1U' },
      { duration: 'Semi Private • 1 Bulan', price: 45000, variant: 'Semi Private' },
      { duration: 'Private • 1 Bulan', price: 180000, variant: 'Private' },
    ],
  },

  // 2. CANVA
  {
    id: 'canva',
    name: 'Canva',
    logo: '🎨',
    category: 'Editing',
    description: 'Desain presentasi, poster, feeds & video tanpa watermark. Jutaan aset premium unlock!',
    originalPrice: 150000,
    startingPrice: 1000,
    badge: '⚡ Termurah',
    color: '#7D2AE8',
    variants: [
      {
        name: 'Sharing (Pro)',
        options: [
          { duration: '1 Hari', price: 1000 },
          { duration: '3 Hari', price: 2000 },
          { duration: '7 Hari', price: 3000 },
          { duration: '1 Bulan', price: 7000 },
          { duration: '2 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 15000 },
        ],
      },
      {
        name: 'Designer (+2k)',
        options: [
          { duration: '1 Hari', price: 3000 },
          { duration: '3 Hari', price: 4000 },
          { duration: '7 Hari', price: 5000 },
          { duration: '1 Bulan', price: 9000 },
          { duration: '2 Bulan', price: 14000 },
          { duration: '3 Bulan', price: 17000 },
        ],
      },
      {
        name: 'Lifetime EDU',
        options: [
          { duration: 'Lifetime (Garansi 6 Bln)', price: 25000 },
          { duration: 'Lifetime (Garansi 1 Thn)', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Hari', price: 1000, variant: 'Sharing (Pro)' },
      { duration: 'Sharing • 3 Hari', price: 2000, variant: 'Sharing (Pro)' },
      { duration: 'Designer • 1 Hari', price: 3000, variant: 'Designer (+2k)' },
      { duration: 'Sharing • 7 Hari', price: 3000, variant: 'Sharing (Pro)' },
      { duration: 'Sharing • 1 Bulan', price: 7000, variant: 'Sharing (Pro)' },
      { duration: 'Lifetime (Gar 6 Bln)', price: 25000, variant: 'Lifetime EDU' },
      { duration: 'Lifetime (Gar 1 Thn)', price: 30000, variant: 'Lifetime EDU' },
    ],
  },

  // 3. DISNEY+
  {
    id: 'disney',
    name: 'Disney+',
    logo: '🏰',
    category: 'Streaming',
    description: 'Marvel Studio, Star Wars, Pixar, Disney Princess & live sport streaming.',
    originalPrice: 65000,
    startingPrice: 5000,
    badge: '✨ Rekomendasi',
    color: '#0063E5',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Hari', price: 5000 },
          { duration: '3 Hari', price: 12000 },
          { duration: '7 Hari', price: 18000 },
          { duration: '1 Bulan', price: 30000 },
        ],
      },
      {
        name: 'Antilimit 3U',
        options: [
          { duration: '1 Bulan', price: 55000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 140000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Hari', price: 5000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Hari', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 7 Hari', price: 18000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 30000, variant: 'Sharing' },
      { duration: 'Antilimit 3U • 1 Bulan', price: 55000, variant: 'Antilimit 3U' },
      { duration: 'Private • 1 Bulan', price: 140000, variant: 'Private' },
    ],
  },

  // 4. PRIME VIDEO
  {
    id: 'prime-video',
    name: 'Prime Video',
    logo: '📦',
    category: 'Streaming',
    description: 'Amazon Originals, Rings of Power, The Boys, dan ribuan box office movies.',
    originalPrice: 59000,
    startingPrice: 7000,
    color: '#00A8E1',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '7 Hari', price: 7000 },
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 25000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 30000 },
          { duration: '2 Bulan', price: 40000 },
          { duration: '3 Bulan', price: 50000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 7 Hari', price: 7000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 25000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 30000, variant: 'Private' },
      { duration: 'Private • 3 Bulan', price: 50000, variant: 'Private' },
    ],
  },

  // 5. VIU
  {
    id: 'viu',
    name: 'Viu',
    logo: '🍿',
    category: 'Streaming',
    description: 'Drakor terbaru subtitle Indonesia tercepat & terlengkap full HD bebas iklan.',
    originalPrice: 39000,
    startingPrice: 4000,
    color: '#F8B700',
    variants: [
      {
        name: 'Priv Antilimit',
        options: [
          { duration: '7 Hari', price: 4000 },
          { duration: '1 Bulan', price: 10000 },
          { duration: '3 Bulan', price: 15000 },
          { duration: '6 Bulan', price: 20000 },
          { duration: '1 Tahun', price: 30000 },
        ],
      },
      {
        name: 'Viu +',
        options: [
          { duration: '1 Bulan', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: 'Priv Antilimit • 7 Hari', price: 4000, variant: 'Priv Antilimit' },
      { duration: 'Priv Antilimit • 1 Bulan', price: 10000, variant: 'Priv Antilimit' },
      { duration: 'Viu + • 1 Bulan', price: 15000, variant: 'Viu +' },
      { duration: 'Priv Antilimit • 3 Bulan', price: 15000, variant: 'Priv Antilimit' },
      { duration: 'Priv Antilimit • 1 Tahun', price: 30000, variant: 'Priv Antilimit' },
    ],
  },

  // 6. IQIYI
  {
    id: 'iqiyi',
    name: 'iQIYI',
    logo: '🥝',
    category: 'Streaming',
    description: 'Anime simulcast, drama China viral & variety show Korea dengan resolusi 4K Dolby.',
    originalPrice: 39000,
    startingPrice: 7000,
    color: '#00C356',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '7 Hari', price: 7000 },
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 22000 },
          { duration: '1 Tahun', price: 35000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 7 Hari', price: 7000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 22000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 30000, variant: 'Private' },
      { duration: 'Sharing • 1 Tahun', price: 35000, variant: 'Sharing' },
    ],
  },

  // 7. WETV
  {
    id: 'wetv',
    name: 'WeTV',
    logo: '📺',
    category: 'Streaming',
    description: 'Drama Asia, CDrama, serial romantis & variety show VIP terlengkap tanpa jeda.',
    originalPrice: 45000,
    startingPrice: 10000,
    badge: '👑 Populer',
    color: '#00A4E4',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '7 Hari', price: 10000 },
          { duration: '1 Bulan', price: 15000 },
          { duration: '3 Bulan', price: 45000 },
        ],
      },
      {
        name: 'Antilimit',
        options: [
          { duration: '1 Bulan', price: 20000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 35000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 7 Hari', price: 10000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 15000, variant: 'Sharing' },
      { duration: 'Antilimit • 1 Bulan', price: 20000, variant: 'Antilimit' },
      { duration: 'Private • 1 Bulan', price: 35000, variant: 'Private' },
      { duration: 'Sharing • 3 Bulan', price: 45000, variant: 'Sharing' },
    ],
  },

  // 8. SPOTIFY
  {
    id: 'spotify',
    name: 'Spotify',
    logo: '🎧',
    category: 'Musik',
    description: 'Dengarkan jutaan lagu tanpa jeda iklan, skip tanpa batas & download offline.',
    originalPrice: 54990,
    startingPrice: 25000,
    badge: '🔥 Terlaris',
    color: '#1DB954',
    variants: [
      {
        name: 'Famplan',
        options: [
          { duration: '1 Bulan', price: 25000 },
          { duration: '2 Bulan', price: 35000 },
          { duration: '3 Bulan', price: 45000 },
        ],
      },
      {
        name: 'Indplan',
        options: [
          { duration: '1 Bulan', price: 25000 },
          { duration: '2 Bulan', price: 35000 },
          { duration: '3 Bulan', price: 45000 },
        ],
      },
    ],
    prices: [
      { duration: 'Famplan • 1 Bulan', price: 25000, variant: 'Famplan' },
      { duration: 'Indplan • 1 Bulan', price: 25000, variant: 'Indplan' },
      { duration: 'Famplan • 2 Bulan', price: 35000, variant: 'Famplan' },
      { duration: 'Famplan • 3 Bulan', price: 45000, variant: 'Famplan' },
    ],
  },

  // 9. GAGAOOLALA
  {
    id: 'gagaoolala',
    name: 'GagaOOLala',
    logo: '🌈',
    category: 'Streaming',
    description: 'Platform streaming film, series & dokumenter LGBTQ+ terbesar di Asia.',
    originalPrice: 69000,
    startingPrice: 15000,
    color: '#FF007F',
    variants: [
      {
        name: 'VIP Member',
        options: [
          { duration: '1 Bulan', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Bulan', price: 15000 },
    ],
  },

  // 10. REMINI
  {
    id: 'remini',
    name: 'Remini',
    logo: '🪄',
    category: 'Editing',
    description: 'AI photo enhancer super jernih. Perbaiki foto buram & jadul jadi HD dalam sekejap.',
    originalPrice: 79000,
    startingPrice: 15000,
    color: '#E63946',
    variants: [
      {
        name: 'Pro Access',
        options: [
          { duration: '1 Bulan', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Bulan', price: 15000 },
    ],
  },

  // 11. GOODNOTES
  {
    id: 'goodnotes',
    name: 'GoodNotes',
    logo: '📝',
    category: 'AI & Belajar',
    description: 'Aplikasi catatan digital & annotasi PDF nomor satu untuk iPad, iOS & tablet.',
    originalPrice: 149000,
    startingPrice: 20000,
    badge: '⚡ Lifetime',
    color: '#2A9D8F',
    variants: [
      {
        name: 'Lifetime Unlock',
        options: [
          { duration: 'Lifetime', price: 20000 },
        ],
      },
    ],
    prices: [
      { duration: 'Lifetime', price: 20000 },
    ],
  },

  // 12. DAZZCAM
  {
    id: 'dazzcam',
    name: 'DazzCam',
    logo: '📷',
    category: 'Editing',
    description: 'Kamera retro analog 90s, filter vintage film, efek nostalgia estetik seketika.',
    originalPrice: 99000,
    startingPrice: 20000,
    badge: '⚡ Lifetime',
    color: '#E76F51',
    variants: [
      {
        name: 'Pro All Cameras',
        options: [
          { duration: 'Lifetime', price: 20000 },
        ],
      },
    ],
    prices: [
      { duration: 'Lifetime', price: 20000 },
    ],
  },

  // 13. OLDROLL
  {
    id: 'oldroll',
    name: 'OldRoll',
    logo: '🎞️',
    category: 'Editing',
    description: 'Sensasi kamera klasik disposable, lensa vintage & tone warna film legendaris.',
    originalPrice: 99000,
    startingPrice: 20000,
    badge: '⚡ Lifetime',
    color: '#D4A373',
    variants: [
      {
        name: 'VIP Unlock',
        options: [
          { duration: 'Lifetime', price: 20000 },
        ],
      },
    ],
    prices: [
      { duration: 'Lifetime', price: 20000 },
    ],
  },

  // 14. GETCONTACT
  {
    id: 'getcontact',
    name: 'Getcontact',
    logo: '🔍',
    category: 'Tools & Lain',
    description: 'Cek tag nomor tak dikenal, proteksi spam call & lihat siapa yang simpan nomor kamu.',
    originalPrice: 49000,
    startingPrice: 15000,
    color: '#2563EB',
    variants: [
      {
        name: 'Premium',
        options: [
          { duration: '1 Bulan', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Bulan', price: 15000 },
    ],
  },

  // 15. CHATGPT
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: '🤖',
    category: 'AI & Belajar',
    description: 'Akses GPT-4o, analisis file & coding pintar, plugin internet tanpa batas.',
    originalPrice: 300000,
    startingPrice: 6000,
    badge: '🔥 Hot AI',
    color: '#10A37F',
    variants: [
      {
        name: 'Sharing (Plus)',
        options: [
          { duration: '1 Hari', price: 8000 },
          { duration: '3 Hari', price: 12000 },
          { duration: '7 Hari', price: 20000 },
          { duration: '1 Bulan', price: 40000 },
        ],
      },
      {
        name: 'Sharing (Go)',
        options: [
          { duration: '1 Hari', price: 6000 },
          { duration: '3 Hari', price: 10000 },
          { duration: '7 Hari', price: 18000 },
          { duration: '1 Bulan', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: 'Go • 1 Hari', price: 6000, variant: 'Sharing (Go)' },
      { duration: 'Plus • 1 Hari', price: 8000, variant: 'Sharing (Plus)' },
      { duration: 'Go • 3 Hari', price: 10000, variant: 'Sharing (Go)' },
      { duration: 'Plus • 3 Hari', price: 12000, variant: 'Sharing (Plus)' },
      { duration: 'Go • 7 Hari', price: 18000, variant: 'Sharing (Go)' },
      { duration: 'Plus • 7 Hari', price: 20000, variant: 'Sharing (Plus)' },
      { duration: 'Go • 1 Bulan', price: 30000, variant: 'Sharing (Go)' },
      { duration: 'Plus • 1 Bulan', price: 40000, variant: 'Sharing (Plus)' },
    ],
  },

  // 16. MOVIEBOX
  {
    id: 'moviebox',
    name: 'Moviebox',
    logo: '🎥',
    category: 'Streaming',
    description: 'Koleksi ribuan film bioskop & serial barat terlengkap kualitas HD jernih.',
    originalPrice: 79000,
    startingPrice: 15000,
    color: '#9333EA',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 15000 },
          { duration: '2 Bulan', price: 25000 },
          { duration: '3 Bulan', price: 35000 },
          { duration: '1 Tahun', price: 40000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 15000, variant: 'Sharing' },
      { duration: 'Sharing • 2 Bulan', price: 25000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 35000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Tahun', price: 40000, variant: 'Sharing' },
    ],
  },

  // 17. IFLIX
  {
    id: 'iflix',
    name: 'Iflix',
    logo: '🍿',
    category: 'Streaming',
    description: 'Streaming film lokal, drama Korea & serial komedi populer hemat kuota.',
    originalPrice: 39000,
    startingPrice: 2000,
    color: '#EF4444',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Hari', price: 2000 },
          { duration: '7 Hari', price: 4000 },
          { duration: '1 Bulan', price: 8000 },
          { duration: '6 Bulan', price: 22000 },
          { duration: '1 Tahun', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Hari', price: 2000, variant: 'Sharing' },
      { duration: 'Sharing • 7 Hari', price: 4000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 8000, variant: 'Sharing' },
      { duration: 'Sharing • 6 Bulan', price: 22000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Tahun', price: 30000, variant: 'Sharing' },
    ],
  },

  // 18. YOUTUBE
  {
    id: 'youtube',
    name: 'YouTube',
    logo: '▶️',
    category: 'Streaming',
    description: 'Nonton video tanpa iklan, putar di latar belakang & bonus YouTube Music Premium.',
    originalPrice: 79000,
    startingPrice: 8000,
    badge: '👑 Populer',
    color: '#FF0000',
    variants: [
      {
        name: 'Famplan',
        options: [
          { duration: '1 Bulan', price: 8000 },
          { duration: '2 Bulan', price: 14000 },
        ],
      },
      {
        name: 'Indplan',
        options: [
          { duration: '1 Bulan', price: 15000 },
          { duration: '3 Bulan', price: 28000 },
        ],
      },
    ],
    prices: [
      { duration: 'Famplan • 1 Bulan', price: 8000, variant: 'Famplan' },
      { duration: 'Famplan • 2 Bulan', price: 14000, variant: 'Famplan' },
      { duration: 'Indplan • 1 Bulan', price: 15000, variant: 'Indplan' },
      { duration: 'Indplan • 3 Bulan', price: 28000, variant: 'Indplan' },
    ],
  },

  // 19. BSTATION
  {
    id: 'bstation',
    name: 'Bstation',
    logo: '📺',
    category: 'Streaming',
    description: 'Surga anime terlengkap, donghua resolusi 4K & konten kreator ACG terpopuler.',
    originalPrice: 50000,
    startingPrice: 12000,
    color: '#00A1D6',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 22000 },
          { duration: '1 Tahun', price: 35000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 35000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 22000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 35000, variant: 'Private' },
      { duration: 'Sharing • 1 Tahun', price: 35000, variant: 'Sharing' },
    ],
  },

  // 20. VIDIO
  {
    id: 'vidio',
    name: 'Vidio',
    logo: '⚽',
    category: 'Streaming',
    description: 'Liga Inggris EPL, Liga 1 Indonesia, UCL, Vidio Original Series & sinetron lengkap.',
    originalPrice: 49000,
    startingPrice: 18000,
    badge: '⚽ Live Sports',
    color: '#ED1C24',
    variants: [
      {
        name: 'Platinum',
        options: [
          { duration: '7 Hari', price: 18000 },
          { duration: '1 Bulan (Mobile)', price: 30000 },
          { duration: '1 Bulan (All Device)', price: 35000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan (TV)', price: 30000 },
          { duration: '1 Bulan (Mobile)', price: 38000 },
          { duration: '1 Bulan (All Device)', price: 45000 },
        ],
      },
    ],
    prices: [
      { duration: 'Platinum • 7 Hari', price: 18000, variant: 'Platinum' },
      { duration: 'Platinum • 1 Bulan Mobile', price: 30000, variant: 'Platinum' },
      { duration: 'Private • 1 Bulan TV', price: 30000, variant: 'Private' },
      { duration: 'Platinum • 1 Bulan All Device', price: 35000, variant: 'Platinum' },
      { duration: 'Private • 1 Bulan All Device', price: 45000, variant: 'Private' },
    ],
  },

  // 21. SCRIBD
  {
    id: 'scribd',
    name: 'Scribd',
    logo: '📚',
    category: 'AI & Belajar',
    description: 'Akses jutaan ebook, audiobook, jurnal akademik & dokumen riset global.',
    originalPrice: 70000,
    startingPrice: 12000,
    color: '#1A7B88',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '2 Bulan', price: 18000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 22000 },
          { duration: '3 Bulan', price: 38000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 2 Bulan', price: 18000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 22000, variant: 'Private' },
      { duration: 'Private • 3 Bulan', price: 38000, variant: 'Private' },
    ],
  },

  // 22. YOUKU
  {
    id: 'youku',
    name: 'Youku',
    logo: '🎭',
    category: 'Streaming',
    description: 'Drama kolosal China eksklusif, wuxia, xianxia & variety show mandarin HD.',
    originalPrice: 45000,
    startingPrice: 12000,
    color: '#00A3FF',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 22000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 35000 },
          { duration: '3 Bulan', price: 50000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 22000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 35000, variant: 'Private' },
      { duration: 'Private • 3 Bulan', price: 50000, variant: 'Private' },
    ],
  },

  // 23. DRAKOR.ID
  {
    id: 'drakor-id',
    name: 'Drakor.id',
    logo: '🌸',
    category: 'Streaming',
    description: 'Nonton & download drama Korea subtitle Indonesia tercepat dan terlengkap.',
    originalPrice: 60000,
    startingPrice: 20000,
    color: '#F43F5E',
    variants: [
      {
        name: 'VIP Member',
        options: [
          { duration: '1 Tahun', price: 20000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Tahun', price: 20000 },
    ],
  },

  // 24. APPMUS (Apple Music)
  {
    id: 'appmus',
    name: 'Apple Music',
    logo: '🎵',
    category: 'Musik',
    description: 'Audio Lossless & Spatial Audio Dolby Atmos dengan katalog 100 juta lagu resmi Apple.',
    originalPrice: 55000,
    startingPrice: 12000,
    color: '#FC3C44',
    variants: [
      {
        name: 'IMess (INV)',
        options: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '2 Bulan', price: 20000 },
          { duration: '3 Bulan', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: 'IMess • 1 Bulan', price: 12000, variant: 'IMess (INV)' },
      { duration: 'IMess • 2 Bulan', price: 20000, variant: 'IMess (INV)' },
      { duration: 'IMess • 3 Bulan', price: 30000, variant: 'IMess (INV)' },
    ],
  },

  // 25. DRAMABOX
  {
    id: 'dramabox',
    name: 'DramaBox',
    logo: '📱',
    category: 'Streaming',
    description: 'Short drama vertikal viral, episode seru & bikin nagih dalam format layar HP.',
    originalPrice: 69000,
    startingPrice: 15000,
    color: '#EC4899',
    variants: [
      {
        name: 'VIP Unlock',
        options: [
          { duration: '1 Bulan', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Bulan', price: 15000 },
    ],
  },

  // 26. MEITU
  {
    id: 'meitu',
    name: 'Meitu',
    logo: '💄',
    category: 'Editing',
    description: 'Edit foto potret, retouch wajah AI alami, filter estetik & beauty tools paling hits.',
    originalPrice: 69000,
    startingPrice: 12000,
    color: '#FB7185',
    variants: [
      {
        name: 'Sharing VIP',
        options: [
          { duration: '7 Hari', price: 12000 },
          { duration: '1 Bulan', price: 22000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 7 Hari', price: 12000, variant: 'Sharing VIP' },
      { duration: 'Sharing • 1 Bulan', price: 22000, variant: 'Sharing VIP' },
    ],
  },

  // 27. QUILLBOT
  {
    id: 'quillbot',
    name: 'QuillBot',
    logo: '🪶',
    category: 'AI & Belajar',
    description: 'Paraphrase AI canggih, grammar checker & plagiarism detector untuk skripsi dan riset.',
    originalPrice: 99000,
    startingPrice: 15000,
    color: '#4BAF4F',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 15000 },
          { duration: '2 Bulan', price: 22000 },
          { duration: '3 Bulan', price: 28000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 32000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 15000, variant: 'Sharing' },
      { duration: 'Sharing • 2 Bulan', price: 22000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 28000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 32000, variant: 'Private' },
    ],
  },

  // 28. PICSART
  {
    id: 'picsart',
    name: 'PicsArt',
    logo: '🎨',
    category: 'Editing',
    description: 'Gold membership lengkap: hapus background AI, font keren & stiker aesthetic unlimted.',
    originalPrice: 55000,
    startingPrice: 12000,
    color: '#C026D3',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 20000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 15000, variant: 'Private' },
      { duration: 'Sharing • 3 Bulan', price: 20000, variant: 'Sharing' },
    ],
  },

  // 29. CAPCUT
  {
    id: 'capcut',
    name: 'CapCut',
    logo: '✂️',
    category: 'Editing',
    description: 'CapCut Pro resmi: efek transisi viral, teks suara AI, export 4K 60fps no watermark.',
    originalPrice: 129000,
    startingPrice: 7000,
    badge: '👑 Populer',
    color: '#000000',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Hari', price: 7000 },
          { duration: '7 Hari', price: 17000 },
          { duration: '1 Bulan', price: 25000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 45000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Hari', price: 7000, variant: 'Sharing' },
      { duration: 'Sharing • 7 Hari', price: 17000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 25000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 45000, variant: 'Private' },
    ],
  },

  // 30. WATTPAD
  {
    id: 'wattpad',
    name: 'Wattpad',
    logo: '📖',
    category: 'AI & Belajar',
    description: 'Baca jutaan novel dan cerita fiksi offline tanpa gangguan iklan dengan koin bonus.',
    originalPrice: 60000,
    startingPrice: 12000,
    color: '#FF6122',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Bulan', price: 12000 },
          { duration: '3 Bulan', price: 20000 },
          { duration: '1 Tahun', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Bulan', price: 12000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Bulan', price: 20000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Tahun', price: 30000, variant: 'Sharing' },
    ],
  },

  // 31. HBO MAX
  {
    id: 'hbo-max',
    name: 'HBO Max',
    logo: '🐉',
    category: 'Streaming',
    description: 'House of the Dragon, Harry Potter, DC Universe & bioskop Warner Bros eksklusif.',
    originalPrice: 80000,
    startingPrice: 4000,
    color: '#5822B4',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '1 Hari', price: 4000 },
          { duration: '3 Hari', price: 7000 },
          { duration: '1 Bulan', price: 22000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '1 Bulan', price: 60000 },
          { duration: '3 Bulan', price: 130000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 1 Hari', price: 4000, variant: 'Sharing' },
      { duration: 'Sharing • 3 Hari', price: 7000, variant: 'Sharing' },
      { duration: 'Sharing • 1 Bulan', price: 22000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 60000, variant: 'Private' },
      { duration: 'Private • 3 Bulan', price: 130000, variant: 'Private' },
    ],
  },

  // 32. VISION+
  {
    id: 'vision-plus',
    name: 'Vision+',
    logo: '📡',
    category: 'Streaming',
    description: 'Tayangan live RCTI, MNC TV, GTV, Vision Originals & siaran olahraga terlengkap.',
    originalPrice: 49000,
    startingPrice: 15000,
    color: '#2563EB',
    variants: [
      {
        name: 'Sharing',
        options: [
          { duration: '7 Hari', price: 15000 },
          { duration: '1 Bulan', price: 25000 },
        ],
      },
      {
        name: 'Private',
        options: [
          { duration: '7 Hari', price: 18000 },
          { duration: '1 Bulan', price: 35000 },
        ],
      },
    ],
    prices: [
      { duration: 'Sharing • 7 Hari', price: 15000, variant: 'Sharing' },
      { duration: 'Private • 7 Hari', price: 18000, variant: 'Private' },
      { duration: 'Sharing • 1 Bulan', price: 25000, variant: 'Sharing' },
      { duration: 'Private • 1 Bulan', price: 35000, variant: 'Private' },
    ],
  },

  // 33. RCTI+
  {
    id: 'rcti-plus',
    name: 'RCTI+',
    logo: '🌟',
    category: 'Streaming',
    description: 'Live streaming TV nasional, audisi talent show & drama sinetron favorit tanpa jeda.',
    originalPrice: 49000,
    startingPrice: 30000,
    color: '#DC2626',
    variants: [
      {
        name: 'Premium',
        options: [
          { duration: '1 Bulan', price: 30000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Bulan', price: 30000 },
    ],
  },

  // 34. LOKLOK
  {
    id: 'loklok',
    name: 'Loklok',
    logo: '🚀',
    category: 'Streaming',
    description: 'Nonton film mancanegara, anime & variety show trending gratis kuota dan lancar.',
    originalPrice: 69000,
    startingPrice: 35000,
    color: '#059669',
    variants: [
      {
        name: 'VIP Fast Track',
        options: [
          { duration: '1 Bulan', price: 35000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Bulan', price: 35000 },
    ],
  },

  // 35. ALIGHT MOTION
  {
    id: 'alight-motion',
    name: 'Alight Motion',
    logo: '⚡',
    category: 'Editing',
    description: 'Motion design & video editing pro: keyframe animasi canggih, import preset xml & no watermark.',
    originalPrice: 60000,
    startingPrice: 15000,
    badge: '⚡ 1 Tahun',
    color: '#10B981',
    variants: [
      {
        name: 'Pro Unlock',
        options: [
          { duration: '1 Tahun', price: 15000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Tahun', price: 15000 },
    ],
  },

  // 36. DISCORD NITRO & SERVER BOOST
  {
    id: 'discord',
    name: 'Discord Nitro & Boost',
    logo: '👾',
    logoUrl: '/images/apps/discord.svg',
    category: 'Tools & Lain',
    description: 'Nitro Boost All User (Vilog), 🚀 Server Boost 1–3 Bulan & 🎨 Shop Profile/Avatar/Nameplates/Frame hemat!',
    originalPrice: 100000,
    startingPrice: 20000,
    badge: 'Nitro & Boost',
    color: '#5865F2',
    variants: [
      {
        name: 'Nitro Boost All User',
        options: [
          { duration: 'Nitro Boost 1 Bulan Vilog', price: 80000 },
          { duration: 'Nitro Boost 1 Tahun Vilog', price: 700000 },
        ],
      },
      {
        name: 'Server Boost',
        options: [
          { duration: '2x Server Boost • 1 Bulan', price: 20000 },
          { duration: '4x Server Boost • 1 Bulan', price: 30000 },
          { duration: '8x Server Boost • 1 Bulan', price: 50000 },
          { duration: '12x Server Boost • 1 Bulan', price: 65000 },
          { duration: '14x Server Boost • 1 Bulan', price: 70000 },
          { duration: '2x Server Boost • 3 Bulan', price: 35000 },
          { duration: '4x Server Boost • 3 Bulan', price: 55000 },
          { duration: '8x Server Boost • 3 Bulan', price: 90000 },
          { duration: '12x Server Boost • 3 Bulan', price: 115000 },
          { duration: '14x Server Boost • 3 Bulan', price: 130000 },
        ],
      },
      {
        name: 'Shop Deco / Avatar / Frame',
        options: [
          { duration: 'Deco 33k IDR (Hemat)', price: 26000 },
          { duration: 'Deco 36k IDR (Hemat)', price: 30000 },
          { duration: 'Deco 39k IDR (Hemat)', price: 34000 },
          { duration: 'Deco 52k IDR (Hemat)', price: 44000 },
          { duration: 'Deco 65k IDR (Hemat)', price: 52000 },
          { duration: 'Deco 71k IDR (Hemat)', price: 56000 },
          { duration: 'Deco 78k IDR (Hemat)', price: 67000 },
          { duration: 'Deco 91k IDR (Hemat)', price: 79000 },
          { duration: 'Deco 100k IDR (Hemat)', price: 90000 },
        ],
      },
    ],
    prices: [
      { duration: 'Nitro Boost 1 Bulan Vilog', price: 80000, variant: 'Nitro Boost All User' },
      { duration: 'Nitro Boost 1 Tahun Vilog', price: 700000, variant: 'Nitro Boost All User' },
      { duration: '2x Server Boost • 1 Bulan', price: 20000, variant: 'Server Boost' },
      { duration: '4x Server Boost • 1 Bulan', price: 30000, variant: 'Server Boost' },
      { duration: '8x Server Boost • 1 Bulan', price: 50000, variant: 'Server Boost' },
      { duration: '12x Server Boost • 1 Bulan', price: 65000, variant: 'Server Boost' },
      { duration: '14x Server Boost • 1 Bulan', price: 70000, variant: 'Server Boost' },
      { duration: '2x Server Boost • 3 Bulan', price: 35000, variant: 'Server Boost' },
      { duration: '4x Server Boost • 3 Bulan', price: 55000, variant: 'Server Boost' },
      { duration: '8x Server Boost • 3 Bulan', price: 90000, variant: 'Server Boost' },
      { duration: '12x Server Boost • 3 Bulan', price: 115000, variant: 'Server Boost' },
      { duration: '14x Server Boost • 3 Bulan', price: 130000, variant: 'Server Boost' },
      { duration: 'Deco 33k IDR (Hemat)', price: 26000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 36k IDR (Hemat)', price: 30000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 39k IDR (Hemat)', price: 34000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 52k IDR (Hemat)', price: 44000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 65k IDR (Hemat)', price: 52000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 71k IDR (Hemat)', price: 56000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 78k IDR (Hemat)', price: 67000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 91k IDR (Hemat)', price: 79000, variant: 'Shop Deco / Avatar / Frame' },
      { duration: 'Deco 100k IDR (Hemat)', price: 90000, variant: 'Shop Deco / Avatar / Frame' },
    ],
  },

  // 37. JASA WEBSTORE / TOKO ONLINE
  {
    id: 'web-store',
    name: 'Jasa Webstore / Toko Online',
    logo: '🛍️',
    logoUrl: '/images/apps/web-store.svg',
    category: 'Website',
    description: 'Bikin website toko online estetik lengkap dengan katalog produk, keranjang, checkout QRIS/WA & panel admin.',
    originalPrice: 280000,
    startingPrice: 90000,
    badge: 'Best Seller',
    color: '#FF6B95',
    gradient: 'from-pink-500 to-rose-400',
    variants: [
      {
        name: 'Template Siap Pakai',
        options: [
          { duration: 'Basic (1-2 Hari)', price: 90000 },
          { duration: 'Plus Katalog & Keranjang', price: 120000 },
        ],
      },
      {
        name: 'Custom Desain + Admin',
        options: [
          { duration: 'Custom + Panel Admin', price: 150000 },
          { duration: 'Full Custom + Setup Domain', price: 250000 },
        ],
      },
    ],
    prices: [
      { duration: 'Basic (1-2 Hari)', price: 90000, variant: 'Template Siap Pakai' },
      { duration: 'Plus Katalog & Keranjang', price: 120000, variant: 'Template Siap Pakai' },
      { duration: 'Custom + Panel Admin', price: 150000, variant: 'Custom Desain + Admin' },
      { duration: 'Full Custom + Setup Domain', price: 250000, variant: 'Custom Desain + Admin' },
    ],
  },

  // 38. LANDING PAGE & BIO LINK
  {
    id: 'web-landing',
    name: 'Landing Page & Bio Link',
    logo: '✨',
    logoUrl: '/images/apps/web-landing.svg',
    category: 'Website',
    description: 'Website bio link / landing page gemes buat jualan, profil sosmed, atau promosi bisnis yang responsif di HP & PC.',
    originalPrice: 200000,
    startingPrice: 90000,
    badge: 'Hemat',
    color: '#74B483',
    gradient: 'from-emerald-500 to-teal-500',
    variants: [
      {
        name: 'Bio Link Aesthetic',
        options: [
          { duration: '1 Hari Jadi', price: 90000 },
          { duration: 'Plus Animasi & Custom URL', price: 100000 },
        ],
      },
      {
        name: 'Landing Page Bisnis',
        options: [
          { duration: 'Single Page (2 Hari)', price: 130000 },
          { duration: 'Multi Section + Form WA', price: 180000 },
        ],
      },
    ],
    prices: [
      { duration: '1 Hari Jadi', price: 90000, variant: 'Bio Link Aesthetic' },
      { duration: 'Plus Animasi & Custom URL', price: 100000, variant: 'Bio Link Aesthetic' },
      { duration: 'Single Page (2 Hari)', price: 130000, variant: 'Landing Page Bisnis' },
      { duration: 'Multi Section + Form WA', price: 180000, variant: 'Landing Page Bisnis' },
    ],
  },

  // 39. WEBSITE UNDANGAN & EVENT
  {
    id: 'web-undangan',
    name: 'Website Undangan & Event',
    logo: '💌',
    logoUrl: '/images/apps/web-undangan.svg',
    category: 'Website',
    description: 'Undangan digital interaktif dengan galeri foto, peta lokasi, musik latar, hitung mundur, dan konfirmasi RSVP WA.',
    originalPrice: 220000,
    startingPrice: 95000,
    color: '#EC4899',
    gradient: 'from-pink-400 to-fuchsia-500',
    variants: [
      {
        name: 'Preset Estetik',
        options: [
          { duration: 'Aktif 6 Bulan', price: 95000 },
          { duration: 'Aktif Selamanya', price: 110000 },
        ],
      },
      {
        name: 'Custom + RSVP WA',
        options: [
          { duration: 'Custom Tema + Amplop Digital', price: 140000 },
          { duration: 'Full Custom + Domain', price: 200000 },
        ],
      },
    ],
    prices: [
      { duration: 'Aktif 6 Bulan', price: 95000, variant: 'Preset Estetik' },
      { duration: 'Aktif Selamanya', price: 110000, variant: 'Preset Estetik' },
      { duration: 'Custom Tema + Amplop Digital', price: 140000, variant: 'Custom + RSVP WA' },
      { duration: 'Full Custom + Domain', price: 200000, variant: 'Custom + RSVP WA' },
    ],
  },

  // 40. WEBSITE PORTFOLIO & CV
  {
    id: 'web-portfolio',
    name: 'Website Portfolio & CV',
    logo: '💼',
    logoUrl: '/images/apps/web-portfolio.svg',
    category: 'Website',
    description: 'Website portfolio profesional & estetik buat mahasiswa, freelancer, atau kreator. Siap deploy & ramah SEO.',
    originalPrice: 240000,
    startingPrice: 90000,
    color: '#6366F1',
    gradient: 'from-indigo-500 to-purple-500',
    variants: [
      {
        name: 'Single Page',
        options: [
          { duration: 'Pengerjaan 1-2 Hari', price: 90000 },
          { duration: 'Plus Animasi Interaktif', price: 110000 },
        ],
      },
      {
        name: 'Multi Page + Blog',
        options: [
          { duration: 'Pengerjaan 3-4 Hari', price: 150000 },
          { duration: 'Full Custom + Setup Domain', price: 220000 },
        ],
      },
    ],
    prices: [
      { duration: 'Pengerjaan 1-2 Hari', price: 90000, variant: 'Single Page' },
      { duration: 'Plus Animasi Interaktif', price: 110000, variant: 'Single Page' },
      { duration: 'Pengerjaan 3-4 Hari', price: 150000, variant: 'Multi Page + Blog' },
      { duration: 'Full Custom + Setup Domain', price: 220000, variant: 'Multi Page + Blog' },
    ],
  },
];

export const MOCK_ORDERS: Order[] = [];

export const MOCK_CUSTOMERS: Customer[] = [];

export const MOCK_WARRANTIES: Warranty[] = [];

export const MOCK_RENEWALS: Renew[] = [];

export const MOCK_VOUCHERS: Voucher[] = [
  {
    id: 'VCH-001',
    code: 'AIYSELLE10',
    discount: 10,
    quota: 100,
    used: 0,
    expiredAt: '2026-12-31',
    isActive: true,
  },
  {
    id: 'VCH-002',
    code: 'AIYSELLE5K',
    discount: 5,
    quota: 50,
    used: 0,
    expiredAt: '2026-12-31',
    isActive: true,
  },
  {
    id: 'VCH-003',
    code: 'CISA10K',
    discount: 10,
    quota: 50,
    used: 0,
    expiredAt: '2026-12-31',
    isActive: true,
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [];

export const MOCK_TWEETS: Tweet[] = [
  {
    id: '1849000001',
    username: 'fajri_codes',
    displayName: 'Fajri 🧑‍💻',
    avatar: '🧑‍💻',
    text: 'nyari netflix murah dong, yang sharing family ada gak? butuh buat nonton series baru nih 🙏 #netflix #streaming',
    postedAt: '2026-10-30T07:45:00',
    likes: 3,
    retweets: 0,
    tweetUrl: 'https://x.com/fajri_codes/status/1849000001',
    matchedKeywords: ['nyari', 'netflix', 'butuh'],
    product: 'Netflix',
    status: 'new',
  },
  {
    id: '1849000002',
    username: 'aulia_design',
    displayName: 'Aulia ✨',
    avatar: '✨',
    text: 'wtb canva pro yang murah, ada yang jual ga? mau buat konten buat kerjaan 😅 dm aku ya',
    postedAt: '2026-10-30T07:30:00',
    likes: 1,
    retweets: 0,
    tweetUrl: 'https://x.com/aulia_design/status/1849000002',
    matchedKeywords: ['wtb', 'canva pro', 'murah'],
    product: 'Canva Pro',
    status: 'new',
  },
  {
    id: '1849000003',
    username: 'reza_musiclvr',
    displayName: 'Reza 🎶',
    avatar: '🎶',
    text: 'cari spotify premium family plan yang harganya gak bikin kantong bolong, ada rekomendasi ga temen2? #spotify',
    postedAt: '2026-10-30T06:55:00',
    likes: 5,
    retweets: 1,
    tweetUrl: 'https://x.com/reza_musiclvr/status/1849000003',
    matchedKeywords: ['cari', 'spotify', 'premium'],
    product: 'Spotify',
    status: 'followed',
  },
  {
    id: '1849000004',
    username: 'nabilah_study',
    displayName: 'Nabilah 📚',
    avatar: '📚',
    text: 'siapa tau jual chatgpt plus murah? butuh banget buat ngerjain skripsi pake AI 😭 tolong dm aku',
    postedAt: '2026-10-30T06:30:00',
    likes: 8,
    retweets: 2,
    tweetUrl: 'https://x.com/nabilah_study/status/1849000004',
    matchedKeywords: ['jual', 'chatgpt', 'butuh'],
    product: 'ChatGPT Plus',
    status: 'new',
  },
  {
    id: '1849000005',
    username: 'hendri_creator',
    displayName: 'Hendri 🎬',
    avatar: '🎬',
    text: 'mau langganan youtube premium tapi mahal banget harga resminya, ada yang bisa share harga murah? 🙏',
    postedAt: '2026-10-30T05:20:00',
    likes: 2,
    retweets: 0,
    tweetUrl: 'https://x.com/hendri_creator/status/1849000005',
    matchedKeywords: ['langganan', 'youtube premium', 'murah'],
    product: 'YouTube Premium',
    status: 'done',
  },
  {
    id: '1849000006',
    username: 'dewi_aesthetic',
    displayName: 'Dewi 🌸',
    avatar: '🌸',
    text: 'nyari capcut pro dong ada yang jual? mau edit video tanpa watermark buat konten TT aku #capcut #contentcreator',
    postedAt: '2026-10-30T08:10:00',
    likes: 12,
    retweets: 3,
    tweetUrl: 'https://x.com/dewi_aesthetic/status/1849000006',
    matchedKeywords: ['nyari', 'capcut pro', 'jual'],
    product: 'CapCut Pro',
    status: 'new',
  },
];

export const DEFAULT_X_SETTINGS: XSettings = {
  apiKey: '',
  scraperUrl: 'https://api.scraper-x.io/v1/search',
  hashtags: ['#netflix', '#spotify', '#canva', '#chatgpt', '#youtube'],
  buyKeywords: ['wtb', 'nyari', 'cari', 'butuh', 'mau beli', 'jual', 'murah', 'langganan'],
  ignoreKeywords: ['wts', 'giveaway', 'free', 'gratis giveaway'],
  watchedProducts: ['netflix', 'spotify', 'canva', 'chatgpt', 'youtube', 'capcut'],
};

export const REPLY_TEMPLATES: ReplyTemplate[] = [
  {
    id: 'tpl-001',
    name: 'Pricelist Lengkap',
    text: `Halo kak! 👋✨ Aku dari Aiyselle Store~

Kami jual akun digital premium sharing dengan harga terjangkau!

📋 PRICELIST:
🎬 Netflix     → 28rb/bln | 75rb/3bln | 270rb/thn
🎵 Spotify     → 18rb/bln | 50rb/3bln | 180rb/thn
▶️ YT Premium  → 22rb/bln | 60rb/3bln | 220rb/thn
🎨 Canva Pro   → 35rb/bln | 90rb/3bln | 320rb/thn
🤖 ChatGPT+    → 110rb/bln | 300rb/3bln

✅ Garansi aktif selama masa berlaku
✅ Proses cepat <5 menit
✅ Trusted & aman

Order via WA 085175312601 / DM @aiyselle 💕
Cek ratusan bukti & testimoni di: t.me/aiyselleproofs ✨`,
  },
  {
    id: 'tpl-002',
    name: 'Reply Netflix',
    text: `Kak! 🎬 Aiyselle Store (@aiyselle) punya Netflix murah~

Netflix Premium Sharing:
• 1 Bulan = 28.000
• 3 Bulan = 75.000
• 1 Tahun = 270.000

✅ Garansi aktif 100%
✅ Proses 5-10 menit via WhatsApp
✅ 4K Ultra HD Anti-Limit

Mau order kak? Chat WA 085175312601 atau DM @aiyselle 💕
Bukti transaksi: t.me/aiyselleproofs`,
  },
  {
    id: 'tpl-003',
    name: 'Reply Spotify',
    text: `Kak! 🎵 Spotify Premium murah di Aiyselle Store (@aiyselle)~

Harga Terjangkau:
• 1 Bulan = 18.000
• 3 Bulan = 50.000  
• 1 Tahun = 180.000

✅ No Iklan
✅ Download offline
✅ Garansi full anti-lock

Chat WA 085175312601 / DM @aiyselle yaa!
Cek testimoni: t.me/aiyselleproofs 💕`,
  },
];

// Chart data for finance
export const MONTHLY_REVENUE = [
  { month: 'May', revenue: 1200000 },
  { month: 'Jun', revenue: 1580000 },
  { month: 'Jul', revenue: 2100000 },
  { month: 'Aug', revenue: 1900000 },
  { month: 'Sep', revenue: 2450000 },
  { month: 'Oct', revenue: 3200000 },
];

export const PRODUCT_SALES = [
  { name: 'Netflix', sales: 45, color: '#E50914' },
  { name: 'Spotify', sales: 32, color: '#1DB954' },
  { name: 'Canva Pro', sales: 28, color: '#7C3AED' },
  { name: 'YT Premium', sales: 20, color: '#FF0000' },
  { name: 'ChatGPT+', sales: 15, color: '#10A37F' },
  { name: 'Others', sales: 10, color: '#9CA3AF' },
];

export type WebsiteOrderStatus = 'queued' | 'building' | 'preview' | 'live';

export interface WebsitePricelistFile {
  name: string;
  url: string;
  size?: number;
  type?: string;
}

export interface WebsitePricelistItem {
  app: string;
  variant: string;
  price: string;
  modal?: string;
}

export interface WebsiteOrder {
  id: string;
  accessKey?: string;
  webType: 'store' | 'game' | 'birthday' | 'undangan' | 'custom';
  storeName: string;
  tagline: string;
  onlineHours: string;
  logoNote: string;
  bannerNote: string;
  logoUrl?: string;
  bannerUrl?: string;
  paymentProofUrl?: string;
  price?: number;
  pricelistFiles?: WebsitePricelistFile[];
  pricelistItems?: WebsitePricelistItem[];
  colors: string;
  style: string;
  specialRequest: string;
  whatsapp: string;
  telegram: string;
  twitter: string;
  instagram: string;
  categories: string;
  productList: string;
  promoCode: string;
  warrantyTerms: string;
  paymentMethods: string;
  adminPassword: string;
  targetUrl: string;
  domainAddon: string;
  testiLink: string;
  status: WebsiteOrderStatus;
  progressNote: string;
  createdAt: string;
  rawForm: string;
}

export const DEFAULT_WEBSITE_ORDERS: WebsiteOrder[] = [
  {
    id: 'WEB-001',
    webType: 'store',
    storeName: 'Cicii Store',
    tagline: 'Your Favorite Digital Store',
    onlineHours: '08.00 - 23.00',
    logoNote: '(kirim logo Cicii Store)',
    bannerNote: '(kirim banner toko)',
    colors: 'Pastel Pink, Dusty Pink, Blush White & Dark Plum',
    style: 'Modern pink digital store, feminine, clean, elegant, sedikit coquette',
    specialRequest: 'Teks ID Card 3D: Cicii Store',
    whatsapp: '0878-9131-0187',
    telegram: 'ciciipremiumapps',
    twitter: '@ianqjeong',
    instagram: '-',
    categories: 'Premium Apps & Digital Products',
    productList: 'Netflix, Spotify, YouTube Premium, Disney+, Canva, CapCut Pro, iCloud & lainnya (input sendiri / terpisah)',
    promoCode: 'PINGKY28',
    warrantyTerms: 'Wajib send bukti ss login jika tidak garansi hangus, estimasi garansi 0-1x24 jam (backfree massal 1-7 day)',
    paymentMethods: 'QRIS',
    adminPassword: '••••••••',
    targetUrl: 'https://hellocicii.my.id',
    domainAddon: 'hellocicii.my.id (.my.id)',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di hellocicii.my.id ✨',
    createdAt: '2026-12-28T10:00:00.000Z',
    rawForm: `˚₊‧꒰ა 𝗙𝗢𝗥𝗠 𝗗𝗔𝗧𝗔 𝗖𝗨𝗦𝗧𝗢𝗠 𝗪𝗘𝗕𝗦𝗜𝗧𝗘 𝗦𝗧𝗢𝗥𝗘 ໒꒱‧₊˚ 🎀
• nama toko   : Cicii Store
• tagline     : Your Favorite Digital Store
• jam online  : 08.00 - 23.00
• warna       : pastel pink, dusty pink, blush white & dark plum
• gaya        : modern pink digital store, feminine, clean, elegant, sedikit coquette
• whatsapp    : 0878-9131-0187 | tele: ciciipremiumapps | x: @ianqjeong
• kode promo  : PINGKY28
• metode bayar: QRIS
• link        : hellocicii.my.id`,
  },
  {
    id: 'WEB-002',
    webType: 'store',
    storeName: 'Toko Kelontong Bebeeew',
    tagline: '#bebewsellertrusted',
    onlineHours: '09.00 ~ 00.00 WIB',
    logoNote: '(kirim gambar)',
    bannerNote: '(kirim gambar)',
    colors: 'French Wine, Butter Yellow',
    style: 'Pastel Lucu (Teks ID Card 3D: Bebeeew Official)',
    specialRequest: 'Teks ID Card 3D: Bebeeew Official',
    whatsapp: '085185587729',
    telegram: '@bebeeewuw',
    twitter: '@vaeloro',
    instagram: '-',
    categories: 'Samain kaya list produk/demo',
    productList: 'Hapus appletv, joox, gemini, perplexity, turnitin, deepl, notion, adobe creative, envanto, freepik, figma, discord, teleprem, google one, icloud',
    promoCode: 'tidak ada',
    warrantyTerms: '-',
    paymentMethods: 'QRIS, DANA, GOPAY, SeaBank, BCA',
    adminPassword: '••••••••',
    targetUrl: 'https://bebeeew.pages.dev',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di bebeeew.pages.dev ✨',
    createdAt: '2026-12-29T14:00:00.000Z',
    rawForm: `✨ 𝗙𝗢𝗥𝗠 𝗗𝗔𝗧𝗔 𝗖𝗨𝗦𝗧𝗢𝗠 𝗪𝗘𝗕𝗦𝗜𝗧𝗘 𝗦𝗧𝗢𝗥𝗘 ✨
• Nama Toko   : Toko Kelontong Bebeeew
• Tagline     : #bebewsellertrusted
• Jam Online  : 09-00 ~ 00.00 WIB
• Warna       : French Wine & Butter Yellow
• Gaya        : pastel lucu (Teks ID Card 3D: Bebeeew Official)
• WhatsApp    : 085185587729 | tele: @bebeeewuw | x: @vaeloro
• Metode Bayar: QRIS, DANA, GOPAY, SeaBank, BCA
• Link        : bebeeew.pages.dev`,
  },
  {
    id: 'WEB-003',
    webType: 'store',
    storeName: 'Anemart',
    tagline: 'Jam Online 09.00-23.00 WIB, Responsif, Testimoni 1k++',
    onlineHours: '09.00 - 23.00',
    logoNote: 'https://drive.google.com/drive/folders/1-zNSEQ72t0uNmD05OOz4PM1dI3JtvGG9',
    bannerNote: '(link diatas)',
    colors: 'Sesuai request di chat WA',
    style: 'Pastel Lucu',
    specialRequest: 'Alasan Memilih Kami: proses kilat 1-20 mnt, pelayanan responsif, top up game terpercaya, garansi jelas, bantuan kendala, 1rb+ customer',
    whatsapp: 'https://wa.me/message/7EC6BPKUSRROC1',
    telegram: '@lnyawitz',
    twitter: '@kuronamiix',
    instagram: '-',
    categories: 'Semua, Streaming, Music, Editing, AI & Produktivitas, Game, Other Menu',
    productList: 'Sesuai list produk',
    promoCode: 'anenyimut',
    warrantyTerms: '1-7 hari',
    paymentMethods: 'QRIS',
    adminPassword: '••••••••',
    targetUrl: 'https://anemart.pages.dev',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di anemart.pages.dev ✨',
    createdAt: '2026-12-29T16:00:00.000Z',
    rawForm: `˚₊‧꒰ა 𝗙𝗢𝗥𝗠 𝗗𝗔𝗧𝗔 𝗖𝗨𝗦𝗧𝗢𝗠 𝗪𝗘𝗕𝗦𝗜𝗧𝗘 𝗦𝗧𝗢𝗥𝗘 ໒꒱‧₊˚ 🎀
• nama toko   : Anemart
• tagline     : Jam Online 09.00-23.00 WIB, Responsif, Testimoni 1k++
• jam online  : 09.00 - 23.00
• gaya        : pastel lucu
• kode promo  : anenyimut | garansi: 1-7 hari
• metode bayar: QRIS
• link        : anemart.pages.dev`,
  },
  {
    id: 'WEB-004',
    webType: 'store',
    storeName: 'Kedai Biyu',
    tagline: 'Kedai Biyu, your favorite seller with 5k+ testi :3',
    onlineHours: '05.00 – 23.59 WIB',
    logoNote: 'Kirim gambar via chat WA',
    bannerNote: 'Kirim gambar via chat WA',
    colors: '#EC4899, #F472B6, #FFF5F8',
    style: 'Pastel Lucu',
    specialRequest: 'Mau thema cooking mama jadi kalo ada emoticon tolong sesuaikan tema ya kakak :3',
    whatsapp: '6282144670122',
    telegram: '-',
    twitter: '@_kebaya',
    instagram: '@bluberci',
    categories: 'Streaming, Musik, AI, Editing, Education',
    productList: 'Kirim terpisah via chat WA',
    promoCode: 'BIYUCANTIK',
    warrantyTerms: 'Full Garansi sesuai S&K',
    paymentMethods: 'QRIS (QRIS an Kedai Biyu)',
    adminPassword: '••••••••',
    targetUrl: 'https://kedai-biyu.pages.dev',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di kedai-biyu.pages.dev ✨',
    createdAt: '2026-12-30T08:00:00.000Z',
    rawForm: `˚₊‧꒰ა (๑'ᵕ'๑)⸝* 𝐅𝐎𝐑𝐌 𝐃𝐀𝐓𝐀 𝐂𝐔𝐒𝐓𝐎𝐌 𝐖𝐄𝐁𝐒𝐈𝐓𝐄 𝐒𝐓𝐎𝐑𝐄 ໒꒱‧₊˚ 🎀🕊️
• nama toko   : Kedai Biyu
• tagline     : Kedai Biyu, your favorite seller with 5k+ testi :3
• jam online  : 05.00 – 23.59 WIB
• warna       : #EC4899, #F472B6, #FFF5F8
• request     : tema cooking mama + emoticon sesuai tema
• whatsapp    : 6282144670122 | x: @_kebaya | ig: @bluberci
• kode promo  : BIYUCANTIK
• metode bayar: QRIS (an Kedai Biyu)
• link        : kedai-biyu.pages.dev`,
  },
  {
    id: 'WEB-005',
    webType: 'store',
    storeName: 'Kedai Miwaa',
    tagline: 'Your Sweetest Top-Up Destination',
    onlineHours: '09.00 - 23.00',
    logoNote: 'https://drive.google.com/drive/folders/1t7V83Jz-2aARqfu1N_7X3jGiHubaNR-U',
    bannerNote: '(link GDrive di atas)',
    colors: 'Merah, Hijau, Kuning, Pink, Cream/Putih',
    style: 'Colorful / Pastel Lucu',
    specialRequest: 'Ornamen buah apel, pita dan bintang 🍎🎀⭐',
    whatsapp: '6283878770924',
    telegram: '@miwaoi',
    twitter: '@liyylia',
    instagram: '-',
    categories: 'Robux & Diamonds Mole',
    productList: 'Robux via send, Robux via login, DM Mole',
    promoCode: 'miwaimup',
    warrantyTerms: '-',
    paymentMethods: 'QRIS, DANA, ShopeePay, SeaBank, GoPay',
    adminPassword: '••••••••',
    targetUrl: 'https://kedaimiwa.vercel.app',
    domainAddon: '-',
    testiLink: 't.me/miwaproofz',
    status: 'live',
    progressNote: 'Sudah live di kedaimiwa.vercel.app ✨',
    createdAt: '2026-12-30T09:00:00.000Z',
    rawForm: `˚₊‧꒰ა (๑'ᵕ'๑)⸝* 𝐅𝐎𝐑𝐌 𝐃𝐀𝐓𝐀 𝐂𝐔𝐒𝐓𝐎𝐌 𝐖𝐄𝐁𝐒𝐈𝐓𝐄 𝐒𝐓𝐎𝐑𝐄 ໒꒱‧₊˚ 🎀🕊️
• nama toko   : Kedai Miwaa
• tagline     : Your Sweetest Top-Up Destination
• jam online  : 09.00 - 23.00
• warna       : merah, hijau, kuning, pink, cream/putih
• request     : ornamen buah apel, pita dan bintang
• whatsapp    : 6283878770924 | tele: @miwaoi | x: @liyylia
• kategori    : robux & diamonds mole (robux via send, via login, dm mole)
• kode promo  : miwaimup
• metode bayar: QRIS, DANA, ShopeePay, SeaBank, gopay
• link        : kedaimiwa.vercel.app | testi: t.me/miwaproofz`,
  },
  {
    id: 'WEB-006',
    webType: 'store',
    storeName: 'Chaa🍰',
    tagline: 'Dewteerenjin my fave',
    onlineHours: 'Seterusnya kecuali kiamat',
    logoNote: 'Kirim gambar via chat WA',
    bannerNote: 'https://x.com/chaacuyuy_?s=11',
    colors: '#f9d3e0, #ffffff, #d3e2ff (atau coklat biru putih soft)',
    style: 'Pastel Lucu',
    specialRequest: 'Tema soft (coklat biru putih / pink pastel), detail sudah dijelaskan di WA',
    whatsapp: '089612513686',
    telegram: '-',
    twitter: '@chaacuyuy_',
    instagram: '-',
    categories: 'Streaming, Musik, AI, Editing',
    productList: '-',
    promoCode: 'HEMAT10',
    warrantyTerms: 'Full Garansi Replace 100% sesuai S&K',
    paymentMethods: 'DANA, QRIS (Chaa cake)',
    adminPassword: '••••••••',
    targetUrl: 'https://chaacake.pages.dev',
    domainAddon: 'Chaacakee.id (.id)',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di chaacake.pages.dev ✨',
    createdAt: '2026-12-30T10:00:00.000Z',
    rawForm: `˚₊‧꒰ა (๑'ᵕ'๑)⸝* 𝐅𝐎𝐑𝐌 𝐃𝐀𝐓𝐀 𝐂𝐔𝐒𝐓𝐎𝐌 𝐖𝐄𝐁𝐒𝐈𝐓𝐄 𝐒𝐓𝐎𝐑𝐄 ໒꒱‧₊˚ 🎀🕊️
• nama toko   : Chaa🍰
• tagline     : Dewteerenjin my fave
• jam online  : Seterusnya kecuali kiamat
• warna       : #f9d3e0, #ffffff, #d3e2ff (coklat biru putih soft)
• whatsapp    : 089612513686 | x: @chaacuyuy_
• kode promo  : HEMAT10
• metode bayar: DANA, QRIS (Chaa cake)
• link        : chaacake.pages.dev | domain: Chaacakee.id (.id)`,
  },
  {
    id: 'WEB-007',
    webType: 'store',
    storeName: 'Webstore Emily',
    tagline: 'Custom Website Store',
    onlineHours: '-',
    logoNote: '-',
    bannerNote: '-',
    colors: '-',
    style: 'Custom',
    specialRequest: 'Sedang dalam proses pengerjaan',
    whatsapp: '-',
    telegram: '-',
    twitter: '-',
    instagram: '-',
    categories: '-',
    productList: '-',
    promoCode: '-',
    warrantyTerms: '-',
    paymentMethods: 'Sudah Payment ✓',
    adminPassword: '-',
    targetUrl: '-',
    domainAddon: '-',
    testiLink: '-',
    status: 'building',
    progressNote: 'Sedang proses pengerjaan 🛠️✨',
    createdAt: '2026-12-30T16:15:00.000Z',
    rawForm: `• nama toko   : Webstore Emily
• status      : Sedang proses pengerjaan 🛠️`,
  },
  {
    id: 'WEB-008',
    webType: 'store',
    storeName: 'Webstore Audrey',
    tagline: 'Custom Website Store',
    onlineHours: '-',
    logoNote: '-',
    bannerNote: '-',
    colors: '-',
    style: 'Custom',
    specialRequest: 'Sudah live di jaypokedex.pages.dev',
    whatsapp: '-',
    telegram: '-',
    twitter: '-',
    instagram: '-',
    categories: '-',
    productList: '-',
    promoCode: '-',
    warrantyTerms: '-',
    paymentMethods: 'Sudah Payment ✓',
    adminPassword: '-',
    targetUrl: 'https://jaypokedex.pages.dev',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di jaypokedex.pages.dev ✨',
    createdAt: '2026-12-30T20:40:00.000Z',
    rawForm: `• nama toko   : Webstore Audrey
• link live   : https://jaypokedex.pages.dev
• status      : Live! 🚀✨`,
  },
  {
    id: 'WEB-009',
    webType: 'custom',
    storeName: 'Kak Azim — Rekap Go / Track Jajanan',
    tagline: 'Web Rekap Go & Track Jajanan',
    onlineHours: '-',
    logoNote: '-',
    bannerNote: '-',
    colors: 'Pastel Lucu (ala Kedai Miwaa)',
    style: 'Vite + Tailwind',
    specialRequest: 'Web Rekap Go & Track Jajanan',
    whatsapp: '-',
    telegram: '-',
    twitter: '-',
    instagram: '-',
    categories: 'Rekap Go / Track Jajanan',
    productList: '-',
    promoCode: '-',
    warrantyTerms: '-',
    paymentMethods: 'Sudah Payment ✓',
    adminPassword: '-',
    targetUrl: 'https://beaarbeads.pages.dev',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah selesai & live di beaarbeads.pages.dev! 🚀✨',
    createdAt: '2026-12-30T23:45:00.000Z',
    rawForm: `• nama web    : Kak Azim — Rekap Go / Track Jajanan
• jenis       : Web Rekap Go & Track Jajanan
• status      : Sudah live di beaarbeads.pages.dev! 🚀`,
  },
  {
    id: 'WEB-010',
    webType: 'custom',
    storeName: 'Moncherry — Rekap & Order Go',
    tagline: 'Web Rekap & Order Go',
    onlineHours: '-',
    logoNote: '-',
    bannerNote: '-',
    colors: '-',
    style: 'Custom',
    specialRequest: 'Web Rekap / Order Go',
    whatsapp: '-',
    telegram: '-',
    twitter: '-',
    instagram: '-',
    categories: 'Rekap / Order Go',
    productList: '-',
    promoCode: '-',
    warrantyTerms: '-',
    paymentMethods: 'Sudah Payment ✓',
    adminPassword: '-',
    targetUrl: 'https://yupikpophouse.pages.dev',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah selesai! Web Rekap & Order Go 🍒✨',
    createdAt: '2026-12-30T23:48:00.000Z',
    rawForm: `• nama web    : Moncherry — Rekap & Order Go
• jenis       : Web Rekap / Order Go
• status      : Selesai! ✨`,
  },
  {
    id: 'WEB-011',
    webType: 'store',
    storeName: 'Patisserie Cake Webstore',
    tagline: 'Toko Aplikasi Premium Bergaya Kafe Patisserie (3D Cake)',
    onlineHours: '08.00 – 23.00 WIB',
    logoNote: 'Patisserie Cake Theme',
    bannerNote: '3D Interactive Cake',
    colors: '#FF85A9, #FEF08A, #FFFDF9',
    style: 'Patisserie Cake Pastel',
    specialRequest: 'Ornamen tenda atas + kue 3D interaktif',
    whatsapp: '085175312601',
    telegram: '-',
    twitter: '@aiyselle',
    instagram: '-',
    categories: 'Streaming, Musik, Desain, Produktivitas',
    productList: '-',
    promoCode: '-',
    warrantyTerms: 'Full Garansi',
    paymentMethods: 'QRIS, E-Wallet',
    adminPassword: '-',
    targetUrl: 'https://aiyselle-cake.vercel.app',
    domainAddon: '-',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah live di aiyselle-cake.vercel.app 🎂✨',
    createdAt: '2026-12-31T08:00:00.000Z',
    rawForm: `• nama toko   : Patisserie Cake Webstore
• tema        : Kafe Patisserie + Kue 3D Interaktif 🎂
• link        : https://aiyselle-cake.vercel.app
• status      : Live Result ✨`,
  },
  {
    id: 'WEB-012',
    webType: 'game',
    storeName: 'wynnie corner',
    tagline: 'top up kebutuhan games mu dengan aman dan cepat',
    onlineHours: '07.30 – 23.00 WIB',
    logoNote: 'Kirim gambar via chat WA',
    bannerNote: 'Kirim gambar via chat WA',
    colors: '#EC4899, #F472B6, #FFF5F8',
    style: 'Minimalis',
    specialRequest: 'Fitur: Admin Panel, Rekap Order & Keuangan, Cart, Invoice & Bukti Bayar, Voucher, Riwayat Order, Testimoni Wall, Track Order, Notif WA',
    whatsapp: '62887437099923',
    telegram: 'stillwynnie',
    twitter: 'stillwynnie',
    instagram: '-',
    categories: 'game needs',
    productList: '-',
    promoCode: 'HEMAT10',
    warrantyTerms: '-',
    paymentMethods: 'QRIS',
    adminPassword: '••••••••',
    targetUrl: 'https://wynniecorner.my.id',
    domainAddon: 'wynniecorner.my.id (.my.id)',
    testiLink: 'padlet.com/stillwynnie/testiewynnie',
    status: 'live',
    progressNote: 'Sudah selesai & live di wynniecorner.my.id! 🚀✨',
    createdAt: '2026-12-31T10:24:00.000Z',
    rawForm: `• nama toko   : wynnie corner
• tagline     : top up kebutuhan games mu dengan aman dan cepat
• jam online  : 07.30 – 23.00 WIB
• warna       : #EC4899, #F472B6, #FFF5F8 (Minimalis)
• whatsapp    : 62887437099923 | tele: stillwynnie | x: stillwynnie
• kategori    : game needs | promo: HEMAT10
• metode bayar: QRIS | sandi admin: punyawynnie
• fitur       : Admin Panel, Rekap Order & Keuangan, Cart, Invoice & Upload Bukti, Voucher, Riwayat Order, Testimoni Wall, Track Order, Notif WA
• domain      : .pages.dev / wynniecorner.my.id (.my.id)
• link testi  : padlet.com/stillwynnie/testiewynnie | proof: t.me/punyawynnie`,
  },
  {
    id: 'WEB-013',
    accessKey: 'i0te5cko',
    webType: 'game',
    storeName: 'Moy Store',
    tagline: '୨୧ your daily dose of robux !',
    onlineHours: '11.00 AM - 12.00 AM',
    logoNote: 'Terlampir di invoice (9e85d5ac-77d7-46bb-aad4-950afaff95b4.jpeg)',
    bannerNote: 'Kirim gambar via chat WA',
    colors: '#74a7ff, #f4a4c0, #FFFDF9',
    style: 'Pastel Lucu',
    specialRequest: 'Channel WA: https://whatsapp.com/channel/0029VbClpFDHbFUzHh32Va1d | Fitur: Admin Panel, Garansi, Rekap, Cart, Invoice, Voucher, Riwayat, Testimoni, Track, Notif WA, Floating WA, Cloud DB, Export Excel/PDF',
    whatsapp: '+60189421545',
    telegram: '@maydiyu',
    twitter: '-',
    instagram: '-',
    categories: 'Robux',
    productList: 'Kirim terpisah via chat WA',
    promoCode: 'HNY5',
    warrantyTerms: '♡ Refund hanya untuk kesalahan seller, tiada refund selepas order berjaya diproses.',
    paymentMethods: 'QRIS (NURUL SHAZLIN BT ABDUL RAHIM)',
    adminPassword: '••••••••',
    price: 90000,
    targetUrl: 'https://moystore.netlify.app',
    domainAddon: 'moystore.netlify.app',
    testiLink: '-',
    status: 'live',
    progressNote: 'Sudah selesai & live di moystore.netlify.app! 🚀✨',
    createdAt: '2026-12-31T11:30:00.000Z',
    rawForm: `• nama toko   : Moy Store
• tagline     : ୨୧ your daily dose of robux !
• jam online  : 11.00 AM - 12.00 AM
• logo profil : Terlampir di invoice (9e85d5ac-77d7-46bb-aad4-950afaff95b4.jpeg)
• warna       : #74a7ff, #f4a4c0, #FFFDF9 (Pastel Lucu)
• whatsapp    : +60189421545 | tele: @maydiyu
• kategori    : Robux | promo: HNY5
• garansi     : Refund hanya untuk kesalahan seller, tiada refund selepas order berjaya diproses.
• metode bayar: QRIS (NURUL SHAZLIN BT ABDUL RAHIM) | sandi admin: 140105
• link        : moystore.netlify.app | ch wa: https://whatsapp.com/channel/0029VbClpFDHbFUzHh32Va1d`,
  },
];

const STORAGE_KEY = 'aiyselle_website_orders';
const VERSION_KEY = 'aiyselle_website_orders_ver';
const DATA_VERSION = '2027-01-02-v3';
const DELETED_STORAGE_KEY = 'aiyselle_website_orders_deleted';

const STATUS_SORT_ORDER: Record<WebsiteOrderStatus, number> = {
  building: 0,
  preview: 1,
  queued: 2,
  live: 3,
};

export function sortWebsiteOrders(orders: WebsiteOrder[]): WebsiteOrder[] {
  return [...orders].sort(
    (a, b) => (STATUS_SORT_ORDER[a.status] ?? 9) - (STATUS_SORT_ORDER[b.status] ?? 9)
  );
}

export function getInitialWebsiteOrders(): WebsiteOrder[] {
  if (typeof window === 'undefined') return sortWebsiteOrders(DEFAULT_WEBSITE_ORDERS);
  try {
    const deletedRaw = localStorage.getItem(DELETED_STORAGE_KEY);
    const deletedIds = new Set<string>(deletedRaw ? JSON.parse(deletedRaw) : []);
    const storedVer = localStorage.getItem(VERSION_KEY);
    const isFreshVersion = storedVer === DATA_VERSION;
    if (!isFreshVersion) {
      localStorage.setItem(VERSION_KEY, DATA_VERSION);
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WebsiteOrder[];
      if (Array.isArray(parsed)) {
        const defaultMap = new Map(DEFAULT_WEBSITE_ORDERS.map((d) => [d.id, d]));
        const mergedDefaults = DEFAULT_WEBSITE_ORDERS.filter((def) => !deletedIds.has(def.id)).map(
          (def) => {
            const saved = parsed.find((p) => p.id === def.id);
            if (!saved) return def;
            // Saat kode default diperbarui, data default baru menang atas cache lama
            return isFreshVersion ? { ...def, ...saved } : { ...saved, ...def };
          }
        );
        const customSubmitted = parsed.filter(
          (p) => !defaultMap.has(p.id) && !deletedIds.has(p.id)
        );
        const result = sortWebsiteOrders([...customSubmitted, ...mergedDefaults]);
        if (!isFreshVersion) {
          saveWebsiteOrders(result);
        }
        return result;
      }
    }
    return sortWebsiteOrders(DEFAULT_WEBSITE_ORDERS.filter((d) => !deletedIds.has(d.id)));
  } catch {
    // ignore storage errors
  }
  return sortWebsiteOrders(DEFAULT_WEBSITE_ORDERS);
}

export function saveWebsiteOrders(orders: WebsiteOrder[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // ignore storage errors
  }
}

export function getDeletedWebsiteOrderIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(DELETED_STORAGE_KEY);
    return new Set<string>(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

export function markWebsiteOrderDeleted(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(DELETED_STORAGE_KEY);
    const ids: string[] = raw ? JSON.parse(raw) : [];
    if (!ids.includes(id)) {
      localStorage.setItem(DELETED_STORAGE_KEY, JSON.stringify([...ids, id]));
    }
  } catch {
    // ignore storage errors
  }
}

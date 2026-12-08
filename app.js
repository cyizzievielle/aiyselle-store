/* ================================================================
   AIYSELLE STORE — APP.JS
   Full interactive logic + Mock Data
   ================================================================ */

'use strict';

// ================================================================
// MOCK DATA
// ================================================================
const MOCK = {
  products: [
    { id:1, name:'Netflix',       logo:'🎬', type:'Streaming', category:'streaming', priceOrig:54000, price:15000, badge:'🔥 Best', desc:'Akun share profil, nonton di 2 perangkat bersamaan. 4K UHD tersedia.' },
    { id:2, name:'Spotify',       logo:'🎵', type:'Musik',     category:'music',     priceOrig:65000, price:12000, badge:'⭐ Top', desc:'Musik tanpa iklan, download offline, kualitas very high.' },
    { id:3, name:'Canva Pro',     logo:'🎨', type:'Desain',    category:'design',    priceOrig:180000,price:35000, badge:'💡 Hot', desc:'Ribuan template premium, hapus background, Brand Kit eksklusif.' },
    { id:4, name:'YouTube',       logo:'▶️', type:'Streaming', category:'streaming', priceOrig:80000, price:20000, badge:null,    desc:'YouTube Premium: tanpa iklan, offline download, YouTube Music.' },
    { id:5, name:'Disney+',       logo:'🏰', type:'Streaming', category:'streaming', priceOrig:50000, price:18000, badge:'✨ New', desc:'Marvel, Star Wars, Disney, Pixar & National Geographic.' },
    { id:6, name:'Microsoft 365', logo:'💼', type:'Produktivitas',category:'productivity',priceOrig:150000,price:40000,badge:null, desc:'Word, Excel, PowerPoint, OneDrive 1TB. 5 perangkat.' },
    { id:7, name:'ChatGPT Plus',  logo:'🤖', type:'AI',        category:'productivity',priceOrig:280000,price:75000,badge:'🚀 AI', desc:'GPT-4o, DALL-E 3, Browsing, Plugins. Akun private.' },
    { id:8, name:'Xbox Game Pass',logo:'🎮', type:'Gaming',    category:'gaming',    priceOrig:200000,price:55000,badge:'🎮 Game',desc:'Ratusan game gratis, day-one releases, EA Play included.' },
    { id:9, name:'Duolingo Plus', logo:'🦉', type:'Edukasi',   category:'productivity',priceOrig:100000,price:25000,badge:null,   desc:'Belajar 40+ bahasa tanpa iklan, offline mode, progress stats.' },
    { id:10,name:'iQIYI VIP',    logo:'📺', type:'Streaming', category:'streaming', priceOrig:40000, price:12000, badge:'💎 VIP', desc:'Drama China, Korea, Thailand tanpa iklan. HD streaming.' },
  ],

  testimonials: [
    { stars:'⭐⭐⭐⭐⭐', text:'Beli Netflix di sini sudah 3x, respon super cepat! Akun langsung dikirim ke WA, ga sampe 5 menit 😍', name:'@raisa_nita', product:'Netflix Premium', avatar:'👩', color:'#FFE0EE' },
    { stars:'⭐⭐⭐⭐⭐', text:'Canva Pro paling murah!! Udah nyoba banyak toko, Aiyselle Store selalu jadi pilihan utama.', name:'@designerindo', product:'Canva Pro', avatar:'🧑', color:'#E8EAFF' },
    { stars:'⭐⭐⭐⭐⭐', text:'Garansi 30 hari beneran dikasih. Waktu ada masalah langsung diganti akun baru. TOP BGT!', name:'@budi_tech', product:'Spotify Premium', avatar:'👦', color:'#E8FFE8' },
    { stars:'⭐⭐⭐⭐⭐', text:'Trusted banget. Udah langganan 1 tahun lebih. Harga paling terjangkau se-Indonesia deh pokoknya!', name:'@siti_kreatif', product:'ChatGPT Plus', avatar:'👩‍💼', color:'#FFF3E0' },
    { stars:'⭐⭐⭐⭐⭐', text:'Xbox Game Pass PC, langsung bisa main Starfield! Harga 55rb worth it banget, terima kasih Aiyselle!', name:'@gamerspro99', product:'Xbox Game Pass', avatar:'🧑‍💻', color:'#E0F0FF' },
  ],

  orders: [
    { id:'AYS-001', customer:'Rizky Pratama', product:'Netflix Premium', duration:'1 Bulan', amount:15000, status:'baru', date:'30 Okt 2026', wa:'08123456789', email:'rizky@gmail.com', payment:'QRIS' },
    { id:'AYS-002', customer:'Siti Rahayu',   product:'Canva Pro',       duration:'3 Bulan', amount:95000, status:'proses', date:'30 Okt 2026', wa:'08234567890', email:'siti@gmail.com', payment:'Dana' },
    { id:'AYS-003', customer:'Budi Santoso',  product:'Spotify Premium', duration:'1 Bulan', amount:12000, status:'selesai', date:'29 Okt 2026', wa:'08345678901', email:'budi@gmail.com', payment:'Transfer BCA' },
    { id:'AYS-004', customer:'Dewi Lestari',  product:'ChatGPT Plus',    duration:'1 Bulan', amount:75000, status:'baru', date:'29 Okt 2026', wa:'08456789012', email:'dewi@gmail.com', payment:'GoPay' },
    { id:'AYS-005', customer:'Ahmad Fauzi',   product:'YouTube Premium', duration:'1 Tahun', amount:200000,status:'selesai',date:'28 Okt 2026', wa:'08567890123', email:'ahmad@gmail.com',payment:'QRIS' },
    { id:'AYS-006', customer:'Linda Wulandari',product:'Disney+',        duration:'3 Bulan', amount:50000, status:'proses', date:'28 Okt 2026', wa:'08678901234', email:'linda@gmail.com', payment:'Ovo' },
    { id:'AYS-007', customer:'Kevin Susanto', product:'Microsoft 365',   duration:'1 Tahun', amount:400000,status:'selesai',date:'27 Okt 2026', wa:'08789012345', email:'kevin@gmail.com', payment:'Transfer BRI' },
    { id:'AYS-008', customer:'Maya Putri',    product:'Xbox Game Pass',  duration:'1 Bulan', amount:55000, status:'baru', date:'27 Okt 2026', wa:'08890123456', email:'maya@gmail.com',  payment:'Dana' },
  ],

  customers: [
    { id:'C001', name:'Rizky Pratama',  wa:'08123456789', email:'rizky@gmail.com',  joined:'01 Mar 2026', orders:8,  total:185000, lastBuy:'30 Okt 2026' },
    { id:'C002', name:'Siti Rahayu',    wa:'08234567890', email:'siti@gmail.com',   joined:'15 Apr 2026', orders:12, total:420000, lastBuy:'30 Okt 2026' },
    { id:'C003', name:'Budi Santoso',   wa:'08345678901', email:'budi@gmail.com',   joined:'01 Jun 2026', orders:5,  total:96000,  lastBuy:'29 Okt 2026' },
    { id:'C004', name:'Dewi Lestari',   wa:'08456789012', email:'dewi@gmail.com',   joined:'20 Jun 2026', orders:3,  total:225000, lastBuy:'29 Okt 2026' },
    { id:'C005', name:'Ahmad Fauzi',    wa:'08567890123', email:'ahmad@gmail.com',  joined:'10 Jul 2026', orders:20, total:780000, lastBuy:'28 Okt 2026' },
    { id:'C006', name:'Linda Wulandari',wa:'08678901234', email:'linda@gmail.com',  joined:'22 Jul 2026', orders:7,  total:195000, lastBuy:'28 Okt 2026' },
    { id:'C007', name:'Kevin Susanto',  wa:'08789012345', email:'kevin@gmail.com',  joined:'05 Agu 2026', orders:15, total:920000, lastBuy:'27 Okt 2026' },
    { id:'C008', name:'Maya Putri',     wa:'08890123456', email:'maya@gmail.com',   joined:'12 Agu 2026', orders:4,  total:168000, lastBuy:'27 Okt 2026' },
  ],

  warranty: [
    { id:'GAR-001', customer:'Rizky Pratama',  product:'Netflix Premium', issue:'Akun tidak bisa login setelah 2 minggu', date:'29 Okt 2026', status:'open',    action:'Ganti Akun' },
    { id:'GAR-002', customer:'Dewi Lestari',   product:'ChatGPT Plus',    issue:'Akun terkena ban oleh platform', date:'28 Okt 2026', status:'process', action:'Ganti Akun' },
    { id:'GAR-003', customer:'Maya Putri',     product:'Xbox Game Pass',  issue:'Tidak bisa install game', date:'27 Okt 2026', status:'open',    action:'Proses Refund' },
    { id:'GAR-004', customer:'Budi Santoso',   product:'Spotify Premium', issue:'Kualitas audio tidak sesuai', date:'26 Okt 2026', status:'done',    action:'-' },
  ],

  renew: [
    { id:'RNW-001', customer:'Siti Rahayu',    wa:'08234567890', product:'Netflix Premium',  expiry:'01 Nov 2026', daysLeft:2, amount:15000 },
    { id:'RNW-002', customer:'Kevin Susanto',  wa:'08789012345', product:'Canva Pro',        expiry:'01 Nov 2026', daysLeft:2, amount:35000 },
    { id:'RNW-003', customer:'Ahmad Fauzi',    wa:'08567890123', product:'Spotify Premium',  expiry:'30 Okt 2026', daysLeft:0, amount:12000 },
    { id:'RNW-004', customer:'Linda Wulandari',wa:'08678901234', product:'YouTube Premium',  expiry:'02 Nov 2026', daysLeft:3, amount:20000 },
    { id:'RNW-005', customer:'Maya Putri',     wa:'08890123456', product:'Xbox Game Pass',   expiry:'31 Okt 2026', daysLeft:1, amount:55000 },
  ],

  vouchers: [
    { code:'AIYSELLE20', discount:20, quota:100, used:43, expiry:'31 Des 2026', active:true },
    { code:'NEWCOMER',   discount:15, quota:50,  used:50, expiry:'30 Nov 2026', active:false },
    { code:'FLASHSALE',  discount:30, quota:30,  used:12, expiry:'31 Okt 2026', active:true },
    { code:'LOYAL10',    discount:10, quota:999, used:187,expiry:'31 Des 2026', active:true },
  ],

  xLeads: [
    {
      id:'tw001', username:'@andika_dev', avatar:'👨‍💻', avatarBg:'#E8EAFF',
      time:'2 menit lalu', source:'#NetflixMurah', status:'baru',
      tweet:'ada yang tau ga dimana beli akun netflix murah? butuh buat nonton dari hape, budget sekitar 15rb aja sih',
      tweetId:'1234567890',
    },
    {
      id:'tw002', username:'@desainercantik', avatar:'👩‍🎨', avatarBg:'#FFE0EE',
      time:'8 menit lalu', source:'#CanvaPro', status:'baru',
      tweet:'nyari canva pro yang murah dan trusted dong guys, mau bikin konten IG tapi budget pas-pasan 😭 help!!',
      tweetId:'1234567891',
    },
    {
      id:'tw003', username:'@mahasiswa_broke', avatar:'🧑‍🎓', avatarBg:'#E8FFE8',
      time:'15 menit lalu', source:'#SpotifyPremium', status:'followup',
      tweet:'siapa jual spotify premium? pengen denger musik tanpa iklan, udah capek dengerin iklan terus ehehehe',
      tweetId:'1234567892',
    },
    {
      id:'tw004', username:'@gamers_indo', avatar:'🎮', avatarBg:'#E0F0FF',
      time:'23 menit lalu', source:'#XboxGamePass', status:'baru',
      tweet:'wtb xbox game pass PC dong, ada yang jual? butuh buat main forza horizon. harga terjangkau aja',
      tweetId:'1234567893',
    },
    {
      id:'tw005', username:'@startup_founders', avatar:'💼', avatarBg:'#FFF3E0',
      time:'31 menit lalu', source:'#ChatGPT', status:'followup',
      tweet:'butuh akun chatgpt plus nih, perlu buat project AI. ada yang jual gak? yang trusted ya',
      tweetId:'1234567894',
    },
    {
      id:'tw006', username:'@kreator_konten', avatar:'📸', avatarBg:'#FFE8F0',
      time:'47 menit lalu', source:'#CanvaPro', status:'done',
      tweet:'udah beli canva pro di aiyselle store, recommended banget! harga murah dan fast respon 🔥',
      tweetId:'1234567895',
    },
    {
      id:'tw007', username:'@ibu_rumah_tangga', avatar:'👩‍🍳', avatarBg:'#E8FFF0',
      time:'1 jam lalu', source:'#Netflix', status:'baru',
      tweet:'pengen netflix premium buat nemenin masak, nyari yang murah dan aman. ada rekomendasi toko?',
      tweetId:'1234567896',
    },
    {
      id:'tw008', username:'@pelajar_online', avatar:'📚', avatarBg:'#F0E8FF',
      time:'1 jam lalu', source:'#Microsoft365', status:'baru',
      tweet:'butuh microsoft 365 buat skripsi nih. word sama excel harus ada. ada yang jual murah?',
      tweetId:'1234567897',
    },
    {
      id:'tw009', username:'@anak_kost', avatar:'🏠', avatarBg:'#FFF8E0',
      time:'2 jam lalu', source:'#Disney', status:'done',
      tweet:'nyari disney plus yang murah dong, mau nonton marvel series lengkap. budget 20rb ada gak?',
      tweetId:'1234567898',
    },
    {
      id:'tw010', username:'@freelancer_muda', avatar:'💻', avatarBg:'#E8F8FF',
      time:'2 jam lalu', source:'#ChatGPT', status:'baru',
      tweet:'ada yang jual chatgpt plus murah? perlu banget buat kerjaan desain dan nulis konten. help!!',
      tweetId:'1234567899',
    },
    {
      id:'tw011', username:'@gamers_pc', avatar:'🕹️', avatarBg:'#E0FFE8',
      time:'3 jam lalu', source:'#Xbox', status:'followup',
      tweet:'wtb game pass ultimate dong! ada yang jual ga? harga market aja',
      tweetId:'1234567900',
    },
    {
      id:'tw012', username:'@music_lover99', avatar:'🎧', avatarBg:'#FFE8FF',
      time:'3 jam lalu', source:'#Spotify', status:'baru',
      tweet:'butuh spotify premium buat gym, cape banget dengerin iklan pas lagi semangat olahraga 😤 ada rekomendasi?',
      tweetId:'1234567901',
    },
  ],

  hashtags: ['#NetflixMurah','#SpotifyPremium','#CanvaPro','#ChatGPTIndonesia','#jualaksesdigital','#produkdigital'],
  wtbKeywords: ['wtb','nyari','butuh','dicari','ada yang jual','cari','mau beli','recommend','rekomendasi','jual dong'],
  ignoreKeywords: ['wts','giveaway','free','gratis','scam','hati-hati'],

  watchedProducts: [
    { id:1, name:'Netflix', logo:'🎬', watching:true },
    { id:2, name:'Spotify', logo:'🎵', watching:true },
    { id:3, name:'Canva Pro',logo:'🎨', watching:true },
    { id:4, name:'YouTube', logo:'▶️', watching:false },
    { id:5, name:'Disney+', logo:'🏰', watching:true },
    { id:6, name:'ChatGPT', logo:'🤖', watching:true },
    { id:7, name:'Xbox',    logo:'🎮', watching:false },
    { id:8, name:'Microsoft 365',logo:'💼',watching:false },
    { id:9, name:'Duolingo',logo:'🦉', watching:false },
    { id:10,name:'iQIYI',  logo:'📺', watching:false },
  ],

  salesData: {
    labels: ['24 Okt','25 Okt','26 Okt','27 Okt','28 Okt','29 Okt','30 Okt'],
    values: [185000, 320000, 275000, 490000, 380000, 615000, 457000],
  },

  mutations: [
    { type:'in',  label:'Pembayaran AYS-001 - Netflix',  time:'30 Okt, 00:32', amount:15000 },
    { type:'in',  label:'Pembayaran AYS-002 - Canva Pro',time:'30 Okt, 00:15', amount:95000 },
    { type:'out', label:'Biaya Operational Server',      time:'29 Okt, 23:00', amount:50000 },
    { type:'in',  label:'Pembayaran AYS-004 - ChatGPT',  time:'29 Okt, 22:45', amount:75000 },
    { type:'in',  label:'Pembayaran AYS-005 - YouTube',  time:'28 Okt, 20:12', amount:200000 },
    { type:'out', label:'Refund GAR-004 - Spotify',      time:'28 Okt, 19:00', amount:12000 },
    { type:'in',  label:'Pembayaran AYS-007 - Microsoft',time:'27 Okt, 18:30', amount:400000 },
    { type:'in',  label:'Pembayaran AYS-008 - Xbox',     time:'27 Okt, 17:55', amount:55000 },
  ],
};

// REPLY TEMPLATE
const REPLY_TEMPLATE = `Halo kak @{username}! 👋

Ada yang butuh akun digital? Aiyselle Store siap bantu! ✨

🎬 Netflix Premium → Rp 15.000/bln
🎵 Spotify Premium → Rp 12.000/bln  
🎨 Canva Pro → Rp 35.000/bln
🤖 ChatGPT Plus → Rp 75.000/bln
▶️ YouTube Premium → Rp 20.000/bln
🎮 Xbox Game Pass → Rp 55.000/bln

✅ Garansi 30 hari
✅ Respon cepat < 5 menit
✅ Trusted & berpengalaman

Minat? DM/WA kami ya kak! 💌`;

// ================================================================
// STATE
// ================================================================
let state = {
  screen: 'auth',
  currentUser: null,
  isAdmin: false,
  cart: [],
  carouselIndex: 0,
  carouselTimer: null,
  selectedProduct: null,
  selectedDuration: 0,
  orderFilter: 'all',
  orderSearch: '',
  warrantyFilter: 'all',
  customerSearch: '',
  leadFilter: 'all',
  voucherCode: '',
  voucherDiscount: 0,
  xLeadsData: [...MOCK.xLeads],
};

// ================================================================
// UTILITY FUNCTIONS
// ================================================================
const $ = (id) => document.getElementById(id);
const fmtCurrency = (n) => 'Rp ' + n.toLocaleString('id-ID');

function showToast(msg, duration=2800) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function openModal(id) {
  const el = $(id);
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = $(id);
  el.classList.remove('open');
  document.body.style.overflow = '';
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $('screen-' + name).classList.add('active');
  state.screen = name;
}

// ================================================================
// AUTH FLOW
// ================================================================
function sendOTP() {
  const waVal = $('wa-input').value.trim();
  if (!waVal || waVal.length < 9) { showToast('❌ Masukkan nomor WA yang valid'); return; }
  $('otp-wa-num').textContent = '+62' + waVal;
  $('auth-login').classList.add('hidden');
  $('auth-otp').classList.remove('hidden');
  showToast('📱 Kode OTP dikirim ke WA kamu!');
  // Auto-focus first OTP input
  setTimeout(() => document.querySelector('.otp-input').focus(), 200);
}

function backToLogin() {
  $('auth-otp').classList.add('hidden');
  $('auth-login').classList.remove('hidden');
  clearOTPInputs();
}

function clearOTPInputs() {
  document.querySelectorAll('.otp-input').forEach(i => i.value = '');
}

function otpNext(input, index) {
  if (input.value.length === 1) {
    const inputs = document.querySelectorAll('.otp-input');
    if (index < 5) inputs[index+1].focus();
    else verifyOTP();
  }
}

function verifyOTP() {
  const code = [...document.querySelectorAll('.otp-input')].map(i=>i.value).join('');
  if (code !== '123456') { showToast('❌ Kode salah! Coba: 123456'); return; }
  state.currentUser = { wa: $('wa-input').value, name: 'Customer' };
  state.isAdmin = false;
  showToast('✅ Berhasil masuk! Selamat datang 🎉');
  setTimeout(() => { showScreen('store'); initStore(); }, 600);
}

function resendOTP() {
  clearOTPInputs();
  showToast('📱 Kode baru dikirim ulang ke WA kamu');
  document.querySelector('.otp-input').focus();
}

function loginAsAdmin() {
  state.isAdmin = true;
  state.currentUser = { name: 'Admin Aiyselle', role: 'super admin' };
  showToast('🔐 Masuk sebagai Admin');
  setTimeout(() => { showScreen('admin'); initAdmin(); }, 400);
}

function logout() {
  state.currentUser = null;
  state.isAdmin = false;
  showScreen('auth');
  $('auth-login').classList.remove('hidden');
  $('auth-otp').classList.add('hidden');
  clearOTPInputs();
  $('wa-input').value = '';
}

// ================================================================
// CAROUSEL
// ================================================================
function startCarousel() {
  state.carouselTimer = setInterval(() => {
    state.carouselIndex = (state.carouselIndex + 1) % 3;
    updateCarousel();
  }, 3800);
}

function goToSlide(idx) {
  state.carouselIndex = idx;
  updateCarousel();
  clearInterval(state.carouselTimer);
  startCarousel();
}

function updateCarousel() {
  $('carousel-track').style.transform = `translateX(-${state.carouselIndex * 100}%)`;
  document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i===state.carouselIndex));
}

// ================================================================
// STOREFRONT INIT
// ================================================================
function initStore() {
  renderProducts('all');
  renderTestimonials();
  startCarousel();
}

function renderProducts(category) {
  const grid = $('products-grid');
  const filtered = category === 'all' ? MOCK.products : MOCK.products.filter(p => p.category === category);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card fade-in" onclick="openProductModal(${p.id})">
      ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
      <span class="product-logo">${p.logo}</span>
      <div class="product-name">${p.name}</div>
      <div class="product-type">${p.type}</div>
      <div class="product-price-orig">${fmtCurrency(p.priceOrig)}/bln</div>
      <div class="product-price">${fmtCurrency(p.price)}/bln</div>
      <button class="btn-pick" onclick="event.stopPropagation();openCheckout(${p.id})">Pilih →</button>
    </div>
  `).join('');
}

function renderTestimonials() {
  $('testi-scroll').innerHTML = MOCK.testimonials.map(t => `
    <div class="testi-card">
      <div class="testi-stars">${t.stars}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-user">
        <div class="testi-avatar" style="background:${t.color}">${t.avatar}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-product">${t.product}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function filterCategory(btn, cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

function customerNav(btn, page) {
  document.querySelectorAll('#customer-bottom-nav .bnav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (page === 'home') { renderProducts('all'); return; }
  if (page === 'orders') { showToast('📦 Riwayat pesanan kamu belum ada'); return; }
  if (page === 'voucher') { showToast('🎫 Tidak ada voucher aktif saat ini'); return; }
  if (page === 'profile') { openProfile(); }
}

function openProfile() {
  showToast('👤 Profil: +62' + (state.currentUser?.wa || '812xxxx'));
}

function openCart() {
  showToast(`🛒 Keranjang kamu (${state.cart.length} item)`);
}

// ================================================================
// PRODUCT MODAL
// ================================================================
function openProductModal(id) {
  const p = MOCK.products.find(x => x.id === id);
  state.selectedProduct = p;
  const durations = [
    { label:'1 Bulan',  price: p.price,      orig: p.priceOrig },
    { label:'3 Bulan',  price: p.price*3*0.9, orig: p.priceOrig*3 },
    { label:'1 Tahun',  price: p.price*12*0.75,orig:p.priceOrig*12 },
  ];
  $('modal-product-content').innerHTML = `
    <div class="product-modal-logo">${p.logo}</div>
    <div class="product-modal-name">${p.name}</div>
    <div class="product-modal-type">${p.type}</div>
    <p style="font-size:0.85rem;color:var(--gray);margin-bottom:20px;line-height:1.6">${p.desc}</p>
    <h4 style="font-size:0.85rem;font-weight:800;margin-bottom:10px;">pilih durasi</h4>
    <div class="duration-grid">
      ${durations.map((d,i) => `
        <div class="duration-card ${i===0?'selected':''}" onclick="selectDuration(this,${i})" data-price="${Math.round(d.price)}">
          <div class="duration-label">${d.label}</div>
          <div class="duration-price">${fmtCurrency(Math.round(d.price))}</div>
          <div class="duration-orig">${fmtCurrency(Math.round(d.orig))}</div>
        </div>
      `).join('')}
    </div>
    <button class="btn btn-gradient btn-full" onclick="proceedToCheckout()">Lanjut Pesan →</button>
  `;
  state.selectedDuration = 0;
  openModal('modal-product');
}

function selectDuration(el, idx) {
  document.querySelectorAll('.duration-card').forEach(d => d.classList.remove('selected'));
  el.classList.add('selected');
  state.selectedDuration = idx;
}

function proceedToCheckout() {
  closeModal('modal-product');
  setTimeout(() => openCheckout(state.selectedProduct.id), 300);
}

// ================================================================
// CHECKOUT MODAL
// ================================================================
function openCheckout(id) {
  const p = MOCK.products.find(x => x.id === id);
  state.selectedProduct = p;
  state.voucherCode = '';
  state.voucherDiscount = 0;
  const basePrice = p.price;
  renderCheckoutContent(p, basePrice);
  openModal('modal-checkout');
}

function renderCheckoutContent(p, price) {
  const discount = state.voucherDiscount;
  const final = Math.round(price * (1 - discount/100));
  $('modal-checkout-content').innerHTML = `
    <div class="modal-title">📋 Detail Pesanan</div>
    <div class="modal-sub">${p.logo} ${p.name} · ${fmtCurrency(p.price)}/bln</div>

    <div class="form-group">
      <label class="form-label">nomor wa penerima</label>
      <div class="input-wa">
        <span class="wa-prefix">🇮🇩 +62</span>
        <input id="buyer-wa" type="tel" class="form-input" placeholder="812-xxxx-xxxx" />
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">email penerima</label>
      <input id="buyer-email" type="email" class="form-input" placeholder="kamu@email.com" />
    </div>

    <div class="form-group">
      <label class="form-label">kode voucher</label>
      <div class="voucher-row">
        <input id="voucher-field" type="text" class="form-input" placeholder="AIYSELLE20" value="${state.voucherCode}" />
        <button class="voucher-apply-btn" onclick="applyVoucher(${p.id})">Terapkan</button>
      </div>
      ${discount > 0 ? `<p style="color:#059669;font-size:0.8rem;font-weight:700">✅ Voucher aktif! Hemat ${discount}%</p>` : ''}
    </div>

    <div class="form-group">
      <label class="form-label">metode pembayaran</label>
      <select class="pay-select" id="pay-method">
        <option value="">— Pilih Metode —</option>
        <option value="QRIS">📱 QRIS</option>
        <option value="Dana">💙 Dana</option>
        <option value="GoPay">💚 GoPay</option>
        <option value="Ovo">💜 OVO</option>
        <option value="Transfer BCA">🏦 Transfer BCA</option>
        <option value="Transfer BRI">🏦 Transfer BRI</option>
        <option value="Transfer BNI">🏦 Transfer BNI</option>
      </select>
    </div>

    <div style="background:rgba(255,107,157,0.06);border-radius:16px;padding:16px;margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:6px;">
        <span>Harga Normal</span><span>${fmtCurrency(p.price)}</span>
      </div>
      ${discount > 0 ? `<div style="display:flex;justify-content:space-between;font-size:0.85rem;color:#059669;margin-bottom:6px;"><span>Diskon (${discount}%)</span><span>-${fmtCurrency(Math.round(p.price*discount/100))}</span></div>` : ''}
      <div style="display:flex;justify-content:space-between;font-size:1rem;font-weight:800;border-top:1px solid rgba(31,41,55,0.1);padding-top:10px;margin-top:6px;">
        <span>Total</span><span style="background:var(--grad-primary);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${fmtCurrency(final)}</span>
      </div>
    </div>

    <button class="btn btn-gradient btn-full" onclick="payNow(${p.id},${final})">
      <span>💳 Bayar Sekarang</span>
    </button>
  `;
}

function applyVoucher(productId) {
  const code = $('voucher-field').value.trim().toUpperCase();
  const voucher = MOCK.vouchers.find(v => v.code === code && v.active && v.used < v.quota);
  if (!voucher) { showToast('❌ Kode voucher tidak valid atau sudah habis'); return; }
  state.voucherCode = code;
  state.voucherDiscount = voucher.discount;
  showToast(`✅ Voucher ${code} berhasil! Diskon ${voucher.discount}%`);
  const p = MOCK.products.find(x => x.id === productId);
  renderCheckoutContent(p, p.price);
}

function payNow(productId, amount) {
  const wa = ($('buyer-wa')?.value || '').trim();
  const email = ($('buyer-email')?.value || '').trim();
  const method = $('pay-method')?.value;
  if (!wa) { showToast('❌ Masukkan nomor WA penerima'); return; }
  if (!email) { showToast('❌ Masukkan email penerima'); return; }
  if (!method) { showToast('❌ Pilih metode pembayaran'); return; }
  const p = MOCK.products.find(x => x.id === productId);
  const orderId = 'AYS-' + String(Date.now()).slice(-5);
  closeModal('modal-checkout');
  setTimeout(() => showInvoice(p, amount, method, orderId, wa, email), 300);
}

function showInvoice(p, amount, method, orderId, wa, email) {
  const now = new Date();
  $('modal-invoice-content').innerHTML = `
    <div class="invoice-success">
      <div class="invoice-icon">🎉</div>
      <div class="invoice-title">Pembayaran Berhasil!</div>
      <p class="invoice-sub">Pesanan kamu sedang diproses. Akun akan dikirim ke WA & email kamu segera.</p>
      <div class="invoice-detail">
        <div class="inv-row"><span>ID Pesanan</span><span><b>${orderId}</b></span></div>
        <div class="inv-row"><span>Produk</span><span>${p.logo} ${p.name}</span></div>
        <div class="inv-row"><span>Dikirim ke WA</span><span>+62${wa}</span></div>
        <div class="inv-row"><span>Email</span><span>${email}</span></div>
        <div class="inv-row"><span>Metode</span><span>${method}</span></div>
        <div class="inv-row"><span>Tanggal</span><span>${now.toLocaleDateString('id-ID')}</span></div>
        <div class="inv-row"><span>Total Bayar</span><span>${fmtCurrency(amount)}</span></div>
      </div>
      <button class="btn btn-gradient btn-full mt-16" onclick="closeModal('modal-invoice')">Kembali ke Toko →</button>
    </div>
  `;
  openModal('modal-invoice');
}

// ================================================================
// ADMIN INIT
// ================================================================
function initAdmin() {
  adminNav('dashboard');
  renderBentoOverview();
  renderTopProducts();
  renderRecentOrders();
  renderOrdersTable();
  renderFinance();
  renderWarrantyTable();
  renderRenewTable();
  renderVouchers();
  renderCustomersTable();
  renderXLeads();
  renderHashtagTags();
  renderWTBTags();
  renderIgnoreTags();
  renderProductToggles();
  drawSalesChart();
}

function adminNav(page) {
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  const navItem = $('nav-' + page);
  if (navItem) navItem.classList.add('active');
  document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
  $('page-' + page).classList.add('active');
  $('topbar-title').textContent = {
    dashboard:'Dashboard', orders:'Pesanan', finance:'Keuangan',
    warranty:'Garansi & Refund', renew:'Perpanjangan', vouchers:'Voucher',
    customers:'Database Customer', xleads:'X Lead Feed', xkeywords:'Hashtag & Kata Kunci',
    xproducts:'Produk Pantauan', xsettings:'API Settings',
  }[page] || page;
  // Re-render chart if switching to dashboard (ensure canvas visible)
  if (page === 'dashboard') setTimeout(drawSalesChart, 100);
}

function adminNavMobile(btn, page) {
  document.querySelectorAll('.admin-bnav .bnav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  adminNav(page);
  closeSidebar();
}

function toggleSidebar() {
  const sb = $('admin-sidebar');
  const ov = $('sidebar-overlay');
  if (sb.classList.contains('open')) {
    closeSidebar();
  } else {
    sb.classList.add('open');
    ov.classList.remove('hidden');
  }
}

function closeSidebar() {
  $('admin-sidebar').classList.remove('open');
  $('sidebar-overlay').classList.add('hidden');
}

function showSidebarModal() { toggleSidebar(); }

// ================================================================
// DASHBOARD OVERVIEW
// ================================================================
function renderBentoOverview() {
  const totalRevenue = MOCK.orders.reduce((s,o) => s + o.amount, 0);
  const activeOrders = MOCK.orders.filter(o => o.status !== 'selesai').length;
  const openWarranty = MOCK.warranty.filter(w => w.status !== 'done').length;
  const xLeadsToday  = MOCK.xLeads.filter(x => x.status === 'baru').length;

  $('bento-overview').innerHTML = `
    <div class="stat-card stat-c1 glass-card">
      <div class="stat-icon">💰</div>
      <div class="stat-label">total pendapatan</div>
      <div class="stat-value">${fmtCurrency(totalRevenue)}</div>
      <div class="stat-sub">bulan ini</div>
    </div>
    <div class="stat-card stat-c2 glass-card">
      <div class="stat-icon">📦</div>
      <div class="stat-label">pesanan aktif</div>
      <div class="stat-value">${activeOrders}</div>
      <div class="stat-sub">perlu diproses</div>
    </div>
    <div class="stat-card stat-c3 glass-card">
      <div class="stat-icon">🛡️</div>
      <div class="stat-label">tiket garansi</div>
      <div class="stat-value">${openWarranty}</div>
      <div class="stat-sub">open/proses</div>
    </div>
    <div class="stat-card stat-c4 glass-card">
      <div class="stat-icon">🐦</div>
      <div class="stat-label">lead x hari ini</div>
      <div class="stat-value">${xLeadsToday}</div>
      <div class="stat-sub">calon pembeli baru</div>
    </div>
  `;

  // Finance overview
  $('finance-overview').innerHTML = `
    <div class="stat-card stat-c1 glass-card">
      <div class="stat-icon">💵</div>
      <div class="stat-label">total pemasukan</div>
      <div class="stat-value">${fmtCurrency(totalRevenue)}</div>
      <div class="stat-sub">semua transaksi</div>
    </div>
    <div class="stat-card stat-c2 glass-card">
      <div class="stat-icon">💸</div>
      <div class="stat-label">total pengeluaran</div>
      <div class="stat-value">Rp 62.000</div>
      <div class="stat-sub">operasional</div>
    </div>
    <div class="stat-card stat-c3 glass-card">
      <div class="stat-icon">📊</div>
      <div class="stat-label">net profit</div>
      <div class="stat-value">${fmtCurrency(totalRevenue - 62000)}</div>
      <div class="stat-sub">bulan ini</div>
    </div>
    <div class="stat-card stat-c4 glass-card">
      <div class="stat-icon">📈</div>
      <div class="stat-label">tren</div>
      <div class="stat-value">+23%</div>
      <div class="stat-sub">vs bulan lalu</div>
    </div>
  `;

  // Renew stats
  const urgent = MOCK.renew.filter(r => r.daysLeft <= 1);
  const warning = MOCK.renew.filter(r => r.daysLeft > 1);
  $('renew-stats').innerHTML = `
    <div class="stat-card stat-c1 glass-card">
      <div class="stat-icon">🚨</div>
      <div class="stat-label">habis hari ini / H-1</div>
      <div class="stat-value">${urgent.length}</div>
      <div class="stat-sub">butuh tindakan segera</div>
    </div>
    <div class="stat-card stat-c3 glass-card">
      <div class="stat-icon">⏰</div>
      <div class="stat-label">H-3 (akan habis)</div>
      <div class="stat-value">${warning.length}</div>
      <div class="stat-sub">perlu reminder</div>
    </div>
  `;
}

function renderTopProducts() {
  const counts = {};
  MOCK.orders.forEach(o => { counts[o.product] = (counts[o.product]||0) + 1; });
  const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,5);
  const maxCount = sorted[0]?.[1] || 1;
  $('top-products-list').innerHTML = sorted.map(([name,count],i) => {
    const prod = MOCK.products.find(p=>p.name===name.replace(' Premium','').replace(' Pro',''));
    const logo = prod?.logo || '📦';
    return `
      <div class="top-product-item">
        <div class="top-product-rank">${['🥇','🥈','🥉','4️⃣','5️⃣'][i]}</div>
        <div class="top-product-logo">${logo}</div>
        <div class="top-product-info">
          <div class="top-product-name">${name}</div>
          <div class="top-product-count">${count} pesanan</div>
          <div class="top-product-bar" style="width:${count/maxCount*100}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderRecentOrders() {
  const recent = MOCK.orders.slice(0,4);
  $('recent-orders-table').innerHTML = `
    <table>
      <thead><tr>
        <th>ID</th><th>Customer</th><th>Produk</th><th>Total</th><th>Status</th>
      </tr></thead>
      <tbody>${recent.map(o=>`
        <tr>
          <td><b>${o.id}</b></td>
          <td>${o.customer}</td>
          <td>${o.product}</td>
          <td>${fmtCurrency(o.amount)}</td>
          <td><span class="status-pill status-${o.status}">${{baru:'🔴 Baru',proses:'🟡 Proses',selesai:'🟢 Selesai'}[o.status]}</span></td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;
}

// ================================================================
// ORDERS TABLE
// ================================================================
function renderOrdersTable() {
  let data = MOCK.orders;
  if (state.orderFilter !== 'all') data = data.filter(o => o.status === state.orderFilter);
  if (state.orderSearch) data = data.filter(o =>
    o.customer.toLowerCase().includes(state.orderSearch) ||
    o.product.toLowerCase().includes(state.orderSearch) ||
    o.id.toLowerCase().includes(state.orderSearch)
  );

  if (!data.length) {
    $('orders-table-container').innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><p>Tidak ada pesanan ditemukan</p></div>`;
    return;
  }

  $('orders-table-container').innerHTML = `
    <table>
      <thead><tr>
        <th>ID Pesanan</th><th>Customer</th><th>Produk</th><th>Durasi</th>
        <th>Total</th><th>Bayar via</th><th>Status</th><th>Aksi</th>
      </tr></thead>
      <tbody>${data.map(o=>`
        <tr>
          <td><b>${o.id}</b></td>
          <td>
            <div style="font-weight:700">${o.customer}</div>
            <div style="font-size:0.72rem;color:var(--gray)">WA: ${o.wa}</div>
          </td>
          <td>${o.product}</td>
          <td>${o.duration}</td>
          <td><b>${fmtCurrency(o.amount)}</b></td>
          <td>${o.payment}</td>
          <td><span class="status-pill status-${o.status}">${{baru:'🔴 Baru',proses:'🟡 Proses',selesai:'🟢 Selesai'}[o.status]}</span></td>
          <td style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="tbl-action" onclick="openCredModal('${o.id}','${o.product}','${o.customer}')">📤 Kirim Akun</button>
            ${o.status!=='selesai'?`<button class="tbl-action" onclick="markOrderDone('${o.id}')">✅ Selesai</button>`:''}
          </td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;
}

function filterOrderStatus(btn, status) {
  document.querySelectorAll('#order-tabs .tab-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.orderFilter = status;
  renderOrdersTable();
}

function filterOrders(val) {
  state.orderSearch = val.toLowerCase();
  renderOrdersTable();
}

function markOrderDone(id) {
  const o = MOCK.orders.find(x => x.id === id);
  if (o) { o.status = 'selesai'; renderOrdersTable(); renderRecentOrders(); renderBentoOverview(); showToast(`✅ Pesanan ${id} ditandai Selesai`); }
}

function openCredModal(orderId, product, customer) {
  $('modal-cred-content').innerHTML = `
    <div class="modal-title">📤 Kirim Akun Digital</div>
    <p class="modal-sub">Pesanan: <b>${orderId}</b> — ${product} untuk <b>${customer}</b></p>
    <div class="cred-form">
      <div class="form-group"><label class="form-label">Username / Email Akun</label><input id="cred-user" type="text" class="form-input" placeholder="user@netflix.com" /></div>
      <div class="form-group"><label class="form-label">Password Akun</label><input id="cred-pass" type="text" class="form-input" placeholder="P@ssw0rd123" /></div>
      <div class="form-group"><label class="form-label">Profil (jika share)</label><input id="cred-profile" type="text" class="form-input" placeholder="Profil 3 / PIN: 1234" /></div>
      <div class="form-group"><label class="form-label">Catatan Tambahan</label><input id="cred-note" type="text" class="form-input" placeholder="Garansi 30 hari, hubungi WA jika ada masalah" /></div>
    </div>
    <button class="btn btn-gradient btn-full" onclick="sendCredentials('${orderId}','${customer}')">📨 Kirim via WA</button>
  `;
  openModal('modal-cred');
}

function sendCredentials(orderId, customer) {
  const user = $('cred-user').value;
  const pass = $('cred-pass').value;
  if (!user || !pass) { showToast('❌ Isi username dan password akun'); return; }
  const msg = encodeURIComponent(`✅ *AKUN DIGITAL AIYSELLE STORE*\n\nPesanan: ${orderId}\n👤 User: ${user}\n🔑 Pass: ${pass}\n\nTerima kasih sudah berbelanja! Garansi 30 hari ✨`);
  const order = MOCK.orders.find(o => o.id === orderId);
  const wa = order?.wa || '6281234567890';
  window.open(`https://wa.me/${wa}?text=${msg}`, '_blank');
  closeModal('modal-cred');
  markOrderDone(orderId);
  showToast('✅ Akun berhasil dikirim via WA!');
}

// ================================================================
// FINANCE
// ================================================================
function renderFinance() {
  $('mutation-list').innerHTML = MOCK.mutations.map(m => `
    <div class="mutation-item">
      <div class="mutation-dot mutation-${m.type}"></div>
      <div class="mutation-info">
        <div class="mutation-label">${m.label}</div>
        <div class="mutation-time">${m.time}</div>
      </div>
      <div class="mutation-amount ${m.type}">${m.type==='in'?'+':'-'}${fmtCurrency(m.amount)}</div>
    </div>
  `).join('');

  const payMethods = [
    { name:'QRIS',        icon:'📱', pct:42 },
    { name:'Dana',        icon:'💙', pct:25 },
    { name:'GoPay',       icon:'💚', pct:18 },
    { name:'Transfer Bank',icon:'🏦',pct:10 },
    { name:'OVO',         icon:'💜', pct:5  },
  ];
  $('payment-breakdown').innerHTML = payMethods.map(m => `
    <div class="pay-method-item">
      <div class="pay-method-left"><div class="pay-icon">${m.icon}</div><div class="pay-name">${m.name}</div></div>
      <div class="pay-bar-wrap"><div class="pay-bar-fill" style="width:${m.pct}%"></div></div>
      <div class="pay-pct">${m.pct}%</div>
    </div>
  `).join('');
}

// ================================================================
// SALES CHART (vanilla canvas)
// ================================================================
function drawSalesChart() {
  const canvas = $('salesChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = MOCK.salesData.values;
  const labels = MOCK.salesData.labels;
  const W = canvas.offsetWidth || 400;
  const H = 200;
  canvas.width = W;
  canvas.height = H;

  ctx.clearRect(0,0,W,H);
  const pad = { top:20, right:20, bottom:40, left:60 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const maxVal = Math.max(...data) * 1.1;

  // Grid lines
  ctx.strokeStyle = 'rgba(31,41,55,0.06)';
  ctx.lineWidth = 1;
  for (let i=0; i<=4; i++) {
    const y = pad.top + chartH * (1 - i/4);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W-pad.right, y); ctx.stroke();
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '10px Plus Jakarta Sans';
    ctx.textAlign = 'right';
    ctx.fillText('Rp'+(maxVal*i/4/1000).toFixed(0)+'rb', pad.left-6, y+4);
  }

  // Gradient fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, H-pad.bottom);
  grad.addColorStop(0, 'rgba(255,107,157,0.35)');
  grad.addColorStop(1, 'rgba(255,107,157,0.01)');

  const points = data.map((v,i) => ({
    x: pad.left + (i/(data.length-1))*chartW,
    y: pad.top + chartH*(1 - v/maxVal),
  }));

  // Fill area
  ctx.beginPath();
  ctx.moveTo(points[0].x, H-pad.bottom);
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length-1].x, H-pad.bottom);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = '#FF6B9D';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  points.forEach((p,i) => i===0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y));
  ctx.stroke();

  // Dots & labels
  points.forEach((p,i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI*2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = '#FF6B9D';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#4B5563';
    ctx.font = '9px Plus Jakarta Sans';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], p.x, H-pad.bottom+14);
  });
}

// ================================================================
// WARRANTY
// ================================================================
function renderWarrantyTable(filter='all') {
  let data = MOCK.warranty;
  if (filter !== 'all') data = data.filter(w => w.status === filter);
  $('warranty-table-container').innerHTML = `
    <table>
      <thead><tr><th>ID</th><th>Customer</th><th>Produk</th><th>Keluhan</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
      <tbody>${data.map(w=>`
        <tr>
          <td><b>${w.id}</b></td>
          <td>${w.customer}</td>
          <td>${w.product}</td>
          <td style="max-width:200px;font-size:0.8rem">${w.issue}</td>
          <td>${w.date}</td>
          <td><span class="status-pill status-${w.status}">${{open:'🔴 Open',process:'🟡 Proses',done:'🟢 Selesai'}[w.status]}</span></td>
          <td style="display:flex;gap:6px">
            ${w.status!=='done'?`
              <button class="tbl-action" onclick="processWarranty('${w.id}','ganti')">🔄 Ganti Akun</button>
              <button class="tbl-action danger" onclick="processWarranty('${w.id}','refund')">💸 Refund</button>
            `:'<span style="color:var(--gray);font-size:0.8rem">Selesai</span>'}
          </td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;
}

function filterWarranty(btn, filter) {
  document.querySelectorAll('#page-warranty .tab-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderWarrantyTable(filter);
}

function processWarranty(id, action) {
  const w = MOCK.warranty.find(x => x.id === id);
  if (!w) return;
  if (action === 'ganti') { w.status = 'done'; showToast(`✅ ${id} — Akun berhasil diganti`); }
  else { w.status = 'done'; showToast(`💸 ${id} — Refund sedang diproses`); }
  renderWarrantyTable();
  renderBentoOverview();
}

// ================================================================
// RENEW
// ================================================================
function renderRenewTable() {
  $('renew-table-container').innerHTML = `
    <table>
      <thead><tr><th>ID</th><th>Customer</th><th>Produk</th><th>Expired</th><th>Sisa Hari</th><th>Harga Renew</th><th>Aksi</th></tr></thead>
      <tbody>${MOCK.renew.map(r=>`
        <tr class="${r.daysLeft<=1?'renew-urgent':r.daysLeft<=3?'renew-warning':''}">
          <td><b>${r.id}</b></td>
          <td>
            <div style="font-weight:700">${r.customer}</div>
            <div style="font-size:0.72rem;color:var(--gray)">${r.wa}</div>
          </td>
          <td>${r.product}</td>
          <td>${r.expiry}</td>
          <td><span class="status-pill ${r.daysLeft<=1?'status-baru':r.daysLeft<=3?'status-proses':'status-selesai'}">${r.daysLeft===0?'⚠️ Hari Ini':'H-'+r.daysLeft}</span></td>
          <td>${fmtCurrency(r.amount)}</td>
          <td style="display:flex;gap:6px">
            <button class="tbl-action" onclick="sendRenewReminder('${r.id}','${r.customer}','${r.product}','${r.wa}')">💬 WA Reminder</button>
          </td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;
}

function sendRenewReminder(id, name, product, wa) {
  const msg = encodeURIComponent(`Halo kak ${name}! 👋\n\nIni pengingat dari Aiyselle Store 🛍️\n\nAkun *${product}* kamu akan segera habis masa aktifnya!\n\nMau perpanjang? Reply pesan ini atau kunjungi toko kami ya kak 🙏✨`);
  window.open(`https://wa.me/${wa}?text=${msg}`, '_blank');
  showToast(`✅ Reminder terkirim ke ${name}`);
}

// ================================================================
// VOUCHERS
// ================================================================
function renderVouchers() {
  $('voucher-list').innerHTML = MOCK.vouchers.map(v => `
    <div class="voucher-item">
      <div>
        <div class="voucher-code">${v.code}</div>
        <div class="voucher-detail">-${v.discount}% · Kuota: ${v.used}/${v.quota} · Exp: ${v.expiry}</div>
      </div>
      <div>
        <span class="voucher-badge">${v.active && v.used < v.quota ? '✅ Aktif' : '⛔ Habis'}</span>
      </div>
    </div>
  `).join('');
}

function createVoucher() {
  const code = $('v-code').value.trim().toUpperCase();
  const disc = parseInt($('v-disc').value);
  const quota = parseInt($('v-quota').value);
  const exp = $('v-exp').value;
  if (!code || !disc || !quota || !exp) { showToast('❌ Lengkapi semua field voucher'); return; }
  MOCK.vouchers.unshift({ code, discount:disc, quota, used:0, expiry:exp, active:true });
  renderVouchers();
  $('v-code').value = ''; $('v-disc').value = ''; $('v-quota').value = ''; $('v-exp').value = '';
  showToast(`✅ Voucher ${code} berhasil dibuat!`);
}

// ================================================================
// CUSTOMERS
// ================================================================
function renderCustomersTable(search='') {
  let data = MOCK.customers;
  if (search) data = data.filter(c =>
    c.name.toLowerCase().includes(search) ||
    c.wa.includes(search) ||
    c.email.toLowerCase().includes(search)
  );

  $('customers-table-container').innerHTML = `
    <table>
      <thead><tr><th>ID</th><th>Nama</th><th>WhatsApp</th><th>Email</th><th>Bergabung</th><th>Total Order</th><th>Total Belanja</th><th>Terakhir Beli</th></tr></thead>
      <tbody>${data.map(c=>`
        <tr>
          <td>${c.id}</td>
          <td><b>${c.name}</b></td>
          <td>${c.wa}</td>
          <td>${c.email}</td>
          <td>${c.joined}</td>
          <td><b>${c.orders}</b> pesanan</td>
          <td><b>${fmtCurrency(c.total)}</b></td>
          <td>${c.lastBuy}</td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;
}

function filterCustomers(val) { renderCustomersTable(val.toLowerCase()); }

// ================================================================
// X SOCIAL LISTENING — LEADS
// ================================================================
const KEYWORDS_HIGHLIGHT = ['butuh','nyari','wtb','dicari','jual','recommend','rekomendasi','cari','mau beli','netflix','spotify','canva','chatgpt','youtube','disney','xbox','microsoft','murah','trusted'];

function highlightKeywords(text) {
  let result = text;
  KEYWORDS_HIGHLIGHT.forEach(kw => {
    const re = new RegExp(`(${kw})`, 'gi');
    result = result.replace(re, `<span class="keyword-highlight">$1</span>`);
  });
  return result;
}

function renderXLeads(filter='all') {
  let data = state.xLeadsData;
  if (filter !== 'all') data = data.filter(l => l.status === filter);
  $('leads-grid').innerHTML = data.map(l => `
    <div class="lead-card" id="lead-${l.id}">
      <div class="lead-header">
        <div class="lead-avatar" style="background:${l.avatarBg}">${l.avatar}</div>
        <div class="lead-meta">
          <div class="lead-username">${l.username}</div>
          <div style="display:flex;gap:6px;align-items:center;margin-top:3px">
            <span class="lead-time">⏰ ${l.time}</span>
            <span class="lead-source">${l.source}</span>
          </div>
        </div>
        <span class="lead-status-badge lead-${l.status}">${{baru:'🔴 Baru',followup:'🟡 Ditindak',done:'🟢 Selesai'}[l.status]}</span>
      </div>
      <div class="lead-tweet">"${highlightKeywords(l.tweet)}"</div>
      <div class="lead-actions">
        <button class="lead-btn" onclick="window.open('https://x.com/intent/tweet?in_reply_to=${l.tweetId}','_blank')">🔗 Buka Tweet</button>
        <button class="lead-btn primary" onclick="openReplyModal('${l.id}','${l.username}','${l.tweetId}')">✍️ Balas Template</button>
        ${l.status!=='done'?`<button class="lead-btn" onclick="markLeadDone('${l.id}')">✅ Tandai Selesai</button>`:''}
        ${l.status==='baru'?`<button class="lead-btn" onclick="markLeadFollowup('${l.id}')">📌 Ditindaklanjuti</button>`:''}
      </div>
    </div>
  `).join('') || `<div class="empty-state"><div class="empty-icon">🔍</div><p>Tidak ada lead dengan status ini</p></div>`;
}

function filterLeads(btn, filter) {
  document.querySelectorAll('#lead-tabs .tab-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.leadFilter = filter;
  renderXLeads(filter);
}

function markLeadDone(id) {
  const l = state.xLeadsData.find(x => x.id === id);
  if (l) { l.status = 'done'; renderXLeads(state.leadFilter); showToast('✅ Lead ditandai Selesai'); }
}

function markLeadFollowup(id) {
  const l = state.xLeadsData.find(x => x.id === id);
  if (l) { l.status = 'followup'; renderXLeads(state.leadFilter); showToast('📌 Lead ditandai Ditindaklanjuti'); }
}

function refreshLeads() {
  showToast('🔄 Mengambil data terbaru dari X...');
  // Simulate new lead coming in
  setTimeout(() => {
    const newLead = {
      id: 'tw_new_' + Date.now(),
      username: '@user_baru_' + Math.floor(Math.random()*999),
      avatar: ['🧑','👩','👨','🧑‍💻','👩‍💼'][Math.floor(Math.random()*5)],
      avatarBg: ['#FFE0EE','#E8EAFF','#E8FFE8','#FFF3E0','#E0F0FF'][Math.floor(Math.random()*5)],
      time: 'baru saja',
      source: ['#NetflixMurah','#CanvaPro','#SpotifyPremium'][Math.floor(Math.random()*3)],
      status: 'baru',
      tweet: ['nyari netflix murah dong, ada yang jual?', 'butuh canva pro, recommend toko trusted!', 'wtb spotify premium harga terjangkau'][Math.floor(Math.random()*3)],
      tweetId: String(Date.now()),
    };
    state.xLeadsData.unshift(newLead);
    renderXLeads(state.leadFilter);
    showToast('✨ 1 lead baru ditemukan dari X!');
  }, 1500);
}

// ================================================================
// REPLY TEMPLATE MODAL
// ================================================================
function openReplyModal(leadId, username, tweetId) {
  const template = REPLY_TEMPLATE.replace('{username}', username.replace('@',''));
  $('modal-reply-content').innerHTML = `
    <div class="modal-title">✍️ Balas dengan Template</div>
    <p class="modal-sub">Membalas tweet dari <b>${username}</b></p>
    <div class="reply-preview">
      <b>Preview tweet yang akan dibalas:</b><br/>
      "${state.xLeadsData.find(l=>l.id===leadId)?.tweet || ''}"
    </div>
    <div class="form-group">
      <label class="form-label">template pricelist</label>
      <textarea class="template-textarea" id="reply-template">${template}</textarea>
    </div>
    <div style="display:flex;gap:10px;margin-top:4px">
      <button class="btn btn-outline" style="flex:1" onclick="copyTemplate()">📋 Salin Teks</button>
      <button class="btn btn-open-x btn-gradient" style="flex:1.5" onclick="openXReply('${tweetId}')">
        <span>🐦 Buka Balasan di X</span>
      </button>
    </div>
    <p style="font-size:0.72rem;color:var(--gray);margin-top:10px;text-align:center">
      Kamu akan diarahkan ke X untuk membalas tweet. Tempel teks template secara manual ya!
    </p>
  `;
  openModal('modal-reply');
}

function copyTemplate() {
  const text = $('reply-template')?.value;
  if (text) { navigator.clipboard.writeText(text).then(() => showToast('📋 Template disalin!')); }
}

function openXReply(tweetId) {
  const template = $('reply-template')?.value || '';
  const encoded = encodeURIComponent(template);
  window.open(`https://x.com/intent/tweet?in_reply_to=${tweetId}&text=${encoded}`, '_blank');
  closeModal('modal-reply');
  showToast('🐦 Membuka X untuk membalas...');
}

// ================================================================
// HASHTAG / KEYWORD TAGS
// ================================================================
function renderHashtagTags() {
  $('hashtag-tags').innerHTML = MOCK.hashtags.map((t,i) => `
    <span class="tag-chip tag-hashtag" title="Klik untuk hapus" onclick="removeTag('hashtag',${i})">${t} <span class="tag-remove">✕</span></span>
  `).join('');
}
function renderWTBTags() {
  $('wtb-tags').innerHTML = MOCK.wtbKeywords.map((t,i) => `
    <span class="tag-chip tag-wtb" onclick="removeTag('wtb',${i})">${t} <span class="tag-remove">✕</span></span>
  `).join('');
}
function renderIgnoreTags() {
  $('ignore-tags').innerHTML = MOCK.ignoreKeywords.map((t,i) => `
    <span class="tag-chip tag-ignore" onclick="removeTag('ignore',${i})">${t} <span class="tag-remove">✕</span></span>
  `).join('');
}

function addTag(type) {
  const inputId = { hashtag:'hashtag-input', wtb:'wtb-input', ignore:'ignore-input' }[type];
  const val = $(inputId).value.trim();
  if (!val) return;
  if (type==='hashtag') { MOCK.hashtags.push(val); renderHashtagTags(); }
  if (type==='wtb')     { MOCK.wtbKeywords.push(val); renderWTBTags(); }
  if (type==='ignore')  { MOCK.ignoreKeywords.push(val); renderIgnoreTags(); }
  $(inputId).value = '';
  showToast(`✅ "${val}" ditambahkan`);
}

function removeTag(type, idx) {
  if (type==='hashtag') { MOCK.hashtags.splice(idx,1); renderHashtagTags(); }
  if (type==='wtb')     { MOCK.wtbKeywords.splice(idx,1); renderWTBTags(); }
  if (type==='ignore')  { MOCK.ignoreKeywords.splice(idx,1); renderIgnoreTags(); }
  showToast('🗑️ Tag dihapus');
}

// ================================================================
// PRODUCT TOGGLES
// ================================================================
function renderProductToggles() {
  $('products-toggle-grid').innerHTML = MOCK.watchedProducts.map(p => `
    <div class="product-toggle-card ${p.watching?'active':''}" id="ptc-${p.id}">
      <div class="ptc-logo">${p.logo}</div>
      <div class="ptc-name">${p.name}</div>
      <label class="toggle-switch">
        <input type="checkbox" ${p.watching?'checked':''} onchange="toggleProduct(${p.id},this.checked)" />
        <span class="toggle-slider"></span>
      </label>
    </div>
  `).join('');
}

function toggleProduct(id, checked) {
  const p = MOCK.watchedProducts.find(x => x.id === id);
  if (p) {
    p.watching = checked;
    $('ptc-'+id).classList.toggle('active', checked);
    showToast(`${checked?'✅ Mulai':'⛔ Berhenti'} memantau ${p.name} di X`);
  }
}

// ================================================================
// API SETTINGS
// ================================================================
function saveApiSettings() {
  const url = $('api-url').value;
  const key = $('api-key').value;
  if (!url || !key) { showToast('❌ Isi URL dan API Key terlebih dahulu'); return; }
  showToast('💾 Menyimpan & menguji koneksi...');
  setTimeout(() => {
    $('last-fetch-time').textContent = new Date().toLocaleTimeString('id-ID');
    showToast('✅ Koneksi berhasil! Scraper aktif');
  }, 1500);
}

// ================================================================
// WINDOW RESIZE → REDRAW CHART
// ================================================================
window.addEventListener('resize', () => {
  if ($('page-dashboard')?.classList.contains('active')) drawSalesChart();
});

// ================================================================
// INIT ON LOAD
// ================================================================
window.addEventListener('DOMContentLoaded', () => {
  // Animate OTP input movement on keydown
  document.querySelectorAll('.otp-input').forEach((input, idx, all) => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        all[idx-1].focus();
      }
    });
  });
});

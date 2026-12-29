// ============================================================
// Aiyselle Store — Syarat & Ketentuan (SNK) & Aturan Pakai Tiap Aplikasi
// Format Standar Terpadu (Unified Standard Format)
// ============================================================

export interface AppRuleSolution {
  issue: string;
  steps: string[];
  link?: string;
}

export interface AppRuleTutorial {
  title: string;
  android?: string[];
  ios?: string[];
  steps?: string[];
}

export interface AppRulesConfig {
  id: string;
  appName: string;
  badge: 'Sharing' | 'Private' | 'Famplan' | 'Indplan' | 'Gold' | 'Official';
  category: string;
  durationStandard?: string; // Standar perhitungan hari (misal: 25-30d = 1 bulan)
  deviceLimit: string; // Batasan perangkat login

  // 1. Ketentuan & Langkah Penggunaan Utama
  rules: string[];

  // 2. Larangan Keras
  restrictions: string[];

  // 3. Solusi Kendala / Limit Screen / Delay
  solutions?: AppRuleSolution;

  // 4. Tutorial Khusus (Misal cara keluar grup family / aktivasi TV)
  tutorial?: AppRuleTutorial;

  // 5. Ketentuan Garansi
  warranty: {
    coverage: string;
    claimRequirement?: string;
    durationTerms?: string;
    isNoRefund?: boolean;
  };

  // 6. Sanksi & Denda Pelanggaran
  penalty?: string;
}

export const APP_SPECIFIC_RULES: Record<string, AppRulesConfig> = {
  // 1. APPLE MUSIC (iMESS / FAMPLAN)
  apple_music: {
    id: 'apple_music',
    appName: 'Apple Music iMess / Famplan',
    badge: 'Famplan',
    category: 'Musik Hi-Res',
    durationStandard: '25–30 hari = 1 Bulan, 55–60 hari = 2 Bulan, 85–90 hari = 3 Bulan.',
    deviceLimit: 'Bisa digunakan di seluruh perangkat Apple ID pribadi kamu.',
    rules: [
      'Sebelum join family, pastikan sudah keluar dari family group sebelumnya atau batalkan langganan Indplan (jika ada).',
      'Cek email Apple ID kamu, lalu klik terima/accept undangan invite family.',
      'Batas maksimal accept undangan 2x24 jam. Pastikan sudah berhasil join dalam jangka waktu tersebut agar tidak hangus.',
      'Setelah berhasil join family, WAJIB kirim screenshot bukti family untuk aktivasi garansi.',
    ],
    restrictions: [
      'Dilarang keluar masuk grup family sembarangan selama masa aktif.',
      'Pastikan region Apple ID kamu sesuai (Indonesia).',
    ],
    solutions: {
      issue: 'Belum bisa langsung play music setelah accept invite?',
      steps: [
        'Hal ini wajar karena setiap device delay-nya berbeda-beda.',
        'Silakan relogin Apple ID kamu di menu Settings HP.',
        'Tunggu proses sinkronisasi server Apple maksimal 1x24 jam.',
      ],
    },
    tutorial: {
      title: 'Cara Kirim Screenshot Bukti Family untuk Garansi:',
      steps: [
        'Buka Settings di perangkat iPhone / iPad kamu.',
        'Klik Profil kamu (foto paling atas).',
        'Klik menu Family / Keluarga.',
        'Screenshot halaman tersebut dan kirim ke WhatsApp Admin Aiyselle Store.',
      ],
    },
    warranty: {
      coverage: 'FULL GARANSI selama mematuhi seluruh S&K dan mengirim screenshot bukti family.',
      claimRequirement: 'Screenshot family group di Settings HP dalam 2x24 jam setelah order.',
    },
    penalty: 'Tidak accept undangan dalam 2x24 jam tanpa konfirmasi = kuota invite hangus.',
  },

  // 2. PICSART GOLD SHARING
  picsart: {
    id: 'picsart',
    appName: 'Picsart Gold Sharing',
    badge: 'Gold',
    category: 'Desain & Foto Editor',
    deviceLimit: 'Dimaksimalkan login ONLY 1 perangkat.',
    rules: [
      'Login menggunakan akun email & password resmi yang dikirimkan admin.',
      'Jika tidak bisa login di aplikasi karena terdeteksi belum premium, silakan edit via Web Picsart.',
      'Semua aktivitas akun dipantau oleh sistem sharing.',
      'Hasil editan kamu privat dan tidak akan tercampur, KECUALI jika kamu klik publikasikan / share public.',
    ],
    restrictions: [
      'SANGAT DILARANG mengubah email dan password akun.',
      'DILARANG mengutak-atik billing dan data pembayaran.',
      'Dilarang login lebih dari 1 perangkat aktif.',
    ],
    warranty: {
      coverage: 'Garansi aktif penuh jika mematuhi rules. Melanggar salah satu poin = garansi langsung hangus.',
    },
    penalty: 'Mengubah email/password/billing = akun ditarik & garansi hangus permanen.',
  },

  // 3. ALIGHT MOTION PRIVATE
  alightmotion: {
    id: 'alightmotion',
    appName: 'Alight Motion Private',
    badge: 'Private',
    category: 'Video Motion & Editing',
    deviceLimit: 'Bisa login hingga 5–10 device.',
    rules: [
      'Login menggunakan akun yang diberikan admin.',
      'Free change name (bebas ubah nama profil akun kamu).',
      'Jika status belum berubah menjadi premium saat login, harap logout lalu login kembali.',
    ],
    restrictions: [
      'DILARANG KERAS mengutak-atik billing dan metode pembayaran.',
      'Dilarang membagikan akun ke pihak luar.',
    ],
    warranty: {
      coverage: 'Garansi full selama durasi langganan jika mengikuti seluruh rules.',
    },
    penalty: 'Mengotak-atik billing pembayaran = akun terkunci & no refund.',
  },

  // 4. CAPCUT PRO SHARING
  capcut: {
    id: 'capcut',
    appName: 'CapCut Pro Sharing',
    badge: 'Sharing',
    category: 'Video Editing',
    deviceLimit: '1 Device per pesanan. Login PC bisa scan via QR.',
    rules: [
      'WAJIB uninstall aplikasi CapCut sebelum login pertama kali.',
      'Cek email untuk login DENGAN AKUN YANG KAMI KIRIM, BUKAN akun pribadi kamu!',
      'Login via Akun CapCut (Email & Password), BUKAN via Google, FB, TikTok, atau Apple ID!',
      'Kapasitas cloud hanya 1 GB, pastikan pakai saat butuh & langsung hapus dari cloud setelah selesai render agar penyimpanan tidak penuh.',
      'Karena ini akun bersama, galeri cloud akan tercampur. Simpan hasil video di penyimpanan lokal perangkatmu.',
    ],
    restrictions: [
      'DILARANG menambahkan email atau nomor pemulihan (recovery)!',
      'DILARANG mengubah email, password, nomor pemulihan, atau data apapun di akun!',
      'DILARANG menyebarluaskan akun apapun alasannya!',
    ],
    solutions: {
      issue: 'Akun error atau terjadi kendala bersama?',
      steps: [
        'Jika terjadi error atau akun dicuri oleh pengguna nakal, seller tidak mengganti akun baru karena ini adalah akun sharing dan tanggung jawab bersama.',
        'Dimohon kerjasamanya untuk menjaga akun dengan baik dan tidak mengubah data akun.',
      ],
    },
    warranty: {
      coverage: 'Garansi replace aktif jika terjadi kendala teknis server (bukan akibat ulah user).',
    },
    penalty: 'MELANGGAR ATURAN? Denda 1,5 Juta seharga CapCut asli & akun langsung ditarik sepihak!',
  },

  // 5. VISION+ PREMIUM
  visionplus: {
    id: 'visionplus',
    appName: 'Vision+ Premium (Sports & Movies)',
    badge: 'Sharing',
    category: 'Streaming & Olahraga',
    deviceLimit: 'Max 1 device untuk Sharing (limit screen 2 layar), Max 5 device untuk Private.',
    rules: [
      'Wajib CLEAR DATA aplikasi Vision+ sebelum login.',
      'Login melalui email dan password yang diberikan admin.',
      'Untuk tontonan olahraga, pilih menu Sports lalu cek channel Soccer / Sportstars.',
      'Untuk login Smart TV: Login akun via web handphone dulu untuk memasukkan kode TV di tautan aktivasi.',
    ],
    restrictions: [
      'DILARANG KERAS mengganti password akun.',
      'Dilarang melebihi batas screen limit yang ditentukan.',
    ],
    solutions: {
      issue: 'Buffering, error, atau muncul kendala pemutaran?',
      steps: [
        'Apabila buffering/error karena server Vision+, mohon bersabar karena ini masalah dari server pusat Vision+, bukan pada akun.',
        'Coba relogin akun atau lakukan clear data aplikasi.',
        'Aktivasi Smart TV melalui link resmi: https://visionplus.id/webclient/#/activate',
      ],
      link: 'https://visionplus.id/webclient/#/activate',
    },
    warranty: {
      coverage: 'Garansi replace akun jika terjadi masalah login (asalkan tidak mengganti password).',
    },
    penalty: 'Ganti password = akun dinonaktifkan & garansi hangus tanpa refund.',
  },

  // 6. VIU ANTILIMIT (NO LOGIN TV) & VIU PRIVATE
  viu: {
    id: 'viu',
    appName: 'Viu Premium Anti-Limit (No Login TV)',
    badge: 'Sharing',
    category: 'Drama Korea & Asia',
    durationStandard: '25–30 hari dianggap 1 Bulan.',
    deviceLimit: 'MAX LOGIN 1 DEVICE agar tidak limit screen. DILARANG LOGIN DI TV.',
    rules: [
      'Login menggunakan EMAIL KUNING di aplikasi Viu, BUKAN login via Google!',
      'Gunakan pada jaringan Wi-Fi atau seluler stabil.',
      'Dihimbau untuk TIDAK menggunakan jaringan Telkomsel dan IndiHome karena akun berisiko backfree (terkena denda 20k).',
      'Membeli berarti sudah tahu risiko blackmarket: Membeli = Setuju S&K = No Refund & No Drama.',
    ],
    restrictions: [
      'DILARANG mengganti password akun.',
      'DILARANG membatalkan paket langganan di aplikasi.',
      'DILARANG login-logout akun terus-menerus.',
      'DILARANG KERAS LOGIN DI SMART TV!',
    ],
    solutions: {
      issue: 'Muncul pesan: "TIDAK DAPAT MENGAKSES VIDEO INI" atau "LIMIT SCREEN"?',
      steps: [
        'PENTING: Limit screen BUKAN karena akun disharing, melainkan akibat BUG sistem baru aplikasi Viu!',
        'Solusi 1: Close aplikasi Viu, buka ulang aplikasi, coba putar video kembali.',
        'Solusi 2: Logout akun Viu, login kembali dengan jeda 5 menit, lalu putar kembali.',
        'Solusi 3: Uninstall aplikasi Viu, install kembali dengan jeda 5 menit, lalu coba kembali.',
        'Solusi Terbaik: DOWNLOAD FILM-nya dan tonton secara offline (jangan streaming online).',
        'Penggunaan di Web browser, iOS, dan TV memang sangat sering limit, gunakan solusi di atas.',
      ],
    },
    warranty: {
      coverage: 'FULL GARANSI KHUSUS AKUN BACKFREE. Akun keblokir = No Garansi & No Drama.',
      durationTerms: 'Durasi 6 Bulan garansi 3 Bulan, 12 Bulan garansi 6 Bulan. Durasi lainnya garansi full.',
      isNoRefund: true,
    },
    penalty: 'Melanggar rules (ganti pass/login TV) = Garansi hangus, denda 150K & akun ditarik!',
  },

  // 7. YOUTUBE INDPLAN (INDIVIDUAL PLAN)
  youtube_indplan: {
    id: 'youtube_indplan',
    appName: 'YouTube Premium Indplan (Individual Plan)',
    badge: 'Indplan',
    category: 'Streaming & Video',
    deviceLimit: 'Bisa login di HP, Tablet, Laptop, dan Smart TV kamu sendiri.',
    rules: [
      'Silakan LANGSUNG memasukkan nomor HP & email pemulihan pribadi kamu setelah terima akun.',
      'Setelah pembelian, HARAP AKTIFKAN VERIFIKASI 2 LANGKAH (2FA) agar akun aman sepenuhnya.',
      'BOLEH ganti password akun.',
      'Pembelian harus paham aturan: Ini produk blackmarket, jadi harus tahu risikonya!',
      'Untuk pembelian 2 atau 3 Bulan: Sistemnya adalah renewal/mixplan, bulan berikutnya klaim renewal + akun baru sesuai ketentuan YouTube.',
    ],
    restrictions: [
      'Jika masa premium sudah habis, DILARANG klik tombol perpanjang sendiri di dalam akun!',
    ],
    warranty: {
      coverage: 'FULL GARANSI HANYA BERLAKU JIKA YOUTUBE BALIK FREE (Back Free).',
      isNoRefund: true,
    },
    penalty: 'Melanggar aturan perpanjang sendiri = Denda berkali-kali lipat dari harga beli & garansi hangus!',
  },

  // 8. YOUTUBE FAMPLAN (FAMILY PLAN)
  youtube_famplan: {
    id: 'youtube_famplan',
    appName: 'YouTube Premium Famplan (Family Invite)',
    badge: 'Famplan',
    category: 'Streaming & Video',
    deviceLimit: 'Bisa digunakan di seluruh device yang terhubung ke email Google kamu.',
    rules: [
      'Silakan cek inbox email kamu, lalu terima / accept undangan invite dari YouTube.',
      'Batas maksimal terima undangan adalah 1x24 JAM.',
      'Sebelum accept, pastikan kamu belum pernah bergabung grup keluarga Google lain dalam 12 bulan terakhir.',
      'Jangan pernah keluar dari anggota grup family dengan alasan apapun.',
    ],
    restrictions: [
      'Dilarang keluar masuk grup family.',
      'Garansi tidak berlaku jika permasalahan disebabkan oleh kesalahan customer sendiri.',
    ],
    tutorial: {
      title: 'Tutorial Cara Keluar dari Family Plan YouTube Sebelumnya:',
      android: [
        '1. Buka aplikasi Google Play Store di Android.',
        '2. Klik Foto Profil kamu di pojok kanan atas > Setelan / Settings.',
        '3. Klik menu Keluarga > Kelola anggota keluarga.',
        '4. Klik titik tiga di pojok kanan atas > Keluar dari grup keluarga.',
      ],
      ios: [
        '1. Buka Safari di iPhone / iPad kamu.',
        '2. Buka link: https://families.google.com/families',
        '3. Login ke Akun Google kamu > klik menu Orang & Berbagi.',
        '4. Cari menu "Keluarga Anda di Google" > Lihat grup keluarga.',
        '5. Klik ikon garis tiga di pojok kiri atas > Keluar dari grup keluarga.',
      ],
    },
    warranty: {
      coverage: 'Garansi re-invite aktif selama masa durasi jika status premium lepas.',
      isNoRefund: true,
    },
    penalty: 'Tidak accept undangan dalam 1x24 jam = Kuota slot invite hangus tanpa refund.',
  },

  // 9. VIDIO PREMIER (SHARING & PRIVATE)
  vidio: {
    id: 'vidio',
    appName: 'Vidio Premier Platinum / Diamond',
    badge: 'Sharing',
    category: 'Streaming & Bola',
    durationStandard: 'Garansi durasi 27–30 Hari.',
    deviceLimit: 'Sharing: ONLY 1 Device (dilarang logout). Private: Bisa 2 device (limit stream 1 device).',
    rules: [
      'Sebelum login HARAP CLEAR DATA atau REINSTALL aplikasi Vidio.',
      'Login dengan email dan password yang benar sesuai instruksi admin.',
      'Sharing: Login hanya di 1 device. Jika sudah login, dilarang keras untuk logout.',
      'Private: Bisa login hingga 2 device, namun limit stream hanya 1 device aktif bersamaan.',
    ],
    restrictions: [
      'DILARANG mengganti email dan password akun!',
      'DILARANG mengotak-atik settingan apapun dan metode pembayaran (payment)!',
      'Dilarang menonton di 2 device secara bersamaan agar tidak limit stream.',
    ],
    warranty: {
      coverage: 'Garansi 27–30 hari selama durasi hanya menerima garansi BACKFREE (tidak menerima garansi akun kena banned/disable).',
    },
    penalty: 'Melanggar aturan ganti email/pass/setting = Denda 200K & akun ditarik!',
  },

  // 10. iQIYI PREMIUM SHARING
  iqiyi: {
    id: 'iqiyi',
    appName: 'iQIYI Premium Sharing',
    badge: 'Sharing',
    category: 'Drama Asia & Anime',
    deviceLimit: '1 Device per pemesanan. TIDAK DISARANKAN & DILARANG LOGIN TV.',
    rules: [
      'Login dengan email & password yang diberikan. Perhatikan huruf kapital saat mengetik!',
      'Akun sharing memiliki indikasi limit wajar karena paket standar, dimohon saling bergantian.',
      'Dilarang keras login di Smart TV.',
    ],
    restrictions: [
      'JANGAN mengutak-atik email dan password akun.',
      'JANGAN mengutak-atik pengaturan payment dan langganan.',
    ],
    solutions: {
      issue: 'Di aplikasi kena limit screen terus-menerus?',
      steps: [
        'Buka browser di HP / Laptop kamu: https://www.iq.com/?lang=id_id',
        'Login dengan akun yang kami berikan.',
        'Ubah tampilan browser ke MODE DESKTOP.',
        'Kamu bisa streaming lancar tanpa terganggu limit aplikasi.',
      ],
      link: 'https://www.iq.com/?lang=id_id',
    },
    warranty: {
      coverage: 'Garansi resmi Aiyselle Store selama mematuhi S&K.',
      durationTerms: 'Pembelian 1 & 3 Bulan garansi full. Pembelian 6 Bulan garansi 3 Bulan. Pembelian 1 Tahun garansi 6 Bulan.',
    },
    penalty: 'Melanggar aturan (ubah pass/login TV) = No warranty & garansi hangus!',
  },

  // 11. WETV PREMIUM (SHARING & PRIVATE)
  wetv: {
    id: 'wetv',
    appName: 'WeTV Premium (Sharing & Private)',
    badge: 'Sharing',
    category: 'Drama Series & Anime',
    deviceLimit: 'Sharing: ONLY 1 Device (Dilarang di TV). Private: Bisa hingga 5 Device.',
    rules: [
      'WAJIB clear cache / install ulang aplikasi sebelum login supaya tidak terjadi pesan incorrect password.',
      'Sharing: Login ONLY 1 device dan dilarang login di Smart TV.',
      'Private: Jika email by seller dilarang ubah pass. Jika email by buyer free change email & password.',
      'Dilarang menjual kembali akun WeTV ini ke pihak lain.',
    ],
    restrictions: [
      'DILARANG mengubah email, password, atau settingan akun apapun.',
      'Dilarang login di Smart TV untuk varian sharing.',
    ],
    solutions: {
      issue: 'Muncul pesan: "Too many login attempts / terlalu banyak percobaan login"?',
      steps: [
        'Buka Chrome / browser di HP kamu.',
        'Kunjungi web resmi: https://m.wetv.vip/en',
        'Aktifkan Mode Desktop di pengaturan browser.',
        'Login akun kamu di web tersebut untuk menonton tanpa limit percobaan.',
      ],
      link: 'https://m.wetv.vip/en',
    },
    warranty: {
      coverage: 'Full garansi jika mengikuti seluruh S&K.',
      durationTerms: 'Pembelian 1 Tahun garansi 6 Bulan. Durasi lainnya garansi full.',
    },
    penalty: 'Melanggar aturan (ubah data/jual kembali) = Denda 800K & No Garansi!',
  },

  // 12. NETFLIX SHARING (1P1U & 1P2U)
  netflix_sharing: {
    id: 'netflix_sharing',
    appName: 'Netflix Sharing (1P1U & 1P2U)',
    badge: 'Sharing',
    category: 'Streaming Film & Series',
    durationStandard: '28–30 hari = 1 Bulan.',
    deviceLimit: '1 Profil = 1 Device aktif. PIN DITENTUKAN ADMIN (DILARANG UBAH PIN / NAMA PROFIL!).',
    rules: [
      'Login menggunakan email & password yang diberikan admin.',
      'Pilih profil dan masukkan PIN YANG SUDAH DITENTUKAN ADMIN untuk nomor slot kamu.',
      '🔒 PIN DITENTUKAN ADMIN: Pada paket Sharing ini, PIN profil terkunci dan DILARANG KERAS diubah!',
      'ℹ️ CATATAN PENTING: PIN Bebas HANYA berlaku untuk paket Semi Private & Private. Pada paket sharing, PIN tidak bebas.',
      'Dilarang mengutak-atik profil pengguna lain dalam satu akun.',
      'Download film saat terhubung Wi-Fi untuk menghemat kuota dan nikmati kualitas 4K UHD!',
    ],
    restrictions: [
      'DILARANG KERAS mengubah nama profil atau mengganti PIN profil akun!',
      'DILARANG KERAS mengubah email atau password akun.',
      'Dilarang membagikan data akun ke teman/keluarga di luar pesanan.',
      'Dilarang login di Smart TV jika membeli varian Mobile/Tablet.',
    ],
    solutions: {
      issue: 'Terjadi limit screen atau akun logout otomatis?',
      steps: [
        'Jeda pemutaran 5–10 menit lalu coba play kembali.',
        'Jika password ter-reset otomatis oleh sistem Netflix, segera ajukan klaim garansi di web ini untuk mendapatkan akun baru.',
      ],
    },
    warranty: {
      coverage: 'GARANSI REPLACE 100% jika akun ter-reset otomatis atau berubah free/on-hold. Catatan: Kendala screen limit / over screen berulang TIDAK masuk garansi.',
    },
    penalty: 'Mengubah nama profil atau mengganti PIN pada paket sharing = Akun langsung ditarik & garansi hangus!',
  },

  // 12B. NETFLIX PRIVATE & SEMI PRIVATE (PIN BEBAS)
  netflix_private: {
    id: 'netflix_private',
    appName: 'Netflix Premium UHD 4K (Private & Semi Private)',
    badge: 'Private',
    category: 'Streaming Film & Series UHD 4K',
    durationStandard: 'Garansi sesuai paid Gift Card (GC): 27–30 hari dihitung 1 Bulan (Bill random: 23–30 hari garansi).',
    deviceLimit: 'Semi Private: 1 Profil (Bebas 2 Device) • Full Private: Full 1 Akun (Bebas 5 Profil).',
    rules: [
      'Wajib CLEAR CACHE & DATA sebelum login, atau reinstall aplikasi Netflix. Jika login lewat web browser, silakan clear cookies: http://netflix.com/clearcookies',
      '✨ PIN BEBAS: Khusus paket Semi Private & Private, kamu BEBAS membuat, memasang, atau mengubah PIN profil kamu sendiri demi privasi maksimal!',
      'Jika ingin mengganti password, WAJIB memberitahu seller untuk password barunya (jika tidak memberitahu seller = TIDAK ADA GARANSI).',
      'Jangan otak-atik pengaturan akun lainnya.',
      'Jika ingin memperpanjang (renewal), dimohon kabari seller H-3 sampai H-5 sebelum masa aktif akun habis.',
      'Jika muncul tulisan atau banner info pembayaran di aplikasi, silakan klik opsi "Not Right Now" / "Nanti Saja".',
      'Komplain atau klaim garansi tolong sertakan bukti screenshot/video kendala, bila tidak ada bukti tidak akan direspon.',
    ],
    restrictions: [
      'DILARANG MENGGANTI EMAIL AKUN!',
      'DILARANG mengakses Netflix menggunakan VPN (mengakibatkan akun tidak bisa ditonton dan TIDAK AKAN DI-REFUND).',
      'DILARANG memperpanjang langganan sendiri di dalam akun tanpa sepengetahuan seller.',
      'Dilarang mengutak-atik billing dan metode pembayaran akun.',
    ],
    solutions: {
      issue: 'Akun error, muncul pop-up pembayaran, atau cookies browser bermasalah?',
      steps: [
        'Clear cookies melalui link: http://netflix.com/clearcookies atau clear cache & data aplikasi Netflix.',
        'Jika muncul notifikasi pembayaran: Klik opsi "Not Right Now" / "Nanti Saja".',
        'Waktu proses penanganan kendala (fixing): Normal 1–3 hari, jika terjadi gangguan masal server Netflix 0–7 hari.',
      ],
      link: 'http://netflix.com/clearcookies',
    },
    warranty: {
      coverage: 'Garansi sesuai paid Gift Card (GC) resmi selama masa durasi berlangganan.',
      claimRequirement: 'Wajib sertakan bukti screenshot kendala tanpa crop/edit.',
      durationTerms: '27–30 hari = 1 Bulan (Bill random: 23–30 hari).',
    },
    penalty: 'Melanggar ketentuan di atas dikenakan DENDA 500K & garansi hangus tanpa refund!',
  },

  // Default fallback for netflix
  netflix: {
    id: 'netflix',
    appName: 'Netflix Premium UHD 4K',
    badge: 'Official',
    category: 'Streaming Film & Series UHD 4K',
    durationStandard: '27–30 hari = 1 Bulan (Bill random: 23–30 hari).',
    deviceLimit: 'Sharing (1P1U/1P2U): PIN ditentukan admin • Semi/Private: PIN Bebas atur sendiri.',
    rules: [
      'Wajib clear cache & data sebelum login atau reinstall aplikasi Netflix.',
      '✨ PIN BEBAS HANYA UNTUK SEMI PRIVATE & PRIVATE: Bebas pasang PIN profil sendiri.',
      '🔒 PAKET SHARING (1P1U/1P2U): PIN sudah ditentukan admin (DILARANG UBAH PIN / NAMA PROFIL!).',
      'Dilarang menggunakan VPN saat mengakses Netflix.',
      'Jika ingin perpanjang kabari H-3 / H-5 sebelum masa aktif habis.',
    ],
    restrictions: [
      'Dilarang mengganti email akun.',
      'Dilarang mengubah PIN pada paket sharing.',
      'Dilarang akses via VPN.',
    ],
    warranty: {
      coverage: 'FULL GARANSI REPLACE sesuai ketentuan paket.',
    },
    penalty: 'Melanggar aturan sharing / ganti data = Denda 500K & garansi hangus!',
  },

  // 13A. SPOTIFY FAMPLAN
  spotify_famplan: {
    id: 'spotify_famplan',
    appName: 'Spotify Premium Famplan (Family Invite)',
    badge: 'Famplan',
    category: 'Musik & Podcast',
    durationStandard: 'Total Durasi: 1 Bulan = 19–20 hari, 2 Bulan = 38–40 hari.',
    deviceLimit: 'Bisa digunakan di seluruh device (HP, Tablet, Laptop, Smart TV).',
    rules: [
      'Setelah selesai invite (Done Invite), WAJIB relogin / login ulang ke aplikasi Spotify menggunakan akun tersebut.',
      'Diharapkan menggunakan EMAIL AKTIF agar saat terjadi incorrect password bisa langsung direset ulang kata sandinya via: https://spotify.com/account',
      'Garansi HANYA ketika status Spotify kembali Free (Backfree) sebelum tanggal habis masa aktif.',
      'Jika terjadi masalah backfree padahal belum tanggalnya, harap segera chat seller.',
      'Nikmati musik bebas iklan, skip lagu tanpa batas, dan download offline.',
    ],
    restrictions: [
      'DILARANG KERAS MENGUBAH EMAIL & PASSWORD agar saat terjadi kendala teknis, seller / Family Head (FH) tidak kesusahan untuk login kembali.',
      'JANGAN PERNAH OTAK-ATIK PAYMENT & PLANNER PEMBAYARAN di dalam akun.',
      'Dilarang keluar masuk grup family.',
    ],
    solutions: {
      issue: 'Incorrect password atau Spotify kembali menjadi Free (Backfree)?',
      steps: [
        'Jika terjadi incorrect password: Buka https://spotify.com/account lalu reset kata sandi melalui email aktif kamu.',
        'Jika status Spotify backfree sebelum tanggal habis: Chat seller dengan menyertakan screenshot profil akun untuk klaim garansi.',
      ],
      link: 'https://spotify.com/account',
    },
    warranty: {
      coverage: 'FULL GARANSI HANYA KETIKA SPOTIFY BACKFREE sebelum tanggal masa aktif habis.',
      claimRequirement: 'Sertakan screenshot bukti akun Spotify kembali ke status Free.',
      durationTerms: '1 Bulan: 19–20 hari | 2 Bulan: 38–40 hari.',
      isNoRefund: true,
    },
    penalty: 'Mengubah email/password atau mengutak-atik payment/planner = GARANSI HANGUS!',
  },

  // 13B. SPOTIFY INDPLAN
  spotify_indplan: {
    id: 'spotify_indplan',
    appName: 'Spotify Premium Indplan (Individual Plan)',
    badge: 'Indplan',
    category: 'Musik & Podcast',
    durationStandard: 'Total Durasi: 1 Bulan = 19–20 hari, 2 Bulan = 38–40 hari.',
    deviceLimit: 'Bisa digunakan di HP, Tablet, Laptop, dan Smart TV kamu.',
    rules: [
      'WAJIB relogin / login ulang ke aplikasi Spotify menggunakan akun tersebut setelah menerima data akun.',
      'JIKA TERDAPAT TULISAN BANNER MERAH / teks “Pembayaran batal / tidak dapat diselesaikan”: ABAIKAN SAJA & silakan klik tanda silang (X). Akun tetap aktif premium!',
      'Diharapkan menggunakan EMAIL AKTIF agar saat terjadi incorrect password bisa langsung direset ulang kata sandinya via: https://spotify.com/account',
      'Garansi HANYA ketika status Spotify kembali Free (Backfree) sebelum tanggal habis.',
      'Jika terjadi masalah backfree padahal belum tanggalnya, harap segera chat seller.',
    ],
    restrictions: [
      'DILARANG KERAS MENGUBAH EMAIL & PASSWORD agar saat kendala seller tidak kesusahan untuk login kembali.',
      'JANGAN PERNAH OTAK-ATIK PAYMENT & PLANNER PEMBAYARAN di dalam akun.',
    ],
    solutions: {
      issue: 'Muncul banner merah "Pembayaran Batal / Tidak Dapat Diselesaikan" atau kendala login?',
      steps: [
        'Banner merah bertuliskan pembayaran batal adalah hal wajar pada akun Indplan: Cukup abaikan dan klik tanda silang (X).',
        'Jika lupa sandi / incorrect password: Buka https://spotify.com/account lalu reset password.',
        'Jika akun backfree sebelum tanggalnya: Segera hubungi seller untuk klaim penggantian.',
      ],
      link: 'https://spotify.com/account',
    },
    warranty: {
      coverage: 'FULL GARANSI HANYA KETIKA SPOTIFY BACKFREE sebelum tanggal habis.',
      claimRequirement: 'Kirim bukti screenshot status akun yang berubah menjadi Free.',
      durationTerms: '1 Bulan: 19–20 hari | 2 Bulan: 38–40 hari.',
      isNoRefund: true,
    },
    penalty: 'Mengubah email/password atau mengutak-atik payment = GARANSI HANGUS!',
  },

  // Fallback default spotify
  spotify: {
    id: 'spotify',
    appName: 'Spotify Premium (Famplan & Indplan)',
    badge: 'Famplan',
    category: 'Musik & Podcast',
    durationStandard: 'Total Durasi: 1 Bulan = 19–20 hari, 2 Bulan = 38–40 hari.',
    deviceLimit: 'Bisa digunakan di HP, Tablet, Laptop, dan Smart TV kamu.',
    rules: [
      'Wajib relogin / login ulang ke Spotify menggunakan akun tersebut.',
      'Dilarang mengubah email & password akun.',
      'Jika muncul banner merah pembayaran batal pada Indplan: Abaikan saja & klik tanda silang (X).',
      'Diharapkan email aktif agar bisa reset kata sandi lewat spotify.com/account.',
      'Garansi HANYA ketika Spotify backfree.',
    ],
    restrictions: [
      'Dilarang mengubah email & password.',
      'Jangan otak-atik payment & planner pembayaran.',
    ],
    warranty: {
      coverage: 'Full garansi hanya ketika Spotify backfree sebelum tanggal habis.',
      durationTerms: '1 Bulan: 19–20 hari | 2 Bulan: 38–40 hari.',
      isNoRefund: true,
    },
    penalty: 'Mengubah data akun / payment = Garansi hangus!',
  },

  // 14. CANVA PRO
  canva: {
    id: 'canva',
    appName: 'Canva Pro Enterprise / Lifetime EDU',
    badge: 'Official',
    category: 'Desain Grafis & Presentasi',
    deviceLimit: 'Bebas digunakan di seluruh perangkat kamu (Web, Android, iOS, Windows, Mac).',
    rules: [
      'Bergabung melalui tautan invite Tim Resmi Aiyselle Store.',
      'Semua desain kamu tersimpan aman di folder personal akun kamu sendiri (privat & tidak terlihat anggota tim lain).',
      'Akses 100+ juta foto, font premium, background remover otomatis, dan Magic Studio AI.',
    ],
    restrictions: [
      'DILARANG menghapus anggota tim lain atau mengubah pengaturan organisasi.',
      'Dilarang membuat link invite keluar tanpa izin admin.',
    ],
    warranty: {
      coverage: 'Garansi re-join instan jika status tim ter-refresh sewaktu-waktu.',
    },
    penalty: 'Mengutak-atik pengaturan tim = Dikeluarkan dari organisasi tim tanpa refund.',
  },

  // 15. CHATGPT PLUS
  chatgpt: {
    id: 'chatgpt',
    appName: 'ChatGPT Plus / Team (GPT-4o)',
    badge: 'Sharing',
    category: 'Produktivitas & AI',
    deviceLimit: '1 Device browser / aplikasi resmi ChatGPT.',
    rules: [
      'Login menggunakan akun email & password yang diberikan admin.',
      'Gunakan browser resmi (Chrome/Edge/Safari) atau aplikasi ChatGPT resmi.',
      'Nikmati akses prioritas GPT-4o, DALL-E 3, Voice Chat, dan Custom GPTs.',
    ],
    restrictions: [
      'DILARANG mengubah email atau password akun sharing.',
      'HINDARI penggunaan VPN gratisan dengan reputasi buruk yang sering memicu blacklist IP OpenAI.',
      'DILARANG melakukan scraping atau bot spam API otomatis.',
    ],
    warranty: {
      coverage: 'FULL GARANSI REPLACE jika terjadi login lockout atau suspend massal server.',
    },
    penalty: 'Spamming yang menyebabkan akun diblokir OpenAI = Garansi hangus permanen.',
  },

  // 16A. DISNEY+ HOTSTAR PRIVATE
  disney_private: {
    id: 'disney_private',
    appName: 'Disney+ Hotstar (Private Account)',
    badge: 'Private',
    category: 'Streaming Film & Series',
    deviceLimit: 'Limit screen 2 Device aktif bersamaan. Max login 3x (login tambahan dikenakan fee 3k/login).',
    rules: [
      'Login JANGAN DADAKAN: Harap beri tahu seller terlebih dahulu jika mau minta/kirim kode OTP login.',
      'Saat login sertakan nomor HP diawali format 08... agar proses pengiriman OTP tidak delay.',
      'LOGIN SMART TV WAJIB kirim 4 digit kode TV ke seller (DILARANG LOGIN SENDIRI DI TV!).',
      'Maksimal login 3x. Limit screen maksimal 2 device aktif bersamaan. Login tambahan dikenakan fee 3K/login.',
      'WAJIB kirim screenshot setelah berhasil login (jangan di-crop / dipotong agar jika mau login kembali lebih gampang) untuk aktivasi garansi.',
      'Full garansi: Jika terjadi kendala/error, sertakan foto permasalahan akun secara jelas.',
    ],
    restrictions: [
      'DILARANG login TV sendiri tanpa kirim kode ke seller (KETAHUAN LOGIN SENDIRI = DENDA 10K!).',
      'DILARANG memakai VPN, restart HP sembarangan, atau clear data browser yang memicu akun ter-logout otomatis.',
      'DILARANG mengubah nama profil atau profil pengguna lain.',
    ],
    solutions: {
      issue: 'Akun ter-logout otomatis atau butuh login ulang?',
      steps: [
        'Restart HP, clear data browser, atau menyalakan VPN biasanya akan membuat akun Disney+ ter-logout otomatis. Hindari hal tersebut.',
        'Jika butuh login kembali atau verifikasi Smart TV: Hubungi seller di jam aktif (login tambahan dikenakan fee 3k/login).',
      ],
      link: 'https://www.hotstar.com/id',
    },
    warranty: {
      coverage: 'FULL GARANSI REPLACE jika terjadi kendala login atau akun error.',
      claimRequirement: 'Wajib sertakan foto/screenshot kendala dan bukti screenshot awal berhasil login (tanpa crop).',
    },
    penalty: 'Login TV sendiri = DENDA 10K! Melanggar rules = GARANSI HANGUS!',
  },

  // 16B. DISNEY+ HOTSTAR SHARED / SHARING
  disney_sharing: {
    id: 'disney_sharing',
    appName: 'Disney+ Hotstar (Shared / Sharing)',
    badge: 'Sharing',
    category: 'Streaming Film & Series',
    deviceLimit: 'MAX LOGIN 1x di 1 Device (TIDAK BISA PINDAH DEVICE). Limit screen bersama 4 device.',
    rules: [
      'Login JANGAN DADAKAN: Harap beri tahu seller terlebih dahulu sebelum meminta kode OTP.',
      'Saat login sertakan nomor HP lengkap diawali format 08... agar kode OTP tidak delay.',
      'LOGIN SMART TV WAJIB kirim kode TV ke seller (DILARANG LOGIN SENDIRI DI TV!).',
      'Maksimal login 1x dan TIDAK BISA PINDAH DEVICE. Harap jaga device login baik-baik.',
      'WAJIB kirim screenshot setelah berhasil login (jangan di-crop / dipotong) untuk aktivasi garansi.',
      'Akun sharing ber-indikasi limit screen: Harap download filmnya untuk nonton offline atau tunggu beberapa saat jika terkena antrean limit layar.',
    ],
    restrictions: [
      'DILARANG KERAS PENCET OPSI KELUAR / LOGOUT! JIKA ADA YANG MEMENCET OPSI TERSEBUT AKAN DIKENAKAN DENDA SETIAP USERNYA SESUAI HARGA BELI!',
      'DILARANG login Smart TV sendiri (ketahuan login sendiri = DENDA 10K!).',
      'Jika ke-logout sendiri tanpa alasan logis = GARANSI HANGUS, no protes no drama jadi harus dijaga baik-baik. Jika disetujui mau login lagi dikenakan fee 3k.',
      'Restart HP / clear data browser & memakai VPN biasanya akan membuat akun Disney ter-logout.',
    ],
    solutions: {
      issue: 'Layar penuh (Limit Screen) atau akun ter-logout?',
      steps: [
        'Akun sharing berindikasi limit screen: Download film favoritmu saat senggang untuk menonton offline tanpa hambatan.',
        'PENTING: Jangan restart HP, jangan clear data browser, dan jangan aktifkan VPN karena memicu akun logout otomatis.',
        'Jika ingin login kembali (dengan konfirmasi seller): Dikenakan fee 3k/login.',
      ],
      link: 'https://www.hotstar.com/id',
    },
    warranty: {
      coverage: 'Garansi replace aktif selama mematuhi seluruh S&K dan TIDAK memencet tombol logout.',
      claimRequirement: 'Kirim bukti screenshot awal berhasil login (tanpa crop).',
      isNoRefund: true,
    },
    penalty: 'Memencet opsi KELUAR/LOGOUT = DENDA SEHARGA BELI! Login TV sendiri = DENDA 10K & Garansi hangus!',
  },

  // Fallback default Disney
  disney: {
    id: 'disney',
    appName: 'Disney+ Hotstar',
    badge: 'Sharing',
    category: 'Streaming Film & Series',
    deviceLimit: 'Sharing: Max 1x login (1 Device) • Private: Max 3x login (2 Device aktif).',
    rules: [
      'Login jangan dadakan, kabari seller dulu saat ingin minta kode OTP (format nomor: 08...).',
      'Login Smart TV wajib kirim kode TV ke seller (dilarang login sendiri di TV!).',
      'Wajib screenshot setelah berhasil login (jangan di-crop) untuk klaim garansi.',
      'Dilarang keras pencet opsi keluar/logout (denda seharga beli jika melanggar).',
      'Akun sharing berindikasi limit screen: Disarankan download film terlebih dahulu.',
    ],
    restrictions: [
      'Dilarang pencet opsi logout (denda seharga beli).',
      'Dilarang login TV sendiri (denda 10k).',
      'Dilarang memakai VPN, restart HP, atau clear data browser yang memicu logout.',
    ],
    warranty: {
      coverage: 'Full garansi replace selama mematuhi aturan dan tidak logout.',
      isNoRefund: true,
    },
    penalty: 'Pencet logout = Denda seharga beli! Login TV sendiri = Denda 10k & garansi hangus!',
  },

  // 17. PRIME VIDEO
  prime: {
    id: 'prime',
    appName: 'Amazon Prime Video',
    badge: 'Sharing',
    category: 'Streaming Film & Series',
    deviceLimit: '1 Device per pemesanan.',
    rules: [
      'Gunakan profil yang telah dialokasikan oleh admin.',
      'Akses serial Amazon Originals dengan fitur X-Ray info pemeran.',
    ],
    restrictions: [
      'DILARANG mengubah email atau password Amazon.',
      'DILARANG melakukan sewa/beli film berbayar tambahan di luar langganan.',
    ],
    warranty: {
      coverage: 'Garansi replace akun aktif bila terjadi kendala login.',
    },
    penalty: 'Melakukan pembelian berbayar tambahan = Akun ditarik & denda sesuai tagihan Amazon.',
  },

  // 18. GEMINI AI PLUS (INVITE / JOIN FAM / AKUN SELLER & CUST)
  gemini_plus: {
    id: 'gemini_plus',
    appName: 'Google Gemini AI Plus',
    badge: 'Famplan',
    category: 'AI & Produktivitas',
    durationStandard: '25–30 hari dihitung 1 Bulan.',
    deviceLimit: 'Bisa via Invite Join Family (email cust) atau akun siap pakai dari seller.',
    rules: [
      'Untuk sistem Invite / Join Family: wajib kirim alamat email Google aktif yang BELUM pernah join grup family lain dalam 12 bulan terakhir (atau sesuai limit Google).',
      'Untuk sistem Akun dari Seller: langsung login memakai email & password yang diberikan admin (dilarang ubah data recovery/password).',
      'Untuk sistem Akun dari Customer (Vilog): pastikan 2FA / verifikasi login siap dikonfirmasi saat admin proses.',
      'Membeli berarti sudah memahami risiko akun blackmarket (BM): Membeli = Setuju S&K = No Refund & No Drama.',
    ],
    restrictions: [
      'DILARANG keluar dari grup Family secara sepihak sebelum masa aktif selesai.',
      'DILARANG mengubah pengaturan pembayaran, billing, atau membatalkan langganan Google One / Gemini.',
      'Untuk akun dari seller: DILARANG mengganti password, nama profil, atau email pemulihan.',
    ],
    warranty: {
      coverage: 'FULL GARANSI REPLACE 100% jika status Plus tiba-tiba nonaktif bukan karena kesalahan pembeli.',
      claimRequirement: 'Kirim screenshot halaman langganan Gemini / Google One (tanpa crop) & nomor order.',
      isNoRefund: true,
    },
    penalty: 'Melanggar S&K (keluar family sepihak / ubah data akun seller) = Garansi hangus tanpa refund.',
  },

  // 19. GEMINI AI PRO (INVITE / JOIN FAM / AKUN SELLER & CUST)
  gemini_pro: {
    id: 'gemini_pro',
    appName: 'Google Gemini AI Pro (2TB / Advanced)',
    badge: 'Famplan',
    category: 'AI & Produktivitas',
    durationStandard: '25–30 hari dihitung 1 Bulan.',
    deviceLimit: 'Bisa via Invite Join Family (email cust) atau akun penuh dari seller / customer.',
    rules: [
      'Untuk sistem Invite / Join Family: gunakan email Google yang bersih (tidak terkena cooldown pindah family 12 bulan) lalu klik Accept Invite dari admin.',
      'Untuk sistem Akun dari Seller: gunakan akun sesuai instruksi admin tanpa mengubah password atau data keamanan.',
      'Untuk sistem Akun dari Customer: wajib standby saat aktivasi agar proses invite/upgrade berjalan mulus.',
      'Penyimpanan Google Drive / Google One yang didapat bersifat sementara selama masa langganan aktif; harap backup data penting secara berkala.',
      'Membeli = Setuju S&K akun Blackmarket (BM): No Refund jika bukan kesalahan seller.',
    ],
    restrictions: [
      'DILARANG keluar dari grup Family atau menghapus anggota family lain.',
      'DILARANG mengutak-atik metode pembayaran, billing Google Play, atau cancel plan.',
      'DILARANG memakai akun untuk spam / pelanggaran ToS Google yang menyebabkan akun tersuspend.',
    ],
    warranty: {
      coverage: 'FULL GARANSI REPLACE 100% selama masa aktif apabila plan Pro / Advanced drop.',
      claimRequirement: 'Wajib sertakan screenshot status Gemini / Google One (full screen, tanpa crop).',
      isNoRefund: true,
    },
    penalty: 'Keluar grup family sepihak / suspend karena pelanggaran ToS / ganti data akun = Garansi hangus.',
  },
};

/**
 * Mencari SNK aplikasi berdasarkan nama produk & varian
 */
export function getAppRules(productName: string, variant?: string): AppRulesConfig {
  const norm = productName.toLowerCase();
  const vNorm = (variant || '').toLowerCase();

  // YouTube specific (Indplan vs Famplan)
  if (norm.includes('youtube')) {
    if (vNorm.includes('ind') || norm.includes('indplan')) {
      return APP_SPECIFIC_RULES.youtube_indplan;
    }
    return APP_SPECIFIC_RULES.youtube_famplan;
  }

  // Apple Music
  if (norm.includes('apple') || norm.includes('imess') || norm.includes('music')) {
    return APP_SPECIFIC_RULES.apple_music;
  }

  // Picsart
  if (norm.includes('picsart')) {
    return APP_SPECIFIC_RULES.picsart;
  }

  // Alight Motion
  if (norm.includes('alight')) {
    return APP_SPECIFIC_RULES.alightmotion;
  }

  // CapCut
  if (norm.includes('capcut')) {
    return APP_SPECIFIC_RULES.capcut;
  }

  // Vision+
  if (norm.includes('vision')) {
    return APP_SPECIFIC_RULES.visionplus;
  }

  // Viu
  if (norm.includes('viu')) {
    return APP_SPECIFIC_RULES.viu;
  }

  // Vidio
  if (norm.includes('vidio')) {
    return APP_SPECIFIC_RULES.vidio;
  }

  // iQIYI
  if (norm.includes('iqiyi') || norm.includes('iq')) {
    return APP_SPECIFIC_RULES.iqiyi;
  }

  // WeTV
  if (norm.includes('wetv')) {
    return APP_SPECIFIC_RULES.wetv;
  }

  // Netflix
  if (norm.includes('netflix')) {
    if (vNorm.includes('private') || vNorm.includes('semi') || norm.includes('private') || norm.includes('semi')) {
      return APP_SPECIFIC_RULES.netflix_private;
    }
    return APP_SPECIFIC_RULES.netflix_sharing;
  }

  // Spotify (Famplan vs Indplan)
  if (norm.includes('spotify')) {
    if (vNorm.includes('ind') || norm.includes('indplan')) {
      return APP_SPECIFIC_RULES.spotify_indplan;
    }
    return APP_SPECIFIC_RULES.spotify_famplan;
  }

  // Canva
  if (norm.includes('canva')) {
    return APP_SPECIFIC_RULES.canva;
  }

  // ChatGPT
  if (norm.includes('chatgpt') || norm.includes('gpt')) {
    return APP_SPECIFIC_RULES.chatgpt;
  }

  // Gemini AI (Plus & Pro)
  if (norm.includes('gemini')) {
    if (vNorm.includes('pro') || norm.includes('pro')) {
      return APP_SPECIFIC_RULES.gemini_pro;
    }
    return APP_SPECIFIC_RULES.gemini_plus;
  }

  // Disney+ (Private vs Sharing)
  if (norm.includes('disney')) {
    if (vNorm.includes('private') || norm.includes('private')) {
      return APP_SPECIFIC_RULES.disney_private;
    }
    return APP_SPECIFIC_RULES.disney_sharing;
  }

  // Prime Video
  if (norm.includes('prime')) {
    return APP_SPECIFIC_RULES.prime;
  }

  // Katalog Website / Jasa Pembuatan Website
  if (norm.includes('web') || norm.includes('landing') || norm.includes('undangan') || norm.includes('portfolio')) {
    return {
      id: 'website',
      appName: productName,
      badge: 'Official',
      category: 'Jasa Pembuatan Website',
      durationStandard: 'Pengerjaan 1–4 hari kerja sesuai kompleksitas.',
      deviceLimit: 'Responsif di Desktop, Tablet, dan Smartphone.',
      rules: [
        'Kirimkan brief, referensi warna/tema, dan materi konten via WhatsApp setelah checkout.',
        'Gratis revisi minor maksimal 2x sebelum website dinyatakan selesai/live.',
        'Akses source code / link deployment diberikan penuh setelah pelunasan.',
      ],
      restrictions: [
        'Revisi besar yang mengubah struktur utama di luar kesepakatan awal dikenakan biaya tambahan.',
        'Konten yang melanggar hukum/hak cipta tidak dapat diproses.',
      ],
      warranty: {
        coverage: 'GARANSI MAINTENANCE & PERBAIKAN BUG 30 HARI setelah website live.',
      },
      penalty: 'Pembatalan sepihak saat proses pengerjaan sudah berjalan tidak dapat di-refund penuh.',
    };
  }

  // Fallback standar
  return {
    id: 'default',
    appName: productName,
    badge: 'Official',
    category: 'Akun Digital Premium',
    durationStandard: '25–30 hari dihitung 1 Bulan.',
    deviceLimit: 'Maksimal 1 Device aktif.',
    rules: [
      'Gunakan akun sesuai petunjuk yang diberikan admin.',
      'Dilarang keras mengubah email, password, atau nomor telepon akun.',
      'Dilarang share data akun ke pihak lain.',
    ],
    restrictions: [
      'Dilarang mengutak-atik billing dan metode pembayaran.',
      'Dilarang mengubah profil pengguna lain.',
    ],
    warranty: {
      coverage: 'FULL GARANSI REPLACE 100% selama mematuhi seluruh S&K yang berlaku.',
    },
    penalty: 'Melanggar aturan = Garansi hangus tanpa refund.',
  };
}

/**
 * Membuat format pesan pengiriman akun via WhatsApp dengan layout terpadu yang sangat rapi
 */
export function generateWhatsAppAccountDelivery(params: {
  orderId: string;
  customerName: string;
  customerWa: string;
  product: string;
  duration: string;
  username: string;
  password: string;
  profilePin?: string;
  device?: string;
  location?: string;
  variant?: string;
}): string {
  const appConfig = getAppRules(params.product, params.variant || params.duration);

  const rulesText = appConfig.rules.map((r, i) => `  ${i + 1}. ${r}`).join('\n');
  const restrictionsText = appConfig.restrictions.map((r) => `  ⛔ ${r}`).join('\n');

  let solutionsText = '';
  if (appConfig.solutions) {
    solutionsText =
      `\n💡 *SOLUSI KENDALA / LIMIT:*\n` +
      `  *Isu:* ${appConfig.solutions.issue}\n` +
      appConfig.solutions.steps.map((s) => `  • ${s}`).join('\n') +
      (appConfig.solutions.link ? `\n  🔗 Link Akses: ${appConfig.solutions.link}` : '') +
      `\n`;
  }

  let tutorialText = '';
  if (appConfig.tutorial) {
    tutorialText =
      `\n📖 *${appConfig.tutorial.title.toUpperCase()}*\n` +
      (appConfig.tutorial.steps
        ? appConfig.tutorial.steps.map((s) => `  ${s}`).join('\n')
        : '') +
      (appConfig.tutorial.android
        ? `\n  📱 *Android:*\n` + appConfig.tutorial.android.map((s) => `    ${s}`).join('\n')
        : '') +
      (appConfig.tutorial.ios
        ? `\n  🍏 *iOS / iPhone:*\n` + appConfig.tutorial.ios.map((s) => `    ${s}`).join('\n')
        : '') +
      `\n`;
  }

  return (
    `𖥔 AIYSELLE STORE • KREDENSIAL AKUN & S&K 𖥔\n` +
    `read this before accept!\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `📦 *DETAIL PESANAN KAMU*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `🆔 *ID Order:* #${params.orderId}\n` +
    `📱 *Produk:* ${params.product} (${params.duration})\n` +
    `👤 *Nama:* ${params.customerName}\n` +
    `📱 *Device:* ${params.device || 'Android / iOS / Laptop'}\n` +
    `📍 *Lokasi:* ${params.location || 'Indonesia'}\n` +
    (appConfig.durationStandard ? `⏳ *Standar Durasi:* ${appConfig.durationStandard}\n` : '') +
    `\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `🔑 *DATA KREDENSIAL LOGIN*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `📧 *Email/User:* ${params.username}\n` +
    `🔒 *Password:* ${params.password}\n` +
    (params.profilePin ? `📌 *Slot Profil & PIN:* ${params.profilePin}\n` : '') +
    `📱 *Batasan Device:* ${appConfig.deviceLimit}\n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `📋 *SYARAT & KETENTUAN (S&K)*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `${rulesText}\n\n` +
    `🚫 *LARANGAN KERAS:*\n` +
    `${restrictionsText}\n` +
    `${solutionsText}` +
    `${tutorialText}` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `🛡️ *KEBIJAKAN GARANSI & REFUND*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `• ⚠️ *SYARAT WAJIB KERAS GARANSI:* Setelah data akun diberikan oleh admin, kamu *WAJIB kirim bukti screenshot (SS) berhasil login maksimal 1×24 jam* (tanpa crop). Tidak kirim SS login dalam 1×24 jam = *GARANSI HANGUS*!\n` +
    `• ${appConfig.warranty.coverage}\n` +
    `• Batas Waktu Klaim: Maksimal 3 Hari sejak kendala terjadi (SLA fixing 1–3 hari).\n` +
    `• Ketentuan Refund: Refund dana HANYA diberikan jika terdapat kesalahan dari pihak seller (stok kosong / gagal fixing). Jika bukan kesalahan seller, garansi berupa Replace Akun Baru.\n` +
    (appConfig.warranty.claimRequirement ? `• Syarat Klaim: ${appConfig.warranty.claimRequirement}\n` : '') +
    (appConfig.warranty.durationTerms ? `• Durasi Garansi: ${appConfig.warranty.durationTerms}\n` : '') +
    (appConfig.penalty ? `\n⚠️ *SANKSI / DENDA:* ${appConfig.penalty}\n` : '') +
    `\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `🥺 *ADA KENDALA LOGIN?*\n` +
    `Jangan panik atau claim penipu ya kak! Chat Aiyselle Store baik-baik di WA ini & sertakan screenshot kendala supaya bisa langsung dibantu klaim garansi ♡\n\n` +
    `• Testimoni / Proofs: https://t.me/aiyselleproofs\n` +
    `• Akun 𝕏 Resmi: https://x.com/aiyselle\n` +
    `Selamat menikmati layanan premium kamu kak! 🧸✨`
  );
}

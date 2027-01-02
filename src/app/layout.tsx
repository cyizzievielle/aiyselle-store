import type { Metadata, Viewport } from 'next';
import './globals.css';
import MusicPlayerWidget from '@/components/ui/MusicPlayerWidget';

export const metadata: Metadata = {
  title: 'Aiyselle Store — Toko Akun Digital Premium & Website Custom',
  description: 'Toko Akun Digital Premium Terpercaya, Full Garansi Replace 100% Anti-Macet & Jasa Pembuatan Website Custom.',
  icons: {
    icon: '/images/aiyselle-logo.svg',
    apple: '/images/aiyselle-logo.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('aiyselle_theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
      </head>
      <body>
        {children}
        <MusicPlayerWidget />
      </body>
    </html>
  );
}

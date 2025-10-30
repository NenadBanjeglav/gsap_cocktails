import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

// 🌐 Components
import { ScrollControlledVideo } from './components/ScrollControlledVideo';
import { VideoLoader } from './components/VideoLoader';

// 🧠 Fonts
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const modernNegra = localFont({
  src: '/fonts/ModernNegraDemo.ttf',
  variable: '--font-modern-negra',
  display: 'swap',
});

// 🧾 Metadata
export const metadata: Metadata = {
  title: 'Cocktail Lounge',
  description: 'Mixology magic in every sip 🍸',
  viewport: { width: 'device-width', initialScale: 1 },
  icons: { icon: '/favicon.ico' },
};

// 🧩 Root layout
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = `${geistSans.variable} ${geistMono.variable} ${modernNegra.variable}`;

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${fontVars} antialiased relative`}>
        {/* 🎬 Scroll-controlled background video */}
        <ScrollControlledVideo />

        {/* 📄 Main app content */}
        <main className="relative z-10 w-full overflow-x-hidden">{children}</main>

        {/* ⏳ Loader overlay */}
        <VideoLoader />
      </body>
    </html>
  );
}

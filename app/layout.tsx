import './globals.css';
import type { Metadata } from 'next';
// 🚀 1. استدعاء الخطوط الثلاثة من جوجل
import { Almarai, Rubik, Plus_Jakarta_Sans } from 'next/font/google';

// 🇸🇦 خط العربي
const almarai = Almarai({
  subsets: ['arabic'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
});

// 🇮🇱 خط العبري
const rubik = Rubik({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-rubik',
  display: 'swap',
});

// 🇺🇸 الخط الإنجليزي الجديد (نفس فخامة HAAT)
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-en',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dyneo | Your menu, your way',
  description: 'Create, customize, and publish a smart digital menu for your restaurant in minutes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      {/* 🚀 2. حقن المتغيرات الثلاثة في الـ body */}
      <body className={`${almarai.variable} ${rubik.variable} ${jakarta.variable} bg-gray-50 text-gray-900 min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
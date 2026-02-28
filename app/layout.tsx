import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu Maker | اصنع منيو مطعمك بثواني',
  description: 'قم بإنشاء ونشر منيو رقمي احترافي لمطعمك بسهولة وسرعة.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 text-gray-900 font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}
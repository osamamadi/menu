import './globals.css';
import type { Metadata } from 'next';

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
      <body className="bg-gray-50 text-gray-900 font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}
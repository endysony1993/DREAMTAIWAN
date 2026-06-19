import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Footer from '../components/Footer';
import ZaloButton from '../components/ZaloButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Dream Taiwan',
    template: '%s | Dream Taiwan',
  },
  description: 'Tư vấn du học Đài Loan & học tiếng Trung, dành riêng cho học sinh Việt Nam. Dream Taiwan — Giáo dục, Tin tưởng, Ước mơ, Tương lai quốc tế.',
  openGraph: {
    title: 'Dream Taiwan',
    description: 'Tư vấn du học Đài Loan & học tiếng Trung, dành riêng cho học sinh Việt Nam.',
    siteName: 'Dream Taiwan',
    type: 'website',
    locale: 'vi-VN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dream Taiwan',
    description: 'Tư vấn du học Đài Loan & học tiếng Trung, dành riêng cho học sinh Việt Nam.',
  },
  metadataBase: new URL('https://dreamtaiwan.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={inter.className + ' bg-dt-lavender text-neutral-900 min-h-screen flex flex-col'}>
        <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</main>
        <Footer />
        <ZaloButton />
      </body>
    </html>
  );
}

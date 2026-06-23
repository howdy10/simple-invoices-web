import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { SettingsProvider } from '@/context/SettingsContext';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata: Metadata = {
  title: 'Simple Invoices',
  description: 'Create and share professional PDF invoices',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Simple Invoices',
  },
};

export const viewport: Viewport = {
  themeColor: '#255e24',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen bg-gray-50">
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mochand.com'),
  title: 'Mochan-D - Deploy. Disrupt. Dominate.',
  description: 'Experience AI Nirvana. Customer Intimacy At Scale. Growth on Autopilot. Transform your business with AI assistants that work around the clock.',
  keywords: ['AI', 'Chatbot', 'WhatsApp', 'Customer Service', 'AI Assistant', 'Business Automation'],
  authors: [{ name: 'Mochan-D' }],
  creator: 'Mochan-D',
  openGraph: {
    title: 'Mochan-D - Deploy. Disrupt. Dominate.',
    description: 'Experience AI Nirvana. Customer Intimacy At Scale. Growth on Autopilot.',
    type: 'website',
    locale: 'en_US',
    url: 'https://www.mochand.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mochan-D - Deploy. Disrupt. Dominate.',
    description: 'Experience AI Nirvana. Customer Intimacy At Scale. Growth on Autopilot.',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

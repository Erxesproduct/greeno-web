import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Greeno — Health Food Cafe & Juice Bar',
  description:
    'Greeno - Health Food Cafe & Juice Bar: 100% байгалийн хүйтэн шахалтын жүүс, Detox-Life суперфүүд хөтөлбөр болон эрүүл хоолны кафе.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className={`${inter.className} min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Lexend } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Toaster } from '@/components/ui/sonner';

const lexend = Lexend({
  variable: '--font-lexend',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    template: 'SIMPATIC | %s',
    default: 'SIMPATIC - Integrated Clinical Academic System',
  },
  description:
    'Empowering the next generation of medical professionals with streamlined academic management and clinical tracking.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={`${lexend.variable} overflow-x-hidden font-sans antialiased`}>
        <Providers>{children}</Providers>
        <Toaster position='top-center' richColors />
      </body>
    </html>
  );
}

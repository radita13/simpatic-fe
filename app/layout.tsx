import type { Metadata } from 'next';
import { Lexend } from 'next/font/google';
import './globals.css';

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
    <html lang='en'>
      <body className={`${lexend.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}

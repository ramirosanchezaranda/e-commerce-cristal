import './globals.css';
import { ReactNode } from 'react';
import AnimatedLayout from '@/components/layout/AnimatedLayout';
import type { Metadata, Viewport } from 'next';
import { Poppins, Playfair_Display } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'Impacto Cristal',
  description: 'Vidrios, espejos y cristales para el hogar.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`scroll-smooth ${poppins.variable} ${playfairDisplay.variable}`}>
      <body className="bg-impacto-light antialiased overflow-x-hidden font-sans">
        <AnimatedLayout>
          {children}
        </AnimatedLayout>
      </body>
    </html>
  );
}
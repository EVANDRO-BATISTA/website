import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EB Tecnologia & Soluções | Tecnologia para sua empresa',
  description:
    'Soluções completas de T.I. para empresas: segurança da informação, nuvem, suporte especializado, redes, infraestrutura e consultoria.',
  openGraph: {
    title: 'EB Tecnologia & Soluções',
    description:
      'Sua empresa sempre conectada, mais produtiva. Tecnologia e soluções completas para o seu negócio.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

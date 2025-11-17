import type { Metadata } from 'next';
import { Press_Start_2P } from 'next/font/google';

import '../style.css'; 

import Header from '../components/Header';
import Footer from '../components/Footer';

const pixelFont = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--pixel-font',
  display: 'swap',
});

// 4. Metadata (SEO) cho trang web
export const metadata: Metadata = {
  title: 'Lalarn | Webolio',
  description: 'Pixel Art',
};

// 5. Khung layout chính
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={pixelFont.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
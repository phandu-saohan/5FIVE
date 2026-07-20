import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'A FIVE HOME CARE - Sửa Chữa Điện Nước & Thiết Bị Gia Dụng',
  description: 'Dịch vụ sửa chữa điện nước, điện lạnh chuyên nghiệp tại Bình Sơn, Sơn Tịnh, TP. Quảng Ngãi. Tin cậy - Tận tâm - Tốc độ.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="antialiased font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Special_Gothic_Expanded_One, Special_Gothic } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const specialGothicExpanded = Special_Gothic_Expanded_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-heading',
});

const specialGothic = Special_Gothic({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'DevCom — LMS & Hub Komunitas Developer',
  description: 'Platform pembelajaran mandiri dan manajemen komunitas developer.',
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`dark ${specialGothicExpanded.variable} ${specialGothic.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}

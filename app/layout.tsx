import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  DM_Sans,
  Noto_Sans_Bengali,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600', '700'],
  variable: '--font-bengali',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shariatpur Tours & Travel Agency',
  description:
    'Trusted air ticket booking, ticket date changes, holiday packages, Malaysia 2026 document assistance, and overseas work permits for Laos and Vietnam.',
  openGraph: {
    title: 'Shariatpur Tours & Travel Agency',
    description:
      'Trusted air ticket booking, ticket date changes, holiday packages, Malaysia 2026 document assistance, and overseas work permits for Laos and Vietnam.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shariatpur Tours & Travel Agency',
    description:
      'Trusted air ticket booking, ticket date changes, holiday packages, Malaysia 2026 document assistance, and overseas work permits for Laos and Vietnam.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${notoBengali.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-sky-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

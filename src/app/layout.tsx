import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Puzzle Master',
  description: 'Rodzinna układanka puzzle w przeglądarce — duży ekran, proste sterowanie.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* We use Space Mono as a functional fallback to Bitcount Grid Single */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={`antialiased selection:bg-[var(--accent)] selection:text-black`} style={{ fontFamily: '"Space Mono", monospace' }}>
        {children}
      </body>
    </html>
  );
}

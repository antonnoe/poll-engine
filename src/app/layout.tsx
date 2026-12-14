import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Peilingen — communities-tools',
  description: 'Herbruikbare poll-engine voor communities-tools.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link href="/fonts/fonts.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}

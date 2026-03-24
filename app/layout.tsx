import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Staybnb — Find stays worth the flight',
  description: 'A polished Airbnb-style MVP built overnight with Next.js.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
